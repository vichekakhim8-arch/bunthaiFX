import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  BookOpen,
  CheckCircle2,
  Trophy,
  ShoppingBag,
  User as UserIcon,
  Mail,
  Edit3,
  Save,
  ArrowRight,
  TrendingUp,
  AlertCircle,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { enrollmentApi, ordersApi, progressApi, auth } from "../lib/store";
import type { Course } from "../types";

function Overview() {
  const { user } = useApp();
  if (!user) return null;
  const enrolled = enrollmentApi.getEnrolledCourses(user.id);
  const orders = ordersApi.list({ userId: user.id });
  const progress = progressApi.get(user.id);

  const totalLessonsCompleted = progress.reduce((s, p) => s + p.completedLessons.length, 0);
  const avgProgress =
    progress.length > 0
      ? Math.round(progress.reduce((s, p) => s + p.percentage, 0) / progress.length)
      : 0;

  const stats = [
    { label: "Enrolled Courses", value: enrolled.length, icon: BookOpen, color: "from-gold-500 to-gold-700" },
    { label: "Lessons Completed", value: totalLessonsCompleted, icon: CheckCircle2, color: "from-emerald-500 to-emerald-700" },
    { label: "Avg. Progress", value: `${avgProgress}%`, icon: TrendingUp, color: "from-blue-500 to-blue-700" },
    { label: "Orders", value: orders.length, icon: ShoppingBag, color: "from-purple-500 to-purple-700" },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-ink-900 via-ink-800 to-gold-700 text-white rounded-3xl p-6 lg:p-8 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-gold-500/20 blur-3xl" />
        <div className="relative">
          <h1 className="text-2xl lg:text-3xl font-bold mb-2" style={{ fontFamily: "var(--font-serif)" }}>
            Welcome back, {user.name.split(" ")[0]}! 👋
          </h1>
          <p className="text-white/80">Continue your trading journey. Keep up the great work!</p>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
            <div className={`h-10 w-10 rounded-xl bg-gradient-to-br ${s.color} grid place-items-center mb-3 shadow-lg`}>
              <s.icon className="h-5 w-5 text-white" />
            </div>
            <div className="text-2xl font-bold text-ink-900">{s.value}</div>
            <div className="text-xs text-slate-500 font-medium">{s.label}</div>
          </div>
        ))}
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-ink-900" style={{ fontFamily: "var(--font-serif)" }}>
            Continue Learning
          </h2>
          {enrolled.length > 0 && (
            <Link to="/dashboard/courses" className="text-gold-700 text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
        {enrolled.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 border border-slate-100 text-center">
            <div className="text-5xl mb-3">📚</div>
            <h3 className="font-bold text-ink-900 mb-2">No courses yet</h3>
            <p className="text-slate-600 text-sm mb-5">Browse our courses and start your learning journey.</p>
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-br from-gold-600 to-gold-700 text-white font-semibold hover:shadow-lg transition"
            >
              Browse Courses <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {enrolled.slice(0, 4).map((c) => {
              const p = progressApi.getForCourse(user.id, c.id);
              return (
                <CourseProgressCard key={c.id} course={c} progress={p?.percentage || 0} />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function CourseProgressCard({ course, progress }: { course: Course; progress: number }) {
  return (
    <Link
      to={`/learn/${course.slug}`}
      className="group flex gap-4 bg-white rounded-2xl p-4 border border-slate-100 hover:shadow-lg hover:border-gold-200 transition"
    >
      <img src={course.image} alt={course.title} className="w-24 h-24 rounded-xl object-cover flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <div className="text-xs font-bold text-gold-700 uppercase tracking-wide mb-1">{course.level}</div>
        <h3 className="font-bold text-ink-900 truncate mb-1 group-hover:text-gold-700 transition">{course.title}</h3>
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden mb-1.5">
          <div
            className="h-full bg-gradient-to-r from-gold-500 to-gold-700 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="text-xs text-slate-500 font-medium">{progress}% complete</div>
      </div>
    </Link>
  );
}

function MyCourses() {
  const { user } = useApp();
  if (!user) return null;
  const enrolled = enrollmentApi.getEnrolledCourses(user.id);

  return (
    <div>
      <h1 className="text-2xl lg:text-3xl font-bold text-ink-900 mb-1" style={{ fontFamily: "var(--font-serif)" }}>
        My Courses
      </h1>
      <p className="text-slate-600 text-sm mb-6">All your enrolled courses in one place.</p>
      {enrolled.length === 0 ? (
        <div className="bg-white rounded-2xl p-10 border border-slate-100 text-center">
          <div className="text-5xl mb-3">📚</div>
          <h3 className="font-bold text-ink-900 mb-2">No courses yet</h3>
          <Link to="/courses" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gold-600 text-white font-semibold">
            Browse Courses <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {enrolled.map((c) => {
            const p = progressApi.getForCourse(user.id, c.id);
            return <CourseProgressCard key={c.id} course={c} progress={p?.percentage || 0} />;
          })}
        </div>
      )}
    </div>
  );
}

function Orders() {
  const { user } = useApp();
  if (!user) return null;
  const orders = ordersApi.list({ userId: user.id });

  const statusStyle = (s: string) => {
    switch (s) {
      case "completed": return "bg-emerald-100 text-emerald-700";
      case "pending": return "bg-amber-100 text-amber-700";
      case "failed": return "bg-red-100 text-red-700";
      case "refunded": return "bg-slate-100 text-slate-700";
      default: return "bg-slate-100 text-slate-700";
    }
  };

  return (
    <div>
      <h1 className="text-2xl lg:text-3xl font-bold text-ink-900 mb-1" style={{ fontFamily: "var(--font-serif)" }}>
        Orders
      </h1>
      <p className="text-slate-600 text-sm mb-6">Your purchase history.</p>
      {orders.length === 0 ? (
        <div className="bg-white rounded-2xl p-10 border border-slate-100 text-center">
          <ShoppingBag className="h-12 w-12 text-slate-300 mx-auto mb-3" />
          <h3 className="font-bold text-ink-900 mb-2">No orders yet</h3>
          <Link to="/courses" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gold-600 text-white font-semibold">
            Browse Courses
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="text-left px-5 py-3 font-semibold">Order ID</th>
                  <th className="text-left px-5 py-3 font-semibold">Date</th>
                  <th className="text-left px-5 py-3 font-semibold">Amount</th>
                  <th className="text-left px-5 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {orders.map((o) => (
                  <tr key={o.id} className="hover:bg-slate-50/50">
                    <td className="px-5 py-4 text-sm font-mono text-slate-700">{o.id}</td>
                    <td className="px-5 py-4 text-sm text-slate-600">
                      {new Date(o.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-5 py-4 text-sm font-bold text-ink-900">${o.finalAmount}</td>
                    <td className="px-5 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold uppercase ${statusStyle(o.status)}`}>
                        {o.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

function Profile() {
  const { user, updateUser, toast } = useApp();
  const [edit, setEdit] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    bio: user?.bio || "",
  });

  if (!user) return null;

  const save = () => {
    const updated = auth.updateProfile(user.id, form);
    updateUser(updated);
    setEdit(false);
    toast("Profile updated successfully");
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-ink-900" style={{ fontFamily: "var(--font-serif)" }}>
            Profile
          </h1>
          <p className="text-slate-600 text-sm">Manage your account information.</p>
        </div>
        {!edit && (
          <button
            onClick={() => setEdit(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ink-900 text-white text-sm font-semibold hover:bg-gold-700 transition"
          >
            <Edit3 className="h-4 w-4" /> Edit
          </button>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 p-6 lg:p-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 mb-6 pb-6 border-b border-slate-100">
          <img
            src={user.avatar || `https://i.pravatar.cc/120?u=${user.id}`}
            alt=""
            className="h-20 w-20 rounded-2xl object-cover"
          />
          <div className="flex-1">
            <h2 className="text-xl font-bold text-ink-900">{user.name}</h2>
            <div className="text-sm text-slate-500 flex items-center gap-1">
              <Mail className="h-3.5 w-3.5" /> {user.email}
            </div>
            <div className="inline-flex items-center gap-1 mt-2 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gold-100 text-gold-700">
              {user.role === "admin" ? <><UserIcon className="h-3 w-3" /> Admin</> : <><Trophy className="h-3 w-3" /> Member</>}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-ink-900 mb-1.5 block">Full Name</label>
            <input
              type="text"
              disabled={!edit}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm disabled:opacity-70 focus:outline-none focus:ring-2 focus:ring-gold-500/30 focus:border-gold-500"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-ink-900 mb-1.5 block">Email</label>
            <input
              type="email"
              disabled={!edit}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm disabled:opacity-70 focus:outline-none focus:ring-2 focus:ring-gold-500/30 focus:border-gold-500"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-ink-900 mb-1.5 block">Bio</label>
            <textarea
              disabled={!edit}
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              rows={3}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm disabled:opacity-70 focus:outline-none focus:ring-2 focus:ring-gold-500/30 focus:border-gold-500"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-ink-900 mb-1.5 block">Member Since</label>
            <div className="px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700">
              {new Date(user.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
            </div>
          </div>
          {edit && (
            <div className="flex gap-3 pt-4">
              <button
                onClick={save}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-br from-gold-600 to-gold-700 text-white font-semibold hover:shadow-lg transition"
              >
                <Save className="h-4 w-4" /> Save Changes
              </button>
              <button
                onClick={() => {
                  setEdit(false);
                  setForm({ name: user.name, email: user.email, bio: user.bio || "" });
                }}
                className="px-6 py-2.5 rounded-full bg-slate-100 text-slate-700 font-semibold hover:bg-slate-200 transition"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const loc = useLocation();
  const { user } = useApp();
  const nav = useNavigate();

  if (!user) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6">
        <AlertCircle className="h-12 w-12 text-amber-500 mb-3" />
        <h2 className="text-xl font-bold text-ink-900 mb-2">Login Required</h2>
        <p className="text-slate-600 mb-5">Please sign in to access your dashboard.</p>
        <button
          onClick={() => nav("/login")}
          className="px-6 py-2.5 rounded-full bg-gradient-to-br from-gold-600 to-gold-700 text-white font-semibold"
        >
          Sign In
        </button>
      </div>
    );
  }

  const path = loc.pathname;
  if (path === "/dashboard/courses") return <MyCourses />;
  if (path === "/dashboard/orders") return <Orders />;
  if (path === "/dashboard/profile") return <Profile />;
  return <Overview />;
}
