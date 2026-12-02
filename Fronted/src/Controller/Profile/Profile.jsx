
import React, { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import {
  ArrowLeft,
  Camera,
  Trash2,
  Pencil,
  MapPin,
  UserRound,
  ShieldCheck,
  Wrench,
  X,
  Loader2,
  Mail,
  Phone,
  ChevronRight,
  Settings2,
  Sparkles,
  CheckCircle2,
  ImagePlus,
} from "lucide-react";

import { UpdateProfilePopup } from "./UpdateProfilePopup";

import {
  UpdateProfilePhotoThunk,
  DeleteProfilePhotoThunk,
} from "../../Store/User/userApi";

import {
  openEditProfilePopup,
  openEditAddressPopup,
  closeEditAddressPopup,
} from "../../Store/User/userSlice";

export const Profile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const {
    isAuthorized,
    user,
    isEditProfilePopupOpen,
    isEditAddressPopupOpen,
    loading,
  } = useSelector((state) => state.userReducer);

  const [isDeletePopupOpen, setIsDeletePopupOpen] = useState(false);
  const [isDeletingPhoto, setIsDeletingPhoto] = useState(false);

  const hasProfilePhoto = Boolean(user?.profilePhoto);

  const roleLabel = {
    admin: "Administrator",
    user: "Customer",
    mechanic: "Mechanic",
  };

  // ---------------------------------------
  // UPLOAD PROFILE PHOTO
  // ---------------------------------------
  const handlePhotoSelect = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image");
      event.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image size must be below 2 MB");
      event.target.value = "";
      return;
    }

    try {
      await dispatch(UpdateProfilePhotoThunk(file)).unwrap();

      toast.success("Profile photo updated successfully");
    } catch (error) {
      toast.error(error?.message || "Failed to upload photo");
    }

    event.target.value = "";
  };

  // ---------------------------------------
  // DELETE PROFILE PHOTO
  // ---------------------------------------
  const handleDeletePhoto = async () => {
    setIsDeletingPhoto(true);

    try {
      await dispatch(DeleteProfilePhotoThunk()).unwrap();

      toast.success("Profile photo deleted successfully");
      setIsDeletePopupOpen(false);
    } catch (error) {
      toast.error(error?.message || "Failed to delete photo");
    } finally {
      setIsDeletingPhoto(false);
    }
  };

  // ---------------------------------------
  // NOT AUTHORIZED
  // ---------------------------------------
  if (!isAuthorized || !user) {
    return (
      <div className="min-h-screen bg-[#f8f9fc] flex items-center justify-center p-5">
        <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 max-w-sm w-full text-center shadow-sm">

          <div className="w-20 h-20 mx-auto rounded-2xl bg-violet-50 flex items-center justify-center mb-5">
            <UserRound size={38} className="text-violet-600" />
          </div>

          <h2 className="text-2xl font-bold text-slate-900">
            Welcome to FixNear
          </h2>

          <p className="text-slate-500 text-sm mt-2">
            Please login to access your profile.
          </p>

          <button
            onClick={() => navigate(-1)}
            className="mt-6 w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-semibold transition"
          >
            <ArrowLeft size={18} />
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f9fc] px-4 py-5 sm:px-6 sm:py-8 lg:px-10">

      <div className="max-w-6xl mx-auto">

        {/* =====================================
            HEADER
        ====================================== */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm mb-6">

          <div className="flex items-center gap-4">

            {/* BACK BUTTON */}
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="w-11 h-11 shrink-0 flex items-center justify-center rounded-xl bg-slate-100 hover:bg-violet-100 text-slate-700 hover:text-violet-700 transition"
              aria-label="Go back"
            >
              <ArrowLeft size={21} />
            </button>

            {/* HEADER TEXT */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 text-violet-600 text-xs font-bold tracking-wider mb-1">
                <Sparkles size={14} />
                ACCOUNT SETTINGS
              </div>

              <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
                My Profile
              </h1>

              <p className="text-sm text-slate-500 mt-1 hidden sm:block">
                Manage your account and personal information.
              </p>
            </div>

            {/* ACTIVE BADGE */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-100">
              <CheckCircle2 size={17} className="text-emerald-600" />
              <span className="text-sm font-semibold text-emerald-700">
                Active
              </span>
            </div>

          </div>
        </div>

        {/* =====================================
            PROFILE CARD
        ====================================== */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">

          {/* PROFILE TOP SECTION */}
          <div className="p-5 sm:p-8 lg:p-10">

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7">

              {/* AVATAR + USER DETAILS */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-5">

                {/* PROFILE PHOTO */}
                <div className="relative shrink-0 w-28 h-28 sm:w-32 sm:h-32">

                  <div className="w-full h-full rounded-3xl border border-slate-200 bg-violet-50 overflow-hidden flex items-center justify-center">

                    {hasProfilePhoto ? (
                      <img
                        src={user.profilePhoto}
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <UserRound
                        size={62}
                        strokeWidth={1.4}
                        className="text-violet-400"
                      />
                    )}

                  </div>

                  {/* PHOTO CAMERA ICON */}
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute -bottom-2 -right-2 w-10 h-10 rounded-xl bg-violet-600 hover:bg-violet-700 text-white border-4 border-white flex items-center justify-center shadow-sm transition disabled:opacity-50"
                    aria-label="Change profile photo"
                  >
                    <Camera size={17} />
                  </button>

                  {/* ONLINE STATUS */}
                  <div className="absolute top-2 right-2 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full" />

                </div>

                {/* USER DETAILS */}
                <div className="min-w-0">

                  <div className="text-xs font-semibold text-slate-400 tracking-wider uppercase mb-2">
                    Welcome back
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 break-words">
                    {user.name}
                  </h2>

                  <p className="text-slate-500 text-sm sm:text-base mt-2 break-all">
                    {user.email}
                  </p>

                  {/* ROLE + STATUS */}
                  <div className="flex flex-wrap items-center gap-2 mt-4">

                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-50 border border-violet-100 text-violet-700 text-xs font-semibold">
                      {user.role === "admin" && <ShieldCheck size={14} />}
                      {user.role === "mechanic" && <Wrench size={14} />}
                      {user.role === "user" && <UserRound size={14} />}

                      {roleLabel[user.role] || user.role}
                    </span>

                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      Active Account
                    </span>

                  </div>

                </div>

              </div>

              {/* PHOTO ACTIONS */}
              <div className="flex flex-wrap items-center gap-3">

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={handlePhotoSelect}
                />

                <button
                  type="button"
                  disabled={loading}
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold transition disabled:opacity-50"
                >
                  <ImagePlus size={17} />
                  {hasProfilePhoto ? "Change Photo" : "Add Photo"}
                </button>

                {hasProfilePhoto && (
                  <button
                    type="button"
                    onClick={() => setIsDeletePopupOpen(true)}
                    className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-red-200 bg-white hover:bg-red-50 text-red-600 text-sm font-semibold transition"
                  >
                    <Trash2 size={17} />
                    Delete Photo
                  </button>
                )}

              </div>

            </div>
          </div>

          {/* =====================================
              PERSONAL INFORMATION
          ====================================== */}
          <div className="border-t border-slate-100 p-5 sm:p-8 lg:p-10">

            {/* SECTION HEADER */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">

              <div>
                <div className="flex items-center gap-2 text-violet-600 text-xs font-bold tracking-wider uppercase mb-2">
                  <UserRound size={15} />
                  Personal Details
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Personal Information
                </h3>

                <p className="text-sm text-slate-500 mt-1">
                  Your account details and contact information.
                </p>
              </div>

              {/* EDIT PROFILE */}
              <button
                type="button"
                onClick={() => dispatch(openEditProfilePopup())}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-violet-50 hover:bg-violet-100 border border-violet-100 text-violet-700 font-semibold text-sm transition"
              >
                <Pencil size={16} />
                Edit Profile
                <ChevronRight size={16} />
              </button>

            </div>

            {/* INFORMATION GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              {/* NAME */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-violet-200 hover:shadow-sm transition">

                <div className="flex items-center gap-4">

                  <div className="w-12 h-12 rounded-xl bg-violet-50 flex items-center justify-center shrink-0">
                    <UserRound size={21} className="text-violet-600" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm text-slate-500">
                      Full Name
                    </p>

                    <p className="font-semibold text-slate-900 mt-1 break-words">
                      {user.name}
                    </p>
                  </div>

                </div>
              </div>

              {/* EMAIL */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-violet-200 hover:shadow-sm transition">

                <div className="flex items-center gap-4">

                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                    <Mail size={21} className="text-blue-600" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm text-slate-500">
                      Email Address
                    </p>

                    <p className="font-semibold text-slate-900 mt-1 break-all">
                      {user.email}
                    </p>
                  </div>

                </div>
              </div>

              {/* PHONE */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-violet-200 hover:shadow-sm transition">

                <div className="flex items-center gap-4">

                  <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                    <Phone size={21} className="text-emerald-600" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm text-slate-500">
                      Phone Number
                    </p>

                    <p className="font-semibold text-slate-900 mt-1">
                      {user.phone || "Not provided"}
                    </p>
                  </div>

                </div>
              </div>

              {/* ACCOUNT TYPE */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-violet-200 hover:shadow-sm transition">

                <div className="flex items-center gap-4">

                  <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
                    <ShieldCheck size={21} className="text-amber-600" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm text-slate-500">
                      Account Type
                    </p>

                    <p className="font-semibold text-slate-900 mt-1">
                      {roleLabel[user.role] || user.role}
                    </p>
                  </div>

                </div>
              </div>

            </div>
          </div>

          {/* =====================================
              MECHANIC SHOP ADDRESS
          ====================================== */}
          {user.role === "mechanic" && (
            <div className="border-t border-slate-100 p-5 sm:p-8 lg:p-10">

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 rounded-2xl border border-violet-100 bg-violet-50/50 p-5 sm:p-6">

                <div className="flex items-start gap-4">

                  <div className="w-12 h-12 rounded-xl bg-white border border-violet-100 flex items-center justify-center shrink-0">
                    <MapPin size={22} className="text-violet-600" />
                  </div>

                  <div>
                    <div className="text-xs font-bold text-violet-600 tracking-wider uppercase mb-2">
                      Workshop Details
                    </div>

                    <h3 className="text-lg font-bold text-slate-900">
                      Shop Location
                    </h3>

                    <p className="text-sm text-slate-500 mt-1">
                      Manage your workshop address and location.
                    </p>
                  </div>

                </div>

                <button
                  type="button"
                  onClick={() => dispatch(openEditAddressPopup())}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold transition"
                >
                  <MapPin size={17} />
                  Change Address
                  <ChevronRight size={16} />
                </button>

              </div>
            </div>
          )}

        </div>

        {/* =====================================
            FOOTER
        ====================================== */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-6 px-1">

          <div className="flex items-center gap-2 text-slate-400 text-xs sm:text-sm">
            <Settings2 size={16} />
            Your account is securely managed by FixNear.
          </div>

          <div className="flex items-center gap-1.5 text-emerald-600 text-xs font-medium">
            <ShieldCheck size={15} />
            Secure Account
          </div>

        </div>

      </div>

      {/* =====================================
          EDIT PROFILE POPUP
      ====================================== */}
      {isEditProfilePopupOpen && <UpdateProfilePopup />}

      {/* =====================================
          ADDRESS POPUP PLACEHOLDER
          Replace with UpdateAddressPopup
      ====================================== */}
      {isEditAddressPopupOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/40 backdrop-blur-sm p-4">

          <div className="bg-white rounded-3xl p-7 max-w-sm w-full shadow-2xl text-center">

            <div className="w-16 h-16 rounded-2xl bg-violet-50 flex items-center justify-center mx-auto mb-4">
              <MapPin size={30} className="text-violet-600" />
            </div>

            <h3 className="text-xl font-bold text-slate-900">
              Update Shop Address
            </h3>

            <p className="text-sm text-slate-500 mt-2">
              Connect your UpdateAddressPopup component here.
            </p>

            <button
              type="button"
              onClick={() => dispatch(closeEditAddressPopup())}
              className="mt-6 w-full py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-semibold transition"
            >
              Close
            </button>

          </div>
        </div>
      )}

      {/* =====================================
          DELETE PHOTO CONFIRMATION
      ====================================== */}
      {isDeletePopupOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 backdrop-blur-sm p-4"
          onClick={() => !isDeletingPhoto && setIsDeletePopupOpen(false)}
        >

          <div
            className="bg-white w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden"
            onClick={(event) => event.stopPropagation()}
          >

            {/* MODAL CLOSE */}
            <div className="flex justify-end p-4 pb-0">
              <button
                type="button"
                onClick={() => setIsDeletePopupOpen(false)}
                disabled={isDeletingPhoto}
                className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition"
              >
                <X size={19} />
              </button>
            </div>

            {/* MODAL CONTENT */}
            <div className="px-7 pb-7 text-center">

              <div className="w-16 h-16 mx-auto rounded-2xl bg-red-50 flex items-center justify-center mb-5">
                <Trash2 size={27} className="text-red-500" />
              </div>

              <h3 className="text-xl font-bold text-slate-900">
                Delete Profile Photo?
              </h3>

              <p className="text-sm text-slate-500 leading-6 mt-3">
                Are you sure you want to remove your profile photo? You can
                upload a new photo anytime.
              </p>

              {/* MODAL BUTTONS */}
              <div className="flex gap-3 mt-7">

                <button
                  type="button"
                  onClick={() => setIsDeletePopupOpen(false)}
                  disabled={isDeletingPhoto}
                  className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold text-sm transition"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleDeletePhoto}
                  disabled={isDeletingPhoto}
                  className="flex-1 py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white font-semibold text-sm flex items-center justify-center gap-2 transition disabled:opacity-60"
                >
                  {isDeletingPhoto ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Removing
                    </>
                  ) : (
                    <>
                      <Trash2 size={16} />
                      Delete
                    </>
                  )}
                </button>

              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};
