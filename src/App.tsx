import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import {
  PublicLayout,
  AuthLayout,
  DashboardLayout,
  AdminLayout,
  Protected,
} from "./components/Layouts";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import CourseDetail from "./pages/CourseDetail";
import { Login, Register } from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import CoursePlayer from "./pages/CoursePlayer";
import Checkout from "./pages/Checkout";
import {
  AdminDashboard,
  AdminUsers,
  AdminCourses,
  AdminOrders,
  AdminPayments,
  AdminCoupons,
} from "./pages/admin";

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:slug" element={<CourseDetail />} />
          </Route>

          {/* Auth routes */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          {/* User dashboard */}
          <Route
            element={
              <Protected>
                <DashboardLayout />
              </Protected>
            }
          >
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/dashboard/courses" element={<Dashboard />} />
            <Route path="/dashboard/orders" element={<Dashboard />} />
            <Route path="/dashboard/profile" element={<Dashboard />} />
          </Route>

          {/* Course player (authenticated) */}
          <Route
            path="/learn/:slug"
            element={
              <Protected>
                <CoursePlayer />
              </Protected>
            }
          />

          {/* Checkout (authenticated) */}
          <Route
            path="/checkout/:slug"
            element={
              <Protected>
                <Checkout />
              </Protected>
            }
          />

          {/* Admin routes */}
          <Route
            element={
              <Protected role="admin">
                <AdminLayout />
              </Protected>
            }
          >
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<AdminUsers />} />
            <Route path="/admin/courses" element={<AdminCourses />} />
            <Route path="/admin/orders" element={<AdminOrders />} />
            <Route path="/admin/payments" element={<AdminPayments />} />
            <Route path="/admin/coupons" element={<AdminCoupons />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
