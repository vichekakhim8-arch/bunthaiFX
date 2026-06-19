export type Role = "user" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  username: string;
  password: string; // simulated hash
  role: Role;
  isBlocked: boolean;
  avatar?: string;
  bio?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  videoUrl?: string;
  content: string;
  duration: number; // minutes
  order: number;
  isFree: boolean;
}

export interface Chapter {
  id: string;
  title: string;
  order: number;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  description: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "All Levels";
  category: string;
  price: number;
  discountPrice?: number;
  image: string;
  instructorId: string;
  chapters: Chapter[];
  rating: number;
  ratingCount: number;
  isPublished: boolean;
  students: number;
  createdAt: string;
  updatedAt: string;
}

export interface Progress {
  courseId: string;
  completedLessons: string[];
  percentage: number;
  lastAccessed: string;
}

export interface Order {
  id: string;
  userId: string;
  courseIds: string[];
  totalAmount: number;
  discountAmount: number;
  finalAmount: number;
  couponCode?: string;
  status: "pending" | "completed" | "failed" | "refunded";
  paymentMethod: string;
  paymentId: string;
  createdAt: string;
}

export interface Payment {
  id: string;
  userId: string;
  orderId: string;
  amount: number;
  currency: string;
  status: "pending" | "success" | "failed";
  paymentMethod: string;
  stripePaymentIntentId: string;
  createdAt: string;
}

export interface Coupon {
  id: string;
  code: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  minOrderAmount: number;
  maxDiscountAmount?: number;
  expiryDate: string;
  usageLimit: number;
  usedCount: number;
  isActive: boolean;
  createdAt: string;
}

export interface Review {
  id: string;
  courseId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Session {
  userId: string;
  token: string;
  issuedAt: number;
}
