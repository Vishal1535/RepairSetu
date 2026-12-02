import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { GetNearbyMechanicDetailsThunk } from "../../../Store/Mechanic/MechanicApi";
import { NavBar } from "../../Navbar/NavBar";

import {
  UserRound,
  MapPin,
  Phone,
  Mail,
  Wrench,
  BriefcaseBusiness,
  IndianRupee,
  Star,
  CheckCircle,
  CalendarCheck,
  ArrowLeft,
  Loader2,
  ShieldCheck,
  Award,
  Navigation,
  MessageSquare,
} from "lucide-react";

import toast from "react-hot-toast";

export const MechanicDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { mechanicDetails, detailsLoading, detailsError } = useSelector(
    (state) => state.mechanicReducer,
  );

  const { isAuthorized } = useSelector((state) => state.userReducer);

  useEffect(() => {
    if (id) {
      dispatch(GetNearbyMechanicDetailsThunk(id));
    }
  }, [dispatch, id]);

  // Book Service
  const handleBookService = () => {
    if (!isAuthorized) {
      toast.error("Please Login First");
      return;
    }

    navigate(`/book-service/${id}`);
  };

  // Format Price
  const formatPrice = (price) => {
    if (price == null || price === "") return "Not specified";

    return `₹${Number(price).toLocaleString("en-IN")}`;
  };

  const errorMessage =
    typeof detailsError === "string"
      ? detailsError
      : detailsError?.message || "Mechanic details not found";

  // Loading
  if (detailsLoading) {
    return (
      <div className="min-h-screen bg-[#f8f9fc] flex items-center justify-center">
        <div className="text-center">
          <Loader2 size={32} className="animate-spin text-violet-600 mx-auto" />

          <p className="text-sm text-gray-500 mt-3">
            Loading mechanic details...
          </p>
        </div>
      </div>
    );
  }

  // Error
  if (detailsError || !mechanicDetails) {
    return (
      <div className="min-h-screen bg-[#f8f9fc] flex items-center justify-center px-4">
        <div className="bg-white border border-gray-100 rounded-2xl p-7 text-center max-w-sm w-full">
          <Wrench size={32} className="text-gray-400 mx-auto" />

          <h2 className="text-lg font-bold text-gray-800 mt-3">
            Mechanic Not Found
          </h2>

          <p className="text-sm text-gray-500 mt-2">{errorMessage}</p>

          <button
            onClick={() => navigate(-1)}
            className="mt-5 px-5 py-2.5 rounded-lg bg-violet-600 text-white text-sm font-semibold"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const mechanic = mechanicDetails;
  const user = mechanic.user || {};
  const address = mechanic.address || {};

  const reviews = mechanic.reviews || {};

  const averageRating = reviews.averageRating ?? mechanic.rating ?? 0;

  const totalReviews = reviews.totalReviews ?? mechanic.totalReviews ?? 0;

  const reviewItems = reviews.items || [];

  // Full Address
  const fullAddress = [
    address.addressLine,
    address.landmark,
    address.city,
    address.state,
    address.pincode,
  ]
    .filter(Boolean)
    .join(", ");

  // Mechanic Stats
  const stats = [
    {
      label: "Experience",
      value: `${mechanic.experience ?? "N/A"} Years`,
      icon: BriefcaseBusiness,
    },
    {
      label: "Service Charges",
      value: formatPrice(mechanic.serviceCharges),
      icon: IndianRupee,
    },
    {
      label: "Rating",
      value: `${averageRating} / 5`,
      icon: Star,
    },
    {
      label: "Repairs Done",
      value: mechanic.completedRepairs ?? 0,
      icon: CheckCircle,
    },
  ];

  return (
    <>
      <NavBar />

      <div className="min-h-screen bg-[#f8f9fc] px-4 py-6 sm:py-8">
        <div className="max-w-5xl mx-auto">
          {/* Top Bar */}
          <div className="flex items-center justify-between mb-5">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-violet-600 transition"
            >
              <ArrowLeft size={17} />
              Back to Mechanics
            </button>

            <span className="hidden sm:flex items-center gap-1.5 text-xs text-gray-500">
              <ShieldCheck size={15} className="text-green-600" />
              FixNear Mechanic Profile
            </span>
          </div>

          {/* Main Card */}
          <div className="bg-white border border-gray-200 rounded-2xl shadow-[0_3px_15px_rgba(0,0,0,0.025)] overflow-hidden">
            {/* Profile Section */}
            <div className="p-5 sm:p-7">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                {user.profilePhoto ? (
                  <img
                    src={user.profilePhoto}
                    alt={user.name || "Mechanic"}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    className="w-20 h-20 rounded-2xl object-cover border border-gray-200 bg-gray-50"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center">
                    <UserRound size={35} />
                  </div>
                )}

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    {mechanic.isApproved && (
                      <span className="flex items-center gap-1 text-[10px] font-bold text-green-700 bg-green-50 px-2 py-1 rounded-md">
                        <ShieldCheck size={12} />
                        VERIFIED
                      </span>
                    )}

                    <span
                      className={`flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-md ${
                        mechanic.isAvailable
                          ? "text-green-700 bg-green-50"
                          : "text-red-600 bg-red-50"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          mechanic.isAvailable ? "bg-green-500" : "bg-red-500"
                        }`}
                      />

                      {mechanic.isAvailable ? "AVAILABLE" : "UNAVAILABLE"}
                    </span>
                  </div>

                  <h1 className="text-xl sm:text-2xl font-bold text-gray-900 truncate">
                    {user.name || "Mechanic"}
                  </h1>

                  <p className="text-sm text-gray-500 mt-1">
                    {mechanic.shopName || "Repair Service"}
                  </p>

                  <div className="flex items-center gap-1.5 mt-2 text-xs text-gray-500">
                    <MapPin size={13} className="text-violet-600" />

                    {address.city || "Location not available"}
                    {address.state ? `, ${address.state}` : ""}
                  </div>
                </div>

                {/* Rating Badge */}
                <div className="flex items-center gap-2 self-start sm:self-center bg-amber-50 border border-amber-100 px-3 py-2 rounded-xl">
                  <Star size={17} fill="#f59e0b" className="text-amber-500" />

                  <div>
                    <p className="text-sm font-bold text-gray-900">
                      {averageRating}/5
                    </p>

                    <p className="text-[10px] text-gray-500">
                      {totalReviews} Reviews
                    </p>
                  </div>
                </div>
              </div>

              {/* About */}
              <div className="mt-6 pt-5 border-t border-gray-100">
                <h2 className="text-sm font-bold text-gray-900 mb-2">About</h2>

                <p className="text-sm text-gray-500 leading-6">
                  {mechanic.bio || "No description available."}
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="px-5 sm:px-7 pb-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {stats.map((stat, index) => {
                  const Icon = stat.icon;

                  return (
                    <div
                      key={index}
                      className="bg-[#faf9fc] border border-gray-100 rounded-xl p-3.5"
                    >
                      <div className="flex items-center gap-2 text-violet-600 mb-2">
                        <Icon size={17} />

                        <span className="text-[11px] text-gray-500 font-medium">
                          {stat.label}
                        </span>
                      </div>

                      <p className="text-base font-bold text-gray-900 break-words">
                        {stat.value}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Details Grid */}
            <div className="border-t border-gray-100 px-5 sm:px-7 py-6 grid md:grid-cols-2 gap-8">
              {/* Left Column */}
              <div>
                {/* Services */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Wrench size={17} className="text-violet-600" />

                    <h2 className="text-sm font-bold text-gray-900">
                      Services Offered
                    </h2>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {mechanic.services?.length > 0 ? (
                      mechanic.services.map((service, index) => (
                        <span
                          key={index}
                          className="px-3 py-2 text-xs font-semibold text-violet-700 bg-violet-50 border border-violet-100 rounded-lg"
                        >
                          {service}
                        </span>
                      ))
                    ) : (
                      <p className="text-sm text-gray-400">
                        No services listed.
                      </p>
                    )}
                  </div>
                </div>

                {/* Skills */}
                <div className="mt-7">
                  <div className="flex items-center gap-2 mb-3">
                    <Award size={17} className="text-violet-600" />

                    <h2 className="text-sm font-bold text-gray-900">
                      Skills & Expertise
                    </h2>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {mechanic.skills?.length > 0 ? (
                      mechanic.skills.map((skill, index) => (
                        <span
                          key={index}
                          className="px-3 py-2 text-xs font-medium text-gray-600 bg-gray-50 border border-gray-200 rounded-lg"
                        >
                          {skill}
                        </span>
                      ))
                    ) : (
                      <p className="text-sm text-gray-400">No skills listed.</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div>
                {/* Contact */}
                <div>
                  <h2 className="text-sm font-bold text-gray-900 mb-3">
                    Contact Information
                  </h2>

                  <div className="space-y-2.5">
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
                      <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center text-violet-600">
                        <Phone size={16} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-[10px] text-gray-400">
                          Phone Number
                        </p>

                        <p className="text-sm font-semibold text-gray-800 break-all">
                          {user.phone || "Not available"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
                      <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center text-violet-600">
                        <Mail size={16} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-[10px] text-gray-400">
                          Email Address
                        </p>

                        <p className="text-sm font-semibold text-gray-800 break-all">
                          {user.email || "Not available"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Address */}
                <div className="mt-6">
                  <h2 className="text-sm font-bold text-gray-900 mb-3">
                    Shop Address
                  </h2>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
                    <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center text-violet-600 shrink-0">
                      <MapPin size={17} />
                    </div>

                    <div>
                      <p className="text-sm text-gray-700 leading-6">
                        {fullAddress || "Address not available"}
                      </p>

                      <p className="flex items-center gap-1.5 text-[11px] text-gray-400 mt-2">
                        <Navigation size={12} />
                        Registered shop location
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Reviews & Ratings */}
            <div className="border-t border-gray-100 px-5 sm:px-7 py-6">
              <div className="flex items-center gap-2 mb-5">
                <MessageSquare size={19} className="text-violet-600" />

                <h2 className="text-base font-bold text-gray-900">
                  Reviews & Ratings
                </h2>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                {/* Rating Summary */}
                <div className="bg-[#faf9fc] border border-gray-100 rounded-xl p-5">
                  <div className="flex items-center gap-3">
                    <h3 className="text-4xl font-bold text-gray-900">
                      {averageRating}
                    </h3>

                    <div>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            size={16}
                            fill={
                              star <= Math.round(averageRating)
                                ? "#f59e0b"
                                : "none"
                            }
                            className="text-amber-500"
                          />
                        ))}
                      </div>

                      <p className="text-xs text-gray-500 mt-1">
                        Out of 5 stars
                      </p>
                    </div>
                  </div>

                  <p className="text-sm font-semibold text-gray-700 mt-4">
                    {totalReviews} Customer Reviews
                  </p>
                </div>

                {/* Customer Feedback */}
                <div className="bg-white border border-gray-100 rounded-xl p-5">
                  <h3 className="text-sm font-bold text-gray-800 mb-3">
                    Customer Feedback
                  </h3>

                  {reviewItems.length > 0 ? (
                    <div className="space-y-4">
                      {reviewItems.map((review, index) => (
                        <div
                          key={review._id || index}
                          className="border-b border-gray-100 pb-3 last:border-0"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-sm font-semibold text-gray-800">
                              {review.user?.name || "Customer"}
                            </p>

                            <div className="flex items-center gap-1">
                              <Star
                                size={13}
                                fill="#f59e0b"
                                className="text-amber-500"
                              />

                              <span className="text-xs font-semibold text-gray-700">
                                {review.rating}/5
                              </span>
                            </div>
                          </div>

                          <p className="text-xs text-gray-500 mt-2 leading-5">
                            {review.comment}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center text-center py-5">
                      <MessageSquare size={28} className="text-gray-300 mb-2" />

                      <p className="text-sm font-semibold text-gray-600">
                        No reviews yet
                      </p>

                      <p className="text-xs text-gray-400 mt-1">
                        Customer feedback will appear here.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Booking Footer */}
            <div className="border-t border-gray-100 bg-[#fcfbfe] px-5 sm:px-7 py-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-base font-bold text-gray-900">
                    Need a repair service?
                  </h2>

                  <p className="text-xs text-gray-500 mt-1">
                    Book this mechanic for your repair needs.
                  </p>
                </div>

                <button
                  onClick={handleBookService}
                  disabled={!mechanic.isAvailable}
                  className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-bold transition shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <CalendarCheck size={17} />

                  {mechanic.isAvailable
                    ? "Book Service"
                    : "Currently Unavailable"}
                </button>
              </div>
            </div>
          </div>

          <p className="text-center text-[11px] text-gray-400 mt-4">
            Final service charges may depend on repair requirements and
            inspection.
          </p>
        </div>
      </div>
    </>
  );
};
