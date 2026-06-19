import { Link, useNavigate } from "react-router-dom";
import {
  TrendingUp,
  Coins,
  ShieldCheck,
  Zap,
  ArrowRight,
  Star,
  Clock,
  Signal,
  BookOpen,
  Sparkles,
  Users,
  Award,
  Check,
  Quote,
} from "lucide-react";
import { coursesApi } from "../lib/store";
import { useApp } from "../context/AppContext";
import type { Course } from "../types";

const FEATURES = [
  {
    title: "Forex Trading",
    description: "Master the global currency markets with proven analysis frameworks.",
    bullets: ["Technical & fundamental analysis", "Currency pair dynamics", "Order execution"],
    Icon: TrendingUp,
  },
  {
    title: "Gold Trading",
    description: "Advanced XAUUSD strategies used by institutional traders.",
    bullets: ["Macro factor analysis", "Gold/Dollar correlation", "News-based entries"],
    Icon: Coins,
  },
  {
    title: "Risk Control",
    description: "Protect your capital with a professional risk framework.",
    bullets: ["Position sizing", "Stop-loss strategies", "Risk/Reward ratios"],
    Icon: ShieldCheck,
  },
  {
    title: "Price Action",
    description: "Read raw price movement and trade without lagging indicators.",
    bullets: ["Support & resistance", "Candlestick patterns", "Market structure"],
    Icon: Zap,
  },
];

const TESTIMONIALS = [
  {
    name: "Sarah Johnson",
    role: "Full-time Trader",
    text: "BT-FXCourse completely transformed my trading. I went from losing consistently to making steady profits within 3 months.",
    rating: 5,
    avatar: "https://i.pravatar.cc/80?img=5",
  },
  {
    name: "Michael Chen",
    role: "Part-time Trader",
    text: "The Gold Trading Pro course is worth 100x the price. Institutional-level insights you won't find anywhere else.",
    rating: 5,
    avatar: "https://i.pravatar.cc/80?img=15",
  },
  {
    name: "Emma Williams",
    role: "Student",
    text: "Best investment I've made. The psychology course alone saved me thousands in emotional trading mistakes.",
    rating: 5,
    avatar: "https://i.pravatar.cc/80?img=23",
  },
];

function CourseCard({ c }: { c: Course }) {
  const totalLessons = c.chapters.reduce((s, ch) => s + ch.lessons.length, 0);
  const totalHours = Math.round(
    c.chapters.reduce(
      (s, ch) => s + ch.lessons.reduce((ss, l) => ss + l.duration, 0),
      0
    ) / 60
  );
  return (
    <Link
      to={`/courses/${c.slug}`}
      className="group relative bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-gold-500/10 hover:-translate-y-2 transition-all duration-300 flex flex-col"
    >
      <div className="absolute top-4 right-4 z-10 px-3.5 py-1.5 rounded-full bg-ink-900/80 backdrop-blur-md border border-white/10 text-white text-xs font-bold tracking-wide flex items-center gap-1.5">
        <Sparkles className="h-3 w-3 text-gold-400" />
        {c.category}
      </div>
      <div className="relative h-56 overflow-hidden bg-ink-900">
        <img
          src={c.image}
          alt={c.title}
          loading="lazy"
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/60 via-transparent to-transparent" />
      </div>
      <div className="p-7 flex-1 flex flex-col">
        <div className="flex items-center gap-4 text-sm text-slate-600 font-medium mb-3">
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-gold-600" /> {totalHours}h
          </span>
          <span className="flex items-center gap-1.5">
            <Signal className="h-4 w-4 text-gold-600" /> {c.level}
          </span>
          <span className="flex items-center gap-1.5">
            <BookOpen className="h-4 w-4 text-gold-600" /> {totalLessons} lessons
          </span>
        </div>
        <h3
          className="text-2xl font-bold text-ink-900 mb-2 tracking-tight"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          {c.title}
        </h3>
        <p className="text-slate-600 leading-relaxed mb-5 line-clamp-2 flex-1">
          {c.description}
        </p>
        <div className="flex items-center gap-1.5 mb-5 text-sm">
          <Star className="h-4 w-4 fill-gold-500 text-gold-500" />
          <span className="font-bold text-ink-900">{c.rating}</span>
          <span className="text-slate-500">({c.ratingCount.toLocaleString()} reviews)</span>
        </div>
        <div className="flex items-end justify-between pt-5 border-t border-slate-100">
          <div>
            <div className="text-xs text-slate-500 font-medium mb-0.5">Price</div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-3xl font-bold text-ink-900">${c.discountPrice ?? c.price}</span>
              {c.discountPrice && c.discountPrice < c.price && (
                <span className="text-sm text-slate-400 line-through">${c.price}</span>
              )}
            </div>
          </div>
          <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ink-900 text-white font-semibold text-sm group-hover:bg-gradient-to-br group-hover:from-gold-600 group-hover:to-gold-700 transition">
            View Course <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function Home() {
  const { user } = useApp();
  const nav = useNavigate();
  const courses = coursesApi.list().filter((c) => c.isPublished);

  return (
    <div>
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-ink-900 -mt-[72px] pt-[72px]">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-ink-900 via-ink-800 to-ink-900" />
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(ellipse at 20% 30%, rgba(184,134,11,0.35), transparent 55%), radial-gradient(ellipse at 80% 70%, rgba(212,160,23,0.25), transparent 55%)",
            }}
          />
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
          <div className="blob bg-gold-500 w-96 h-96 top-10 -left-20" />
          <div className="blob bg-gold-400 w-80 h-80 bottom-10 right-0" style={{ animationDelay: "3s" }} />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-5 text-center py-20">
          <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/15 backdrop-blur-md mb-7">
            <Sparkles className="h-4 w-4 text-gold-400" />
            <span className="text-white/90 text-sm font-semibold tracking-wide">
              #1 Professional Trading Education
            </span>
          </div>
          <h1
            className="animate-fade-up text-white text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.05] tracking-tight mb-6"
            style={{ fontFamily: "var(--font-serif)", animationDelay: "0.1s" }}
          >
            Learn{" "}
            <span className="bg-gradient-to-br from-gold-300 via-gold-400 to-gold-600 bg-clip-text text-transparent">
              Forex & Gold
            </span>
            <br className="hidden sm:block" /> Trading Like a Pro
          </h1>
          <p
            className="animate-fade-up text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed"
            style={{ animationDelay: "0.2s" }}
          >
            Professional strategies, real market insights, and a proven system to transform you from a beginner into a confident trader.
          </p>
          <div className="animate-fade-up flex flex-col sm:flex-row gap-4 justify-center mb-16" style={{ animationDelay: "0.3s" }}>
            <button
              onClick={() => nav(user ? "/courses" : "/register")}
              className="group inline-flex items-center justify-center gap-2 px-9 py-4 rounded-full bg-gradient-to-br from-gold-500 via-gold-600 to-gold-700 text-white font-bold text-lg shadow-2xl shadow-gold-600/40 hover:shadow-gold-500/60 hover:-translate-y-1 transition-all"
            >
              <span>{user ? "Browse Courses" : "Start Your Journey"}</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <Link
              to="/courses"
              className="inline-flex items-center justify-center gap-2 px-9 py-4 rounded-full bg-white/5 border border-white/20 text-white font-semibold text-lg backdrop-blur-md hover:bg-white/10 transition"
            >
              View Courses
            </Link>
          </div>
          <div className="animate-fade-up grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 max-w-4xl mx-auto" style={{ animationDelay: "0.45s" }}>
            {[
              { icon: Users, value: "12k+", label: "Students" },
              { icon: BookOpen, value: `${courses.length}`, label: "Premium Courses" },
              { icon: Star, value: "4.9", label: "Avg. Rating" },
              { icon: Award, value: "50+", label: "Expert Lessons" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 border border-white/10 mb-2">
                  <s.icon className="h-5 w-5 text-gold-400" />
                </div>
                <div className="text-white text-2xl md:text-3xl font-bold" style={{ fontFamily: "var(--font-serif)" }}>
                  {s.value}
                </div>
                <div className="text-white/60 text-sm font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-slate-50 to-transparent z-10" />
      </section>

      {/* FEATURES */}
      <section className="py-20 lg:py-28 bg-slate-50">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-50 border border-gold-200 mb-5">
              <Sparkles className="h-3.5 w-3.5 text-gold-600" />
              <span className="text-gold-700 text-xs font-bold tracking-widest uppercase">What You'll Learn</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-ink-900 mb-4 tracking-tight" style={{ fontFamily: "var(--font-serif)" }}>
              Master the <span className="text-gold-600">Essential Skills</span>
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Four pillars every professional trader needs.
            </p>
            <div className="w-20 h-1.5 mx-auto mt-6 rounded-full bg-gradient-to-r from-gold-600 to-gold-400" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f) => (
              <div key={f.title} className="shimmer-border relative bg-white rounded-3xl p-7 border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-gold-500/10 hover:-translate-y-2 transition-all duration-300 overflow-hidden">
                <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-gold-50 to-gold-100 grid place-items-center mb-5">
                  <f.Icon className="h-7 w-7 text-gold-600" strokeWidth={2.2} />
                </div>
                <h3 className="text-xl font-bold text-ink-900 mb-2">{f.title}</h3>
                <p className="text-slate-600 text-[0.95rem] leading-relaxed mb-4">{f.description}</p>
                <ul className="space-y-1.5">
                  {f.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-slate-700">
                      <Check className="h-4 w-4 text-gold-600 mt-0.5 flex-shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COURSES */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-50 border border-gold-200 mb-5">
              <BookOpen className="h-3.5 w-3.5 text-gold-600" />
              <span className="text-gold-700 text-xs font-bold tracking-widest uppercase">Popular Courses</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-ink-900 mb-4 tracking-tight" style={{ fontFamily: "var(--font-serif)" }}>
              Designed to <span className="text-gold-600">Grow Your Skills</span>
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Hand-picked courses crafted by experienced traders.
            </p>
            <div className="w-20 h-1.5 mx-auto mt-6 rounded-full bg-gradient-to-r from-gold-600 to-gold-400" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((c) => (
              <CourseCard key={c.id} c={c} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-ink-900 text-white font-bold hover:bg-gold-700 transition"
            >
              View All Courses <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 lg:py-28 bg-slate-50">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-50 border border-gold-200 mb-5">
              <Quote className="h-3.5 w-3.5 text-gold-600" />
              <span className="text-gold-700 text-xs font-bold tracking-widest uppercase">Student Success</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-ink-900 mb-4 tracking-tight" style={{ fontFamily: "var(--font-serif)" }}>
              What Our <span className="text-gold-600">Students Say</span>
            </h2>
            <div className="w-20 h-1.5 mx-auto mt-6 rounded-full bg-gradient-to-r from-gold-600 to-gold-400" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="bg-white rounded-3xl p-7 border border-slate-100 shadow-sm hover:shadow-xl transition">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold-500 text-gold-500" />
                  ))}
                </div>
                <p className="text-slate-700 leading-relaxed mb-6 italic">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                  <img src={t.avatar} alt={t.name} className="h-11 w-11 rounded-full object-cover" />
                  <div>
                    <div className="font-bold text-ink-900 text-sm">{t.name}</div>
                    <div className="text-xs text-slate-500">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 lg:px-8 py-16">
        <div className="relative mx-auto max-w-6xl rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-ink-900 via-ink-800 to-ink-900 px-8 py-16 lg:p-20 text-center shadow-2xl">
          <div className="absolute -top-40 -right-20 w-96 h-96 rounded-full bg-gold-500/20 blur-3xl" />
          <div className="absolute -bottom-40 -left-20 w-80 h-80 rounded-full bg-gold-600/15 blur-3xl" />
          <div className="relative">
            <h2
              className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 tracking-tight"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Ready to{" "}
              <span className="bg-gradient-to-br from-gold-300 to-gold-500 bg-clip-text text-transparent">
                Transform
              </span>{" "}
              Your Trading?
            </h2>
            <p className="text-white/75 text-lg max-w-xl mx-auto mb-8 leading-relaxed">
              Join thousands of students who have already elevated their skills. Courses from just $10.
            </p>
            <Link
              to={user ? "/courses" : "/register"}
              className="inline-flex items-center gap-2 px-9 py-4 rounded-full bg-white text-ink-900 font-bold text-lg hover:bg-gold-50 hover:-translate-y-1 hover:shadow-2xl transition-all"
            >
              Get Started <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
