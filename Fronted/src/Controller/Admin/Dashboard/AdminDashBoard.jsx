import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import { getAdminDashboardAdminThunks } from "../../../Store/Admin/Dashboard/AdminDashBoardApi";

import {
  Users,
  Wrench,
  CalendarCheck,
  Clock,
  CheckCircle,
  XCircle,
  ArrowUpRight,
  TrendingUp,
  Activity,
  ClipboardList,
  Menu,
  X,
  Bell,
  LayoutDashboard,
  Settings,
  ChevronRight,
  ShieldCheck,
  Home,
  BarChart3,
  RefreshCw,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  LabelList,
} from "recharts";

// ================= COLORS =================

const chartColors = [
  "#F59E0B",
  "#3B82F6",
  "#8B5CF6",
  "#10B981",
  "#EF4444",
  "#64748B",
];

const statusColors = {
  pending: "bg-orange-50 text-orange-600",
  accepted: "bg-blue-50 text-blue-600",
  "in-progress": "bg-purple-50 text-purple-600",
  completed: "bg-green-50 text-green-600",
  cancelled: "bg-red-50 text-red-600",
  rejected: "bg-gray-100 text-gray-600",
};

// ================= TREND CHART =================

const BookingTrendChart = ({
  title,
  subtitle,
  data = [],
  labelKey,
  icon: Icon,
  color,
}) => {
  const total = data.reduce((sum, item) => sum + Number(item.bookings || 0), 0);

  const hasData = data.some((item) => Number(item.bookings || 0) > 0);
 

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 hover:shadow-md transition">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-bold text-slate-800">{title}</h3>
          <p className="text-xs text-slate-400 mt-1">{subtitle}</p>
        </div>

        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}
        >
          <Icon size={20} />
        </div>
      </div>

      <div className="flex items-center justify-between bg-slate-50 rounded-xl px-4 py-3 mb-3">
        <div>
          <p className="text-xs text-slate-500">Total Bookings</p>
          <p className="text-xs text-slate-400 mt-0.5">
            {title === "Monthly Bookings"
              ? "Current year"
              : "All available years"}
          </p>
        </div>

        <h3 className="text-xl font-extrabold text-purple-700">
          {total.toLocaleString("en-IN")}
        </h3>
      </div>

      <div className="h-44">
        {hasData ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 20, right: 10, left: -20, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#EEF0F5"
              />

              <XAxis
                dataKey={labelKey}
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#64748B", fontSize: 11 }}
              />

              <YAxis
                allowDecimals={false}
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#94A3B8", fontSize: 10 }}
              />

              <Tooltip
                formatter={(value) => [`${value} Bookings`, "Total"]}
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid #E9EAF2",
                  fontSize: "12px",
                  boxShadow: "0 5px 20px rgba(0,0,0,0.06)",
                }}
              />

              <Bar
                dataKey="bookings"
                fill={color.includes("blue") ? "#3B82F6" : "#8B5CF6"}
                radius={[6, 6, 0, 0]}
                barSize={26}
              >
                <LabelList
                  dataKey="bookings"
                  position="top"
                  fill="#475569"
                  fontSize={11}
                  fontWeight={600}
                  formatter={(value) => (value > 0 ? value : "")}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-slate-400">
            <BarChart3 size={30} className="mb-2 opacity-40" />
            <p className="text-sm">No booking data available</p>
          </div>
        )}
      </div>
    </div>
  );
};

// ================= MAIN DASHBOARD =================

export const AdminDashBoard = () => {
  const dispatch = useDispatch();

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const { dashboard, dashboardLoading, error } = useSelector(
    (state) => state.AdminDashBoardReducer,
  );

  const { user } = useSelector((state) => state.userReducer);
  const navigate=useNavigate()

  useEffect(() => {
    dispatch(getAdminDashboardAdminThunks());
  }, [dispatch]);

  const stats = dashboard?.statistics || {};
  const monthlyData = dashboard?.monthlyBookings || [];
  const yearlyData = dashboard?.yearlyBookings || [];
  const recentBookings = dashboard?.recentBookings || [];

  const adminName = user?.name || "Admin";
  const adminInitial = adminName.charAt(0).toUpperCase();

  // ================= STATISTICS =================

  const cards = [
    {
      title: "Total Users",
      value: stats.totalUsers || 0,
      icon: Users,
      color: "bg-blue-50 text-blue-600",
      link: "/admin/users",
      description: "Registered customers",
    },
    {
      title: "Total Mechanics",
      value: stats.totalMechanics || 0,
      icon: Wrench,
      color: "bg-purple-50 text-purple-600",
      link: "/admin/mechanics",
      description: "Service providers",
    },
    {
      title: "Total Bookings",
      value: stats.totalBookings || 0,
      icon: CalendarCheck,
      color: "bg-pink-50 text-pink-600",
      link: "/admin/bookings",
      description: "All service bookings",
    },
    {
      title: "Pending Bookings",
      value: stats.pendingBookings || 0,
      icon: Clock,
      color: "bg-orange-50 text-orange-600",
      link: "/admin/bookings?status=pending",
      description: "Waiting for action",
    },
  ];

  // ================= STATUS CARDS =================

  const statusCards = [
    {
      title: "Completed",
      value: stats.completedBookings || 0,
      icon: CheckCircle,
      color: "bg-green-50 text-green-600",
      border: "border-green-100",
    },
    {
      title: "In Progress",
      value: stats.inProgressBookings || 0,
      icon: Activity,
      color: "bg-purple-50 text-purple-600",
      border: "border-purple-100",
    },
    {
      title: "Cancelled",
      value: stats.cancelledBookings || 0,
      icon: XCircle,
      color: "bg-red-50 text-red-600",
      border: "border-red-100",
    },
  ];

  // ================= BOOKING STATUS =================

  const bookingData = [
    { name: "Pending", value: stats.pendingBookings || 0 },
    { name: "Accepted", value: stats.acceptedBookings || 0 },
    { name: "In Progress", value: stats.inProgressBookings || 0 },
    { name: "Completed", value: stats.completedBookings || 0 },
    { name: "Cancelled", value: stats.cancelledBookings || 0 },
    { name: "Rejected", value: stats.rejectedBookings || 0 },
  ];

  const totalBookings = bookingData.reduce((sum, item) => sum + item.value, 0);

  // ================= SIDEBAR LINKS =================

  const sidebarLinks = [
    {
      title: "Dashboard",
      icon: LayoutDashboard,
      link: "/admin/dashboard",
    },
    {
      title: "Manage Mechanics",
      icon: Wrench,
      link: "/admin/mechanics",
    },
    {
      title: "All Bookings",
      icon: ClipboardList,
      link: "/admin/bookings",
    },
  ];

  // ================= LOADING =================

  if (dashboardLoading && !dashboard) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="w-11 h-11 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="mt-4 text-slate-500 font-medium">
            Loading Dashboard...
          </p>
        </div>
      </div>
    );
  }

  // ================= ERROR =================

  if (error && !dashboard) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <div className="bg-white p-8 rounded-2xl shadow-sm border text-center max-w-sm w-full">
          <XCircle size={42} className="text-red-500 mx-auto mb-3" />
          <p className="text-red-500 font-medium">{error}</p>

          <button
            onClick={() => dispatch(getAdminDashboardAdminThunks())}
            className="mt-5 px-6 py-2.5 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  // ================= UI =================

  return (
    <div className="min-h-screen bg-[#F7F8FC]">
      {/* ================= NAVBAR ================= */}

      <nav className="sticky top-0 z-40 bg-white border-b border-slate-100 shadow-sm">
        <div className="max-w-[1400px] mx-auto px-5 md:px-8 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-500 rounded-xl flex items-center justify-center shadow-md shadow-purple-200">
              <Wrench className="text-white" size={21} />
            </div>

            <div >
              <h1 className="text-xl font-extrabold text-slate-800">
                Fix<span className="text-purple-600">Near</span>
              </h1>
              <p className="text-[10px] text-slate-400 font-semibold tracking-[2px] uppercase">
                Admin Panel
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-3 md:gap-5">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-bold text-slate-800">{adminName}</p>
              <p className="text-xs text-slate-400">Administrator</p>
            </div>

            <div className="hidden sm:flex w-9 h-9 rounded-full bg-purple-100 text-purple-700 items-center justify-center font-bold">
              {adminInitial}
            </div>

            <div className="w-px h-8 bg-slate-200 hidden sm:block" />

            <button
              type="button"
              className="relative w-10 h-10 flex items-center justify-center rounded-xl hover:bg-purple-50 text-slate-600 transition"
              aria-label="Notifications"
            >
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>

            <button
              type="button"
              onClick={() => setIsSidebarOpen(true)}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-purple-600 text-white hover:bg-purple-700 transition shadow-md shadow-purple-200"
              aria-label="Open menu"
            >
              <Menu size={21} />
            </button>
          </div>
        </div>
      </nav>

      {/* ================= OVERLAY ================= */}

      <div
        onClick={() => setIsSidebarOpen(false)}
        className={`fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-[2px] transition-opacity duration-300 ${
          isSidebarOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
      />

      {/* ================= SIDEBAR ================= */}

      <aside
        className={`fixed top-0 right-0 z-[60] h-full w-[290px] sm:w-[340px] bg-white shadow-2xl transition-transform duration-300 ${
          isSidebarOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 bg-gradient-to-br from-purple-700 to-indigo-600 text-white">
          <div className="flex items-center justify-between mb-7">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                <ShieldCheck size={23} />
              </div>

              <div>
                <h2 className="font-bold text-lg">FixNear</h2>
                <p className="text-purple-200 text-xs">Admin Dashboard</p>
              </div>
            </div>

            <button
              onClick={() => setIsSidebarOpen(false)}
              className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center"
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>

          <div className="flex items-center gap-3 bg-white/10 rounded-xl p-3">
            <div className="w-10 h-10 rounded-full bg-white text-purple-700 flex items-center justify-center font-bold text-lg">
              {adminInitial}
            </div>

            <div className="min-w-0">
              <p className="font-semibold truncate">{adminName}</p>
              <p className="text-xs text-purple-200">Administrator</p>
            </div>
          </div>
        </div>

        <div className="p-5">
          <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-4 px-2">
            Main Menu
          </p>

          <div className="space-y-2">
            {sidebarLinks.map((item, index) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.title}
                  to={item.link}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`flex items-center justify-between p-3.5 rounded-xl transition ${
                    index === 0
                      ? "bg-purple-50 text-purple-700"
                      : "text-slate-600 hover:bg-slate-50 hover:text-purple-700"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon size={19} />
                    <span className="font-semibold text-sm">{item.title}</span>
                  </div>

                  <ChevronRight size={17} className="opacity-50" />
                </Link>
              );
            })}
          </div>

          <div className="border-t border-slate-100 my-6" />

          <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-4 px-2">
            Other
          </p>

          <Link
            to="/"
            onClick={() => setIsSidebarOpen(false)}
            className="flex items-center gap-3 p-3.5 rounded-xl text-slate-600 hover:bg-slate-50 hover:text-purple-700 transition"
          >
            <Home size={19} />
            <span className="font-semibold text-sm">Visit Website</span>
          </Link>

          <button
            type="button"
            onClick={() => setIsSidebarOpen(false)}
            className="w-full flex items-center gap-3 p-3.5 rounded-xl text-slate-600 hover:bg-slate-50 hover:text-purple-700 transition"
          >
            <Settings size={19} />
            <span className="font-semibold text-sm">Settings</span>
          </button>

          <div className="mt-7 bg-purple-50 rounded-xl p-4">
            <div className="flex items-center gap-2 text-purple-700 mb-2">
              <ShieldCheck size={18} />
              <p className="text-sm font-bold">Admin Access</p>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              Manage customers, mechanics and service bookings from one place.
            </p>
          </div>
        </div>
      </aside>

      {/* ================= MAIN ================= */}

      <main className="max-w-[1400px] mx-auto px-5 md:px-8 py-7">
        {/* ================= PAGE HEADER ================= */}

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-7">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
              <LayoutDashboard size={14} />
              <span>Admin</span>
              <ChevronRight size={13} />
              <span className="text-purple-600 font-semibold">Dashboard</span>
            </div>

            <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800">
              Dashboard Overview
            </h1>

            <p className="text-slate-500 text-sm mt-2">
              Welcome back, {adminName}! Here's what's happening with FixNear.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => dispatch(getAdminDashboardAdminThunks())}
              disabled={dashboardLoading}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 text-sm font-semibold hover:bg-purple-50 transition disabled:opacity-50"
            >
              <RefreshCw
                size={16}
                className={dashboardLoading ? "animate-spin" : ""}
              />
              Refresh
            </button>

            <Link
              to="/admin/bookings"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 text-white text-sm font-semibold hover:bg-purple-700 transition shadow-md shadow-purple-100"
            >
              <ClipboardList size={17} />
              View All Bookings
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        {/* ================= MAIN STATISTICS ================= */}

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-5">
          {cards.map((card) => {
            const Icon = card.icon;

            return (
              <Link
                to={card.link}
                key={card.title}
                className="group bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center ${card.color}`}
                  >
                    <Icon size={22} />
                  </div>

                  <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-purple-50 group-hover:text-purple-600">
                    <ArrowUpRight size={17} />
                  </div>
                </div>

                <p className="text-sm text-slate-500 mt-4 font-medium">
                  {card.title}
                </p>

                <h2 className="text-3xl font-extrabold text-slate-800 mt-1">
                  {Number(card.value).toLocaleString("en-IN")}
                </h2>

                <p className="text-xs text-slate-400 mt-1.5">
                  {card.description}
                </p>
              </Link>
            );
          })}
        </div>

        {/* ================= SECONDARY STATISTICS ================= */}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-7">
          {statusCards.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                to="/admin/bookings"
                key={item.title}
                className={`bg-white rounded-2xl p-4 border ${item.border} shadow-sm hover:shadow-md transition flex items-center gap-4`}
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center ${item.color}`}
                >
                  <Icon size={22} />
                </div>

                <div>
                  <p className="text-sm text-slate-500">{item.title}</p>

                  <h3 className="text-2xl font-extrabold text-slate-800 mt-0.5">
                    {item.value}
                  </h3>
                </div>

                <ArrowUpRight className="ml-auto text-slate-300" size={19} />
              </Link>
            );
          })}
        </div>

        {/* ================= ANALYTICS ================= */}

        <section className="mb-7">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-extrabold text-slate-800">
                Booking Analytics
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Monthly and yearly booking performance
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
            <BookingTrendChart
              title="Monthly Bookings"
              subtitle="Bookings received in each month"
              data={monthlyData}
              labelKey="month"
              icon={TrendingUp}
              color="bg-purple-50 text-purple-600"
            />

            <BookingTrendChart
              title="Yearly Bookings"
              subtitle="Total bookings received in each year"
              data={yearlyData}
              labelKey="year"
              icon={BarChart3}
              color="bg-blue-50 text-blue-600"
            />
          </div>
        </section>

        {/* ================= BOOKING STATUS ================= */}

        <section className="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-slate-100 mb-7">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Booking Status
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Distribution of all bookings
              </p>
            </div>

            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Activity size={21} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
            <div className="h-64">
              {totalBookings > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={bookingData.filter((item) => item.value > 0)}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={65}
                      outerRadius={95}
                      paddingAngle={4}
                      stroke="none"
                      labelLine={false}
                      label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                    >
                      {bookingData
                        .filter((item) => item.value > 0)
                        .map((item) => (
                          <Cell
                            key={item.name}
                            fill={chartColors[bookingData.indexOf(item)]}
                          />
                        ))}
                    </Pie>

                    <Tooltip
                      formatter={(value, name) => [`${value} Bookings`, name]}
                    />

                    <text
                      x="50%"
                      y="47%"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill="#94A3B8"
                      fontSize="11"
                    >
                      Total Bookings
                    </text>

                    <text
                      x="50%"
                      y="57%"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill="#1E293B"
                      fontSize="23"
                      fontWeight="bold"
                    >
                      {totalBookings}
                    </text>
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-slate-400">
                  <Activity size={35} className="mb-2 opacity-40" />
                  <p className="text-sm">No booking data available</p>
                </div>
              )}
            </div>

            <div className="space-y-3">
              {bookingData.map((item, index) => {
                const percentage = totalBookings
                  ? ((item.value / totalBookings) * 100).toFixed(1)
                  : "0.0";

                return (
                  <div key={item.name} className="bg-slate-50 rounded-xl p-3">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: chartColors[index] }}
                        />

                        <span className="text-sm font-semibold text-slate-600">
                          {item.name}
                        </span>
                      </div>

                      <div className="text-right">
                        <span className="text-sm font-bold text-slate-800">
                          {item.value}
                        </span>

                        <span className="text-xs text-slate-400 ml-2">
                          ({percentage}%)
                        </span>
                      </div>
                    </div>

                    <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${percentage}%`,
                          backgroundColor: chartColors[index],
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= RECENT BOOKINGS ================= */}

        <section className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-5 md:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Recent Bookings
              </h2>

              <p className="text-sm text-slate-400 mt-1">
                Latest customer booking activity
              </p>
            </div>

            <Link
              to="/admin/bookings"
              className="flex items-center gap-1 text-purple-600 font-semibold text-sm hover:gap-2 transition-all"
            >
              View All
              <ChevronRight size={17} />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left">
              <thead className="bg-slate-50">
                <tr className="text-slate-500 text-xs uppercase tracking-wider">
                  <th className="px-5 py-3.5 font-semibold">Customer</th>
                  <th className="px-5 py-3.5 font-semibold">Service</th>
                  <th className="px-5 py-3.5 font-semibold">Price</th>
                  <th className="px-5 py-3.5 font-semibold">Status</th>
                  <th className="px-5 py-3.5 font-semibold">Action</th>
                </tr>
              </thead>

              <tbody>
                {recentBookings.map((booking) => {
                  const bookingStatus = booking.status || "pending";

                  return (
                    <tr
                      key={booking._id}
                      className="border-b border-slate-50 hover:bg-purple-50/30 transition"
                    >
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
                            {(booking.user?.name || "U")
                              .charAt(0)
                              .toUpperCase()}
                          </div>

                          <span className="font-semibold text-sm text-slate-700">
                            {booking.user?.name || "Unknown"}
                          </span>
                        </div>
                      </td>

                      <td className="px-5 py-3.5 text-slate-600 text-sm">
                        {booking.service || "Not available"}
                      </td>

                      <td className="px-5 py-3.5 font-semibold text-slate-700 text-sm">
                        ₹{booking.finalPrice ?? booking.mechanicPrice ?? 0}
                      </td>

                      <td className="px-5 py-3.5">
                        <span
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold capitalize ${
                            statusColors[bookingStatus] ||
                            "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {bookingStatus.replace("-", " ")}
                        </span>
                      </td>

                      <td className="px-5 py-3.5">
                        <Link
                          to={`/admin/booking/${booking._id}`}
                          className="inline-flex items-center gap-1 text-purple-600 font-semibold text-sm hover:text-purple-800"
                        >
                          Details
                          <ArrowUpRight size={15} />
                        </Link>
                      </td>
                    </tr>
                  );
                })}

                {recentBookings.length === 0 && (
                  <tr>
                    <td
                      colSpan="5"
                      className="text-center py-10 text-slate-400"
                    >
                      <CalendarCheck
                        size={34}
                        className="mx-auto mb-3 opacity-40"
                      />
                      No recent bookings found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* ================= FOOTER ================= */}

        <div className="text-center py-6 text-xs text-slate-400">
          © {new Date().getFullYear()} FixNear Admin Panel. All rights reserved.
        </div>
      </main>
    </div>
  );
};
