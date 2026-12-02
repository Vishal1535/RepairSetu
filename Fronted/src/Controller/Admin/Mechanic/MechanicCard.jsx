import React from "react";
import { useDispatch } from "react-redux";

import {
  openEditMechanicPopup,
  openDeleteMechanicPopup,
  openApproveMechanicPopup,
  openRejectMechanicPopup,
} from "../../../Store/Admin/MechanicManagement/MechanicManagementSlice";

import {
  UserRound,
  Mail,
  Phone,
  Store,
  MapPin,
  Wrench,
  Pencil,
  Trash2,
  CheckCircle,
  XCircle,
  ShieldCheck,
  Star,
  BriefcaseBusiness,
} from "lucide-react";

export const MechanicCard = ({ mechanic }) => {
  const dispatch = useDispatch();

  const user = mechanic.user || {};
  const address = mechanic.address || {};

  const isApproved = mechanic.isApproved;
  const isActive = user.isActive;
  const isAvailable = mechanic.isAvailable;

  return (
    <div className="group overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-100/60">
      {/* Top Gradient */}
      <div className="h-1.5 bg-gradient-to-r from-purple-500 via-violet-500 to-pink-400" />

      <div className="p-5 sm:p-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            {/* Profile */}
            <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-purple-100 to-pink-100 text-purple-600 ring-4 ring-purple-50">
              {user.profilePhoto ? (
                <img
                  src={user.profilePhoto}
                  alt={user.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <UserRound size={28} />
              )}
            </div>

            {/* Name */}
            <div className="min-w-0">
              <h2 className="truncate text-base font-bold text-gray-800 sm:text-lg">
                {user.name || "Unknown Mechanic"}
              </h2>

              <p className="mt-1 truncate text-sm text-gray-500">
                {mechanic.shopName || "Mechanic Shop"}
              </p>
            </div>
          </div>

          {/* Approval */}
          <span
            className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
              isApproved
                ? "bg-emerald-50 text-emerald-700"
                : "bg-amber-50 text-amber-700"
            }`}
          >
            {isApproved ? (
              <ShieldCheck size={13} />
            ) : (
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            )}

            {isApproved ? "Approved" : "Pending"}
          </span>
        </div>

        {/* Details */}
        <div className="my-5 h-px bg-gray-100" />

        <div className="space-y-3.5">
          {/* Email */}
          <div className="flex items-center gap-3 text-sm">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
              <Mail size={15} />
            </div>

            <span className="truncate text-gray-600">
              {user.email || "Email not available"}
            </span>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-3 text-sm">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
              <Phone size={15} />
            </div>

            <span className="text-gray-600">
              {user.phone || "Phone not available"}
            </span>
          </div>

          {/* Address */}
          <div className="flex items-start gap-3 text-sm">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
              <MapPin size={15} />
            </div>

            <span className="line-clamp-2 pt-1.5 leading-5 text-gray-600">
              {address.addressLine ||
                address.fullAddress ||
                address.address ||
                address.city ||
                "Address not available"}
            </span>
          </div>

          {/* Shop */}
          <div className="flex items-center gap-3 text-sm">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
              <Store size={15} />
            </div>

            <span className="truncate text-gray-600">
              {mechanic.shopName || "Shop not available"}
            </span>
          </div>
        </div>

        {/* Services */}
        <div className="mt-5">
          <div className="mb-3 flex items-center gap-2">
            <Wrench size={16} className="text-purple-600" />

            <span className="text-sm font-semibold text-gray-800">
              Services
            </span>

            <span className="rounded-full bg-purple-50 px-2 py-0.5 text-xs font-medium text-purple-600">
              {mechanic.services?.length || 0}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {mechanic.services?.length > 0 ? (
              mechanic.services.slice(0, 3).map((service, index) => (
                <span
                  key={index}
                  className="rounded-lg border border-purple-100 bg-purple-50/70 px-2.5 py-1.5 text-xs font-medium text-purple-700"
                >
                  {service}
                </span>
              ))
            ) : (
              <span className="text-xs text-gray-400">No services listed</span>
            )}

            {mechanic.services?.length > 3 && (
              <span className="rounded-lg bg-gray-100 px-2.5 py-1.5 text-xs text-gray-500">
                +{mechanic.services.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Status */}
        <div className="mt-5 flex flex-wrap gap-2">
          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              isActive
                ? "bg-emerald-50 text-emerald-700"
                : "bg-red-50 text-red-600"
            }`}
          >
            {isActive ? "● Active Account" : "● Blocked Account"}
          </span>

          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              isAvailable
                ? "bg-blue-50 text-blue-700"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            {isAvailable ? "● Available" : "● Unavailable"}
          </span>
        </div>

        {/* Actions */}
        <div className="my-5 h-px bg-gray-100" />

        <div className="flex gap-2">
          {/* Edit */}
          <button
            onClick={() => dispatch(openEditMechanicPopup(mechanic))}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-purple-200 bg-purple-50 px-3 py-2.5 text-sm font-semibold text-purple-700 transition hover:border-purple-400 hover:bg-purple-100"
          >
            <Pencil size={15} />
            Edit
          </button>

          {/* Delete */}
          <button
            onClick={() => dispatch(openDeleteMechanicPopup(mechanic))}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-100 bg-red-50 px-3 py-2.5 text-sm font-semibold text-red-600 transition hover:border-red-300 hover:bg-red-100"
          >
            <Trash2 size={15} />
            Delete
          </button>
        </div>

        {/* Approve / Reject */}
        {!isApproved && (
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              onClick={() => dispatch(openApproveMechanicPopup(mechanic))}
              className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-3 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-600"
            >
              <CheckCircle size={15} />
              Approve
            </button>

            <button
              onClick={() => dispatch(openRejectMechanicPopup(mechanic))}
              className="flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-3 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
            >
              <XCircle size={15} />
              Reject
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
