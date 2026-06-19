import { useState } from "react";
import {
  Users as UsersIcon,
  BookOpen,
  ShoppingBag,
  DollarSign,
  TrendingUp,
  Search,
  Plus,
  Edit3,
  Trash2,
  Eye,
  EyeOff,
  Ban,
  Check,
  X,
  CreditCard,
  Tag,
  Filter,
  Download,
  Star,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  adminApi,
  usersApi,
  coursesApi,
  ordersApi,
  paymentsApi,
  couponsApi,
} from "../../lib/store";
import { useApp } from "../../context/AppContext";
import type { User, Course, Order, Coupon } from "../../types";

/* ====================== DASHBOARD ====================== */
export function AdminDashboard() {
  const stats = adminApi.stats();
  const sales = adminApi.salesReport();
  const topCourses = adminApi.courseReport().slice(0, 5);

  const statCards = [
    { label: "Total Revenue", value: `$${stats.revenue.toFixed(2)}`, icon: DollarSign, color: "from-gold-500 to-gold-700", trend: "+12.5%" },
    { label: "Total Users", value: stats.totalUsers, icon: UsersIcon, color: "from-blue-500 to-blue-700", trend: "+8.2%" },
    { label: "Total Courses", value: stats.totalCourses, icon: BookOpen, color: "from-emerald-500 to-emerald-700", trend: "+2" },
    { label: "Total Orders", value: stats.totalOrders, icon: ShoppingBag, color: "from-purple-500 to-purple-700", trend: "+18.3%" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-ink-900" style={{ fontFamily: "var(--font-serif)" }}>
          Dashboard Overview
        </h1>
        <p className="text-slate-600 text-sm">Welcome back! Here's what's happening today.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((s) => (
          <div key={s.label} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
            <div className="flex items-start justify-between mb-3">
              <div className={`h-11 w-11 rounded-xl bg-gradient-to-br ${s.color} grid place-items-center shadow-lg`}>
                <s.icon className="h-5 w-5 text-white" />
              </div>
              <div className="flex items-center gap-1 text-xs font-semibold text-emerald-700">
                <TrendingUp className="h-3 w-3" /> {s.trend}
              </div>
            </div>
            <div className="text-2xl lg:text-3xl font-bold text-ink-900">{s.value}</div>
            <div className="text-xs text-slate-500 font-medium mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-bold text-ink-900">Revenue Trend</h2>
              <p className="text-xs text-slate-500">Last 14 days</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={sales}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="date" tick={{ fontSize: 11 }} stroke="#64748b" />
              <YAxis tick={{ fontSize: 11 }} stroke="#64748b" />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 12 }} />
              <Line type="monotone" dataKey="revenue" stroke="#b8860b" strokeWidth={3} dot={{ fill: "#b8860b", r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
          <h2 className="font-bold text-ink-900 mb-4">Top Courses</h2>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={topCourses} dataKey="students" nameKey="title" cx="50%" cy="50%" outerRadius={90} innerRadius={50} paddingAngle={2}>
                {topCourses.map((_, i) => (
                  <Cell key={i} fill={["#b8860b", "#d4a017", "#e6b422", "#8f6808", "#664b06"][i % 5]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
        <h2 className="font-bold text-ink-900 mb-4">Recent Orders</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="text-xs uppercase tracking-wider text-slate-500 border-b border-slate-100">
              <tr>
                <th className="text-left py-3 px-2 font-semibold">Order ID</th>
                <th className="text-left py-3 px-2 font-semibold">User</th>
                <th className="text-left py-3 px-2 font-semibold">Amount</th>
                <th className="text-left py-3 px-2 font-semibold">Status</th>
                <th className="text-left py-3 px-2 font-semibold">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {stats.recentOrders.map((o) => {
                const user = usersApi.list().find((u) => u.id === o.userId);
                return (
                  <tr key={o.id} className="hover:bg-slate-50/50 text-sm">
                    <td className="py-3 px-2 font-mono text-xs">{o.id}</td>
                    <td className="py-3 px-2 text-slate-700">{user?.name || "—"}</td>
                    <td className="py-3 px-2 font-semibold text-ink-900">${o.finalAmount}</td>
                    <td className="py-3 px-2"><OrderStatus status={o.status} /></td>
                    <td className="py-3 px-2 text-slate-500">{new Date(o.createdAt).toLocaleDateString()}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function OrderStatus({ status }: { status: Order["status"] }) {
  const styles: Record<string, string> = {
    completed: "bg-emerald-100 text-emerald-700",
    pending: "bg-amber-100 text-amber-700",
    failed: "bg-red-100 text-red-700",
    refunded: "bg-slate-100 text-slate-700",
  };
  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold uppercase ${styles[status]}`}>
      {status}
    </span>
  );
}

/* ====================== USERS ====================== */
export function AdminUsers() {
  const [users, setUsers] = useState<User[]>(usersApi.list());
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<User | null>(null);
  const { toast } = useApp();

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  const reload = () => setUsers(usersApi.list());

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-ink-900" style={{ fontFamily: "var(--font-serif)" }}>
            Users Management
          </h1>
          <p className="text-slate-600 text-sm">Manage all users on the platform.</p>
        </div>
        <div className="relative max-w-sm w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search users..."
            className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-gold-500/30 focus:border-gold-500 text-sm"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="text-left px-5 py-3 font-semibold">User</th>
                <th className="text-left px-5 py-3 font-semibold">Email</th>
                <th className="text-left px-5 py-3 font-semibold">Role</th>
                <th className="text-left px-5 py-3 font-semibold">Status</th>
                <th className="text-left px-5 py-3 font-semibold">Joined</th>
                <th className="text-right px-5 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50/50 text-sm">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <img src={u.avatar || `https://i.pravatar.cc/40?u=${u.id}`} className="h-9 w-9 rounded-full object-cover" alt="" />
                      <div>
                        <div className="font-semibold text-ink-900">{u.name}</div>
                        <div className="text-xs text-slate-500">@{u.username}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-slate-700">{u.email}</td>
                  <td className="px-5 py-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold uppercase ${u.role === "admin" ? "bg-gold-100 text-gold-700" : "bg-slate-100 text-slate-700"}`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    {u.isBlocked ? (
                      <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700 uppercase">Blocked</span>
                    ) : (
                      <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700 uppercase">Active</span>
                    )}
                  </td>
                  <td className="px-5 py-3 text-slate-500 text-xs">{new Date(u.createdAt).toLocaleDateString()}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => setEditing(u)} className="h-8 w-8 grid place-items-center rounded-lg hover:bg-gold-50 text-slate-600 hover:text-gold-700" title="Edit">
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => {
                          usersApi.toggleBlock(u.id);
                          reload();
                          toast(u.isBlocked ? "User unblocked" : "User blocked");
                        }}
                        className="h-8 w-8 grid place-items-center rounded-lg hover:bg-amber-50 text-slate-600 hover:text-amber-700"
                        title={u.isBlocked ? "Unblock" : "Block"}
                      >
                        {u.isBlocked ? <Check className="h-4 w-4" /> : <Ban className="h-4 w-4" />}
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Delete user ${u.name}?`)) {
                            usersApi.remove(u.id);
                            reload();
                            toast("User deleted");
                          }
                        }}
                        className="h-8 w-8 grid place-items-center rounded-lg hover:bg-red-50 text-slate-600 hover:text-red-700"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {editing && (
        <EditUserModal
          user={editing}
          onClose={() => setEditing(null)}
          onSave={(patch) => {
            usersApi.update(editing.id, patch);
            reload();
            setEditing(null);
            toast("User updated");
          }}
        />
      )}
    </div>
  );
}

function EditUserModal({ user, onClose, onSave }: { user: User; onClose: () => void; onSave: (p: Partial<User>) => void }) {
  const [form, setForm] = useState({ name: user.name, email: user.email, role: user.role });
  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4 bg-ink-900/50 backdrop-blur-sm animate-fade-in" onClick={onClose}>
      <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl animate-pop-in" onClick={(e) => e.stopPropagation()}>
        <h3 className="text-xl font-bold text-ink-900 mb-4" style={{ fontFamily: "var(--font-serif)" }}>Edit User</h3>
        <div className="space-y-3">
          <div>
            <label className="text-sm font-semibold mb-1 block">Name</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/30" />
          </div>
          <div>
            <label className="text-sm font-semibold mb-1 block">Email</label>
            <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/30" />
          </div>
          <div>
            <label className="text-sm font-semibold mb-1 block">Role</label>
            <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as "user" | "admin" })} className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/30">
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>
        </div>
        <div className="flex gap-3 mt-5">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-semibold">Cancel</button>
          <button onClick={() => onSave(form)} className="flex-1 py-2.5 rounded-xl bg-gradient-to-br from-gold-600 to-gold-700 text-white font-semibold">Save</button>
        </div>
      </div>
    </div>
  );
}

/* ====================== COURSES ====================== */
export function AdminCourses() {
  const [courses, setCourses] = useState<Course[]>(coursesApi.list());
  const [editing, setEditing] = useState<Course | null>(null);
  const [creating, setCreating] = useState(false);
  const { toast } = useApp();
  const reload = () => setCourses(coursesApi.list());

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-ink-900" style={{ fontFamily: "var(--font-serif)" }}>
            Courses Management
          </h1>
          <p className="text-slate-600 text-sm">Create, edit, and manage all courses.</p>
        </div>
        <button
          onClick={() => setCreating(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-br from-gold-600 to-gold-700 text-white font-semibold shadow-lg shadow-gold-600/20 hover:-translate-y-0.5 transition"
        >
          <Plus className="h-4 w-4" /> New Course
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {courses.map((c) => (
          <div key={c.id} className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
            <div className="relative h-40">
              <img src={c.image} alt={c.title} className="w-full h-full object-cover" />
              <div className="absolute top-3 right-3 flex gap-1.5">
                {c.isPublished ? (
                  <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-semibold uppercase flex items-center gap-1">
                    <Eye className="h-3 w-3" /> Published
                  </span>
                ) : (
                  <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold uppercase flex items-center gap-1">
                    <EyeOff className="h-3 w-3" /> Draft
                  </span>
                )}
              </div>
            </div>
            <div className="p-4">
              <div className="text-xs font-bold text-gold-700 uppercase tracking-wide mb-1">{c.level} · {c.category}</div>
              <h3 className="font-bold text-ink-900 mb-1 truncate">{c.title}</h3>
              <div className="flex items-center gap-3 text-xs text-slate-500 mb-3">
                <span className="flex items-center gap-1"><UsersIcon className="h-3 w-3" /> {c.students}</span>
                <span className="flex items-center gap-1"><Star className="h-3 w-3 fill-gold-500 text-gold-500" /> {c.rating}</span>
                <span className="font-bold text-ink-900">${c.discountPrice ?? c.price}</span>
              </div>
              <div className="flex gap-1.5">
                <button onClick={() => setEditing(c)} className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700">
                  <Edit3 className="h-3 w-3" /> Edit
                </button>
                <button
                  onClick={() => {
                    coursesApi.togglePublish(c.id);
                    reload();
                    toast(c.isPublished ? "Unpublished" : "Published");
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 rounded-lg bg-ink-900 hover:bg-ink-800 text-xs font-semibold text-white"
                >
                  {c.isPublished ? <><EyeOff className="h-3 w-3" /> Unpublish</> : <><Eye className="h-3 w-3" /> Publish</>}
                </button>
                <button
                  onClick={() => {
                    if (confirm(`Delete course "${c.title}"?`)) {
                      coursesApi.remove(c.id);
                      reload();
                      toast("Course deleted");
                    }
                  }}
                  className="inline-flex items-center justify-center h-8 w-8 rounded-lg bg-red-50 hover:bg-red-100 text-red-700"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {(editing || creating) && (
        <CourseFormModal
          course={editing}
          onClose={() => {
            setEditing(null);
            setCreating(false);
          }}
          onSave={(data) => {
            if (editing) {
              coursesApi.update(editing.id, data);
              toast("Course updated");
            } else {
              coursesApi.create(data);
              toast("Course created");
            }
            reload();
            setEditing(null);
            setCreating(false);
          }}
        />
      )}
    </div>
  );
}

function CourseFormModal({ course, onClose, onSave }: { course: Course | null; onClose: () => void; onSave: (p: Partial<Course>) => void }) {
  const [form, setForm] = useState({
    title: course?.title || "",
    description: course?.description || "",
    level: course?.level || "Beginner",
    category: course?.category || "Forex",
    price: course?.price || 49,
    discountPrice: course?.discountPrice || 10,
    image: course?.image || "",
  });
  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4 bg-ink-900/50 backdrop-blur-sm animate-fade-in" onClick={onClose}>
      <div className="bg-white rounded-3xl p-6 w-full max-w-lg shadow-2xl animate-pop-in max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <h3 className="text-xl font-bold text-ink-900 mb-4" style={{ fontFamily: "var(--font-serif)" }}>
          {course ? "Edit Course" : "Create Course"}
        </h3>
        <div className="space-y-3">
          <div>
            <label className="text-sm font-semibold mb-1 block">Title</label>
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/30" />
          </div>
          <div>
            <label className="text-sm font-semibold mb-1 block">Description</label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/30" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-semibold mb-1 block">Level</label>
              <select value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value as any })} className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm">
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
                <option>All Levels</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-semibold mb-1 block">Category</label>
              <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-semibold mb-1 block">Price ($)</label>
              <input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: +e.target.value })} className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm" />
            </div>
            <div>
              <label className="text-sm font-semibold mb-1 block">Discount ($)</label>
              <input type="number" value={form.discountPrice} onChange={(e) => setForm({ ...form, discountPrice: +e.target.value })} className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm" />
            </div>
          </div>
          <div>
            <label className="text-sm font-semibold mb-1 block">Image URL</label>
            <input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="https://..." className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm" />
          </div>
        </div>
        <div className="flex gap-3 mt-5">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-semibold">Cancel</button>
          <button onClick={() => onSave(form)} className="flex-1 py-2.5 rounded-xl bg-gradient-to-br from-gold-600 to-gold-700 text-white font-semibold">
            {course ? "Save" : "Create"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ====================== ORDERS ====================== */
export function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>(ordersApi.list());
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const { toast } = useApp();
  const reload = () => setOrders(ordersApi.list());

  const users = usersApi.list();
  const courses = coursesApi.list();

  const filtered = statusFilter === "all" ? orders : orders.filter((o) => o.status === statusFilter);

  const userName = (id: string) => users.find((u) => u.id === id)?.name || "—";
  const courseTitle = (id: string) => courses.find((c) => c.id === id)?.title || "—";

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-ink-900" style={{ fontFamily: "var(--font-serif)" }}>
            Orders Management
          </h1>
          <p className="text-slate-600 text-sm">View and manage all orders.</p>
        </div>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-slate-500" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/30"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
            <option value="failed">Failed</option>
            <option value="refunded">Refunded</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="text-left px-5 py-3 font-semibold">Order ID</th>
                <th className="text-left px-5 py-3 font-semibold">User</th>
                <th className="text-left px-5 py-3 font-semibold">Courses</th>
                <th className="text-left px-5 py-3 font-semibold">Amount</th>
                <th className="text-left px-5 py-3 font-semibold">Status</th>
                <th className="text-left px-5 py-3 font-semibold">Date</th>
                <th className="text-right px-5 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filtered.map((o) => (
                <tr key={o.id} className="hover:bg-slate-50/50">
                  <td className="px-5 py-3 font-mono text-xs">{o.id}</td>
                  <td className="px-5 py-3 text-slate-700">{userName(o.userId)}</td>
                  <td className="px-5 py-3 text-xs text-slate-600">
                    {o.courseIds.map((cid) => courseTitle(cid)).join(", ")}
                  </td>
                  <td className="px-5 py-3 font-semibold text-ink-900">${o.finalAmount}</td>
                  <td className="px-5 py-3"><OrderStatus status={o.status} /></td>
                  <td className="px-5 py-3 text-slate-500 text-xs">{new Date(o.createdAt).toLocaleDateString()}</td>
                  <td className="px-5 py-3">
                    <select
                      value={o.status}
                      onChange={(e) => {
                        ordersApi.updateStatus(o.id, e.target.value as Order["status"]);
                        reload();
                        toast("Status updated");
                      }}
                      className="px-2 py-1 rounded-lg bg-slate-100 text-xs font-semibold border-0 focus:outline-none focus:ring-2 focus:ring-gold-500/30"
                    >
                      <option value="pending">Pending</option>
                      <option value="completed">Completed</option>
                      <option value="failed">Failed</option>
                      <option value="refunded">Refunded</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ====================== PAYMENTS ====================== */
export function AdminPayments() {
  const payments = paymentsApi.list();
  const users = usersApi.list();
  const userName = (id: string) => users.find((u) => u.id === id)?.name || "—";

  const totalRevenue = payments.filter((p) => p.status === "success").reduce((s, p) => s + p.amount, 0);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-ink-900" style={{ fontFamily: "var(--font-serif)" }}>
            Payments Management
          </h1>
          <p className="text-slate-600 text-sm">View all transactions.</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-ink-900 text-white font-semibold text-sm">
          <Download className="h-4 w-4" /> Export CSV
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-gold-500 to-gold-700 grid place-items-center">
              <DollarSign className="h-5 w-5 text-white" />
            </div>
            <div className="text-xs text-slate-500 font-semibold uppercase">Total Revenue</div>
          </div>
          <div className="text-3xl font-bold text-ink-900">${totalRevenue.toFixed(2)}</div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 grid place-items-center">
              <Check className="h-5 w-5 text-white" />
            </div>
            <div className="text-xs text-slate-500 font-semibold uppercase">Successful</div>
          </div>
          <div className="text-3xl font-bold text-ink-900">
            {payments.filter((p) => p.status === "success").length}
          </div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-red-500 to-red-700 grid place-items-center">
              <X className="h-5 w-5 text-white" />
            </div>
            <div className="text-xs text-slate-500 font-semibold uppercase">Failed</div>
          </div>
          <div className="text-3xl font-bold text-ink-900">
            {payments.filter((p) => p.status === "failed").length}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="text-left px-5 py-3 font-semibold">Transaction ID</th>
                <th className="text-left px-5 py-3 font-semibold">User</th>
                <th className="text-left px-5 py-3 font-semibold">Amount</th>
                <th className="text-left px-5 py-3 font-semibold">Status</th>
                <th className="text-left px-5 py-3 font-semibold">Method</th>
                <th className="text-left px-5 py-3 font-semibold">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {payments.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/50">
                  <td className="px-5 py-3 font-mono text-xs">{p.id}</td>
                  <td className="px-5 py-3 text-slate-700">{userName(p.userId)}</td>
                  <td className="px-5 py-3 font-semibold text-ink-900">${p.amount}</td>
                  <td className="px-5 py-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold uppercase ${p.status === "success" ? "bg-emerald-100 text-emerald-700" : p.status === "failed" ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-700"}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-slate-600 flex items-center gap-1">
                    <CreditCard className="h-3.5 w-3.5" /> {p.paymentMethod}
                  </td>
                  <td className="px-5 py-3 text-slate-500 text-xs">{new Date(p.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ====================== COUPONS ====================== */
export function AdminCoupons() {
  const [coupons, setCoupons] = useState<Coupon[]>(couponsApi.list());
  const [creating, setCreating] = useState(false);
  const { toast } = useApp();
  const reload = () => setCoupons(couponsApi.list());

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-ink-900" style={{ fontFamily: "var(--font-serif)" }}>
            Coupons Management
          </h1>
          <p className="text-slate-600 text-sm">Create and manage discount codes.</p>
        </div>
        <button
          onClick={() => setCreating(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-br from-gold-600 to-gold-700 text-white font-semibold shadow-lg shadow-gold-600/20 hover:-translate-y-0.5 transition"
        >
          <Plus className="h-4 w-4" /> New Coupon
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {coupons.map((c) => {
          const expired = new Date(c.expiryDate) < new Date();
          return (
            <div key={c.id} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-gold-50 to-transparent rounded-bl-full opacity-50" />
              <div className="relative">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="font-mono font-bold text-ink-900 text-lg tracking-wide">{c.code}</div>
                    <div className="text-xs text-slate-500 uppercase font-semibold">
                      {c.discountType === "percentage" ? `${c.discountValue}% off` : `$${c.discountValue} off`}
                    </div>
                  </div>
                  <Tag className="h-6 w-6 text-gold-600" />
                </div>
                <div className="space-y-1.5 text-xs text-slate-600 mb-3">
                  <div className="flex justify-between"><span>Used:</span> <span className="font-semibold">{c.usedCount}/{c.usageLimit}</span></div>
                  <div className="flex justify-between"><span>Expires:</span> <span className="font-semibold">{new Date(c.expiryDate).toLocaleDateString()}</span></div>
                  <div className="flex justify-between"><span>Status:</span>
                    {expired ? (
                      <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-semibold">Expired</span>
                    ) : c.isActive ? (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-semibold">Active</span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full bg-red-100 text-red-700 font-semibold">Disabled</span>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      couponsApi.update(c.id, { isActive: !c.isActive });
                      reload();
                      toast(c.isActive ? "Disabled" : "Enabled");
                    }}
                    className="flex-1 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold"
                  >
                    {c.isActive ? "Disable" : "Enable"}
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`Delete coupon ${c.code}?`)) {
                        couponsApi.remove(c.id);
                        reload();
                        toast("Coupon deleted");
                      }
                    }}
                    className="h-8 w-8 grid place-items-center rounded-lg bg-red-50 hover:bg-red-100 text-red-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {creating && (
        <CouponFormModal
          onClose={() => setCreating(false)}
          onSave={(data) => {
            couponsApi.create(data);
            reload();
            setCreating(false);
            toast("Coupon created");
          }}
        />
      )}
    </div>
  );
}

function CouponFormModal({ onClose, onSave }: { onClose: () => void; onSave: (p: Partial<Coupon>) => void }) {
  const [form, setForm] = useState<Partial<Coupon>>({
    code: "",
    discountType: "percentage",
    discountValue: 10,
    minOrderAmount: 0,
    maxDiscountAmount: 50,
    usageLimit: 100,
    expiryDate: new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10),
  });
  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4 bg-ink-900/50 backdrop-blur-sm animate-fade-in" onClick={onClose}>
      <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl animate-pop-in" onClick={(e) => e.stopPropagation()}>
        <h3 className="text-xl font-bold text-ink-900 mb-4" style={{ fontFamily: "var(--font-serif)" }}>
          Create Coupon
        </h3>
        <div className="space-y-3">
          <div>
            <label className="text-sm font-semibold mb-1 block">Code</label>
            <input
              value={form.code}
              onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
              placeholder="SUMMER25"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-gold-500/30"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-semibold mb-1 block">Type</label>
              <select value={form.discountType} onChange={(e) => setForm({ ...form, discountType: e.target.value as any })} className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm">
                <option value="percentage">Percentage</option>
                <option value="fixed">Fixed Amount</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-semibold mb-1 block">Value</label>
              <input type="number" value={form.discountValue} onChange={(e) => setForm({ ...form, discountValue: +e.target.value })} className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-semibold mb-1 block">Usage Limit</label>
              <input type="number" value={form.usageLimit} onChange={(e) => setForm({ ...form, usageLimit: +e.target.value })} className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm" />
            </div>
            <div>
              <label className="text-sm font-semibold mb-1 block">Expiry Date</label>
              <input type="date" value={form.expiryDate?.slice(0, 10)} onChange={(e) => setForm({ ...form, expiryDate: new Date(e.target.value).toISOString() })} className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm" />
            </div>
          </div>
        </div>
        <div className="flex gap-3 mt-5">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-semibold">Cancel</button>
          <button onClick={() => onSave(form)} className="flex-1 py-2.5 rounded-xl bg-gradient-to-br from-gold-600 to-gold-700 text-white font-semibold">Create</button>
        </div>
      </div>
    </div>
  );
}
