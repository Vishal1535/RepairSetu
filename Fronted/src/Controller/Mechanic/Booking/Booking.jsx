
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  ClipboardList,
  ArrowRight,
  CalendarCheck,
  Clock,
  Sparkles,
  RefreshCw,
  Wrench,
  ArrowLeft,
  UserRound,
  LayoutDashboard,
  Bell,
  CheckCircle2,
  TrendingUp,
  ChevronRight,
  Inbox,
  Plus,
} from "lucide-react";

import { BookingCard } from "./BookingCard";
import { RejectPopup } from "./RejectPopup";

import {
  getIncomingBookingsThunk,
} from "../../../Store/Booking/MechanicBooking/MechanicBookingApi";

export const Booking = () => {
  const {
    incomingBookings = [],
    isRejectBookingPopupOpen,
    loading,
  } = useSelector((state) => state.mechanicBookingReducer);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(getIncomingBookingsThunk());
  }, [dispatch]);

  const handleRefresh = () => {
    dispatch(getIncomingBookingsThunk());
  };

  const pendingCount = incomingBookings.filter(
    (booking) => booking.status === "pending"
  ).length;

  const acceptedCount = incomingBookings.filter(
    (booking) => booking.status === "accepted"
  ).length;

  return (
    <div className="min-h-screen bg-[#f8f7fb] text-slate-800">

      {/* ================= NAVBAR ================= */}

      <nav className="sticky top-0 z-40 border-b border-slate-100 bg-white/90 shadow-[0_3px_20px_rgba(15,23,42,0.03)] backdrop-blur-xl">

        <div className="mx-auto flex max-w-[1450px] items-center justify-between px-4 py-3 sm:px-6 lg:px-8">

          {/* LOGO */}

          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex items-center gap-3"
          >

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-purple-600 text-white shadow-lg shadow-rose-200/60">
              <Wrench size={21} strokeWidth={2.5} />
            </div>

            <div className="text-left">
              <h1 className="text-xl font-black tracking-tight text-slate-900">
                Fix<span className="text-rose-500">Near</span>
              </h1>

              <p className="text-[9px] font-bold tracking-[2px] text-slate-400">
                MECHANIC PORTAL
              </p>
            </div>

          </button>

          {/* DESKTOP NAVIGATION */}

          <div className="hidden items-center gap-1 rounded-2xl bg-slate-50 p-1.5 md:flex">

            <button
              type="button"
              onClick={() => navigate("/mechanic/dashboard")}
              className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-500 transition hover:bg-white hover:text-rose-600 hover:shadow-sm"
            >
              <LayoutDashboard size={17} />
              Dashboard
            </button>

            <button
              type="button"
              onClick={() => navigate("/mechanic/Booking")}
              className="flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-rose-600 shadow-sm"
            >
              <ClipboardList size={17} />
              Bookings
            </button>

            <button
              type="button"
              onClick={() => navigate("/mechanic/my-bookings")}
              className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-500 transition hover:bg-white hover:text-rose-600 hover:shadow-sm"
            >
              <CalendarCheck size={17} />
              My Bookings
            </button>

          </div>

          {/* RIGHT ACTIONS */}

          <div className="flex items-center gap-2">

            <button
              type="button"
              onClick={() => navigate("/mechanic/my-bookings")}
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-100 bg-white text-slate-500 transition hover:border-rose-100 hover:bg-rose-50 hover:text-rose-600"
              title="My Bookings"
            >
              <Bell size={19} />

              {pendingCount > 0 && (
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
              )}
            </button>

            <div className="hidden h-8 w-px bg-slate-200 sm:block" />

            <button
              type="button"
              onClick={() => navigate("/mechanic/dashboard")}
              className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-rose-100 bg-gradient-to-br from-rose-50 to-purple-50 text-rose-600 transition hover:border-rose-300"
              title="Profile"
            >
              <UserRound size={19} />
            </button>

          </div>

        </div>

      </nav>

      {/* ================= MAIN CONTENT ================= */}

      <main className="mx-auto max-w-[1450px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">

        {/* BACK BUTTON */}

        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-rose-600"
        >
          <ArrowLeft size={17} />
          Go Back
        </button>

        {/* ================= HERO ================= */}

        <section className="relative mb-8 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#4c1d95] via-[#7028c5] to-[#a33de0] shadow-[0_18px_50px_rgba(109,40,217,0.18)]">

          {/* BACKGROUND DECORATIONS */}

          <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border-[45px] border-white/[0.06]" />

          <div className="pointer-events-none absolute -bottom-40 right-[28%] h-80 w-80 rounded-full border-[45px] border-white/[0.05]" />

          <div className="pointer-events-none absolute right-[15%] top-10 h-28 w-28 rounded-full bg-pink-400/10 blur-2xl" />

          <div className="relative z-10 flex flex-col justify-between gap-8 p-6 sm:p-9 lg:flex-row lg:items-center lg:p-11">

            {/* HERO CONTENT */}

            <div className="max-w-2xl">

              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 backdrop-blur-md">

                <Sparkles size={14} className="text-pink-200" />

                <span className="text-[10px] font-extrabold tracking-[1.8px] text-white">
                  MECHANIC WORKSPACE
                </span>

              </div>

              <h1 className="text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]">
                Manage Your
                <span className="block text-pink-200">
                  Bookings & Requests
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-7 text-purple-100 sm:text-base">
                Stay on top of customer requests, manage repair
                appointments and grow your service business with FixNear.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">

                <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="text-xs font-semibold text-white">
                    Your workspace is active
                  </span>
                </div>

                <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2">
                  <ClipboardList size={13} className="text-pink-200" />
                  <span className="text-xs font-semibold text-white">
                    {incomingBookings.length} total requests
                  </span>
                </div>

              </div>

            </div>

            {/* HERO ACTION */}

            <div className="flex w-full flex-col gap-3 lg:w-auto lg:min-w-[220px]">

              <button
                type="button"
                onClick={() => navigate("/mechanic/my-bookings")}
                className="group flex h-14 items-center justify-between gap-5 rounded-2xl bg-white px-5 text-sm font-extrabold text-purple-700 shadow-xl shadow-purple-950/10 transition hover:-translate-y-1 hover:bg-pink-50"
              >

                <span className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-50">
                    <CalendarCheck size={19} />
                  </span>

                  My Bookings
                </span>

                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />

              </button>

              <p className="text-center text-[11px] font-medium text-purple-200">
                Track your ongoing service requests
              </p>

            </div>

          </div>

        </section>

        {/* ================= STATS ================= */}

        <section className="mb-10">

          <div className="mb-5 flex items-center justify-between">

            <div>
              <h2 className="text-lg font-extrabold tracking-tight text-slate-900">
                Booking Overview
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                A quick look at your incoming requests
              </p>
            </div>

            <div className="hidden items-center gap-1.5 rounded-full bg-white px-3 py-2 text-[11px] font-semibold text-slate-500 shadow-sm sm:flex">
              <TrendingUp size={13} className="text-emerald-500" />
              Live overview
            </div>

          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

            {/* TOTAL */}

            <div className="group relative overflow-hidden rounded-[22px] border border-slate-100 bg-white p-5 shadow-[0_5px_25px_rgba(15,23,42,0.035)] transition hover:-translate-y-1 hover:shadow-lg">

              <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-purple-50 transition group-hover:scale-125" />

              <div className="relative flex items-center justify-between">

                <div>
                  <p className="text-sm font-semibold text-slate-500">
                    Total Requests
                  </p>

                  <h3 className="mt-2 text-3xl font-black tracking-tight text-slate-900">
                    {incomingBookings.length}
                  </h3>

                  <p className="mt-2 text-[11px] font-medium text-slate-400">
                    All incoming bookings
                  </p>
                </div>

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-purple-700">
                  <ClipboardList size={25} />
                </div>

              </div>

            </div>

            {/* PENDING */}

            <div className="group relative overflow-hidden rounded-[22px] border border-amber-100 bg-white p-5 shadow-[0_5px_25px_rgba(15,23,42,0.035)] transition hover:-translate-y-1 hover:shadow-lg">

              <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-amber-50 transition group-hover:scale-125" />

              <div className="relative flex items-center justify-between">

                <div>
                  <p className="text-sm font-semibold text-slate-500">
                    Pending Requests
                  </p>

                  <h3 className="mt-2 text-3xl font-black tracking-tight text-slate-900">
                    {pendingCount}
                  </h3>

                  <p className="mt-2 text-[11px] font-medium text-amber-600">
                    Waiting for your response
                  </p>
                </div>

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
                  <Clock size={25} />
                </div>

              </div>

            </div>

            {/* ACCEPTED */}

            <div className="group relative overflow-hidden rounded-[22px] border border-emerald-100 bg-white p-5 shadow-[0_5px_25px_rgba(15,23,42,0.035)] transition hover:-translate-y-1 hover:shadow-lg sm:col-span-2 xl:col-span-1">

              <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-emerald-50 transition group-hover:scale-125" />

              <div className="relative flex items-center justify-between">

                <div>
                  <p className="text-sm font-semibold text-slate-500">
                    Accepted Requests
                  </p>

                  <h3 className="mt-2 text-3xl font-black tracking-tight text-slate-900">
                    {acceptedCount}
                  </h3>

                  <p className="mt-2 text-[11px] font-medium text-emerald-600">
                    Successfully accepted
                  </p>
                </div>

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
                  <CheckCircle2 size={25} />
                </div>

              </div>

            </div>

          </div>

        </section>

        {/* ================= BOOKING LIST HEADER ================= */}

        <section className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

          <div>

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-100 text-rose-600">
                <Inbox size={22} />
              </div>

              <div>
                <h2 className="text-xl font-black tracking-tight text-slate-900 sm:text-2xl">
                  Incoming Requests
                </h2>

                <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                  Review customer bookings and take action.
                </p>
              </div>

            </div>

          </div>

          <button
            type="button"
            onClick={handleRefresh}
            disabled={loading}
            className="flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-sm font-bold text-slate-600 shadow-sm transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-60"
          >

            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />

            Refresh Requests

          </button>

        </section>

        {/* ================= BOOKING CARDS ================= */}

        <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">

          {loading ? (

            <div className="col-span-full flex min-h-[320px] flex-col items-center justify-center rounded-[25px] border border-slate-100 bg-white shadow-sm">

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-50">
                <RefreshCw
                  size={27}
                  className="animate-spin text-rose-500"
                />
              </div>

              <h3 className="mt-5 text-base font-bold text-slate-800">
                Fetching your bookings
              </h3>

              <p className="mt-2 text-sm text-slate-400">
                Please wait while we load your requests...
              </p>

            </div>

          ) : incomingBookings.length > 0 ? (

            incomingBookings.map((booking) => (
              <BookingCard
                key={booking._id}
                booking={booking}
              />
            ))

          ) : (

            <div className="col-span-full relative overflow-hidden rounded-[28px] border border-dashed border-rose-200 bg-white px-5 py-16 text-center shadow-sm">

              <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-rose-50 blur-3xl" />

              <div className="relative z-10 mx-auto flex h-20 w-20 items-center justify-center rounded-[26px] bg-gradient-to-br from-rose-100 to-purple-100 text-rose-600 shadow-sm">
                <ClipboardList size={36} />
              </div>

              <h3 className="relative z-10 mt-6 text-xl font-black tracking-tight text-slate-900">
                No Incoming Requests
              </h3>

              <p className="relative z-10 mx-auto mt-2 max-w-md text-sm leading-7 text-slate-500">
                You are all caught up! When customers send new repair
                requests, they will appear here.
              </p>

              <button
                type="button"
                onClick={handleRefresh}
                disabled={loading}
                className="relative z-10 mt-7 inline-flex h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 to-purple-600 px-6 text-sm font-bold text-white shadow-lg shadow-rose-200 transition hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-50"
              >
                <RefreshCw size={16} />
                Check Again
              </button>

            </div>

          )}

        </section>

        {/* FOOTER */}

        <footer className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-200/70 py-6 text-center sm:flex-row sm:text-left">

          <p className="text-xs font-medium text-slate-400">
            © {new Date().getFullYear()} FixNear. Mechanic Workspace.
          </p>

          <button
            type="button"
            onClick={() => navigate("/mechanic/dashboard")}
            className="flex items-center gap-1.5 text-xs font-bold text-slate-500 transition hover:text-rose-600"
          >
            Back to Dashboard
            <ChevronRight size={14} />
          </button>

        </footer>

      </main>

      {/* REJECT POPUP */}

      {isRejectBookingPopupOpen && <RejectPopup />}

    </div>
  );
};
