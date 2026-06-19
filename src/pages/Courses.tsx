import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Search, Clock, Signal, BookOpen, Star, Sparkles, ArrowRight, SlidersHorizontal } from "lucide-react";
import { coursesApi } from "../lib/store";

const LEVELS = ["All", "Beginner", "Intermediate", "Advanced", "All Levels"] as const;

export default function Courses() {
  const [level, setLevel] = useState<string>("All");
  const [search, setSearch] = useState("");

  const courses = useMemo(() => {
    return coursesApi
      .list({ level: level === "All" ? undefined : level, search })
      .filter((c) => c.isPublished);
  }, [level, search]);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-ink-900 via-ink-800 to-ink-900 text-white py-16 lg:py-20 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-gold-500/15 blur-3xl" />
        <div className="mx-auto max-w-7xl px-5 lg:px-8 relative">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 mb-5">
            <BookOpen className="h-3.5 w-3.5 text-gold-400" />
            <span className="text-white/90 text-xs font-bold tracking-widest uppercase">All Courses</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-3 tracking-tight" style={{ fontFamily: "var(--font-serif)" }}>
            Explore Our <span className="text-gold-400">Courses</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl">
            Find the perfect course to level up your trading. All courses just $10.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="mx-auto max-w-7xl px-5 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 flex flex-col lg:flex-row gap-4 items-stretch lg:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search courses..."
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-gold-500/30 focus:border-gold-500 text-sm"
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <SlidersHorizontal className="h-4 w-4 text-slate-500" />
            {LEVELS.map((l) => (
              <button
                key={l}
                onClick={() => setLevel(l)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
                  level === l
                    ? "bg-gradient-to-br from-gold-600 to-gold-700 text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="mx-auto max-w-7xl px-5 lg:px-8 pb-20">
        {courses.length === 0 ? (
          <div className="text-center py-20 text-slate-500">
            <div className="text-5xl mb-3">🔍</div>
            <p className="text-lg font-semibold">No courses found</p>
            <p className="text-sm">Try adjusting your filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((c) => {
              const totalLessons = c.chapters.reduce((s, ch) => s + ch.lessons.length, 0);
              const totalHours = Math.round(
                c.chapters.reduce(
                  (s, ch) => s + ch.lessons.reduce((ss, l) => ss + l.duration, 0),
                  0
                ) / 60
              );
              return (
                <Link
                  key={c.id}
                  to={`/courses/${c.slug}`}
                  className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-gold-500/10 hover:-translate-y-2 transition-all flex flex-col"
                >
                  <div className="absolute top-4 right-4 z-10 px-3.5 py-1.5 rounded-full bg-ink-900/80 backdrop-blur-md border border-white/10 text-white text-xs font-bold flex items-center gap-1.5 mt-4 mr-4">
                    <Sparkles className="h-3 w-3 text-gold-400" /> {c.category}
                  </div>
                  <div className="relative h-52 overflow-hidden">
                    <img src={c.image} alt={c.title} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-3 text-xs text-slate-600 font-medium mb-2">
                      <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5 text-gold-600" /> {totalHours}h</span>
                      <span className="flex items-center gap-1"><Signal className="h-3.5 w-3.5 text-gold-600" /> {c.level}</span>
                      <span className="flex items-center gap-1"><BookOpen className="h-3.5 w-3.5 text-gold-600" /> {totalLessons}</span>
                    </div>
                    <h3 className="text-xl font-bold text-ink-900 mb-2" style={{ fontFamily: "var(--font-serif)" }}>{c.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-2 flex-1">{c.description}</p>
                    <div className="flex items-center gap-1.5 mb-4 text-sm">
                      <Star className="h-4 w-4 fill-gold-500 text-gold-500" />
                      <span className="font-bold text-ink-900">{c.rating}</span>
                      <span className="text-slate-500 text-xs">({c.ratingCount.toLocaleString()})</span>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-2xl font-bold text-ink-900">${c.discountPrice ?? c.price}</span>
                        {c.discountPrice && c.discountPrice < c.price && (
                          <span className="text-xs text-slate-400 line-through">${c.price}</span>
                        )}
                      </div>
                      <span className="text-gold-700 font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                        View <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
