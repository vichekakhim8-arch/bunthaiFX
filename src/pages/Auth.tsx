import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { TrendingUp, Mail, Lock, User as UserIcon, ArrowRight, Eye, EyeOff } from "lucide-react";
import { useApp } from "../context/AppContext";

export function Login() {
  const [identifier, setIdentifier] = useState("admin@bt-fxcourse.com");
  const [password, setPassword] = useState("password123");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const { login } = useApp();
  const nav = useNavigate();
  const loc = useLocation();
  const redirectTo = (loc.state as { from?: string } | null)?.from || "/dashboard";

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const user = login(identifier, password);
      nav(user.role === "admin" ? "/admin" : redirectTo);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  return (
    <div className="min-h-[calc(100vh-72px)] grid lg:grid-cols-2">
      {/* Left: illustration */}
      <div className="hidden lg:flex relative bg-gradient-to-br from-ink-900 via-ink-800 to-gold-700 p-12 items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(ellipse at 30% 30%, rgba(212,160,23,0.4), transparent 50%)" }} />
        <div className="blob bg-gold-400 w-80 h-80 top-20 -left-20" />
        <div className="relative text-white max-w-md">
          <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 grid place-items-center mb-6 shadow-2xl shadow-gold-600/30">
            <TrendingUp className="h-7 w-7 text-white" strokeWidth={2.5} />
          </div>
          <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: "var(--font-serif)" }}>
            Welcome Back
          </h2>
          <p className="text-white/80 text-lg leading-relaxed mb-8">
            Continue your trading journey. Your next breakthrough is one lesson away.
          </p>
          <div className="space-y-3">
            {["Access your enrolled courses", "Track your progress", "Join the community"].map((t) => (
              <div key={t} className="flex items-center gap-3 text-white/90">
                <div className="h-6 w-6 rounded-full bg-gold-500/30 border border-gold-400/50 grid place-items-center">
                  <svg className="h-3 w-3 text-gold-300" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-7.4 7.4a1 1 0 01-1.4 0L3.3 9.5a1 1 0 011.4-1.4l3.9 3.9 6.7-6.7a1 1 0 011.4 0z" clipRule="evenodd" /></svg>
                </div>
                <span className="text-sm font-medium">{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right: form */}
      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-8 justify-center">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-gold-500 to-gold-700 grid place-items-center">
              <TrendingUp className="h-5 w-5 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-br from-gold-600 to-gold-700 bg-clip-text text-transparent" style={{ fontFamily: "var(--font-serif)" }}>
              BT-FXCourse
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-ink-900 mb-2" style={{ fontFamily: "var(--font-serif)" }}>
            Sign in to your account
          </h1>
          <p className="text-slate-600 mb-8">
            New here?{" "}
            <Link to="/register" className="text-gold-700 font-semibold hover:underline">
              Create an account
            </Link>
          </p>

          <form onSubmit={submit} className="space-y-5">
            {error && (
              <div className="px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
                {error}
              </div>
            )}

            <div>
              <label className="text-sm font-semibold text-ink-900 mb-1.5 block">Email or Username</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-gold-500/30 focus:border-gold-500 text-sm"
                  placeholder="admin@bt-fxcourse.com"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-sm font-semibold text-ink-900">Password</label>
                <a href="#" className="text-xs font-semibold text-gold-700 hover:underline">Forgot?</a>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type={showPass ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-11 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-gold-500/30 focus:border-gold-500 text-sm"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 h-8 w-8 grid place-items-center text-slate-400 hover:text-slate-600"
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input type="checkbox" className="rounded border-slate-300 accent-gold-600" />
              Remember me
            </label>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-br from-gold-600 to-gold-700 text-white font-bold flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-gold-600/30 hover:-translate-y-0.5 transition"
            >
              Sign In <ArrowRight className="h-4 w-4" />
            </button>

            <div className="mt-6 p-4 rounded-xl bg-gold-50 border border-gold-100 text-xs text-slate-700">
              <div className="font-bold text-ink-900 mb-1">Demo Accounts (password: password123)</div>
              <div>👤 Admin: <code className="font-mono">admin@bt-fxcourse.com</code></div>
              <div>🎓 Student: <code className="font-mono">sarah@example.com</code></div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export function Register() {
  const [form, setForm] = useState({ name: "", email: "", username: "", password: "", confirm: "" });
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState("");
  const { register, login, toast } = useApp();
  const nav = useNavigate();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirm) return setError("Passwords do not match.");
    if (form.password.length < 6) return setError("Password must be at least 6 characters.");
    if (!agree) return setError("Please accept the Terms & Conditions.");
    try {
      register({ name: form.name, email: form.email, username: form.username, password: form.password });
      login(form.email, form.password);
      toast("Welcome to BT-FXCourse! 🎉");
      nav("/dashboard");
    } catch (err) {
      setError((err as Error).message);
    }
  };

  return (
    <div className="min-h-[calc(100vh-72px)] grid lg:grid-cols-2">
      {/* Left: illustration */}
      <div className="hidden lg:flex relative bg-gradient-to-br from-ink-900 via-ink-800 to-gold-700 p-12 items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(ellipse at 70% 70%, rgba(212,160,23,0.4), transparent 50%)" }} />
        <div className="blob bg-gold-400 w-80 h-80 bottom-20 -right-20" />
        <div className="relative text-white max-w-md">
          <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 grid place-items-center mb-6 shadow-2xl shadow-gold-600/30">
            <TrendingUp className="h-7 w-7 text-white" strokeWidth={2.5} />
          </div>
          <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: "var(--font-serif)" }}>
            Join 12,000+ Traders
          </h2>
          <p className="text-white/80 text-lg leading-relaxed">
            Start your journey to financial freedom with world-class trading education.
          </p>
        </div>
      </div>

      {/* Right: form */}
      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-8 justify-center">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-gold-500 to-gold-700 grid place-items-center">
              <TrendingUp className="h-5 w-5 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-br from-gold-600 to-gold-700 bg-clip-text text-transparent" style={{ fontFamily: "var(--font-serif)" }}>
              BT-FXCourse
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-ink-900 mb-2" style={{ fontFamily: "var(--font-serif)" }}>
            Create your account
          </h1>
          <p className="text-slate-600 mb-8">
            Already have an account?{" "}
            <Link to="/login" className="text-gold-700 font-semibold hover:underline">Sign in</Link>
          </p>

          <form onSubmit={submit} className="space-y-4">
            {error && (
              <div className="px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">{error}</div>
            )}

            <div>
              <label className="text-sm font-semibold text-ink-900 mb-1.5 block">Full Name</label>
              <div className="relative">
                <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-gold-500/30 focus:border-gold-500 text-sm"
                  placeholder="John Doe"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-semibold text-ink-900 mb-1.5 block">Email</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-gold-500/30 focus:border-gold-500 text-sm"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-ink-900 mb-1.5 block">Username</label>
                <input
                  type="text"
                  required
                  value={form.username}
                  onChange={(e) => setForm({ ...form, username: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-gold-500/30 focus:border-gold-500 text-sm"
                  placeholder="johndoe"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-semibold text-ink-900 mb-1.5 block">Password</label>
                <input
                  type="password"
                  required
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-gold-500/30 focus:border-gold-500 text-sm"
                  placeholder="••••••••"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-ink-900 mb-1.5 block">Confirm</label>
                <input
                  type="password"
                  required
                  value={form.confirm}
                  onChange={(e) => setForm({ ...form, confirm: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-gold-500/30 focus:border-gold-500 text-sm"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <label className="flex items-start gap-2 text-sm text-slate-700">
              <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1 rounded border-slate-300 accent-gold-600" />
              <span>I agree to the <a href="#" className="text-gold-700 font-semibold hover:underline">Terms & Conditions</a> and <a href="#" className="text-gold-700 font-semibold hover:underline">Privacy Policy</a>.</span>
            </label>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-br from-gold-600 to-gold-700 text-white font-bold flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-gold-600/30 hover:-translate-y-0.5 transition"
            >
              Create Account <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
