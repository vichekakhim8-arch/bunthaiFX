import type {
  User,
  Course,
  Order,
  Payment,
  Coupon,
  Review,
  Session,
  Progress,
} from "../types";
import {
  seedUsers,
  seedCourses,
  seedOrders,
  seedPayments,
  seedCoupons,
  seedReviews,
} from "../data/seed";

/* =============================================================
   MOCK BACKEND
   -------------------------------------------------------------
   Simulates REST API + MongoDB using localStorage.
   In production, replace these with Axios calls to /api/*
   ============================================================= */

const KEYS = {
  users: "btfxc_users",
  courses: "btfxc_courses",
  orders: "btfxc_orders",
  payments: "btfxc_payments",
  coupons: "btfxc_coupons",
  reviews: "btfxc_reviews",
  session: "btfxc_session",
  progress: "btfxc_progress",
  seeded: "btfxc_seeded_v2",
};

// -------- Generic CRUD helpers --------
function read<T>(key: string, fallback: T[]): T[] {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T[]) : fallback;
  } catch {
    return fallback;
  }
}
function write<T>(key: string, data: T[]) {
  localStorage.setItem(key, JSON.stringify(data));
}

export function seedIfEmpty() {
  if (localStorage.getItem(KEYS.seeded)) return;
  write(KEYS.users, seedUsers);
  write(KEYS.courses, seedCourses);
  write(KEYS.orders, seedOrders);
  write(KEYS.payments, seedPayments);
  write(KEYS.coupons, seedCoupons);
  write(KEYS.reviews, seedReviews);
  write(KEYS.progress, []);
  localStorage.setItem(KEYS.seeded, "1");
}

export function resetAll() {
  Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
  seedIfEmpty();
}

// -------- AUTH --------
const SIM_HASH = "$sim$2b$10$abc123hashedPassword123";

export const auth = {
  register(data: { name: string; email: string; username: string; password: string }): User {
    const users = read<User>(KEYS.users, []);
    if (users.some((u) => u.email === data.email)) {
      throw new Error("Email already registered.");
    }
    if (users.some((u) => u.username === data.username)) {
      throw new Error("Username already taken.");
    }
    const newUser: User = {
      id: "u-" + Date.now(),
      name: data.name,
      email: data.email,
      username: data.username,
      password: SIM_HASH,
      role: "user",
      isBlocked: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    users.push(newUser);
    write(KEYS.users, users);
    return newUser;
  },
  login(identifier: string, password: string): { user: User; session: Session } {
    const users = read<User>(KEYS.users, []);
    const user = users.find(
      (u) => u.email === identifier || u.username === identifier
    );
    if (!user) throw new Error("User not found.");
    if (user.isBlocked) throw new Error("This account has been blocked.");
    // Simulated password check
    if (password !== "password123" && password !== user.password) {
      throw new Error("Incorrect password.");
    }
    const session: Session = {
      userId: user.id,
      token: "tok_" + Math.random().toString(36).slice(2),
      issuedAt: Date.now(),
    };
    localStorage.setItem(KEYS.session, JSON.stringify(session));
    return { user, session };
  },
  logout() {
    localStorage.removeItem(KEYS.session);
  },
  me(): User | null {
    const raw = localStorage.getItem(KEYS.session);
    if (!raw) return null;
    const session: Session = JSON.parse(raw);
    const users = read<User>(KEYS.users, []);
    return users.find((u) => u.id === session.userId) || null;
  },
  updateProfile(userId: string, patch: Partial<User>): User {
    const users = read<User>(KEYS.users, []);
    const idx = users.findIndex((u) => u.id === userId);
    if (idx === -1) throw new Error("User not found");
    users[idx] = { ...users[idx], ...patch, updatedAt: new Date().toISOString() };
    write(KEYS.users, users);
    return users[idx];
  },
};

// -------- USERS (admin) --------
export const usersApi = {
  list() {
    return read<User>(KEYS.users, []);
  },
  update(id: string, patch: Partial<User>) {
    const users = read<User>(KEYS.users, []);
    const idx = users.findIndex((u) => u.id === id);
    if (idx === -1) throw new Error("User not found");
    users[idx] = { ...users[idx], ...patch, updatedAt: new Date().toISOString() };
    write(KEYS.users, users);
    return users[idx];
  },
  remove(id: string) {
    const users = read<User>(KEYS.users, []).filter((u) => u.id !== id);
    write(KEYS.users, users);
  },
  toggleBlock(id: string) {
    const users = read<User>(KEYS.users, []);
    const idx = users.findIndex((u) => u.id === id);
    if (idx === -1) return;
    users[idx].isBlocked = !users[idx].isBlocked;
    write(KEYS.users, users);
    return users[idx];
  },
};

// -------- COURSES --------
export const coursesApi = {
  list(filter?: { level?: string; search?: string }) {
    let courses = read<Course>(KEYS.courses, []);
    if (filter?.level && filter.level !== "All") {
      courses = courses.filter((c) => c.level === filter.level);
    }
    if (filter?.search) {
      const s = filter.search.toLowerCase();
      courses = courses.filter(
        (c) =>
          c.title.toLowerCase().includes(s) ||
          c.description.toLowerCase().includes(s)
      );
    }
    return courses;
  },
  getBySlug(slug: string) {
    return read<Course>(KEYS.courses, []).find((c) => c.slug === slug) || null;
  },
  getById(id: string) {
    return read<Course>(KEYS.courses, []).find((c) => c.id === id) || null;
  },
  create(data: Partial<Course>): Course {
    const courses = read<Course>(KEYS.courses, []);
    const slug = (data.title || "course")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") + "-" + Date.now();
    const newCourse: Course = {
      id: "c-" + Date.now(),
      slug,
      title: data.title || "Untitled",
      description: data.description || "",
      level: data.level || "Beginner",
      category: data.category || "Forex",
      price: data.price ?? 0,
      discountPrice: data.discountPrice,
      image:
        data.image ||
        "https://images.unsplash.com/photo-1642790551116-18e150f6a4c0?auto=format&fit=crop&w=1200&q=80",
      instructorId: data.instructorId || "u-admin-001",
      chapters: data.chapters || [],
      rating: 0,
      ratingCount: 0,
      isPublished: false,
      students: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    courses.push(newCourse);
    write(KEYS.courses, courses);
    return newCourse;
  },
  update(id: string, patch: Partial<Course>) {
    const courses = read<Course>(KEYS.courses, []);
    const idx = courses.findIndex((c) => c.id === id);
    if (idx === -1) throw new Error("Course not found");
    courses[idx] = { ...courses[idx], ...patch, updatedAt: new Date().toISOString() };
    write(KEYS.courses, courses);
    return courses[idx];
  },
  remove(id: string) {
    write(
      KEYS.courses,
      read<Course>(KEYS.courses, []).filter((c) => c.id !== id)
    );
  },
  togglePublish(id: string) {
    const courses = read<Course>(KEYS.courses, []);
    const idx = courses.findIndex((c) => c.id === id);
    if (idx === -1) return;
    courses[idx].isPublished = !courses[idx].isPublished;
    write(KEYS.courses, courses);
    return courses[idx];
  },
};

// -------- ORDERS / ENROLLMENT --------
export const ordersApi = {
  list(filter?: { userId?: string }) {
    const orders = read<Order>(KEYS.orders, []);
    if (filter?.userId) return orders.filter((o) => o.userId === filter.userId);
    return orders;
  },
  create(data: {
    userId: string;
    courseIds: string[];
    couponCode?: string;
  }): Order {
    const courses = read<Course>(KEYS.courses, []);
    const selected = courses.filter((c) => data.courseIds.includes(c.id));
    const total = selected.reduce(
      (sum, c) => sum + (c.discountPrice ?? c.price),
      0
    );

    let discount = 0;
    if (data.couponCode) {
      const coupons = read<Coupon>(KEYS.coupons, []);
      const c = coupons.find(
        (cp) => cp.code === data.couponCode && cp.isActive && new Date(cp.expiryDate) > new Date()
      );
      if (c) {
        discount =
          c.discountType === "percentage"
            ? Math.min((total * c.discountValue) / 100, c.maxDiscountAmount ?? Infinity)
            : c.discountValue;
        c.usedCount += 1;
        write(KEYS.coupons, coupons);
      }
    }

    const order: Order = {
      id: "ord-" + Date.now(),
      userId: data.userId,
      courseIds: data.courseIds,
      totalAmount: total,
      discountAmount: discount,
      finalAmount: Math.max(total - discount, 0),
      couponCode: data.couponCode,
      status: "completed",
      paymentMethod: "card",
      paymentId: "pi_mock_" + Date.now(),
      createdAt: new Date().toISOString(),
    };
    const orders = read<Order>(KEYS.orders, []);
    orders.unshift(order);
    write(KEYS.orders, orders);

    // Create payment
    const payment: Payment = {
      id: "pay-" + order.id,
      userId: order.userId,
      orderId: order.id,
      amount: order.finalAmount,
      currency: "USD",
      status: "success",
      paymentMethod: "card",
      stripePaymentIntentId: order.paymentId,
      createdAt: order.createdAt,
    };
    const payments = read<Payment>(KEYS.payments, []);
    payments.unshift(payment);
    write(KEYS.payments, payments);

    // Increment students counter
    const allCourses = read<Course>(KEYS.courses, []);
    data.courseIds.forEach((cid) => {
      const i = allCourses.findIndex((x) => x.id === cid);
      if (i !== -1) allCourses[i].students += 1;
    });
    write(KEYS.courses, allCourses);

    return order;
  },
  updateStatus(id: string, status: Order["status"]) {
    const orders = read<Order>(KEYS.orders, []);
    const idx = orders.findIndex((o) => o.id === id);
    if (idx === -1) return;
    orders[idx].status = status;
    write(KEYS.orders, orders);
    return orders[idx];
  },
};

// -------- ENROLLMENT / PROGRESS --------
export const enrollmentApi = {
  isEnrolled(userId: string, courseId: string): boolean {
    return read<Order>(KEYS.orders, []).some(
      (o) =>
        o.userId === userId &&
        o.status === "completed" &&
        o.courseIds.includes(courseId)
    );
  },
  getEnrolledCourses(userId: string): Course[] {
    const orders = read<Order>(KEYS.orders, []).filter(
      (o) => o.userId === userId && o.status === "completed"
    );
    const courseIds = new Set(orders.flatMap((o) => o.courseIds));
    return read<Course>(KEYS.courses, []).filter((c) => courseIds.has(c.id));
  },
};

type ProgressMap = Record<string, Progress[]>;
export const progressApi = {
  get(userId: string): Progress[] {
    const all: ProgressMap = JSON.parse(localStorage.getItem(KEYS.progress) || "{}");
    return all[userId] || [];
  },
  set(userId: string, courseId: string, completedLessons: string[], totalLessons: number) {
    const all: ProgressMap = JSON.parse(localStorage.getItem(KEYS.progress) || "{}");
    if (!all[userId]) all[userId] = [];
    const existing = all[userId].find((p) => p.courseId === courseId);
    const percentage = totalLessons > 0 ? Math.round((completedLessons.length / totalLessons) * 100) : 0;
    if (existing) {
      existing.completedLessons = completedLessons;
      existing.percentage = percentage;
      existing.lastAccessed = new Date().toISOString();
    } else {
      all[userId].push({
        courseId,
        completedLessons,
        percentage,
        lastAccessed: new Date().toISOString(),
      });
    }
    localStorage.setItem(KEYS.progress, JSON.stringify(all));
  },
  getForCourse(userId: string, courseId: string): Progress | null {
    return progressApi.get(userId).find((p) => p.courseId === courseId) || null;
  },
};

// -------- COUPONS --------
export const couponsApi = {
  list() {
    return read<Coupon>(KEYS.coupons, []);
  },
  create(data: Partial<Coupon>): Coupon {
    const coupons = read<Coupon>(KEYS.coupons, []);
    const c: Coupon = {
      id: "cpn-" + Date.now(),
      code: (data.code || "").toUpperCase(),
      discountType: data.discountType || "percentage",
      discountValue: data.discountValue || 0,
      minOrderAmount: data.minOrderAmount || 0,
      maxDiscountAmount: data.maxDiscountAmount,
      expiryDate: data.expiryDate || new Date(Date.now() + 30 * 864e5).toISOString(),
      usageLimit: data.usageLimit || 100,
      usedCount: 0,
      isActive: data.isActive ?? true,
      createdAt: new Date().toISOString(),
    };
    coupons.push(c);
    write(KEYS.coupons, coupons);
    return c;
  },
  update(id: string, patch: Partial<Coupon>) {
    const coupons = read<Coupon>(KEYS.coupons, []);
    const idx = coupons.findIndex((c) => c.id === id);
    if (idx === -1) return;
    coupons[idx] = { ...coupons[idx], ...patch };
    write(KEYS.coupons, coupons);
    return coupons[idx];
  },
  remove(id: string) {
    write(
      KEYS.coupons,
      read<Coupon>(KEYS.coupons, []).filter((c) => c.id !== id)
    );
  },
  validate(code: string, total: number): Coupon | null {
    const coupons = read<Coupon>(KEYS.coupons, []);
    const c = coupons.find(
      (x) =>
        x.code.toUpperCase() === code.toUpperCase() &&
        x.isActive &&
        new Date(x.expiryDate) > new Date() &&
        x.usedCount < x.usageLimit &&
        total >= x.minOrderAmount
    );
    return c || null;
  },
};

// -------- PAYMENTS --------
export const paymentsApi = {
  list(filter?: { userId?: string }) {
    const payments = read<Payment>(KEYS.payments, []);
    if (filter?.userId) return payments.filter((p) => p.userId === filter.userId);
    return payments;
  },
};

// -------- REVIEWS --------
export const reviewsApi = {
  listByCourse(courseId: string) {
    return read<Review>(KEYS.reviews, []).filter((r) => r.courseId === courseId);
  },
};

// -------- ADMIN STATS --------
export const adminApi = {
  stats() {
    const users = read<User>(KEYS.users, []);
    const courses = read<Course>(KEYS.courses, []);
    const orders = read<Order>(KEYS.orders, []);
    const payments = read<Payment>(KEYS.payments, []);
    const revenue = payments
      .filter((p) => p.status === "success")
      .reduce((s, p) => s + p.amount, 0);
    return {
      totalUsers: users.length,
      totalCourses: courses.length,
      totalOrders: orders.length,
      revenue,
      recentOrders: orders.slice(0, 5),
    };
  },
  salesReport() {
    const payments = read<Payment>(KEYS.payments, []).filter(
      (p) => p.status === "success"
    );
    const byDay: Record<string, number> = {};
    payments.forEach((p) => {
      const day = new Date(p.createdAt).toISOString().slice(0, 10);
      byDay[day] = (byDay[day] || 0) + p.amount;
    });
    // Fill last 14 days
    const result: { date: string; revenue: number; orders: number }[] = [];
    for (let i = 13; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      const rev = byDay[key] || 0;
      result.push({
        date: key.slice(5),
        revenue: rev,
        orders: payments.filter((p) => p.createdAt.slice(0, 10) === key).length,
      });
    }
    return result;
  },
  courseReport() {
    const courses = read<Course>(KEYS.courses, []);
    return courses
      .map((c) => ({
        id: c.id,
        title: c.title,
        students: c.students,
        revenue: c.students * (c.discountPrice ?? c.price),
        rating: c.rating,
      }))
      .sort((a, b) => b.students - a.students);
  },
};
