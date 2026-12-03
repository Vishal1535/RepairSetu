import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
  ArrowLeft,
  CalendarDays,
  Clock,
  User,
  Wrench,
  MapPin,
  Phone,
  Mail,
  IndianRupee,
  FileText,
  CheckCircle,
  XCircle,
  AlertCircle,
  Store,
  BriefcaseBusiness,
  Menu,
  X,
  Bell,
  LayoutDashboard,
  ClipboardList,
  Users,
  ShieldCheck,
  ChevronRight,
  Home,
  ArrowUpRight,
} from "lucide-react";

import { getBookingDetailsAdminThunks } from "../../../Store/Admin/Dashboard/AdminDashBoardApi";

const DetailItem = ({ icon: Icon, label, value }) => (
  <div className="flex items-start gap-3 min-w-0">
    <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
      <Icon size={19} />
    </div>

    <div className="min-w-0 pt-0.5">
      <p className="text-xs text-slate-400 font-medium mb-1">{label}</p>

      <p className="text-sm font-semibold text-slate-800 break-words">
        {value !== undefined && value !== null && value !== ""
          ? value
          : "Not available"}
      </p>
    </div>
  </div>
);

const SectionCard = ({
  icon: Icon,
  title,
  subtitle,
  children,
  iconColor = "purple",
}) => {
  const colors = {
    purple: "bg-purple-50 text-purple-600",
    blue: "bg-blue-50 text-blue-600",
    pink: "bg-pink-50 text-pink-600",
    green: "bg-green-50 text-green-600",
    orange: "bg-orange-50 text-orange-600",
    indigo: "bg-indigo-50 text-indigo-600",
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden">
      <div className="p-5 md:p-6">
        <div className="flex items-center gap-3 mb-6">
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center ${colors[iconColor]}`}
          >
            <Icon size={23} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-800">{title}</h2>

            <p className="text-xs text-slate-400 mt-1">{subtitle}</p>
          </div>
        </div>

        {children}
      </div>
    </div>
  );
};

const AddressDetails = ({ address }) => {
  if (!address) {
    return (
      <div className="bg-slate-50 rounded-xl p-5 text-center">
        <MapPin size={25} className="text-slate-300 mx-auto mb-2" />
        <p className="text-sm text-slate-400">Address not available</p>
      </div>
    );
  }

  const addressParts = [
    address.addressLine,
    address.landmark,
    address.city,
    address.state,
    address.pincode,
  ].filter(Boolean);

  return (
    <div className="bg-slate-50 rounded-xl p-4 md:p-5">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-white text-orange-500 flex items-center justify-center shrink-0 shadow-sm">
          <MapPin size={20} />
        </div>

        <div className="min-w-0">
          <p className="text-sm font-bold text-slate-800 leading-relaxed">
            {addressParts.join(", ") || "Address not available"}
          </p>

          {address.landmark && (
            <p className="text-xs text-slate-400 mt-2">
              Landmark: {address.landmark}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export const BookingDetail = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const { bookingDetails, bookingDetailsLoading } = useSelector(
    (state) => state.AdminDashBoardReducer,
  );

  const { user } = useSelector((state) => state.userReducer);

  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(getBookingDetailsAdminThunks(id));
  }, [dispatch, id]);

  const booking = bookingDetails?.booking || bookingDetails;

  const adminName = user?.name || "Admin";
  const adminInitial = adminName.charAt(0).toUpperCase();

  const formatDate = (date) => {
    if (!date) return "Not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Not available";
    }

    return parsedDate.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const statusStyles = {
    pending: "bg-orange-50 text-orange-600 border-orange-100",
    accepted: "bg-blue-50 text-blue-600 border-blue-100",
    rejected: "bg-red-50 text-red-600 border-red-100",
    cancelled: "bg-slate-100 text-slate-600 border-slate-200",
    "in-progress": "bg-purple-50 text-purple-600 border-purple-100",
    completed: "bg-green-50 text-green-600 border-green-100",
  };

  const statusIcons = {
    pending: AlertCircle,
    accepted: CheckCircle,
    rejected: XCircle,
    cancelled: XCircle,
    "in-progress": Clock,
    completed: CheckCircle,
  };

  const sidebarLinks = [
    {
      title: "Dashboard",
      icon: LayoutDashboard,
      link: "/admin/dashboard",
    },
    {
      title: "Manage Users",
      icon: Users,
      link: "/admin/users",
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

  // Loading Screen
  if (bookingDetailsLoading) {
    return (
      <div className="min-h-screen bg-[#F7F8FC] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto" />

          <p className="mt-4 text-sm font-medium text-slate-500">
            Loading Booking Details...
          </p>
        </div>
      </div>
    );
  }

  // Booking Not Found
  if (!booking) {
    return (
      <div className="min-h-screen bg-[#F7F8FC] flex flex-col items-center justify-center p-5">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center max-w-sm w-full">
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <FileText size={30} />
          </div>

          <h2 className="text-xl font-bold text-slate-800">
            Booking Not Found
          </h2>

          <p className="text-sm text-slate-400 mt-2">
            Unable to find the requested booking details.
          </p>

          <button
            onClick={() => navigate(-1)}
            className="mt-6 px-6 py-3 rounded-xl bg-purple-600 text-white font-semibold hover:bg-purple-700 transition"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  // Booking Data
  const customer = booking.user || {};
  const mechanic = booking.mechanic || {};
  const mechanicUser = mechanic.user || {};

  const status = booking.status || "pending";
  const StatusIcon = statusIcons[status] || AlertCircle;

  return (
    <div className="min-h-screen bg-[#F7F8FC]">
      {/* ================= TOP NAVBAR ================= */}

      <nav className="sticky top-0 z-40 bg-white border-b border-slate-100 shadow-sm">
        <div className="px-4 md:px-8 py-3.5 flex items-center justify-between">
          {/* Logo */}
          <Link to="/admin/dashboard" className="flex items-center gap-3">
            <div className="w-11 h-11 bg-gradient-to-br from-purple-600 to-pink-500 rounded-xl flex items-center justify-center shadow-md shadow-purple-200">
              <Wrench className="text-white" size={23} />
            </div>

            <div>
              <h1 className="text-xl font-extrabold text-slate-800">
                Fix<span className="text-purple-600">Near</span>
              </h1>

              <p className="text-[10px] text-slate-400 font-semibold tracking-[2px] uppercase">
                Admin Panel
              </p>
            </div>
          </Link>

          {/* Navbar Right */}
          <div className="flex items-center gap-3 md:gap-5">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-bold text-slate-800">{adminName}</p>

              <p className="text-xs text-slate-400">Administrator</p>
            </div>

            <div className="hidden sm:flex w-10 h-10 rounded-full bg-purple-100 text-purple-700 items-center justify-center font-bold">
              {adminInitial}
            </div>

            <div className="w-px h-8 bg-slate-200 hidden sm:block" />

            <button
              type="button"
              aria-label="Notifications"
              className="relative w-10 h-10 flex items-center justify-center rounded-xl hover:bg-purple-50 text-slate-600 transition"
            >
              <Bell size={21} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>

            <button
              type="button"
              onClick={() => setIsSidebarOpen(true)}
              aria-label="Open menu"
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-purple-600 text-white hover:bg-purple-700 transition shadow-md shadow-purple-200"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </nav>

      {/* ================= RIGHT SIDE SLIDE MENU ================= */}

      <div
        onClick={() => setIsSidebarOpen(false)}
        className={`fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-[2px] transition-all duration-300 ${
          isSidebarOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
      />

      <aside
        className={`fixed top-0 right-0 z-[60] h-full w-[290px] sm:w-[340px] bg-white shadow-2xl transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div className="p-6 bg-gradient-to-br from-purple-700 to-indigo-600 text-white">
          <div className="flex items-center justify-between mb-7">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center">
                <ShieldCheck size={25} />
              </div>

              <div>
                <h2 className="font-bold text-lg">FixNear</h2>
                <p className="text-purple-200 text-xs">Admin Dashboard</p>
              </div>
            </div>

            <button
              onClick={() => setIsSidebarOpen(false)}
              aria-label="Close menu"
              className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition"
            >
              <X size={21} />
            </button>
          </div>

          <div className="flex items-center gap-3 bg-white/10 rounded-xl p-3">
            <div className="w-11 h-11 rounded-full bg-white text-purple-700 flex items-center justify-center font-bold text-lg">
              {adminInitial}
            </div>

            <div className="min-w-0">
              <p className="font-semibold truncate">{adminName}</p>
              <p className="text-xs text-purple-200">Administrator</p>
            </div>
          </div>
        </div>

        {/* Sidebar Navigation */}
        <div className="p-5">
          <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-4 px-2">
            Main Menu
          </p>

          <div className="space-y-2">
            {sidebarLinks.map((item, index) => {
              const Icon = item.icon;

              return (
                <Link
                  key={index}
                  to={item.link}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`flex items-center justify-between p-3.5 rounded-xl transition ${
                    item.title === "All Bookings"
                      ? "bg-purple-50 text-purple-700"
                      : "text-slate-600 hover:bg-slate-50 hover:text-purple-700"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon size={20} />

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
            <Home size={20} />
            <span className="font-semibold text-sm">Visit Website</span>
          </Link>

          <div className="mt-8 bg-purple-50 rounded-xl p-4">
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

      {/* ================= MAIN CONTENT ================= */}

      <main className="max-w-[1500px] mx-auto p-4 md:p-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-slate-400 mb-5">
          <Link
            to="/admin/dashboard"
            className="hover:text-purple-600 transition"
          >
            Admin
          </Link>

          <ChevronRight size={13} />

          <Link
            to="/admin/bookings"
            className="hover:text-purple-600 transition"
          >
            Bookings
          </Link>

          <ChevronRight size={13} />

          <span className="text-purple-600 font-semibold">Booking Details</span>
        </div>

        {/* ================= PAGE HEADER ================= */}

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-7">
          <div className="flex items-start gap-3">
            <button
              onClick={() => navigate(-1)}
              aria-label="Go back"
              className="w-11 h-11 shrink-0 rounded-xl bg-white border border-slate-100 shadow-sm flex items-center justify-center text-slate-600 hover:text-purple-600 hover:border-purple-200 transition"
            >
              <ArrowLeft size={21} />
            </button>

            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800">
                Booking Details
              </h1>

              <p className="text-sm text-slate-400 mt-1">
                View complete booking and service information
              </p>
            </div>
          </div>

          <div
            className={`flex items-center gap-2 w-fit px-4 py-2.5 rounded-xl border font-semibold text-sm capitalize ${
              statusStyles[status] ||
              "bg-slate-100 text-slate-600 border-slate-200"
            }`}
          >
            <StatusIcon size={18} />
            {status.replace("-", " ")}
          </div>
        </div>

        {/* ================= BOOKING SUMMARY ================= */}

        <div className="bg-gradient-to-br from-purple-700 via-purple-700 to-indigo-700 rounded-2xl p-5 md:p-7 mb-7 text-white shadow-lg shadow-purple-100 overflow-hidden relative">
          <div className="absolute -right-10 -top-16 w-56 h-56 rounded-full border-[30px] border-white/5" />

          <div className="absolute right-32 -bottom-20 w-48 h-48 rounded-full bg-white/5" />

          <div className="relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-purple-200 text-xs font-semibold uppercase tracking-wider mb-3">
                  <ClipboardList size={15} />
                  Booking Reference
                </div>

                <h2 className="text-lg md:text-2xl font-extrabold break-all">
                  #{booking._id}
                </h2>

                <p className="text-purple-200 text-sm mt-2">
                  {booking.service || "Service booking"}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-8">
                <div>
                  <div className="flex items-center gap-2 text-purple-200 text-xs mb-2">
                    <CalendarDays size={15} />
                    Created On
                  </div>

                  <p className="font-semibold text-sm">
                    {formatDate(booking.createdAt)}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-purple-200 text-xs mb-2">
                    <Clock size={15} />
                    Last Updated
                  </div>

                  <p className="font-semibold text-sm">
                    {formatDate(booking.updatedAt)}
                  </p>
                </div>

                {booking.completedAt && (
                  <div className="sm:col-span-2">
                    <div className="flex items-center gap-2 text-purple-200 text-xs mb-2">
                      <CheckCircle size={15} />
                      Completed On
                    </div>

                    <p className="font-semibold text-sm">
                      {formatDate(booking.completedAt)}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ================= CUSTOMER + MECHANIC ================= */}

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
          {/* Customer */}
          <SectionCard
            icon={User}
            title="Customer Details"
            subtitle="Customer who created this booking"
            iconColor="blue"
          >
            <div className="flex items-center gap-4 p-4 rounded-xl bg-blue-50/60 mb-6">
              <div className="w-14 h-14 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xl font-bold shrink-0">
                {(customer.name || "U").charAt(0).toUpperCase()}
              </div>

              <div className="min-w-0">
                <h3 className="font-bold text-slate-800 text-base truncate">
                  {customer.name || "Unknown Customer"}
                </h3>

                <p className="text-xs text-slate-400 mt-1">Customer</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <DetailItem icon={User} label="Full Name" value={customer.name} />

              <DetailItem
                icon={Phone}
                label="Phone Number"
                value={customer.phone}
              />

              <div className="sm:col-span-2">
                <DetailItem
                  icon={Mail}
                  label="Email Address"
                  value={customer.email}
                />
              </div>
            </div>
          </SectionCard>

          {/* Mechanic */}
          <SectionCard
            icon={Wrench}
            title="Mechanic Details"
            subtitle="Assigned service provider"
            iconColor="purple"
          >
            <div className="flex items-center gap-4 p-4 rounded-xl bg-purple-50/60 mb-6">
              <div className="w-14 h-14 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
                <Wrench size={25} />
              </div>

              <div className="min-w-0">
                <h3 className="font-bold text-slate-800 text-base truncate">
                  {mechanicUser.name || "Unknown Mechanic"}
                </h3>

                <p className="text-xs text-slate-400 mt-1">
                  {mechanic.shopName || "Service Provider"}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <DetailItem
                icon={Store}
                label="Shop Name"
                value={mechanic.shopName}
              />

              <DetailItem
                icon={User}
                label="Mechanic Name"
                value={mechanicUser.name}
              />

              <DetailItem
                icon={Phone}
                label="Phone Number"
                value={mechanicUser.phone}
              />

              <DetailItem
                icon={BriefcaseBusiness}
                label="Experience"
                value={mechanic.experience}
              />

              <div className="sm:col-span-2">
                <DetailItem
                  icon={Mail}
                  label="Email Address"
                  value={mechanicUser.email}
                />
              </div>
            </div>
          </SectionCard>
        </div>

        {/* ================= SERVICE + PRICE ================= */}

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
          {/* Service Details */}
          <SectionCard
            icon={Wrench}
            title="Service Details"
            subtitle="Requested repair information"
            iconColor="pink"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
              <DetailItem
                icon={FileText}
                label="Service Category"
                value={booking.service}
              />

              <DetailItem
                icon={CalendarDays}
                label="Booking Date"
                value={formatDate(booking.createdAt)}
              />

              <DetailItem
                icon={IndianRupee}
                label="Mechanic Service Charges"
                value={
                  mechanic.serviceCharges !== undefined
                    ? `₹${mechanic.serviceCharges}`
                    : "Not available"
                }
              />

              <DetailItem
                icon={Clock}
                label="Booking Status"
                value={status.replace("-", " ")}
              />
            </div>

            <div className="border-t border-slate-100 pt-5">
              <div className="flex items-center gap-2 mb-3">
                <FileText size={17} className="text-pink-600" />

                <p className="text-sm font-bold text-slate-700">
                  Problem Description
                </p>
              </div>

              <div className="bg-pink-50/50 rounded-xl p-4">
                <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">
                  {booking.description || "No description provided"}
                </p>
              </div>
            </div>
          </SectionCard>

          {/* Price Details */}
          <SectionCard
            icon={IndianRupee}
            title="Price Details"
            subtitle="Complete booking price breakdown"
            iconColor="green"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-4 p-4 bg-slate-50 rounded-xl">
                <div>
                  <p className="text-sm font-semibold text-slate-700">
                    Customer Offer
                  </p>

                  <p className="text-xs text-slate-400 mt-1">
                    Amount offered by customer
                  </p>
                </div>

                <p className="font-bold text-slate-800 text-base">
                  ₹{booking.userOffer ?? 0}
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 p-4 bg-slate-50 rounded-xl">
                <div>
                  <p className="text-sm font-semibold text-slate-700">
                    Mechanic Price
                  </p>

                  <p className="text-xs text-slate-400 mt-1">
                    Price quoted by mechanic
                  </p>
                </div>

                <p className="font-bold text-slate-800 text-base">
                  ₹{booking.mechanicPrice ?? 0}
                </p>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 rounded-xl p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold text-green-800">
                      Final Booking Price
                    </p>

                    <p className="text-xs text-green-600 mt-1">
                      Final confirmed amount
                    </p>
                  </div>

                  <div className="flex items-center gap-1 text-green-700">
                    <IndianRupee size={21} />

                    <span className="text-2xl font-extrabold">
                      {booking.finalPrice ?? 0}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </SectionCard>
        </div>

        {/* ================= ADDRESS DETAILS ================= */}

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
          {/* Customer Address */}
          <SectionCard
            icon={MapPin}
            title="Customer Address"
            subtitle="Location where the service is requested"
            iconColor="orange"
          >
            <AddressDetails address={booking.userAddress} />
          </SectionCard>

          {/* Mechanic Address */}
          <SectionCard
            icon={MapPin}
            title="Mechanic Address"
            subtitle="Mechanic's registered address"
            iconColor="indigo"
          >
            <AddressDetails address={booking.mechanicAddress} />
          </SectionCard>
        </div>

        {/* ================= FOOTER ================= */}

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-200 py-6">
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} FixNear Admin Panel
          </p>

          <Link
            to="/admin/bookings"
            className="flex items-center gap-2 text-sm font-semibold text-purple-600 hover:text-purple-800 transition"
          >
            Back to All Bookings
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </main>
    </div>
  );
};
