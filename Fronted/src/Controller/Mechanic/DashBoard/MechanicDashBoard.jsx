import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from "../../../axiosInstance";

import {
  getMechanicDashboardStatusThunk,
  getMechanicBookingStatsThunk,
  getMechanicReviewStatsThunk,
  getRecentMechanicReviewsThunk,
  getMechanicOneMonthEarningsThunk,
  getMechanicTwelveMonthEarningsThunk,
} from "../../../Store/Mechanic/DashBoard/MechanicDashBoardApi";

import {
  ArrowLeft,
  Menu,
  X,
  Wrench,
  UserRound,
  CalendarDays,
  LogOut,
  Wallet,
  TrendingUp,
  Star,
  CheckCircle,
  Clock,
  XCircle,
  BriefcaseBusiness,
  IndianRupee,
  ChevronRight,
  ShieldCheck,
  Loader2,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

export const MechanicDashBoard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    dashboardStatus,
    bookingStats,
    reviewStats,
    recentReviews,
    oneMonthEarnings,
    twelveMonthEarnings,

    dashboardStatusLoading,
    bookingStatsLoading,
    reviewStatsLoading,
    recentReviewsLoading,
    oneMonthEarningsLoading,
    twelveMonthEarningsLoading,
  } = useSelector((state) => state.mechanicDashboardReducer);

  const { isAuthorized, user } = useSelector((state) => state.userReducer);
  // const { isAuthorized, user } = useSelector((state) => state.userReducer);

  useEffect(() => {
    if (!isAuthorized || user?.role !== "mechanic") {
      navigate("/");
      return;
    }
  }, [isAuthorized, user, navigate]);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [logoutLoading, setLogoutLoading] = useState(false);

  // ======================================
  // FETCH DASHBOARD DATA
  // ======================================

  useEffect(() => {
    dispatch(getMechanicDashboardStatusThunk());
    dispatch(getMechanicBookingStatsThunk());
    dispatch(getMechanicReviewStatsThunk());
    dispatch(getRecentMechanicReviewsThunk());
    dispatch(getMechanicOneMonthEarningsThunk());
    dispatch(getMechanicTwelveMonthEarningsThunk());
  }, [dispatch]);

  // ======================================
  // LOGOUT
  // ======================================

  const handleLogout = async () => {
    try {
      setLogoutLoading(true);

      await axiosInstance.post("/logout", {}, { withCredentials: true });

      setIsMenuOpen(false);
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setLogoutLoading(false);
    }
  };

  // ======================================
  // FORMAT CURRENCY
  // ======================================

  const formatCurrency = (amount = 0) => {
    return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
  };

  // ======================================
  // DASHBOARD VALUES
  // ======================================

  const totalBookings = bookingStats?.totalBookings || 0;
  const completedJobs = bookingStats?.completedJobs || 0;
  const pendingBookings = bookingStats?.pendingBookings || 0;
  const activeJobs = bookingStats?.activeJobs || 0;
  const cancelledJobs = bookingStats?.cancelledBookings || 0;

  const monthlyEarning = oneMonthEarnings?.totalEarnings || 0;
  const yearlyEarning = twelveMonthEarnings?.totalEarnings || 0;

  const averageRating = reviewStats?.averageRating || 0;
  const totalReviews = reviewStats?.totalReviews || 0;

  // ======================================
  // USER DETAILS
  // ======================================

  const userName = user?.name || "Mechanic";
  const userEmail = user?.email || "Mechanic Account";
  const userPhoto = user?.profilePhoto || "";

  // ======================================
  // STAR COUNTS
  // ======================================

  const starCounts = {
    5: reviewStats?.fiveStarReviews || 0,
    4: reviewStats?.fourStarReviews || 0,
    3: reviewStats?.threeStarReviews || 0,
    2: reviewStats?.twoStarReviews || 0,
    1: reviewStats?.oneStarReviews || 0,
  };

  // ======================================
  // LAST 1 MONTH GRAPH DATA
  // ======================================

  const monthlyChartData = [
    {
      month: "Last Month",
      earning: Number(monthlyEarning),
    },
  ];

  // ======================================
  // LAST 12 MONTHS GRAPH DATA
  // ======================================

  const chartData = (twelveMonthEarnings?.monthlyEarnings || []).map(
    (item) => ({
      month: `${item.monthName || ""} ${String(item.year || "").slice(-2)}`,
      earning: Number(item.totalEarnings || 0),
    }),
  );

  // ======================================
  // LOADING
  // ======================================

  const isDashboardLoading =
    dashboardStatusLoading ||
    bookingStatsLoading ||
    reviewStatsLoading ||
    oneMonthEarningsLoading ||
    twelveMonthEarningsLoading;

  return (
    <div className="min-h-screen bg-[#f8f8fc]">
      {/* ======================================
          NAVBAR
      ====================================== */}
      {/* ======================================
    NAVBAR
====================================== */}

      <nav className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-[76px] flex items-center justify-between">
            {/* LEFT SIDE */}

            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate(-1)}
                className="w-10 h-10 rounded-xl border border-gray-200 hover:bg-pink-50 hover:text-pink-600 flex items-center justify-center transition"
                title="Go Back"
              >
                <ArrowLeft size={21} />
              </button>

              <Link to="/" className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-pink-600 flex items-center justify-center shadow-md shadow-pink-200">
                  <Wrench className="text-white" size={23} />
                </div>

                <div>
                  <h1 className="text-xl font-extrabold text-gray-900 tracking-tight">
                    Fix<span className="text-pink-600">Near</span>
                  </h1>

                  <p className="text-[10px] text-gray-400 font-semibold tracking-[2px] uppercase">
                    Mechanic Panel
                  </p>
                </div>
              </Link>
            </div>

            {/* RIGHT SIDE */}

            <div className="flex items-center gap-3 sm:gap-5">
              {/* AVAILABILITY */}

              <div className="hidden sm:flex items-center gap-2 bg-green-50 px-3 py-2 rounded-full">
                <span
                  className={`w-2 h-2 rounded-full ${
                    dashboardStatus?.isAvailable
                      ? "bg-green-500"
                      : "bg-gray-400"
                  }`}
                />

                <span className="text-xs font-semibold text-gray-600">
                  {dashboardStatus?.isAvailable ? "Available" : "Unavailable"}
                </span>
              </div>

              {/* PROFILE IMAGE BUTTON */}

              <button
                type="button"
                onClick={() => setIsMenuOpen(true)}
                className="w-11 h-11 rounded-full overflow-hidden border-2 border-pink-200 bg-pink-50 hover:border-pink-400 flex items-center justify-center text-pink-600 transition"
                title="Open Profile Menu"
                aria-label="Open profile menu"
              >
                {userPhoto ? (
                  <img
                    src={userPhoto}
                    alt={userName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <UserRound size={22} />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* ======================================
          RIGHT SIDE MENU
      ====================================== */}

      {/* ======================================
    RIGHT SIDE PROFILE MENU
====================================== */}

      {isMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px]"
          onClick={() => setIsMenuOpen(false)}
        >
          <div
            className="absolute right-0 top-0 h-full w-[290px] sm:w-[340px] bg-white shadow-2xl animate-in slide-in-from-right duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* PROFILE HEADER */}

            <div className="bg-gradient-to-r from-pink-600 to-rose-500 p-6 text-white">
              <div className="flex justify-between items-center mb-7">
                <h2 className="font-bold text-lg">My Account</h2>

                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="p-2 rounded-lg hover:bg-white/20 transition"
                  aria-label="Close menu"
                >
                  <X size={22} />
                </button>
              </div>

              {/* PROFILE DETAILS */}

              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center border border-white/30 overflow-hidden shrink-0">
                  {userPhoto ? (
                    <img
                      src={userPhoto}
                      alt={userName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <UserRound size={29} />
                  )}
                </div>

                <div className="min-w-0">
                  <h3 className="font-bold text-lg truncate">{userName}</h3>

                  <p className="text-xs text-pink-100 truncate">{userEmail}</p>

                  <p className="text-xs text-pink-100 mt-1">
                    FixNear Service Partner
                  </p>
                </div>
              </div>

              {/* APPROVAL STATUS */}

              <div className="mt-5 flex items-center gap-2 text-xs bg-white/15 rounded-lg px-3 py-2 w-fit">
                <ShieldCheck size={15} />

                {dashboardStatus?.isApproved
                  ? "Approved Mechanic"
                  : "Approval Pending"}
              </div>
            </div>

            {/* MENU OPTIONS */}

            <div className="p-5">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
                Main Menu
              </p>

              {/* DASHBOARD */}

              <Link
                to="/mechanic/dashboard"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-between p-4 rounded-xl hover:bg-pink-50 group transition"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-pink-50 rounded-lg text-pink-600">
                    <BriefcaseBusiness size={20} />
                  </div>

                  <span className="font-semibold text-gray-700 text-sm">
                    Dashboard
                  </span>
                </div>

                <ChevronRight size={18} className="text-gray-400" />
              </Link>

              {/* MY PROFILE */}

              <Link
                to="/profile"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-between p-4 rounded-xl hover:bg-pink-50 group transition"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-purple-50 rounded-lg text-purple-600">
                    <UserRound size={20} />
                  </div>

                  <span className="font-semibold text-gray-700 text-sm">
                    My Profile
                  </span>
                </div>

                <ChevronRight size={18} className="text-gray-400" />
              </Link>

              {/* MY BOOKINGS */}

              <Link
                to="/mechanic/my-bookings"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-between p-4 rounded-xl hover:bg-pink-50 group transition"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-blue-50 rounded-lg text-blue-600">
                    <CalendarDays size={20} />
                  </div>

                  <span className="font-semibold text-gray-700 text-sm">
                    My Bookings
                  </span>
                </div>

                <ChevronRight size={18} className="text-gray-400" />
              </Link>

              <div className="border-t border-gray-100 my-5" />

              {/* SESSION */}

              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                Session
              </p>

              {/* LOGOUT */}

              <button
                onClick={handleLogout}
                disabled={logoutLoading}
                className="w-full flex items-center gap-3 p-4 rounded-xl text-red-600 hover:bg-red-50 transition disabled:opacity-60"
              >
                {logoutLoading ? (
                  <Loader2 size={20} className="animate-spin" />
                ) : (
                  <LogOut size={20} />
                )}

                <span className="font-semibold text-sm">
                  {logoutLoading ? "Logging out..." : "Logout"}
                </span>
              </button>
            </div>

            {/* FOOTER */}

            <div className="absolute bottom-0 w-full p-5 border-t border-gray-100">
              <p className="text-center text-xs text-gray-400">
                FixNear Mechanic Panel
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ======================================
          MAIN DASHBOARD
      ====================================== */}

      <main className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* PAGE HEADING */}

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
              Dashboard Overview
            </h1>

            <p className="text-sm text-gray-500 mt-2">
              Track your bookings, earnings and customer feedback.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm bg-white border border-gray-200 px-4 py-3 rounded-xl">
            <span className="w-2 h-2 rounded-full bg-green-500" />

            <span className="font-semibold text-gray-600">
              Mechanic Dashboard
            </span>
          </div>
        </div>

        {isDashboardLoading && (
          <div className="flex items-center gap-2 text-sm text-pink-600 mb-5">
            <Loader2 size={18} className="animate-spin" />
            Updating dashboard...
          </div>
        )}

        {/* ======================================
            EARNINGS CARDS
        ====================================== */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 mb-8">
          {/* ONE MONTH */}

          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-pink-600 to-rose-500 p-6 text-white shadow-lg shadow-pink-100">
            <div className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-white/10" />

            <div className="relative flex justify-between items-start">
              <div>
                <p className="text-pink-100 text-sm font-medium">
                  Last 1 Month Earnings
                </p>

                <h2 className="text-3xl font-extrabold mt-3">
                  {formatCurrency(monthlyEarning)}
                </h2>

                <p className="text-xs text-pink-100 mt-4">
                  Earnings from completed jobs
                </p>
              </div>

              <div className="bg-white/20 p-3 rounded-xl">
                <Wallet size={25} />
              </div>
            </div>

            <div className="relative mt-6 pt-4 border-t border-white/20 flex items-center gap-2 text-sm text-pink-100">
              <TrendingUp size={17} />

              <span>
                {oneMonthEarnings?.totalCompletedJobs || 0} completed jobs
              </span>
            </div>
          </div>

          {/* TWELVE MONTH */}

          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-500 text-sm font-medium">
                  Last 12 Months Earnings
                </p>

                <h2 className="text-3xl font-extrabold text-gray-900 mt-3">
                  {formatCurrency(yearlyEarning)}
                </h2>

                <p className="text-xs text-gray-400 mt-4">
                  Yearly earnings overview
                </p>
              </div>

              <div className="bg-purple-50 text-purple-600 p-3 rounded-xl">
                <IndianRupee size={25} />
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100 flex items-center gap-2 text-sm text-green-600">
              <TrendingUp size={17} />

              <span>
                {twelveMonthEarnings?.totalCompletedJobs || 0} completed jobs
              </span>
            </div>
          </div>

          {/* RATING */}

          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-500 text-sm font-medium">
                  Average Rating
                </p>

                <h2 className="text-3xl font-extrabold text-gray-900 mt-3">
                  {Number(averageRating).toFixed(1)}

                  <span className="text-base text-gray-400 font-medium">
                    {" "}
                    / 5
                  </span>
                </h2>

                <p className="text-xs text-gray-400 mt-4">
                  Customer satisfaction
                </p>
              </div>

              <div className="bg-yellow-50 text-yellow-500 p-3 rounded-xl">
                <Star size={25} fill="currentColor" />
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100 flex items-center gap-2 text-sm text-gray-500">
              <Star size={16} className="text-yellow-500" />

              <span>{totalReviews} customer reviews</span>
            </div>
          </div>
        </div>

        {/* ======================================
            BOOKING STATISTICS
        ====================================== */}

        <div className="mb-8">
          <div className="mb-5">
            <h2 className="text-xl font-bold text-gray-900">
              Booking Statistics
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Your overall booking performance
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {[
              {
                title: "Total Bookings",
                value: totalBookings,
                icon: BriefcaseBusiness,
                color: "bg-blue-50 text-blue-600",
                border: "border-blue-100",
              },
              {
                title: "Completed Jobs",
                value: completedJobs,
                icon: CheckCircle,
                color: "bg-green-50 text-green-600",
                border: "border-green-100",
              },
              {
                title: "Pending Bookings",
                value: pendingBookings,
                icon: Clock,
                color: "bg-orange-50 text-orange-600",
                border: "border-orange-100",
              },
              {
                title: "Active Jobs",
                value: activeJobs,
                icon: Wrench,
                color: "bg-purple-50 text-purple-600",
                border: "border-purple-100",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className={`bg-white border ${item.border} rounded-2xl p-5 shadow-sm hover:shadow-md transition`}
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm text-gray-500 font-medium">
                        {item.title}
                      </p>

                      <h3 className="text-3xl font-extrabold text-gray-900 mt-3">
                        {item.value}
                      </h3>
                    </div>

                    <div className={`p-3 rounded-xl ${item.color}`}>
                      <Icon size={23} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ======================================
            EARNINGS GRAPHS
        ====================================== */}

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
          {/* FIRST GRAPH - LAST 1 MONTH */}

          <div className="bg-white border border-gray-100 rounded-2xl p-5 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between gap-3 mb-6">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Last 1 Month Earnings
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Your earnings in the last month
                </p>
              </div>

              <div className="bg-pink-50 text-pink-600 p-3 rounded-xl">
                <Wallet size={21} />
              </div>
            </div>

            <div className="mb-5">
              <p className="text-xs text-gray-500">Total Earnings</p>

              <h3 className="text-2xl font-extrabold text-gray-900 mt-1">
                {formatCurrency(monthlyEarning)}
              </h3>
            </div>

            <div className="w-full h-[260px]">
              {oneMonthEarningsLoading ? (
                <div className="h-full flex items-center justify-center gap-2 text-pink-600">
                  <Loader2 size={20} className="animate-spin" />
                  Loading graph...
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={monthlyChartData}
                    margin={{
                      top: 15,
                      right: 10,
                      left: 0,
                      bottom: 5,
                    }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#f1f1f1"
                    />

                    <XAxis
                      dataKey="month"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#9ca3af", fontSize: 12 }}
                    />

                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#9ca3af", fontSize: 12 }}
                      tickFormatter={(value) => `₹${value}`}
                    />

                    <Tooltip
                      formatter={(value) => [formatCurrency(value), "Earnings"]}
                      contentStyle={{
                        borderRadius: "12px",
                        border: "1px solid #f3f4f6",
                      }}
                    />

                    <Bar
                      dataKey="earning"
                      fill="#ec4899"
                      radius={[8, 8, 0, 0]}
                      barSize={65}
                    />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
              <span className="text-sm text-gray-500">Completed Jobs</span>

              <span className="font-bold text-gray-800">
                {oneMonthEarnings?.totalCompletedJobs || 0}
              </span>
            </div>
          </div>

          {/* SECOND GRAPH - LAST 12 MONTHS */}

          <div className="bg-white border border-gray-100 rounded-2xl p-5 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between gap-3 mb-6">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Last 12 Months Earnings
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Monthly earnings comparison
                </p>
              </div>

              <div className="bg-purple-50 text-purple-600 p-3 rounded-xl">
                <TrendingUp size={21} />
              </div>
            </div>

            <div className="mb-5">
              <p className="text-xs text-gray-500">Total Earnings</p>

              <h3 className="text-2xl font-extrabold text-gray-900 mt-1">
                {formatCurrency(yearlyEarning)}
              </h3>
            </div>

            <div className="w-full h-[260px]">
              {twelveMonthEarningsLoading ? (
                <div className="h-full flex items-center justify-center gap-2 text-pink-600">
                  <Loader2 size={20} className="animate-spin" />
                  Loading graph...
                </div>
              ) : chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={chartData}
                    margin={{
                      top: 15,
                      right: 10,
                      left: 0,
                      bottom: 5,
                    }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#f1f1f1"
                    />

                    <XAxis
                      dataKey="month"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#9ca3af", fontSize: 11 }}
                    />

                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#9ca3af", fontSize: 12 }}
                      tickFormatter={(value) =>
                        `₹${value >= 1000 ? `${value / 1000}k` : value}`
                      }
                    />

                    <Tooltip
                      formatter={(value) => [formatCurrency(value), "Earnings"]}
                      contentStyle={{
                        borderRadius: "12px",
                        border: "1px solid #f3f4f6",
                      }}
                    />

                    <Bar
                      dataKey="earning"
                      fill="#8b5cf6"
                      radius={[7, 7, 0, 0]}
                      barSize={28}
                    />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-gray-400">
                  <TrendingUp size={35} className="mb-3" />

                  <p className="font-semibold text-gray-600">
                    No earnings data available
                  </p>

                  <p className="text-xs mt-1">
                    Completed booking earnings will appear here.
                  </p>
                </div>
              )}
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
              <span className="text-sm text-gray-500">Completed Jobs</span>

              <span className="font-bold text-gray-800">
                {twelveMonthEarnings?.totalCompletedJobs || 0}
              </span>
            </div>
          </div>
        </div>

        {/* ======================================
            BOOKING SUMMARY AND REVIEW STATISTICS
        ====================================== */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">
          {/* BOOKING SUMMARY */}

          <div className="lg:col-span-1 bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h2 className="font-bold text-gray-900 text-lg mb-5">
              Booking Summary
            </h2>

            <div className="space-y-5">
              {[
                {
                  label: "Completed",
                  value: completedJobs,
                  icon: CheckCircle,
                  color: "bg-green-50 text-green-600",
                },
                {
                  label: "Pending",
                  value: pendingBookings,
                  icon: Clock,
                  color: "bg-orange-50 text-orange-600",
                },
                {
                  label: "Active Jobs",
                  value: activeJobs,
                  icon: Wrench,
                  color: "bg-purple-50 text-purple-600",
                },
                {
                  label: "Cancelled",
                  value: cancelledJobs,
                  icon: XCircle,
                  color: "bg-red-50 text-red-600",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="flex justify-between items-center"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-9 h-9 rounded-lg flex items-center justify-center ${item.color}`}
                      >
                        <Icon size={18} />
                      </span>

                      <span className="text-sm text-gray-600">
                        {item.label}
                      </span>
                    </div>

                    <span className="font-bold text-gray-800">
                      {item.value}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* REVIEW STATISTICS */}

          <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h2 className="font-bold text-gray-900 text-lg mb-5">
              Customer Reviews
            </h2>

            <div className="flex flex-col sm:flex-row sm:items-center gap-7">
              <div className="sm:w-1/3 flex flex-col items-center justify-center bg-yellow-50 rounded-2xl p-6">
                <h3 className="text-4xl font-extrabold text-gray-900">
                  {Number(averageRating).toFixed(1)}
                </h3>

                <div className="flex gap-1 my-3">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      size={17}
                      fill={
                        index < Math.round(averageRating) ? "#eab308" : "none"
                      }
                      className="text-yellow-500"
                    />
                  ))}
                </div>

                <p className="text-xs text-gray-500">
                  Based on {totalReviews} reviews
                </p>
              </div>

              <div className="flex-1 space-y-3 w-full">
                {[5, 4, 3, 2, 1].map((star) => {
                  const count = starCounts[star];

                  const percentage =
                    totalReviews > 0 ? (count / totalReviews) * 100 : 0;

                  return (
                    <div key={star} className="flex items-center gap-3">
                      <span className="text-sm font-semibold text-gray-600 w-8">
                        {star}{" "}
                        <Star
                          size={12}
                          className="inline text-yellow-500"
                          fill="#eab308"
                        />
                      </span>

                      <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-yellow-400 rounded-full transition-all"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>

                      <span className="text-xs text-gray-500 w-7 text-right">
                        {count}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* ======================================
            RECENT REVIEWS
        ====================================== */}

        <div className="bg-white rounded-2xl border border-gray-100 p-5 sm:p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Recent Reviews
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Latest feedback from your customers
              </p>
            </div>

            <div className="bg-yellow-50 text-yellow-500 p-3 rounded-xl">
              <Star size={21} />
            </div>
          </div>

          {recentReviewsLoading ? (
            <div className="py-10 flex justify-center text-pink-600">
              <Loader2 size={25} className="animate-spin" />
            </div>
          ) : recentReviews?.length > 0 ? (
            <div className="space-y-4">
              {recentReviews.map((review, index) => (
                <div
                  key={review._id || index}
                  className="border border-gray-100 rounded-xl p-4 hover:bg-gray-50 transition"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 font-bold overflow-hidden">
                        {review.user?.profilePhoto ? (
                          <img
                            src={review.user.profilePhoto}
                            alt={review.user.name || "Customer"}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          (review.user?.name || "U").charAt(0).toUpperCase()
                        )}
                      </div>

                      <div>
                        <h3 className="font-semibold text-gray-800">
                          {review.user?.name || "Customer"}
                        </h3>

                        <p className="text-xs text-gray-400 mt-1">
                          {review.booking?.service || "Service Review"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={15}
                          fill={i < (review.rating || 0) ? "#eab308" : "none"}
                          className={
                            i < (review.rating || 0)
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }
                        />
                      ))}
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 mt-3">
                    {review.comment || review.review || "No written feedback."}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-10 text-center">
              <Star size={35} className="mx-auto text-gray-300 mb-3" />

              <p className="text-gray-600 font-semibold">No reviews yet</p>

              <p className="text-gray-400 text-sm mt-1">
                Customer reviews will appear here.
              </p>
            </div>
          )}
        </div>

        {/* FOOTER */}

        <div className="text-center text-xs text-gray-400 mt-8">
          © {new Date().getFullYear()} FixNear. All rights reserved.
        </div>
      </main>
    </div>
  );
};
