import { Link, NavLink, useNavigate, Outlet, useLocation } from "react-router-dom";
import { useEffect, useState, type ReactNode } from "react";
import {
  TrendingUp,
  Menu,
  X,
  LogOut,
  User as UserIcon,
  LayoutDashboard,
  BookOpen,
  ShoppingBag,
  Users as UsersIcon,
  CreditCard,
  Tag,
  BarChart3,
  Home,
  Send,
  Play,
  Camera,
  Briefcase,
  Shield,
} from "lucide-react";
import { useApp } from "../context/AppContext";

/* ============ PUBLIC NAVBAR ============ */
export function PublicNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { user, logout } = useApp();
  const nav = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Home", to: "/" },
    { label: "Courses", to: "/courses" },
    { label: "Dashboard", to: "/dashboard" },
  ];

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-lg shadow-[0_8px_30px_rgba(0,0,0,0.06)] border-b border-slate-100"
          : "bg-white/70 backdrop-blur-md border-b border-white/50"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex h-18 items-center justify-between py-3.5">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-gold-500 to-gold-700 grid place-items-center shadow-lg shadow-gold-600/30">
              <TrendingUp className="h-5 w-5 text-white" strokeWidth={2.5} />
            </div>
            <span
              className="text-2xl font-bold tracking-tight bg-gradient-to-br from-gold-600 via-gold-500 to-gold-700 bg-clip-text text-transparent"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              BT-FXCourse
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-full text-[0.95rem] font-semibold transition ${
                    isActive
                      ? "text-gold-700 bg-gold-50"
                      : "text-ink-900 hover:text-gold-700 hover:bg-gold-50/50"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            {user?.role === "admin" && (
              <Link
                to="/admin"
                className="px-4 py-2 rounded-full text-[0.95rem] font-semibold text-ink-900 hover:text-gold-700 hover:bg-gold-50/50 transition flex items-center gap-1.5"
              >
                <Shield className="h-4 w-4" /> Admin
              </Link>
            )}
            {user ? (
              <div className="flex items-center gap-2 ml-3">
                <Link
                  to="/dashboard"
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 transition"
                >
                  <img
                    src={user.avatar || `https://i.pravatar.cc/40?u=${user.id}`}
                    className="h-7 w-7 rounded-full object-cover"
                    alt=""
                  />
                  <span className="text-sm font-semibold text-ink-900 max-w-[120px] truncate">
                    {user.name}
                  </span>
                </Link>
                <button
                  onClick={() => {
                    logout();
                    nav("/");
                  }}
                  className="h-9 w-9 grid place-items-center rounded-full bg-slate-100 hover:bg-red-50 hover:text-red-600 transition"
                  title="Logout"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 ml-3">
                <Link
                  to="/login"
                  className="px-5 py-2.5 rounded-full text-ink-900 font-semibold hover:bg-slate-100 transition"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-5 py-2.5 rounded-full bg-gradient-to-br from-gold-600 to-gold-700 text-white font-semibold shadow-lg shadow-gold-600/30 hover:shadow-xl hover:-translate-y-0.5 transition"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>

          <button
            onClick={() => setOpen((o) => !o)}
            className="lg:hidden h-10 w-10 grid place-items-center rounded-lg hover:bg-slate-100"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden pb-4 flex flex-col gap-1 border-t border-slate-100 pt-3">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="px-4 py-2.5 rounded-lg text-ink-900 font-semibold hover:bg-gold-50"
              >
                {l.label}
              </Link>
            ))}
            {user?.role === "admin" && (
              <Link to="/admin" onClick={() => setOpen(false)} className="px-4 py-2.5 rounded-lg text-ink-900 font-semibold hover:bg-gold-50">
                Admin Dashboard
              </Link>
            )}
            {!user ? (
              <>
                <Link to="/login" onClick={() => setOpen(false)} className="px-4 py-2.5 rounded-lg text-ink-900 font-semibold hover:bg-slate-100">Login</Link>
                <Link to="/register" onClick={() => setOpen(false)} className="px-4 py-2.5 rounded-lg bg-gold-600 text-white font-semibold">Get Started</Link>
              </>
            ) : (
              <button
                onClick={() => {
                  logout();
                  setOpen(false);
                  nav("/");
                }}
                className="px-4 py-2.5 rounded-lg text-red-600 font-semibold text-left hover:bg-red-50"
              >
                Logout
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

/* ============ PUBLIC FOOTER ============ */
export function PublicFooter() {
  return (
    <footer className="bg-white border-t border-slate-100 pt-14 pb-8 mt-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-gold-500 to-gold-700 grid place-items-center">
                <TrendingUp className="h-4 w-4 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-xl font-bold bg-gradient-to-br from-gold-600 to-gold-700 bg-clip-text text-transparent" style={{ fontFamily: "var(--font-serif)" }}>
                BT-FXCourse
              </span>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed max-w-md">
              Professional Forex & Gold trading education for traders at every level. Learn from institutional traders with proven track records.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-ink-900 mb-3">Platform</h4>
            <ul className="space-y-2 text-slate-600 text-sm">
              <li><Link to="/courses" className="hover:text-gold-700">Courses</Link></li>
              <li><Link to="/dashboard" className="hover:text-gold-700">My Dashboard</Link></li>
              <li><Link to="/register" className="hover:text-gold-700">Sign Up</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-ink-900 mb-3">Follow Us</h4>
            <div className="flex gap-2">
              {[Send, Play, Briefcase, Camera].map((Icon, i) => (
                <a key={i} href="#" className="h-10 w-10 grid place-items-center rounded-full bg-slate-100 text-slate-600 hover:bg-gradient-to-br hover:from-gold-600 hover:to-gold-700 hover:text-white hover:-translate-y-1 transition-all">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} BT-FXCourse. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-gold-700">Privacy</a>
            <a href="#" className="hover:text-gold-700">Terms</a>
            <a href="#" className="hover:text-gold-700">Support</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ============ PUBLIC LAYOUT ============ */
export function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <PublicNavbar />
      <div className="flex-1 pt-[72px] page-enter">
        <Outlet />
      </div>
      <PublicFooter />
    </div>
  );
}

/* ============ AUTH LAYOUT ============ */
export function AuthLayout() {
  return (
    <div className="min-h-screen bg-slate-50">
      <PublicNavbar />
      <div className="pt-[72px] page-enter">
        <Outlet />
      </div>
    </div>
  );
}

/* ============ DASHBOARD LAYOUT ============ */
export function DashboardLayout() {
  const { user, logout } = useApp();
  const nav = useNavigate();
  const loc = useLocation();

  if (!user) {
    return (
      <div className="min-h-screen">
        <PublicNavbar />
        <div className="pt-[72px]">
          <Outlet />
        </div>
      </div>
    );
  }

  const links = [
    { to: "/dashboard", label: "Overview", Icon: LayoutDashboard },
    { to: "/dashboard/courses", label: "My Courses", Icon: BookOpen },
    { to: "/dashboard/orders", label: "Orders", Icon: ShoppingBag },
    { to: "/dashboard/profile", label: "Profile", Icon: UserIcon },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <PublicNavbar />
      <div className="pt-[72px]">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8">
            {/* Sidebar */}
            <aside className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 h-fit lg:sticky lg:top-24">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-100 mb-3">
                <img
                  src={user.avatar || `https://i.pravatar.cc/60?u=${user.id}`}
                  className="h-12 w-12 rounded-full object-cover"
                  alt=""
                />
                <div className="min-w-0 flex-1">
                  <div className="font-bold text-ink-900 truncate">{user.name}</div>
                  <div className="text-xs text-slate-500 truncate">{user.email}</div>
                </div>
              </div>
              <nav className="flex flex-col gap-1">
                {links.map((l) => {
                  const active = loc.pathname === l.to;
                  return (
                    <Link
                      key={l.to}
                      to={l.to}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition ${
                        active
                          ? "bg-gradient-to-r from-gold-50 to-gold-100/50 text-gold-700"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <l.Icon className="h-4 w-4" /> {l.label}
                    </Link>
                  );
                })}
                <button
                  onClick={() => {
                    logout();
                    nav("/");
                  }}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 transition mt-2"
                >
                  <LogOut className="h-4 w-4" /> Logout
                </button>
              </nav>
            </aside>
            {/* Main */}
            <main className="page-enter">
              <Outlet />
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============ ADMIN LAYOUT ============ */
export function AdminLayout() {
  const { user, logout } = useApp();
  const nav = useNavigate();
  const loc = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!user || user.role !== "admin") {
      nav("/login");
    }
  }, [user, nav]);

  if (!user || user.role !== "admin") return null;

  const links = [
    { to: "/admin", label: "Dashboard", Icon: BarChart3, exact: true },
    { to: "/admin/users", label: "Users", Icon: UsersIcon },
    { to: "/admin/courses", label: "Courses", Icon: BookOpen },
    { to: "/admin/orders", label: "Orders", Icon: ShoppingBag },
    { to: "/admin/payments", label: "Payments", Icon: CreditCard },
    { to: "/admin/coupons", label: "Coupons", Icon: Tag },
  ];

  const Sidebar = ({ close }: { close?: () => void }) => (
    <>
      <Link to="/" className="flex items-center gap-2 px-5 py-5 border-b border-slate-800">
        <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-gold-500 to-gold-700 grid place-items-center">
          <TrendingUp className="h-4 w-4 text-white" strokeWidth={2.5} />
        </div>
        <div>
          <div className="text-white font-bold" style={{ fontFamily: "var(--font-serif)" }}>BT-FXCourse</div>
          <div className="text-[0.65rem] text-slate-400 tracking-wider uppercase">Admin Panel</div>
        </div>
      </Link>
      <nav className="flex flex-col gap-1 p-3 flex-1">
        {links.map((l) => {
          const active = l.exact ? loc.pathname === l.to : loc.pathname.startsWith(l.to);
          return (
            <Link
              key={l.to}
              to={l.to}
              onClick={close}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition ${
                active
                  ? "bg-gradient-to-r from-gold-600 to-gold-700 text-white shadow-lg shadow-gold-600/20"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <l.Icon className="h-4 w-4" /> {l.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-3 border-t border-slate-800">
        <Link to="/" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-300 hover:bg-slate-800 hover:text-white mb-1">
          <Home className="h-4 w-4" /> Back to site
        </Link>
        <button
          onClick={() => {
            logout();
            nav("/");
          }}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold text-red-400 hover:bg-red-500/10"
        >
          <LogOut className="h-4 w-4" /> Logout
        </button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Mobile topbar */}
      <div className="lg:hidden fixed top-0 inset-x-0 z-40 bg-ink-900 border-b border-slate-800 h-16 flex items-center justify-between px-5">
        <span className="text-white font-bold" style={{ fontFamily: "var(--font-serif)" }}>Admin</span>
        <button onClick={() => setOpen(true)} className="h-10 w-10 grid place-items-center rounded-lg bg-slate-800 text-white">
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {/* Sidebar */}
      <aside className="hidden lg:flex fixed left-0 top-0 bottom-0 w-64 bg-ink-900 flex-col">
        <Sidebar />
      </aside>

      {/* Mobile drawer */}
      {open && (
        <>
          <div className="lg:hidden fixed inset-0 z-50 bg-black/50 animate-fade-in" onClick={() => setOpen(false)} />
          <aside className="lg:hidden fixed left-0 top-0 bottom-0 w-64 bg-ink-900 flex flex-col z-50 animate-slide-in">
            <Sidebar close={() => setOpen(false)} />
          </aside>
        </>
      )}

      {/* Main */}
      <div className="lg:ml-64 pt-20 lg:pt-6 px-4 lg:px-8 pb-8">
        <div className="page-enter">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

/* ============ PROTECTED ROUTE ============ */
export function Protected({ children, role }: { children: ReactNode; role?: "admin" }) {
  const { user } = useApp();
  const nav = useNavigate();
  const loc = useLocation();

  useEffect(() => {
    if (!user) {
      nav("/login", { state: { from: loc.pathname }, replace: true });
    } else if (role && user.role !== role) {
      nav("/", { replace: true });
    }
  }, [user, role, nav, loc.pathname]);

  if (!user) return null;
  if (role && user.role !== role) return null;
  return <>{children}</>;
}
