import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Star,
  Clock,
  BookOpen,
  Users,
  UserCheck,
  Check,
  Play,
  ChevronDown,
  ShoppingCart,
  Lock,
} from "lucide-react";
import { coursesApi, enrollmentApi, reviewsApi } from "../lib/store";
import { useApp } from "../context/AppContext";

export default function CourseDetail() {
  const { slug } = useParams();
  const nav = useNavigate();
  const { user, toast } = useApp();
  const [openChapter, setOpenChapter] = useState<number>(0);

  const course = slug ? coursesApi.getBySlug(slug) : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!course) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">📚</div>
          <h2 className="text-2xl font-bold text-ink-900 mb-2">Course not found</h2>
          <Link to="/courses" className="text-gold-700 font-semibold hover:underline">
            ← Back to courses
          </Link>
        </div>
      </div>
    );
  }

  const isEnrolled = user ? enrollmentApi.isEnrolled(user.id, course.id) : false;
  const reviews = reviewsApi.listByCourse(course.id);
  const totalLessons = course.chapters.reduce((s, ch) => s + ch.lessons.length, 0);
  const totalMinutes = course.chapters.reduce(
    (s, ch) => s + ch.lessons.reduce((ss, l) => ss + l.duration, 0),
    0
  );
  const totalHours = Math.round(totalMinutes / 60);

  const handleEnroll = () => {
    if (!user) {
      toast("Please login to enroll.", "info");
      nav("/login", { state: { from: `/courses/${slug}` } });
      return;
    }
    if (isEnrolled) {
      nav(`/learn/${course.slug}`);
      return;
    }
    nav(`/checkout/${course.slug}`);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-ink-900 via-ink-800 to-ink-900 text-white py-12 lg:py-16 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-gold-500/15 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-gold-600/10 blur-3xl" />
        <div className="mx-auto max-w-7xl px-5 lg:px-8 relative">
          <Link to="/courses" className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm font-medium mb-6 transition">
            <ArrowLeft className="h-4 w-4" /> Back to courses
          </Link>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10 items-start">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold-500/20 border border-gold-400/30 mb-5">
                <span className="text-gold-300 text-xs font-bold tracking-wide">{course.category} · {course.level}</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 tracking-tight" style={{ fontFamily: "var(--font-serif)" }}>
                {course.title}
              </h1>
              <p className="text-white/80 text-lg leading-relaxed mb-6 max-w-3xl">{course.description}</p>
              <div className="flex flex-wrap items-center gap-5 text-sm">
                <div className="flex items-center gap-1.5">
                  <Star className="h-4 w-4 fill-gold-400 text-gold-400" />
                  <span className="font-bold">{course.rating}</span>
                  <span className="text-white/60">({course.ratingCount.toLocaleString()} reviews)</span>
                </div>
                <div className="flex items-center gap-1.5 text-white/80">
                  <Users className="h-4 w-4 text-gold-400" /> {course.students.toLocaleString()} students
                </div>
                <div className="flex items-center gap-1.5 text-white/80">
                  <Clock className="h-4 w-4 text-gold-400" /> {totalHours}h total
                </div>
                <div className="flex items-center gap-1.5 text-white/80">
                  <BookOpen className="h-4 w-4 text-gold-400" /> {totalLessons} lessons
                </div>
              </div>
            </div>

            {/* Price card */}
            <div className="bg-white rounded-3xl p-6 text-ink-900 shadow-2xl lg:sticky lg:top-24">
              <div className="rounded-2xl overflow-hidden mb-5 aspect-video">
                <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-4xl font-bold">${course.discountPrice ?? course.price}</span>
                {course.discountPrice && course.discountPrice < course.price && (
                  <span className="text-lg text-slate-400 line-through">${course.price}</span>
                )}
                {course.discountPrice && course.discountPrice < course.price && (
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                    {Math.round(100 - (course.discountPrice / course.price) * 100)}% OFF
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 mb-5">One-time payment · Lifetime access</p>
              <button
                onClick={handleEnroll}
                className={`w-full py-3.5 rounded-full font-bold text-base flex items-center justify-center gap-2 transition mb-3 ${
                  isEnrolled
                    ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                    : "bg-gradient-to-br from-gold-600 to-gold-700 hover:shadow-xl hover:shadow-gold-600/30 hover:-translate-y-0.5 text-white"
                }`}
              >
                {isEnrolled ? (
                  <><UserCheck className="h-5 w-5" /> Continue Learning</>
                ) : (
                  <><ShoppingCart className="h-5 w-5" /> Enroll Now</>
                )}
              </button>
              <div className="space-y-2.5 text-sm pt-4 border-t border-slate-100">
                <div className="flex items-center gap-2 text-slate-700">
                  <Check className="h-4 w-4 text-gold-600" /> Full lifetime access
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <Check className="h-4 w-4 text-gold-600" /> {totalLessons} video lessons
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <Check className="h-4 w-4 text-gold-600" /> Certificate of completion
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <Check className="h-4 w-4 text-gold-600" /> 30-day money-back guarantee
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="mx-auto max-w-7xl px-5 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10">
          <div className="space-y-10">
            {/* Curriculum */}
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-ink-900 mb-6" style={{ fontFamily: "var(--font-serif)" }}>
                Course Curriculum
              </h2>
              <div className="space-y-3">
                {course.chapters.map((ch, i) => {
                  const isOpen = openChapter === i;
                  return (
                    <div
                      key={ch.id}
                      className={`rounded-2xl border overflow-hidden transition-all ${
                        isOpen ? "border-gold-200 bg-white shadow-md" : "border-slate-100 bg-white"
                      }`}
                    >
                      <button
                        onClick={() => setOpenChapter(isOpen ? -1 : i)}
                        className="w-full flex items-center gap-3 px-5 py-4 text-left"
                      >
                        <span className={`h-8 w-8 flex-shrink-0 rounded-lg text-sm font-bold grid place-items-center ${
                          isOpen
                            ? "bg-gradient-to-br from-gold-500 to-gold-700 text-white shadow-sm shadow-gold-600/30"
                            : "bg-slate-100 text-slate-600"
                        }`}>
                          {i + 1}
                        </span>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-ink-900 truncate">{ch.title}</h3>
                          <p className="text-xs text-slate-500">{ch.lessons.length} lessons</p>
                        </div>
                        <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform ${isOpen ? "rotate-180 text-gold-600" : ""}`} />
                      </button>
                      <div
                        className="grid transition-[grid-template-rows] duration-300 ease-out"
                        style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                      >
                        <div className="overflow-hidden min-h-0">
                          <ul className="px-5 pb-4 space-y-1">
                            {ch.lessons.map((lesson, lIdx) => (
                              <li
                                key={lesson.id}
                                className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gold-50/50 transition"
                              >
                                {lesson.isFree ? (
                                  <Play className="h-4 w-4 text-gold-600 flex-shrink-0" />
                                ) : (
                                  <Lock className="h-4 w-4 text-slate-400 flex-shrink-0" />
                                )}
                                <span className="flex-1 text-sm text-slate-700">{lIdx + 1}. {lesson.title}</span>
                                {lesson.isFree && (
                                  <span className="text-[0.65rem] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">FREE</span>
                                )}
                                <span className="text-xs text-slate-500">{lesson.duration}m</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Reviews */}
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-ink-900 mb-6" style={{ fontFamily: "var(--font-serif)" }}>
                Student Reviews
              </h2>
              <div className="space-y-4">
                {reviews.length === 0 ? (
                  <p className="text-slate-500">No reviews yet. Be the first to review!</p>
                ) : (
                  reviews.map((r) => (
                    <div key={r.id} className="bg-white rounded-2xl p-5 border border-slate-100">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 grid place-items-center text-white font-bold text-sm">
                          {r.userName[0]}
                        </div>
                        <div className="flex-1">
                          <div className="font-bold text-ink-900 text-sm">{r.userName}</div>
                          <div className="flex items-center gap-0.5">
                            {Array.from({ length: r.rating }).map((_, i) => (
                              <Star key={i} className="h-3 w-3 fill-gold-500 text-gold-500" />
                            ))}
                          </div>
                        </div>
                        <span className="text-xs text-slate-500">
                          {new Date(r.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-slate-700 text-sm leading-relaxed">{r.comment}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Instructor card */}
          <aside className="lg:sticky lg:top-24 h-fit">
            <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
              <h3 className="text-xs font-bold tracking-widest text-slate-500 uppercase mb-4">Instructor</h3>
              <div className="flex items-center gap-3 mb-4">
                <img
                  src="https://i.pravatar.cc/80?img=33"
                  className="h-14 w-14 rounded-full object-cover"
                  alt=""
                />
                <div>
                  <div className="font-bold text-ink-900">Alex Carter</div>
                  <div className="text-xs text-slate-500">Senior Trading Instructor</div>
                </div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Professional trader with 15+ years of experience. Former institutional trader at Goldman Sachs with proven track record in Forex and Gold markets.
              </p>
              <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-slate-100">
                <div className="text-center">
                  <div className="font-bold text-ink-900">15+</div>
                  <div className="text-[0.65rem] text-slate-500 uppercase">Years</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-ink-900">12k</div>
                  <div className="text-[0.65rem] text-slate-500 uppercase">Students</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-ink-900">4.9</div>
                  <div className="text-[0.65rem] text-slate-500 uppercase">Rating</div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
