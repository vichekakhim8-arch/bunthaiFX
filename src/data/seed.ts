import type { User, Course, Order, Payment, Coupon, Review } from "../types";

// Simulated bcrypt hash for "password123"
const HASHED_PASSWORD = "$sim$2b$10$abc123hashedPassword123";

export const seedUsers: User[] = [
  {
    id: "u-admin-001",
    name: "Admin Master",
    email: "admin@bt-fxcourse.com",
    username: "admin",
    password: HASHED_PASSWORD,
    role: "admin",
    isBlocked: false,
    avatar: "https://i.pravatar.cc/150?img=12",
    bio: "Platform administrator with 10+ years in fintech.",
    createdAt: "2025-01-15T10:00:00Z",
    updatedAt: "2025-01-15T10:00:00Z",
  },
  {
    id: "u-instructor-001",
    name: "Alex Carter",
    email: "alex@bt-fxcourse.com",
    username: "alex",
    password: HASHED_PASSWORD,
    role: "user",
    isBlocked: false,
    avatar: "https://i.pravatar.cc/150?img=33",
    bio: "Professional Forex trader with 15+ years of experience. Former institutional trader at Goldman Sachs.",
    createdAt: "2025-02-01T10:00:00Z",
    updatedAt: "2025-02-01T10:00:00Z",
  },
  {
    id: "u-student-001",
    name: "Sarah Johnson",
    email: "sarah@example.com",
    username: "sarah",
    password: HASHED_PASSWORD,
    role: "user",
    isBlocked: false,
    avatar: "https://i.pravatar.cc/150?img=5",
    bio: "Learning Forex to build financial freedom.",
    createdAt: "2025-03-10T10:00:00Z",
    updatedAt: "2025-03-10T10:00:00Z",
  },
  {
    id: "u-student-002",
    name: "Michael Chen",
    email: "michael@example.com",
    username: "michael",
    password: HASHED_PASSWORD,
    role: "user",
    isBlocked: false,
    avatar: "https://i.pravatar.cc/150?img=15",
    createdAt: "2025-04-02T10:00:00Z",
    updatedAt: "2025-04-02T10:00:00Z",
  },
  {
    id: "u-student-003",
    name: "Emma Williams",
    email: "emma@example.com",
    username: "emma",
    password: HASHED_PASSWORD,
    role: "user",
    isBlocked: false,
    avatar: "https://i.pravatar.cc/150?img=23",
    createdAt: "2025-05-15T10:00:00Z",
    updatedAt: "2025-05-15T10:00:00Z",
  },
  {
    id: "u-student-004",
    name: "David Brown",
    email: "david@example.com",
    username: "david",
    password: HASHED_PASSWORD,
    role: "user",
    isBlocked: true,
    avatar: "https://i.pravatar.cc/150?img=51",
    createdAt: "2025-06-20T10:00:00Z",
    updatedAt: "2025-06-20T10:00:00Z",
  },
];

const makeLessons = (titles: string[], chapterOrder: number, startIdx: number) =>
  titles.map((title, i) => ({
    id: `l-${chapterOrder}-${i}`,
    title,
    description: `Learn ${title.toLowerCase()} in depth with practical examples.`,
    content: `<h2>${title}</h2><p>Welcome to this lesson. In this module, you'll learn practical concepts with real-world examples from professional traders.</p><p>Key takeaways:</p><ul><li>Understand core concepts and terminology</li><li>Apply what you learn with real chart examples</li><li>Build confidence through guided exercises</li></ul><p>After watching, try the practice quiz to reinforce your understanding.</p>`,
    duration: 12 + Math.floor(Math.random() * 15),
    order: startIdx + i,
    isFree: i === 0 && chapterOrder === 0,
  }));

export const seedCourses: Course[] = [
  {
    id: "c-forex-beginner",
    slug: "forex-beginner",
    title: "Forex Beginner",
    description:
      "A complete 20-lesson roadmap to take you from zero to confident Forex trader. Covers everything from currency basics to a full trading plan.",
    level: "Beginner",
    category: "Forex",
    price: 49,
    discountPrice: 10,
    image:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80",
    instructorId: "u-instructor-001",
    rating: 4.9,
    ratingCount: 1240,
    isPublished: true,
    students: 4821,
    createdAt: "2025-01-20T10:00:00Z",
    updatedAt: "2025-01-20T10:00:00Z",
    chapters: [
      {
        id: "ch-1-1",
        title: "Chapter 1: Forex Basics",
        order: 1,
        lessons: makeLessons(
          ["What is Forex?", "Currency Pairs", "Major, Minor & Exotic Pairs", "Pips, Lots & Leverage"],
          1,
          1
        ),
      },
      {
        id: "ch-1-2",
        title: "Chapter 2: Trading Platform",
        order: 2,
        lessons: makeLessons(
          ["Introduction to MetaTrader 5 (MT5)", "How to Place Buy & Sell Orders", "Stop Loss & Take Profit"],
          2,
          5
        ),
      },
      {
        id: "ch-1-3",
        title: "Chapter 3: Market Analysis",
        order: 3,
        lessons: makeLessons(["Support & Resistance", "Trend Lines", "Market Structure"], 3, 8),
      },
      {
        id: "ch-1-4",
        title: "Chapter 4: Candlestick",
        order: 4,
        lessons: makeLessons(["Candlestick Basics", "Bullish Patterns", "Bearish Patterns"], 4, 11),
      },
      {
        id: "ch-1-5",
        title: "Chapter 5: Trading Strategy",
        order: 5,
        lessons: makeLessons(["Breakout Strategy", "Pullback Strategy", "Trend Following Strategy"], 5, 14),
      },
      {
        id: "ch-1-6",
        title: "Chapter 6: Risk Management",
        order: 6,
        lessons: makeLessons(["Risk vs Reward", "Position Sizing"], 6, 17),
      },
      {
        id: "ch-1-7",
        title: "Chapter 7: Psychology",
        order: 7,
        lessons: makeLessons(["Trading Psychology"], 7, 19),
      },
      {
        id: "ch-1-8",
        title: "Chapter 8: Final",
        order: 8,
        lessons: makeLessons(["Complete Trading Plan"], 8, 20),
      },
    ],
  },
  {
    id: "c-gold-pro",
    slug: "gold-trading-pro",
    title: "Gold Trading Pro",
    description:
      "Master XAUUSD with institutional-grade strategies. Learn macro factors, correlations, news trading, and advanced technical analysis.",
    level: "Intermediate",
    category: "Gold",
    price: 49,
    discountPrice: 10,
    image:
      "https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=1200&q=80",
    instructorId: "u-instructor-001",
    rating: 4.8,
    ratingCount: 856,
    isPublished: true,
    students: 2934,
    createdAt: "2025-02-10T10:00:00Z",
    updatedAt: "2025-02-10T10:00:00Z",
    chapters: [
      {
        id: "ch-2-1",
        title: "Gold Fundamentals",
        order: 1,
        lessons: makeLessons(["Why Trade Gold?", "Macro Factors Affecting Gold"], 1, 1),
      },
      {
        id: "ch-2-2",
        title: "Technical Analysis",
        order: 2,
        lessons: makeLessons(
          ["Technical Analysis for Gold", "Gold vs Dollar Correlation", "Trading Gold with News"],
          2,
          3
        ),
      },
      {
        id: "ch-2-3",
        title: "Advanced Techniques",
        order: 3,
        lessons: makeLessons(
          ["Advanced Order Types", "Support & Resistance for Gold", "Gold Trading Strategies"],
          3,
          6
        ),
      },
    ],
  },
  {
    id: "c-psychology",
    slug: "trading-psychology",
    title: "Trading Psychology",
    description:
      "Control emotions, build discipline, and think like a top trader. The #1 factor separating profitable traders from the rest.",
    level: "All Levels",
    category: "Mindset",
    price: 39,
    discountPrice: 10,
    image:
      "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80",
    instructorId: "u-instructor-001",
    rating: 4.9,
    ratingCount: 612,
    isPublished: true,
    students: 1876,
    createdAt: "2025-03-01T10:00:00Z",
    updatedAt: "2025-03-01T10:00:00Z",
    chapters: [
      {
        id: "ch-3-1",
        title: "Foundations",
        order: 1,
        lessons: makeLessons(["The Psychology of Trading", "Understanding Biases"], 1, 1),
      },
      {
        id: "ch-3-2",
        title: "Emotional Mastery",
        order: 2,
        lessons: makeLessons(["Managing Fear & Greed", "Trading Discipline"], 2, 3),
      },
      {
        id: "ch-3-3",
        title: "The Professional Journal",
        order: 3,
        lessons: makeLessons(["The Trading Journal"], 3, 5),
      },
    ],
  },
];

// Generate sample orders spread across the last 90 days
const daysAgo = (d: number) => {
  const dt = new Date();
  dt.setDate(dt.getDate() - d);
  return dt.toISOString();
};

export const seedOrders: Order[] = [
  {
    id: "ord-1001",
    userId: "u-student-001",
    courseIds: ["c-forex-beginner"],
    totalAmount: 49,
    discountAmount: 39,
    finalAmount: 10,
    status: "completed",
    paymentMethod: "card",
    paymentId: "pi_mock_1001",
    createdAt: daysAgo(2),
  },
  {
    id: "ord-1002",
    userId: "u-student-002",
    courseIds: ["c-gold-pro"],
    totalAmount: 49,
    discountAmount: 39,
    finalAmount: 10,
    status: "completed",
    paymentMethod: "card",
    paymentId: "pi_mock_1002",
    createdAt: daysAgo(5),
  },
  {
    id: "ord-1003",
    userId: "u-student-003",
    courseIds: ["c-psychology", "c-forex-beginner"],
    totalAmount: 88,
    discountAmount: 68,
    finalAmount: 20,
    status: "completed",
    paymentMethod: "card",
    paymentId: "pi_mock_1003",
    createdAt: daysAgo(12),
  },
  {
    id: "ord-1004",
    userId: "u-student-001",
    courseIds: ["c-gold-pro"],
    totalAmount: 49,
    discountAmount: 39,
    finalAmount: 10,
    status: "completed",
    paymentMethod: "card",
    paymentId: "pi_mock_1004",
    createdAt: daysAgo(18),
  },
  {
    id: "ord-1005",
    userId: "u-student-002",
    courseIds: ["c-psychology"],
    totalAmount: 39,
    discountAmount: 29,
    finalAmount: 10,
    status: "refunded",
    paymentMethod: "card",
    paymentId: "pi_mock_1005",
    createdAt: daysAgo(25),
  },
  {
    id: "ord-1006",
    userId: "u-student-003",
    courseIds: ["c-gold-pro"],
    totalAmount: 49,
    discountAmount: 39,
    finalAmount: 10,
    status: "pending",
    paymentMethod: "card",
    paymentId: "pi_mock_1006",
    createdAt: daysAgo(1),
  },
];

export const seedPayments: Payment[] = seedOrders
  .filter((o) => o.status === "completed" || o.status === "refunded")
  .map((o) => ({
    id: `pay-${o.id}`,
    userId: o.userId,
    orderId: o.id,
    amount: o.finalAmount,
    currency: "USD",
    status: o.status === "refunded" ? "failed" : "success",
    paymentMethod: "card",
    stripePaymentIntentId: o.paymentId,
    createdAt: o.createdAt,
  }));

export const seedCoupons: Coupon[] = [
  {
    id: "cpn-1",
    code: "WELCOME20",
    discountType: "percentage",
    discountValue: 20,
    minOrderAmount: 10,
    maxDiscountAmount: 20,
    expiryDate: "2027-12-31T23:59:59Z",
    usageLimit: 1000,
    usedCount: 142,
    isActive: true,
    createdAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "cpn-2",
    code: "FLAT5",
    discountType: "fixed",
    discountValue: 5,
    minOrderAmount: 15,
    expiryDate: "2027-06-30T23:59:59Z",
    usageLimit: 500,
    usedCount: 87,
    isActive: true,
    createdAt: "2025-02-01T00:00:00Z",
  },
  {
    id: "cpn-3",
    code: "EXPIRED",
    discountType: "percentage",
    discountValue: 50,
    minOrderAmount: 0,
    expiryDate: "2024-01-01T00:00:00Z",
    usageLimit: 100,
    usedCount: 99,
    isActive: false,
    createdAt: "2024-01-01T00:00:00Z",
  },
];

export const seedReviews: Review[] = [
  {
    id: "rev-1",
    courseId: "c-forex-beginner",
    userId: "u-student-001",
    userName: "Sarah Johnson",
    rating: 5,
    comment: "Best Forex course I've ever taken. Clear, practical, and well-structured.",
    createdAt: daysAgo(15),
  },
  {
    id: "rev-2",
    courseId: "c-forex-beginner",
    userId: "u-student-002",
    userName: "Michael Chen",
    rating: 5,
    comment: "From complete beginner to placing my first trade in 2 weeks. Incredible!",
    createdAt: daysAgo(22),
  },
  {
    id: "rev-3",
    courseId: "c-gold-pro",
    userId: "u-student-003",
    userName: "Emma Williams",
    rating: 5,
    comment: "Institutional-level insights you won't find on YouTube. Worth every penny.",
    createdAt: daysAgo(30),
  },
  {
    id: "rev-4",
    courseId: "c-psychology",
    userId: "u-student-001",
    userName: "Sarah Johnson",
    rating: 5,
    comment: "Changed how I approach every trade. My discipline improved dramatically.",
    createdAt: daysAgo(40),
  },
];
