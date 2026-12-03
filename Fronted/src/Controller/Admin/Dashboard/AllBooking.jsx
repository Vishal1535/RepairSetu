import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  ArrowLeft,
  ClipboardList,
  Menu,
  X,
  LayoutDashboard,
  Users,
  Wrench,
  Globe,
  CalendarCheck,
  Search,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { BookingCard } from "./BookingCard";
import { getAllBookingsAdminThunks } from "../../../Store/Admin/Dashboard/AdminDashBoardApi";

const LIMIT = 10;

export const AllBooking = () => {
  const { bookings, bookingsLoading, bookingsPagination } = useSelector(
    (state) => state.AdminDashBoardReducer,
  );

  const { user } = useSelector((state) => state.userReducer);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch bookings whenever page changes
  useEffect(() => {
    dispatch(
      getAllBookingsAdminThunks({
        page: currentPage,
        limit: LIMIT,
      }),
    );
  }, [dispatch, currentPage]);

  const adminName = user?.name || "Admin";

  const totalBookings = bookingsPagination?.totalBookings || 0;
  const totalPages = bookingsPagination?.totalPages || 1;

  // Search within currently loaded 10 bookings
  const filteredBookings = (bookings || []).filter((booking) => {
    const search = searchTerm.toLowerCase().trim();

    return (
      booking?._id?.toLowerCase().includes(search) ||
      booking?.service?.toLowerCase().includes(search) ||
      booking?.status?.toLowerCase().includes(search) ||
      booking?.user?.name?.toLowerCase().includes(search) ||
      booking?.mechanic?.shopName?.toLowerCase().includes(search)
    );
  });

  const menuItems = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
      path: "/admin/dashboard",
    },
    {
      name: "Manage Users",
      icon: Users,
      path: "/admin/users",
    },
    {
      name: "Manage Mechanics",
      icon: Wrench,
      path: "/admin/mechanics",
    },
    {
      name: "All Bookings",
      icon: ClipboardList,
      path: "/admin/bookings",
    },
  ];

  const handleRefresh = () => {
    dispatch(
      getAllBookingsAdminThunks({
        page: currentPage,
        limit: LIMIT,
      }),
    );
  };

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const startBooking = totalBookings === 0 ? 0 : (currentPage - 1) * LIMIT + 1;

  const endBooking = Math.min(currentPage * LIMIT, totalBookings);

  return (
    <div className="min-h-screen bg-[#f8f7fc]">
      {/* Navbar */}
      <nav className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-7 h-[72px] flex items-center justify-between">
          <div
            onClick={() => navigate("/admin/dashboard")}
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className="bg-purple-600 text-white p-2 rounded-xl">
              <Wrench size={22} />
            </div>

            <div>
              <h1 className="text-xl font-bold text-gray-800">
                Fix<span className="text-purple-600">Near</span>
              </h1>
              <p className="text-[10px] text-gray-400 font-medium tracking-wider">
                ADMIN PANEL
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 md:gap-5">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-semibold text-gray-800">{adminName}</p>
              <p className="text-xs text-gray-400">Administrator</p>
            </div>

            <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
              {adminName.charAt(0).toUpperCase()}
            </div>

            <button
              onClick={() => setIsSidebarOpen(true)}
              className="p-2.5 rounded-xl bg-purple-50 text-purple-700 hover:bg-purple-100 transition"
              aria-label="Open menu"
            >
              <Menu size={23} />
            </button>
          </div>
        </div>
      </nav>

      {/* Sidebar Overlay */}
      <div
        onClick={() => setIsSidebarOpen(false)}
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 ${
          isSidebarOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
      />

      {/* Right Sidebar */}
      <aside
        className={`fixed top-0 right-0 h-full w-[280px] bg-white z-50 shadow-2xl transition-transform duration-300 ${
          isSidebarOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-800">FixNear Admin</h2>
            <p className="text-xs text-gray-400 mt-1">Manage your platform</p>
          </div>

          <button
            onClick={() => setIsSidebarOpen(false)}
            className="p-2 rounded-lg hover:bg-gray-100 text-gray-600"
            aria-label="Close menu"
          >
            <X size={21} />
          </button>
        </div>

        <div className="p-4">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-3">
            Main Menu
          </p>

          <div className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = item.name === "All Bookings";

              return (
                <button
                  key={item.name}
                  onClick={() => {
                    setIsSidebarOpen(false);
                    navigate(item.path);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                    active
                      ? "bg-purple-600 text-white shadow-md shadow-purple-200"
                      : "text-gray-600 hover:bg-purple-50 hover:text-purple-700"
                  }`}
                >
                  <Icon size={19} />
                  {item.name}
                </button>
              );
            })}
          </div>

          <div className="border-t border-gray-100 mt-5 pt-4">
            <button
              onClick={() => {
                setIsSidebarOpen(false);
                navigate("/");
              }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-600 hover:bg-purple-50 hover:text-purple-700 transition"
            >
              <Globe size={19} />
              Visit Website
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 md:px-7 py-7 md:py-9">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-500 hover:text-purple-600 mb-6 transition font-medium text-sm"
        >
          <ArrowLeft size={19} />
          Back
        </button>

        {/* Page Heading */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <div className="bg-purple-100 text-purple-700 p-3.5 rounded-2xl">
              <ClipboardList size={27} />
            </div>

            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
                All Bookings
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Manage and view all customer bookings
              </p>
            </div>
          </div>

          <button
            onClick={handleRefresh}
            disabled={bookingsLoading}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:bg-purple-50 hover:text-purple-700 hover:border-purple-200 transition disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={bookingsLoading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-7">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">
                Total Bookings
              </p>
              <h2 className="text-3xl font-bold text-gray-800 mt-2">
                {totalBookings}
              </h2>
              <p className="text-xs text-gray-400 mt-1">
                All platform bookings
              </p>
            </div>

            <div className="bg-purple-100 text-purple-700 p-4 rounded-2xl">
              <CalendarCheck size={27} />
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">
                Showing Bookings
              </p>
              <h2 className="text-3xl font-bold text-gray-800 mt-2">
                {filteredBookings.length}
              </h2>
              <p className="text-xs text-gray-400 mt-1">On this page</p>
            </div>

            <div className="bg-blue-100 text-blue-600 p-4 rounded-2xl">
              <ClipboardList size={27} />
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-3 mb-7">
          <div className="flex items-center gap-3 px-2">
            <Search size={20} className="text-gray-400 shrink-0" />

            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search current page by booking ID, service, customer or status..."
              className="w-full py-2.5 outline-none text-sm text-gray-700 placeholder:text-gray-400 bg-transparent"
            />

            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="text-xs font-semibold text-purple-600 hover:text-purple-800"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Booking List Heading */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-lg font-bold text-gray-800">Booking Records</h2>
            <p className="text-xs text-gray-400 mt-1">
              All customer service requests
            </p>
          </div>

          <span className="text-xs font-semibold text-purple-600 bg-purple-50 px-3 py-2 rounded-lg">
            Page {currentPage} of {totalPages}
          </span>
        </div>

        {/* Booking List */}
        {bookingsLoading ? (
          <div className="bg-white rounded-2xl border border-gray-100 py-20 text-center">
            <div className="w-10 h-10 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin mx-auto mb-4" />
            <p className="text-sm font-medium text-gray-500">
              Loading bookings...
            </p>
          </div>
        ) : filteredBookings.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {filteredBookings.map((booking) => (
              <BookingCard key={booking._id} booking={booking} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-10 md:p-16 text-center">
            <div className="w-20 h-20 bg-purple-50 rounded-full flex items-center justify-center mx-auto mb-5">
              <ClipboardList size={36} className="text-purple-400" />
            </div>

            <h2 className="text-xl font-bold text-gray-800">
              {searchTerm ? "No Matching Bookings" : "No Bookings Found"}
            </h2>

            <p className="text-sm text-gray-500 mt-2 max-w-sm mx-auto">
              {searchTerm
                ? "Try searching with another booking ID, service or customer name."
                : "There are no bookings available on this page."}
            </p>

            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="mt-5 px-5 py-2.5 bg-purple-600 text-white rounded-xl text-sm font-semibold hover:bg-purple-700 transition"
              >
                Clear Search
              </button>
            )}
          </div>
        )}

        {/* Pagination */}
        {!bookingsLoading && totalBookings > 0 && (
          <div className="mt-7 bg-white border border-gray-100 rounded-2xl shadow-sm px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-bold text-gray-800">
                {startBooking}-{endBooking}
              </span>{" "}
              of{" "}
              <span className="font-bold text-gray-800">{totalBookings}</span>{" "}
              bookings
            </p>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrevious}
                disabled={currentPage === 1}
                className="flex items-center gap-1 px-3 py-2 rounded-lg border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-purple-50 hover:text-purple-700 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                <ChevronLeft size={17} />
                Previous
              </button>

              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, index) => index + 1)
                  .filter(
                    (page) =>
                      page === 1 ||
                      page === totalPages ||
                      Math.abs(page - currentPage) <= 1,
                  )
                  .map((page, index, array) => (
                    <React.Fragment key={page}>
                      {index > 0 && array[index - 1] !== page - 1 && (
                        <span className="px-1 text-gray-400">...</span>
                      )}

                      <button
                        onClick={() => setCurrentPage(page)}
                        className={`w-9 h-9 rounded-lg text-sm font-semibold transition ${
                          currentPage === page
                            ? "bg-purple-600 text-white shadow-md shadow-purple-200"
                            : "text-gray-600 hover:bg-purple-50 hover:text-purple-700"
                        }`}
                      >
                        {page}
                      </button>
                    </React.Fragment>
                  ))}
              </div>

              <button
                onClick={handleNext}
                disabled={currentPage === totalPages}
                className="flex items-center gap-1 px-3 py-2 rounded-lg border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-purple-50 hover:text-purple-700 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                Next
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
