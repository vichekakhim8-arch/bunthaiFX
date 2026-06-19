import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ChevronRight,
  CheckCircle2,
  Play,
  Lock,
  Menu,
  X,
  TrendingUp,
} from "lucide-react";
import { coursesApi, enrollmentApi, progressApi } from "../lib/store";
import { useApp } from "../context/AppContext";
import type { Lesson } from "../types";

export default function CoursePlayer() {
  const { slug } = useParams();
  const nav = useNavigate();
  const { user, toast } = useApp();
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const course = slug ? coursesApi.getBySlug(slug) : null;

  const allLessons = useMemo(() => {
    if (!course) return [];
    return course.chapters.flatMap((ch) =>
      ch.lessons.map((l) => ({ ...l, chapterTitle: ch.title }))
    );
  }, [course]);

  const isEnrolled = user && course ? enrollmentApi.isEnrolled(user.id, course.id) : false;
  const progress = user && course ? progressApi.getForCourse(user.id, course.id) : null;
  const completedSet = new Set(progress?.completedLessons || []);

  useEffect(() => {
    if (!course) return;
    if (!user || (!isEnrolled && !allLessons[0]?.isFree)) {
      nav(`/courses/${slug}`);
      return;
    }
    if (!activeLessonId) {
      // Start from last-accessed completed, else first
      const last = allLessons.find((l) => completedSet.has(l.id));
      setActiveLessonId(last?.id || allLessons[0].id);
    }
  }, [course, user, isEnrolled, activeLessonId, nav, slug, allLessons, completedSet]);

  if (!course) {
    return (
      <div className="min-h-screen grid place-items-center">
        <div className="text-center">
          <p className="mb-3">Course not found.</p>
          <Link to="/courses" className="text-gold-700 font-semibold">← Back to courses</Link>
        </div>
      </div>
    );
  }

  const activeLesson = allLessons.find((l) => l.id === activeLessonId) || allLessons[0];
  const activeIdx = allLessons.findIndex((l) => l.id === activeLesson?.id);
  const canAccess = (l: Lesson) => isEnrolled || l.isFree;

  const toggleComplete = (lessonId: string) => {
    if (!user || !course) return;
    const current = progress?.completedLessons || [];
    const next = current.includes(lessonId)
      ? current.filter((x) => x !== lessonId)
      : [...current, lessonId];
    progressApi.set(user.id, course.id, next, allLessons.length);
    toast(
      next.includes(lessonId) ? "Lesson marked as complete ✓" : "Lesson unmarked"
    );
    // Force re-render of progress via parent state — trigger reload by re-fetch
    window.location.reload();
  };

  const goNext = () => {
    if (activeIdx < allLessons.length - 1) {
      const next = allLessons[activeIdx + 1];
      if (canAccess(next)) setActiveLessonId(next.id);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Topbar */}
      <header className="bg-white border-b border-slate-200 px-4 lg:px-6 py-3 flex items-center gap-4 sticky top-0 z-30">
        <button
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden h-10 w-10 grid place-items-center rounded-lg hover:bg-slate-100"
        >
          <Menu className="h-5 w-5" />
        </button>
        <Link to="/dashboard" className="text-slate-500 hover:text-slate-700 transition">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div className="flex items-center gap-2 min-w-0">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-gold-500 to-gold-700 grid place-items-center flex-shrink-0">
            <TrendingUp className="h-4 w-4 text-white" strokeWidth={2.5} />
          </div>
          <div className="min-w-0">
            <div className="font-bold text-ink-900 truncate text-sm lg:text-base">{course.title}</div>
            <div className="text-xs text-slate-500 hidden sm:block">
              {progress?.percentage || 0}% complete · {completedSet.size}/{allLessons.length} lessons
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Sidebar */}
        <aside className={`lg:w-96 bg-white border-r border-slate-200 overflow-y-auto lg:sticky lg:top-[57px] lg:h-[calc(100vh-57px)] ${sidebarOpen ? "fixed inset-0 z-40" : "hidden lg:block"}`}>
          <div className="lg:hidden flex items-center justify-between p-4 border-b border-slate-200">
            <span className="font-bold text-ink-900">Curriculum</span>
            <button onClick={() => setSidebarOpen(false)} className="h-9 w-9 grid place-items-center rounded-lg hover:bg-slate-100">
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="p-3 space-y-3">
            {course.chapters.map((ch) => (
              <div key={ch.id}>
                <div className="px-3 py-2 text-xs font-bold tracking-wider text-slate-500 uppercase">
                  {ch.title}
                </div>
                <div className="space-y-0.5">
                  {ch.lessons.map((lesson) => {
                    const isActive = lesson.id === activeLessonId;
                    const isDone = completedSet.has(lesson.id);
                    const accessible = canAccess(lesson);
                    return (
                      <button
                        key={lesson.id}
                        disabled={!accessible}
                        onClick={() => {
                          setActiveLessonId(lesson.id);
                          setSidebarOpen(false);
                        }}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-sm transition ${
                          isActive
                            ? "bg-gradient-to-r from-gold-50 to-gold-100/50 border-l-4 border-gold-600"
                            : accessible
                            ? "hover:bg-slate-50"
                            : "opacity-50 cursor-not-allowed"
                        }`}
                      >
                        <div className={`h-7 w-7 flex-shrink-0 rounded-full grid place-items-center text-xs font-bold ${
                          isDone
                            ? "bg-emerald-500 text-white"
                            : isActive
                            ? "bg-gradient-to-br from-gold-500 to-gold-700 text-white"
                            : "bg-slate-100 text-slate-600"
                        }`}>
                          {isDone ? <CheckCircle2 className="h-4 w-4" /> : accessible ? <Play className="h-3 w-3 ml-0.5" /> : <Lock className="h-3 w-3" />}
                        </div>
                        <span className={`flex-1 truncate ${isActive ? "font-semibold text-ink-900" : "text-slate-700"}`}>
                          {lesson.title}
                        </span>
                        <span className="text-xs text-slate-400">{lesson.duration}m</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 p-4 lg:p-8 max-w-4xl">
          {activeLesson && (
            <div className="space-y-6">
              {/* Video placeholder */}
              <div className="aspect-video bg-gradient-to-br from-ink-900 to-ink-800 rounded-2xl overflow-hidden relative grid place-items-center shadow-2xl">
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage: "radial-gradient(ellipse at 50% 50%, rgba(212,160,23,0.3), transparent 70%)",
                  }}
                />
                <button className="relative h-20 w-20 rounded-full bg-white/10 backdrop-blur-md border border-white/20 grid place-items-center hover:bg-gold-500 transition group">
                  <Play className="h-8 w-8 text-white ml-1 group-hover:scale-110 transition" />
                </button>
                <div className="absolute bottom-4 left-4 text-white/70 text-xs font-mono">
                  Lesson {activeIdx + 1} · {activeLesson.duration}:00
                </div>
              </div>

              <div>
                <div className="text-xs font-bold tracking-wider text-gold-700 uppercase mb-2">
                  {activeLesson.chapterTitle}
                </div>
                <h1 className="text-2xl lg:text-3xl font-bold text-ink-900 mb-4" style={{ fontFamily: "var(--font-serif)" }}>
                  {activeLesson.title}
                </h1>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3 mb-6 pb-6 border-b border-slate-200">
                  {isEnrolled && (
                    <button
                      onClick={() => toggleComplete(activeLesson.id)}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition ${
                        completedSet.has(activeLesson.id)
                          ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      {completedSet.has(activeLesson.id) ? "Completed" : "Mark Complete"}
                    </button>
                  )}
                  <button
                    onClick={goNext}
                    disabled={activeIdx === allLessons.length - 1}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-br from-gold-600 to-gold-700 text-white text-sm font-semibold hover:shadow-lg transition disabled:opacity-50"
                  >
                    Next Lesson <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                {/* Content */}
                <div
                  className="prose-custom"
                  dangerouslySetInnerHTML={{ __html: activeLesson.content }}
                />
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
