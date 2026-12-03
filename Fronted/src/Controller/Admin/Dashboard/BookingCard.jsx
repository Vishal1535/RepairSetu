
import React from "react";
import { useNavigate } from "react-router-dom";
import {
  User,
  Wrench,
  CalendarDays,
  IndianRupee,
  Eye,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react";

export const BookingCard = ({ booking }) => {
  const navigate = useNavigate();

  const statusStyles = {
    pending: "bg-yellow-100 text-yellow-700",
    accepted: "bg-blue-100 text-blue-700",
    rejected: "bg-red-100 text-red-700",
    cancelled: "bg-gray-100 text-gray-700",
    "in-progress": "bg-purple-100 text-purple-700",
    completed: "bg-green-100 text-green-700",
  };

  const statusIcons = {
    pending: <AlertCircle size={15} />,
    accepted: <CheckCircle size={15} />,
    rejected: <XCircle size={15} />,
    cancelled: <XCircle size={15} />,
    "in-progress": <Clock size={15} />,
    completed: <CheckCircle size={15} />,
  };

  const status = booking?.status || "pending";

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition duration-300 p-5">

      {/* Top Section */}
      <div className="flex items-start justify-between gap-3 mb-5">
        <div>
          <p className="text-xs text-gray-400 font-medium">
            BOOKING ID
          </p>

          <h2 className="text-sm font-bold text-gray-800 mt-1 break-all">
            #{booking?._id}
          </h2>
        </div>

        <span
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold capitalize whitespace-nowrap ${
            statusStyles[status] || "bg-gray-100 text-gray-600"
          }`}
        >
          {statusIcons[status] || <AlertCircle size={15} />}
          {status.replace("-", " ")}
        </span>
      </div>

      {/* Service */}
      <div className="bg-pink-50 rounded-xl p-4 mb-5">
        <div className="flex items-center gap-3">
          <div className="bg-white text-pink-600 p-2.5 rounded-lg">
            <Wrench size={21} />
          </div>

          <div>
            <p className="text-xs text-gray-500">Requested Service</p>
            <h3 className="font-bold text-gray-800">
              {booking?.service || "N/A"}
            </h3>
          </div>
        </div>
      </div>

      {/* Customer & Mechanic */}
      <div className="grid grid-cols-2 gap-4 mb-5">

        <div>
          <div className="flex items-center gap-2 text-gray-400 mb-2">
            <User size={15} />
            <span className="text-xs">Customer</span>
          </div>

          <p className="text-sm font-semibold text-gray-800 truncate">
            {booking?.user?.name || "Not assigned"}
          </p>
        </div>

        <div>
          <div className="flex items-center gap-2 text-gray-400 mb-2">
            <Wrench size={15} />
            <span className="text-xs">Mechanic</span>
          </div>

          <p className="text-sm font-semibold text-gray-800 truncate">
            {booking?.mechanic?.name ||
              booking?.mechanic?.shopName ||
              "Not assigned"}
          </p>
        </div>

      </div>

      {/* Date & Price */}
      <div className="flex items-center justify-between gap-3 border-t border-gray-100 pt-4 mb-5">

        <div>
          <div className="flex items-center gap-1.5 text-gray-400 mb-1">
            <CalendarDays size={15} />
            <span className="text-xs">Booking Date</span>
          </div>

          <p className="text-sm font-semibold text-gray-700">
            {formatDate(booking?.createdAt)}
          </p>
        </div>

        <div className="text-right">
          <div className="flex items-center justify-end gap-1 text-gray-400 mb-1">
            <IndianRupee size={14} />
            <span className="text-xs">Final Price</span>
          </div>

          <p className="text-lg font-bold text-green-600">
            ₹{booking?.finalPrice ?? 0}
          </p>
        </div>

      </div>

      {/* View Details */}
      <button
        onClick={() => navigate(`/admin/booking/${booking?._id}`)}
        className="w-full flex items-center justify-center gap-2 bg-pink-600 hover:bg-pink-700 text-white py-2.5 rounded-xl font-semibold text-sm transition"
      >
        <Eye size={17} />
        View Booking Details
      </button>

    </div>
  );
};
