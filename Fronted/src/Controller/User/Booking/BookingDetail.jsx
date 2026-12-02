import React, { useEffect, useState } from "react";
import {
  useLocation,
  useNavigate,
  useParams,
  Navigate,
} from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { getChatByBookingThunk } from "../../../Store/Chat/ChatApi";

import {
  getBookingDetailsThunk,
  cancelBookingThunk,
  acceptMechanicPriceThunk,
} from "../../../Store/Booking/UserBooking/UserBookingApi";

import toast from "react-hot-toast";

import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  User,
  Wrench,
  Phone,
  Mail,
  ClipboardList,
  X,
  AlertTriangle,
  Loader2,
  MessageCircle,
  Star,
  CheckCircle2,
} from "lucide-react";

export const BookingDetail = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { bookingId } = useParams();

  const { isAuthorized } = useSelector((state) => state.userReducer);

  const {
    booking: fetchedBooking,
    loading,
    actionLoading,
  } = useSelector((state) => state.UserBookingReducer);

  const [showCancelPopup, setShowCancelPopup] = useState(false);
  const [cancelLoading, setCancelLoading] = useState(false);
  const [priceLoading, setPriceLoading] = useState(false);
  const [chatLoading, setChatLoading] = useState(false);

  // Booking received from MyBookingCard
  const passedBooking = location.state?.booking;

  // Prefer latest API response
  const booking =
    fetchedBooking?._id === bookingId ? fetchedBooking : passedBooking;

  // Fetch booking details
  useEffect(() => {
    if (isAuthorized && bookingId) {
      dispatch(getBookingDetailsThunk(bookingId));
    }
  }, [dispatch, isAuthorized, bookingId]);

  // Authentication
  if (!isAuthorized) {
    return <Navigate to="/" replace />;
  }

  // Booking information
  const mechanic = booking?.mechanic || {};
  const mechanicUser = mechanic?.user || {};
  const user = booking?.user || {};

  const mechanicAddress = booking?.mechanicAddress || {};
  const userAddress = booking?.userAddress || {};

  // Customer review
  const review = booking?.review || null;

  // Price acceptance condition
  const isPriceAvailable =
    booking?.mechanicPrice !== null && booking?.mechanicPrice !== undefined;

  const isPriceAccepted =
    booking?.finalPrice !== null && booking?.finalPrice !== undefined;

  const canAcceptPrice =
    booking?.status === "accepted" && isPriceAvailable && !isPriceAccepted;

  // Format price
  const formatPrice = (price) => {
    if (price === null || price === undefined) {
      return "Not set";
    }

    return `₹${Number(price).toLocaleString("en-IN")}`;
  };

  // Format date
  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Format address
  const getAddress = (address) => {
    return [
      address?.addressLine,
      address?.landmark,
      address?.city,
      address?.state,
      address?.pincode,
    ]
      .filter(Boolean)
      .join(", ");
  };

  // Status styles
  const getStatusStyle = (status) => {
    const styles = {
      pending: "bg-amber-50 text-amber-700 border-amber-200",
      accepted: "bg-blue-50 text-blue-700 border-blue-200",
      rejected: "bg-red-50 text-red-700 border-red-200",
      "in-progress": "bg-purple-50 text-purple-700 border-purple-200",
      completed: "bg-green-50 text-green-700 border-green-200",
      cancelled: "bg-slate-100 text-slate-600 border-slate-200",
    };

    return styles[status] || "bg-slate-100 text-slate-600 border-slate-200";
  };

  // OPEN CHAT
  const handleOpenChat = async () => {
    if (!booking?._id) {
      toast.error("Booking details not found");
      return;
    }

    try {
      setChatLoading(true);

      const response = await dispatch(
        getChatByBookingThunk(booking._id),
      ).unwrap();

      const chatId = response?.chat?._id;

      if (!chatId) {
        toast.error("Chat not found");
        return;
      }

      navigate(`/chat/${chatId}`);
    } catch (error) {
      toast.error(error?.message || error?.error || "Unable to open chat");
    } finally {
      setChatLoading(false);
    }
  };

  // ACCEPT MECHANIC PRICE
  const handleAcceptPrice = async () => {
    if (!booking?._id) {
      toast.error("Booking details not found");
      return;
    }

    if (booking.status !== "accepted") {
      toast.error("Booking is not ready for price confirmation");
      return;
    }

    if (!isPriceAvailable) {
      toast.error("Mechanic has not provided a price yet");
      return;
    }

    if (isPriceAccepted) {
      toast.error("Price has already been confirmed");
      return;
    }

    try {
      setPriceLoading(true);

      const response = await dispatch(
        acceptMechanicPriceThunk(booking._id),
      ).unwrap();

      toast.success(
        response?.message || "Mechanic price accepted successfully!",
      );

      // Refresh latest booking details
      await dispatch(getBookingDetailsThunk(booking._id)).unwrap();
    } catch (error) {
      toast.error(
        error?.message || error?.error || "Unable to accept mechanic price",
      );
    } finally {
      setPriceLoading(false);
    }
  };

  // CANCEL BOOKING
  const handleCancelBooking = async () => {
    if (!booking?._id) return;

    try {
      setCancelLoading(true);

      const response = await dispatch(cancelBookingThunk(booking._id)).unwrap();

      toast.success(response?.message || "Booking cancelled successfully!");

      setShowCancelPopup(false);

      await dispatch(getBookingDetailsThunk(booking._id)).unwrap();
    } catch (error) {
      toast.error(error?.message || error?.error || "Unable to cancel booking");
    } finally {
      setCancelLoading(false);
    }
  };

  // Reusable detail row
  const DetailRow = ({ icon: Icon, label, value }) => (
    <div className="flex items-start gap-3">
      <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
        <Icon size={17} />
      </div>

      <div className="min-w-0">
        <p className="text-xs text-slate-400">{label}</p>

        <p className="mt-1 break-words text-sm font-medium text-slate-700">
          {value || "Not available"}
        </p>
      </div>
    </div>
  );

  // Loading
  if (loading && !booking) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 size={35} className="animate-spin text-blue-600" />
      </div>
    );
  }

  // Not found
  if (!booking) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <h2 className="text-xl font-bold text-slate-800">Booking Not Found</h2>

        <button
          onClick={() => navigate("/my-bookings")}
          className="rounded-lg bg-blue-600 px-5 py-2 text-white"
        >
          Back to Bookings
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-5xl">
        {/* BACK BUTTON */}
        <button
          onClick={() => navigate("/my-bookings")}
          className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-blue-600"
        >
          <ArrowLeft size={18} />
          Back to My Bookings
        </button>

        {/* HEADER */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">
              Booking Details
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Booking ID: #{booking._id?.slice(-8)?.toUpperCase()}
            </p>
          </div>

          <span
            className={`rounded-full border px-4 py-2 text-sm font-semibold capitalize ${getStatusStyle(
              booking.status,
            )}`}
          >
            {booking.status?.replace("-", " ")}
          </span>
        </div>

        <div className="space-y-5">
          {/* SERVICE INFORMATION */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-5 flex items-center gap-2 font-bold text-slate-800">
              <Wrench size={19} className="text-blue-600" />
              Service Information
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">
              <DetailRow
                icon={Wrench}
                label="Service"
                value={booking.service}
              />

              <DetailRow
                icon={CalendarDays}
                label="Booking Date"
                value={formatDate(booking.createdAt)}
              />

              <DetailRow
                icon={ClipboardList}
                label="Description"
                value={booking.description}
              />
            </div>
          </section>

          {/* MECHANIC INFORMATION */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-5 font-bold text-slate-800">
              Mechanic Information
            </h2>

            <div className="mb-5 flex items-center gap-3">
              {mechanicUser.profilePhoto ? (
                <img
                  src={mechanicUser.profilePhoto}
                  alt="Mechanic"
                  className="h-14 w-14 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <User size={25} />
                </div>
              )}

              <div>
                <h3 className="font-semibold text-slate-800">
                  {mechanicUser.name || "Mechanic"}
                </h3>

                <p className="text-sm text-slate-500">
                  {mechanic.shopName || "Repair Shop"}
                </p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <DetailRow
                icon={Phone}
                label="Phone"
                value={mechanicUser.phone}
              />

              <DetailRow icon={Mail} label="Email" value={mechanicUser.email} />

              <DetailRow
                icon={MapPin}
                label="Shop Address"
                value={getAddress(mechanicAddress)}
              />
            </div>

            {/* MESSAGE MECHANIC */}
            <button
              onClick={handleOpenChat}
              disabled={chatLoading}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {chatLoading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Opening Chat...
                </>
              ) : (
                <>
                  <MessageCircle size={18} />
                  Message {mechanicUser.name || "Mechanic"}
                </>
              )}
            </button>
          </section>

          {/* CUSTOMER REVIEW */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-5 flex items-center gap-2 font-bold text-slate-800">
              <Star size={19} className="text-amber-500" />
              Your Review
            </h2>

            {review ? (
              <div className="rounded-xl border border-amber-100 bg-amber-50/50 p-4">
                <div className="flex flex-wrap items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={22}
                      className={
                        star <= review.rating
                          ? "fill-amber-400 text-amber-400"
                          : "text-slate-300"
                      }
                    />
                  ))}

                  <span className="ml-2 text-sm font-bold text-slate-700">
                    {review.rating}/5
                  </span>
                </div>

                <p className="mt-3 break-words text-sm leading-6 text-slate-600">
                  {review.comment || "No comment provided."}
                </p>

                {review.createdAt && (
                  <p className="mt-3 text-xs text-slate-400">
                    Reviewed on {formatDate(review.createdAt)}
                  </p>
                )}
              </div>
            ) : (
              <div className="rounded-xl bg-slate-50 px-4 py-6 text-center">
                <Star size={30} className="mx-auto text-slate-300" />

                <p className="mt-2 font-medium text-slate-600">
                  No review added yet
                </p>

                <p className="mt-1 text-sm text-slate-400">
                  You haven't submitted a review for this booking.
                </p>
              </div>
            )}
          </section>

          {/* CUSTOMER INFORMATION */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-5 font-bold text-slate-800">
              Customer Information
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">
              <DetailRow icon={User} label="Customer Name" value={user.name} />

              <DetailRow icon={Phone} label="Phone" value={user.phone} />

              <DetailRow icon={Mail} label="Email" value={user.email} />

              <DetailRow
                icon={MapPin}
                label="Service Address"
                value={getAddress(userAddress)}
              />
            </div>
          </section>

          {/* PAYMENT INFORMATION */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-5 font-bold text-slate-800">Payment Details</h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                ["Your Offer", booking.userOffer],
                ["Mechanic Price", booking.mechanicPrice],
                ["Final Price", booking.finalPrice],
              ].map(([label, price]) => (
                <div key={label} className="rounded-xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">{label}</p>

                  <p className="mt-2 text-lg font-bold text-slate-800">
                    {formatPrice(price)}
                  </p>
                </div>
              ))}
            </div>

            {/* ACCEPT PRICE BUTTON */}
            {canAcceptPrice && (
              <div className="mt-5 rounded-xl border border-blue-200 bg-blue-50 p-5">
                <div className="flex items-start gap-3">
                  <div className="rounded-full bg-blue-100 p-2 text-blue-600">
                    <CheckCircle2 size={22} />
                  </div>

                  <div>
                    <h3 className="font-bold text-blue-900">
                      Mechanic has sent a price quote!
                    </h3>

                    <p className="mt-1 text-sm text-blue-700">
                      Please review the quoted price before confirming.
                    </p>

                    <p className="mt-3 text-2xl font-bold text-blue-900">
                      {formatPrice(booking.mechanicPrice)}
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleAcceptPrice}
                  disabled={priceLoading || actionLoading}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {priceLoading || actionLoading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Confirming Price...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 size={18} />
                      Accept Price
                    </>
                  )}
                </button>
              </div>
            )}

            {/* PRICE ACCEPTED MESSAGE */}
            {isPriceAccepted && (
              <div className="mt-5 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4">
                <CheckCircle2 size={22} className="shrink-0 text-green-600" />

                <div>
                  <h3 className="font-bold text-green-800">
                    Price Accepted Successfully
                  </h3>

                  <p className="mt-1 text-sm text-green-700">
                    You have confirmed the mechanic's quoted price of{" "}
                    <strong>{formatPrice(booking.finalPrice)}</strong>.
                  </p>
                </div>
              </div>
            )}
          </section>

          {/* CANCEL BOOKING BUTTON */}
          {booking.status === "pending" && (
            <div className="flex justify-end">
              <button
                onClick={() => setShowCancelPopup(true)}
                className="rounded-xl border border-red-200 bg-white px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
              >
                Cancel Booking
              </button>
            </div>
          )}
        </div>
      </div>

      {/* CANCEL CONFIRMATION POPUP */}
      {showCancelPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
                <AlertTriangle size={25} />
              </div>

              <button
                onClick={() => setShowCancelPopup(false)}
                disabled={cancelLoading}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 disabled:opacity-50"
              >
                <X size={20} />
              </button>
            </div>

            <h2 className="mt-4 text-xl font-bold text-slate-800">
              Cancel Booking?
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Are you sure you want to cancel this booking? This action will
              cancel your current repair request.
            </p>

            <div className="mt-4 rounded-lg bg-red-50 p-3">
              <p className="text-xs font-medium text-red-600">
                Booking ID: #{booking._id?.slice(-8)?.toUpperCase()}
              </p>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowCancelPopup(false)}
                disabled={cancelLoading}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
              >
                Keep Booking
              </button>

              <button
                onClick={handleCancelBooking}
                disabled={cancelLoading}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {cancelLoading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Cancelling...
                  </>
                ) : (
                  "Confirm Cancel"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
