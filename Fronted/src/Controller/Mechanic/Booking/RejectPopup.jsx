import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { AlertTriangle, X, XCircle, LoaderCircle } from "lucide-react";

import { rejectBookingThunk } from "../../../Store/Booking/MechanicBooking/MechanicBookingApi";

import { closeRejectBookingPopup } from "../../../Store/Booking/MechanicBooking/MechanicBookingSlice";

export const RejectPopup = () => {
  const dispatch = useDispatch();

  const { selectedBookingId, actionLoading } = useSelector(
    (state) => state.mechanicBookingReducer,
  );

  const handleClose = () => {
    if (!actionLoading) {
      dispatch(closeRejectBookingPopup());
    }
  };

  const handleReject = async () => {
    if (!selectedBookingId || actionLoading) return;

    await dispatch(rejectBookingThunk(selectedBookingId));
  };

  return (
    <>
      <style>{`
        .reject-popup-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: rgba(28, 18, 43, 0.55);
          backdrop-filter: blur(5px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 18px;
          animation: rejectFadeIn 0.2s ease;
        }

        .reject-popup-box {
          width: 100%;
          max-width: 420px;
          background: #ffffff;
          border-radius: 20px;
          padding: 30px;
          text-align: center;
          position: relative;
          box-shadow: 0 20px 70px rgba(0, 0, 0, 0.18);
          animation: rejectSlideUp 0.25s ease;
        }

        .reject-close-btn {
          position: absolute;
          top: 15px;
          right: 15px;
          width: 34px;
          height: 34px;
          border: none;
          border-radius: 9px;
          background: #f5f2f8;
          color: #777080;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .reject-close-btn:hover {
          background: #eee8f5;
          color: #332443;
        }

        .reject-icon-wrapper {
          width: 68px;
          height: 68px;
          background: #fff0f0;
          color: #e34b4b;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
        }

        .reject-popup-box h2 {
          color: #271b35;
          font-size: 21px;
          font-weight: 750;
          margin: 0 0 10px;
        }

        .reject-popup-description {
          color: #898193;
          font-size: 14px;
          line-height: 1.7;
          margin: 0 0 20px;
        }

        .reject-booking-id {
          background: #f8f5fc;
          border: 1px solid #eee7f7;
          border-radius: 10px;
          padding: 12px;
          margin-bottom: 24px;
          text-align: left;
        }

        .reject-booking-id small {
          display: block;
          color: #93899f;
          font-size: 11px;
          margin-bottom: 5px;
        }

        .reject-booking-id strong {
          display: block;
          color: #7137c9;
          font-size: 12px;
          overflow-wrap: anywhere;
        }

        .reject-popup-actions {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .reject-popup-btn {
          border: none;
          border-radius: 10px;
          padding: 13px 10px;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          transition: 0.2s ease;
        }

        .reject-cancel-btn {
          background: #f3eff8;
          color: #655875;
        }

        .reject-cancel-btn:hover {
          background: #eae3f2;
        }

        .reject-confirm-btn {
          background: #e54848;
          color: #ffffff;
        }

        .reject-confirm-btn:hover {
          background: #cc3434;
        }

        .reject-popup-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        @keyframes rejectFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes rejectSlideUp {
          from {
            opacity: 0;
            transform: translateY(15px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @media (max-width: 420px) {
          .reject-popup-box {
            padding: 25px 18px;
          }

          .reject-popup-box h2 {
            font-size: 19px;
          }

          .reject-popup-btn {
            font-size: 12px;
          }
        }
      `}</style>

      <div
        className="reject-popup-overlay"
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) handleClose();
        }}
      >
        <div
          className="reject-popup-box"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reject-popup-title"
        >
          {/* Close Button */}
          <button
            className="reject-close-btn"
            onClick={handleClose}
            disabled={actionLoading}
            aria-label="Close popup"
          >
            <X size={19} />
          </button>

          {/* Warning Icon */}
          <div className="reject-icon-wrapper">
            <AlertTriangle size={32} />
          </div>

          {/* Heading */}
          <h2 id="reject-popup-title">Reject Booking?</h2>

          <p className="reject-popup-description">
            Are you sure you want to reject this booking request? Once rejected,
            this request will be removed from your pending bookings.
          </p>

          {/* Booking ID */}
          <div className="reject-booking-id">
            <small>Booking ID</small>
            <strong>{selectedBookingId || "Not available"}</strong>
          </div>

          {/* Action Buttons */}
          <div className="reject-popup-actions">
            <button
              className="reject-popup-btn reject-cancel-btn"
              onClick={handleClose}
              disabled={actionLoading}
            >
              Cancel
            </button>

            <button
              className="reject-popup-btn reject-confirm-btn"
              onClick={handleReject}
              disabled={actionLoading || !selectedBookingId}
            >
              {actionLoading ? (
                <>
                  <LoaderCircle size={16} />
                  Rejecting...
                </>
              ) : (
                <>
                  <XCircle size={16} />
                  Yes, Reject
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
