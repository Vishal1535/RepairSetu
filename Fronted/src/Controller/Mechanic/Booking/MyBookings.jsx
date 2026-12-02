import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { getMyBookingsThunk } from "../../../Store/Booking/MechanicBooking/MechanicBookingApi";

import { getChatByBookingThunk } from "../../../Store/Chat/ChatApi";

import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Clock,
  Eye,
  LoaderCircle,
  MapPin,
  Phone,
  RefreshCw,
  Search,
  Wrench,
  IndianRupee,
  MessageCircle,
} from "lucide-react";

export const MyBookings = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { myBookings = [], loading } = useSelector(
    (state) => state.mechanicBookingReducer,
  );

  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [messageLoadingId, setMessageLoadingId] = useState(null);

  // ======================================
  // FETCH BOOKINGS
  // ======================================

  useEffect(() => {
    dispatch(getMyBookingsThunk());
  }, [dispatch]);

  // ======================================
  // FORMAT DATE
  // ======================================

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // ======================================
  // STATUS BADGE
  // ======================================

  const getStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case "accepted":
        return "badge-success";

      case "in-progress":
      case "in_progress":
        return "badge-warning";

      case "completed":
        return "badge-info";

      case "cancelled":
      case "rejected":
        return "badge-error";

      default:
        return "badge-ghost";
    }
  };

  // ======================================
  // OPEN CUSTOMER CHAT
  // ======================================

  const handleMessage = async (bookingId) => {
    try {
      setMessageLoadingId(bookingId);

      const result = await dispatch(getChatByBookingThunk(bookingId)).unwrap();

      const chatId = result?.chat?._id;

      if (!chatId) {
        toast.error("Chat not found for this booking");
        return;
      }

      navigate(`/chat/${chatId}`);
    } catch (error) {
      toast.error(
        error?.message ||
          (typeof error === "string" ? error : "Unable to open chat"),
      );
    } finally {
      setMessageLoadingId(null);
    }
  };

  // ======================================
  // FILTER BOOKINGS
  // ======================================

  const filteredBookings = useMemo(() => {
    return myBookings.filter((booking) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        booking.user?.name?.toLowerCase().includes(searchText) ||
        booking.service?.toLowerCase().includes(searchText) ||
        booking._id?.toLowerCase().includes(searchText);

      const status = booking.status?.toLowerCase();

      const matchesFilter =
        activeFilter === "all" ||
        (activeFilter === "accepted" && status === "accepted") ||
        (activeFilter === "in-progress" &&
          ["in-progress", "in_progress"].includes(status)) ||
        (activeFilter === "completed" && status === "completed");

      return matchesSearch && matchesFilter;
    });
  }, [myBookings, search, activeFilter]);

  const filters = [
    { label: "All Bookings", value: "all" },
    { label: "Accepted", value: "accepted" },
    { label: "In Progress", value: "in-progress" },
    { label: "Completed", value: "completed" },
  ];

  // ======================================
  // STATISTICS
  // ======================================

  const inProgressCount = myBookings.filter((booking) =>
    ["in-progress", "in_progress"].includes(booking.status?.toLowerCase()),
  ).length;

  const completedCount = myBookings.filter(
    (booking) => booking.status?.toLowerCase() === "completed",
  ).length;

  // ======================================
  // UI
  // ======================================

  return (
    <div className="min-h-screen bg-base-200/60 px-4 py-6 md:px-8">
      <div className="mx-auto max-w-7xl">
        {/* HEADER */}

        <div className="mb-6 flex items-center justify-between gap-3">
          <button
            onClick={() => navigate(-1)}
            className="btn btn-outline btn-primary btn-sm md:btn-md"
          >
            <ArrowLeft size={17} />
            Back
          </button>

          <button
            onClick={() => dispatch(getMyBookingsThunk())}
            disabled={loading}
            className="btn btn-outline btn-primary btn-sm md:btn-md"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {/* HERO */}

        <div className="relative mb-7 overflow-hidden rounded-3xl bg-gradient-to-r from-violet-800 via-violet-700 to-purple-500 p-6 text-white shadow-xl md:p-9">
          <div className="relative z-10 max-w-2xl">
            <div className="mb-3 flex items-center gap-2 text-xs font-bold tracking-[2px] text-violet-200">
              <Wrench size={16} />
              MECHANIC DASHBOARD
            </div>

            <h1 className="text-3xl font-extrabold md:text-4xl">My Bookings</h1>

            <p className="mt-3 text-sm leading-relaxed text-violet-100 md:text-base">
              Manage your accepted service requests, track booking progress and
              keep your customers updated.
            </p>
          </div>

          <div className="pointer-events-none absolute -right-10 -top-16 h-64 w-64 rounded-full border-[35px] border-white/10" />

          <div className="pointer-events-none absolute -bottom-24 right-36 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        </div>

        {/* STATS */}

        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="card border border-base-300 bg-base-100 shadow-sm">
            <div className="card-body flex-row items-center justify-between p-5">
              <div>
                <p className="text-sm text-base-content/60">Total Bookings</p>

                <h2 className="mt-1 text-3xl font-extrabold">
                  {myBookings.length}
                </h2>
              </div>

              <div className="rounded-2xl bg-violet-100 p-4 text-violet-700">
                <ClipboardList size={25} />
              </div>
            </div>
          </div>

          <div className="card border border-base-300 bg-base-100 shadow-sm">
            <div className="card-body flex-row items-center justify-between p-5">
              <div>
                <p className="text-sm text-base-content/60">In Progress</p>

                <h2 className="mt-1 text-3xl font-extrabold">
                  {inProgressCount}
                </h2>
              </div>

              <div className="rounded-2xl bg-amber-100 p-4 text-amber-700">
                <Clock size={25} />
              </div>
            </div>
          </div>

          <div className="card border border-base-300 bg-base-100 shadow-sm sm:col-span-2 lg:col-span-1">
            <div className="card-body flex-row items-center justify-between p-5">
              <div>
                <p className="text-sm text-base-content/60">Completed</p>

                <h2 className="mt-1 text-3xl font-extrabold">
                  {completedCount}
                </h2>
              </div>

              <div className="rounded-2xl bg-emerald-100 p-4 text-emerald-700">
                <CheckCircle2 size={25} />
              </div>
            </div>
          </div>
        </div>

        {/* HEADING + SEARCH */}

        <div className="mb-5 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h2 className="text-xl font-extrabold md:text-2xl">
              Your Service Bookings
            </h2>

            <p className="mt-1 text-sm text-base-content/60">
              {filteredBookings.length} bookings found
            </p>
          </div>

          <label className="input input-bordered flex w-full items-center gap-2 bg-base-100 md:max-w-sm">
            <Search size={18} className="text-base-content/50" />

            <input
              type="text"
              placeholder="Search customer, service or ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="grow"
            />
          </label>
        </div>

        {/* FILTERS */}

        <div className="mb-6 flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`btn btn-sm rounded-full ${
                activeFilter === filter.value ? "btn-primary" : "btn-outline"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* LOADING / EMPTY / BOOKINGS */}

        {loading ? (
          <div className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-2xl bg-base-100">
            <LoaderCircle className="animate-spin text-primary" size={35} />

            <p className="text-sm text-base-content/60">
              Loading your bookings...
            </p>
          </div>
        ) : filteredBookings.length === 0 ? (
          <div className="card border border-base-300 bg-base-100 shadow-sm">
            <div className="card-body items-center justify-center py-16 text-center">
              <div className="mb-3 rounded-2xl bg-violet-100 p-5 text-violet-700">
                <ClipboardList size={35} />
              </div>

              <h3 className="text-xl font-bold">No Bookings Found</h3>

              <p className="mt-1 max-w-sm text-sm text-base-content/60">
                {myBookings.length === 0
                  ? "Bookings accepted by you will appear here."
                  : "Try changing your search or selected filter."}
              </p>

              {myBookings.length > 0 && (
                <button
                  onClick={() => {
                    setSearch("");
                    setActiveFilter("all");
                  }}
                  className="btn btn-primary btn-sm mt-4"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>
        ) : (
          /* BOOKING CARDS */

          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            {filteredBookings.map((booking) => (
              <div
                key={booking._id}
                className="card border border-base-300 bg-base-100 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="card-body p-5 md:p-6">
                  {/* CUSTOMER */}

                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      {booking.user?.profilePhoto ? (
                        <img
                          src={booking.user.profilePhoto}
                          alt="Customer"
                          className="h-12 w-12 rounded-xl object-cover"
                        />
                      ) : (
                        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-violet-100 text-lg font-bold text-violet-700">
                          {booking.user?.name?.charAt(0)?.toUpperCase() || "U"}
                        </div>
                      )}

                      <div className="min-w-0">
                        <h3 className="truncate font-bold">
                          {booking.user?.name || "Customer"}
                        </h3>

                        <p className="text-xs text-base-content/50">Customer</p>
                      </div>
                    </div>

                    <span
                      className={`badge ${getStatusBadge(booking.status)} badge-sm px-3 py-3 font-semibold capitalize`}
                    >
                      {booking.status || "Pending"}
                    </span>
                  </div>

                  <div className="divider my-1" />

                  {/* BOOKING DETAILS */}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex items-start gap-3">
                      <div className="rounded-xl bg-violet-100 p-2.5 text-violet-700">
                        <Wrench size={18} />
                      </div>

                      <div>
                        <p className="text-xs text-base-content/50">Service</p>

                        <p className="mt-1 text-sm font-bold">
                          {booking.service || "N/A"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="rounded-xl bg-blue-100 p-2.5 text-blue-700">
                        <CalendarDays size={18} />
                      </div>

                      <div>
                        <p className="text-xs text-base-content/50">
                          Booking Date
                        </p>

                        <p className="mt-1 text-sm font-bold">
                          {formatDate(booking.createdAt)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="rounded-xl bg-emerald-100 p-2.5 text-emerald-700">
                        <MapPin size={18} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs text-base-content/50">
                          Customer Location
                        </p>

                        <p className="mt-1 break-words text-sm font-bold">
                          {[
                            booking.userAddress?.city,
                            booking.userAddress?.state,
                          ]
                            .filter(Boolean)
                            .join(", ") || "N/A"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="rounded-xl bg-orange-100 p-2.5 text-orange-700">
                        <Phone size={18} />
                      </div>

                      <div>
                        <p className="text-xs text-base-content/50">
                          Customer Phone
                        </p>

                        <p className="mt-1 text-sm font-bold">
                          {booking.user?.phone || "N/A"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="divider my-1" />

                  {/* PRICE */}

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-xs text-base-content/50">
                        Service Price
                      </p>

                      <div className="mt-1 flex items-center gap-1 text-xl font-extrabold text-primary">
                        <IndianRupee size={19} />

                        {booking.finalPrice ?? booking.mechanicPrice ?? "N/A"}
                      </div>
                    </div>
                  </div>

                  {/* ACTION BUTTONS */}

                  <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <button
                      onClick={() =>
                        navigate(`/mechanic/Booking/${booking._id}`)
                      }
                      className="btn btn-primary btn-sm"
                    >
                      <Eye size={16} />
                      View Details
                    </button>

                    <button
                      onClick={() => handleMessage(booking._id)}
                      disabled={messageLoadingId === booking._id}
                      className="btn btn-outline btn-info btn-sm"
                    >
                      {messageLoadingId === booking._id ? (
                        <LoaderCircle size={16} className="animate-spin" />
                      ) : (
                        <MessageCircle size={16} />
                      )}

                      {messageLoadingId === booking._id
                        ? "Opening Chat..."
                        : "Message Customer"}
                    </button>
                  </div>

                  <p className="mt-2 truncate text-[11px] text-base-content/40">
                    Booking ID: {booking._id}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
