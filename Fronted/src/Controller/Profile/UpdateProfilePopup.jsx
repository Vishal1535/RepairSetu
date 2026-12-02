import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";

import {
  X,
  UserRound,
  Phone,
  LockKeyhole,
  Eye,
  EyeOff,
  Loader2,
  Save,
  ShieldCheck,
  Mail,
  ArrowRight,
  KeyRound,
  CheckCircle2,
} from "lucide-react";

import { closeEditProfilePopup } from "../../Store/User/userSlice";
import { UpdateProfileThunk } from "../../Store/User/userApi";

export const UpdateProfilePopup = () => {
  const dispatch = useDispatch();

  const { user, loading } = useSelector((state) => state.userReducer);

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);

  const [showNewPassword, setShowNewPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    currentPassword: "",
    newPassword: "",
  });

  // INITIAL DATA
  useEffect(() => {
    if (!user) return;

    setFormData({
      name: user.name || "",
      phone: user.phone || "",
      currentPassword: "",
      newPassword: "",
    });
  }, [user]);

  // INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // CLOSE POPUP
  const handleClose = () => {
    if (loading) return;

    dispatch(closeEditProfilePopup());
  };

  // SUBMIT FORM
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    const name = formData.name.trim();
    const phone = formData.phone.trim();

    if (!name) {
      toast.error("Name is required");
      return;
    }

    if (!phone) {
      toast.error("Phone number is required");
      return;
    }

    const isPasswordChanging =
      formData.currentPassword.trim() !== "" || formData.newPassword !== "";

    if (isPasswordChanging) {
      if (!formData.currentPassword || !formData.newPassword) {
        toast.error("Enter both current and new password");
        return;
      }

      if (formData.newPassword.length < 8) {
        toast.error("New password must be at least 8 characters");
        return;
      }
    }

    const payload = {
      name,
      phone,
    };

    if (isPasswordChanging) {
      payload.currentPassword = formData.currentPassword;

      payload.newPassword = formData.newPassword;
    }

    try {
      await dispatch(UpdateProfileThunk(payload)).unwrap();

      toast.success("Profile updated successfully");

      dispatch(closeEditProfilePopup());
    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : error?.message || "Profile update failed",
      );
    }
  };

  if (!user) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center
      bg-slate-950/50 backdrop-blur-sm p-3 sm:p-5"
      onClick={handleClose}
    >
      <div
        className="bg-white w-full max-w-lg rounded-3xl
        shadow-2xl overflow-hidden max-h-[92vh]
        flex flex-col border border-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div
          className="px-5 py-5 sm:px-7 sm:py-6
        border-b border-slate-100"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <div
                className="w-12 h-12 sm:w-14 sm:h-14
              rounded-2xl bg-violet-50 border border-violet-100
              flex items-center justify-center shrink-0"
              >
                <UserRound size={25} className="text-violet-600" />
              </div>

              <div>
                <div
                  className="flex items-center gap-1.5
                text-xs font-bold text-violet-600
                tracking-wider uppercase mb-1"
                >
                  <CheckCircle2 size={13} />
                  Account Settings
                </div>

                <h2
                  className="text-xl sm:text-2xl
                font-bold text-slate-900"
                >
                  Edit Profile
                </h2>

                <p
                  className="text-xs sm:text-sm
                text-slate-500 mt-1"
                >
                  Update your personal details
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              disabled={loading}
              className="w-9 h-9 flex items-center justify-center
              rounded-xl bg-slate-100 hover:bg-red-50
              hover:text-red-500 text-slate-500
              transition disabled:opacity-50"
            >
              <X size={19} />
            </button>
          </div>
        </div>

        {/* FORM */}
        <form
          id="profile-update-form"
          onSubmit={handleSubmit}
          className="flex-1 overflow-y-auto px-5 py-6
          sm:px-7 space-y-7"
        >
          {/* PERSONAL INFORMATION */}
          <section>
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-9 h-9 rounded-xl
              bg-violet-50 flex items-center justify-center"
              >
                <UserRound size={17} className="text-violet-600" />
              </div>

              <div>
                <h3 className="font-bold text-slate-900">
                  Personal Information
                </h3>

                <p className="text-xs text-slate-500 mt-0.5">
                  Your basic account details
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {/* NAME */}
              <div>
                <label
                  className="block text-sm font-semibold
                text-slate-700 mb-2"
                >
                  Full Name
                </label>

                <div className="relative">
                  <UserRound
                    size={18}
                    className="absolute left-4 top-1/2
                    -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    maxLength={100}
                    autoComplete="name"
                    required
                    className="w-full pl-11 pr-4 py-3.5
                    rounded-xl border border-slate-200
                    bg-slate-50/70 text-slate-800
                    placeholder:text-slate-400
                    focus:bg-white focus:border-violet-400
                    focus:ring-4 focus:ring-violet-50
                    outline-none transition-all"
                  />
                </div>
              </div>

              {/* PHONE */}
              <div>
                <label
                  className="block text-sm font-semibold
                text-slate-700 mb-2"
                >
                  Phone Number
                </label>

                <div className="relative">
                  <Phone
                    size={18}
                    className="absolute left-4 top-1/2
                    -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    maxLength={15}
                    autoComplete="tel"
                    required
                    className="w-full pl-11 pr-4 py-3.5
                    rounded-xl border border-slate-200
                    bg-slate-50/70 text-slate-800
                    placeholder:text-slate-400
                    focus:bg-white focus:border-violet-400
                    focus:ring-4 focus:ring-violet-50
                    outline-none transition-all"
                  />
                </div>
              </div>

              {/* EMAIL */}
              <div>
                <label
                  className="block text-sm font-semibold
                text-slate-700 mb-2"
                >
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2
                    -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="email"
                    value={user.email || ""}
                    disabled
                    className="w-full pl-11 pr-4 py-3.5
                    rounded-xl border border-slate-200
                    bg-slate-100/80 text-slate-500
                    cursor-not-allowed"
                  />
                </div>

                <p className="text-xs text-slate-400 mt-2">
                  Email address cannot be changed here.
                </p>
              </div>
            </div>
          </section>

          {/* SECURITY */}
          <section className="border-t border-slate-100 pt-6">
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-9 h-9 rounded-xl
              bg-emerald-50 flex items-center justify-center"
              >
                <ShieldCheck size={18} className="text-emerald-600" />
              </div>

              <div>
                <h3 className="font-bold text-slate-900">Account Security</h3>

                <p className="text-xs text-slate-500 mt-0.5">
                  Change your account password
                </p>
              </div>
            </div>

            {/* PASSWORD INFO */}
            <div
              className="flex items-start gap-3
            rounded-xl bg-emerald-50/70
            border border-emerald-100 p-3.5 mb-5"
            >
              <KeyRound
                size={17}
                className="text-emerald-600
                shrink-0 mt-0.5"
              />

              <p className="text-xs leading-5 text-emerald-700">
                Leave both password fields empty if you don't want to change
                your password.
              </p>
            </div>

            <div className="space-y-4">
              {/* CURRENT PASSWORD */}
              <div>
                <label
                  className="block text-sm font-semibold
                text-slate-700 mb-2"
                >
                  Current Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={18}
                    className="absolute left-4 top-1/2
                    -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type={showCurrentPassword ? "text" : "password"}
                    name="currentPassword"
                    value={formData.currentPassword}
                    onChange={handleChange}
                    placeholder="Enter current password"
                    autoComplete="current-password"
                    className="w-full pl-11 pr-12 py-3.5
                    rounded-xl border border-slate-200
                    bg-slate-50/70 text-slate-800
                    focus:bg-white focus:border-violet-400
                    focus:ring-4 focus:ring-violet-50
                    outline-none transition-all"
                  />

                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword((prev) => !prev)}
                    className="absolute right-4 top-1/2
                    -translate-y-1/2 text-slate-400
                    hover:text-violet-600"
                  >
                    {showCurrentPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              {/* NEW PASSWORD */}
              <div>
                <label
                  className="block text-sm font-semibold
                text-slate-700 mb-2"
                >
                  New Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={18}
                    className="absolute left-4 top-1/2
                    -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type={showNewPassword ? "text" : "password"}
                    name="newPassword"
                    value={formData.newPassword}
                    onChange={handleChange}
                    placeholder="Enter new password"
                    autoComplete="new-password"
                    className="w-full pl-11 pr-12 py-3.5
                    rounded-xl border border-slate-200
                    bg-slate-50/70 text-slate-800
                    focus:bg-white focus:border-violet-400
                    focus:ring-4 focus:ring-violet-50
                    outline-none transition-all"
                  />

                  <button
                    type="button"
                    onClick={() => setShowNewPassword((prev) => !prev)}
                    className="absolute right-4 top-1/2
                    -translate-y-1/2 text-slate-400
                    hover:text-violet-600"
                  >
                    {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                <p className="text-xs text-slate-400 mt-2">
                  Minimum 8 characters.
                </p>
              </div>
            </div>
          </section>
        </form>

        {/* FOOTER */}
        <div
          className="border-t border-slate-100
        bg-white px-5 py-4 sm:px-7"
        >
          <div
            className="flex flex-col-reverse
          sm:flex-row sm:justify-end gap-3"
          >
            <button
              type="button"
              onClick={handleClose}
              disabled={loading}
              className="px-5 py-3 rounded-xl
              border border-slate-200 bg-white
              hover:bg-slate-50 text-slate-700
              font-semibold text-sm transition
              disabled:opacity-50"
            >
              Cancel
            </button>

            {/* IMPORTANT: FORM ATTRIBUTE */}
            <button
              type="submit"
              form="profile-update-form"
              disabled={loading}
              className="px-5 py-3 rounded-xl
              bg-violet-600 hover:bg-violet-700
              text-white font-semibold text-sm
              flex items-center justify-center gap-2
              shadow-sm shadow-violet-100
              transition disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  Saving Changes...
                </>
              ) : (
                <>
                  <Save size={17} />
                  Save Changes
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
