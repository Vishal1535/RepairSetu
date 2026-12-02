import React from "react";

import { NearbyMechanicCard } from "./NearbyMechanicCard";

import { getNearbyMechanicsThunks } from "../../../Store/Mechanic/MechanicApi";

import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-hot-toast";

import {
  Loader2,
  Wrench,
  AlertCircle,
  ShieldCheck,
  RefreshCw,
  MapPin,
} from "lucide-react";

export const NearbyMechanic = () => {
  const dispatch = useDispatch();

  const {
    mechanics = [],
    count = 0,
    loading = false,
    error = null,
  } = useSelector((state) => state.mechanicReducer);

  const errorMessage =
    typeof error === "string" ? error : error?.message || null;

  const handleRetry = async () => {
    try {
      const savedLocation = sessionStorage.getItem("fixnear_user_location");

      if (!savedLocation) {
        toast.error("Please select your location from the map first.");
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const location = JSON.parse(savedLocation);

      if (
        !Array.isArray(location.position) ||
        location.position.length !== 2 ||
        !location.position.every(Number.isFinite)
      ) {
        toast.error("Invalid location. Please select your location again.");
        return;
      }

      const [latitude, longitude] = location.position;

      const result = await dispatch(
        getNearbyMechanicsThunks({
          latitude,
          longitude,
          radius: 3000,
        }),
      );

      if (getNearbyMechanicsThunks.fulfilled.match(result)) {
        const mechanicCount = result.payload?.count ?? 0;

        if (mechanicCount > 0) {
          toast.success(`${mechanicCount} mechanics found!`);
        } else {
          toast("No mechanics found within 3 KM.", {
            icon: "📍",
          });
        }
      } else {
        toast.error(
          result.payload ||
            result.error?.message ||
            "Unable to fetch mechanics.",
        );
      }
    } catch (error) {
      console.error("Retry mechanics error:", error);
      toast.error("Something went wrong. Please try again.");
    }
  };

  const handleChangeLocation = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="nearby-page">
      <style>{`
        .nearby-page {
          width: 100%;
          background: #f8f7fc;
          padding: 10px 22px;
          color: #241638;
        }

        .nearby-container {
          width: 100%;
          max-width: 1250px;
          margin: 0 auto;
        }

        .nearby-results-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          flex-wrap: wrap;
          margin-bottom: 18px;
        }

        .nearby-results-header h2 {
          color: #241638;
          font-size: 25px;
          font-weight: 800;
          margin: 0 0 7px;
        }

        .nearby-results-header p {
          color: #8a8498;
          font-size: 13px;
          margin: 0;
        }

        .nearby-count {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          background: white;
          color: #7c3aed;
          border: 1px solid #eee5ff;
          padding: 10px 14px;
          border-radius: 30px;
          font-size: 12px;
          font-weight: 750;
        }

        .nearby-mechanics-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
        }

        .nearby-loading,
        .nearby-empty {
          min-height: 220px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          background: white;
          border: 1px solid #eee7ff;
          border-radius: 20px;
          padding: 25px;
        }

        .nearby-loading {
          color: #8b5cf6;
        }

        .nearby-loading p {
          color: #77718a;
          margin-top: 15px;
        }

        .nearby-empty h3 {
          color: #271642;
          margin: 15px 0 8px;
        }

        .nearby-empty p {
          color: #888198;
          max-width: 400px;
          font-size: 13px;
        }

        .nearby-empty button {
          margin-top: 10px;
          padding: 11px 20px;
          border-radius: 10px;
          background: #7c3aed;
          color: white;
          border: none;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          transition: 0.2s;
        }

        .nearby-empty button:hover {
          background: #6d28d9;
          transform: translateY(-1px);
        }

        .nearby-spin {
          animation: nearby-spin 1s linear infinite;
        }

        @keyframes nearby-spin {
          to {
            transform: rotate(360deg);
          }
        }

        @media (max-width: 950px) {
          .nearby-mechanics-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 650px) {
          .nearby-page {
            padding: 8px 13px;
          }

          .nearby-mechanics-grid {
            grid-template-columns: 1fr;
          }

          .nearby-results-header h2 {
            font-size: 22px;
          }
        }
      `}</style>

      <div className="nearby-container">
        <div className="nearby-results">
          {/* HEADER */}
          <div className="nearby-results-header">
            <div>
              <h2>Nearby Mechanics</h2>

              <p>
                {loading
                  ? "Finding mechanics near you..."
                  : "Choose a trusted mechanic for your repair needs."}
              </p>
            </div>

            <span className="nearby-count">
              <ShieldCheck size={15} />
              {count} Mechanics Found
            </span>
          </div>

          {/* LOADING */}
          {loading ? (
            <div className="nearby-loading">
              <Loader2 size={35} className="nearby-spin" />
              <p>Finding nearby mechanics...</p>
            </div>
          ) : errorMessage ? (
            /* ERROR */
            <div className="nearby-empty">
              <AlertCircle size={30} color="#be123c" />

              <h3>Unable to fetch mechanics</h3>

              <p>{errorMessage}</p>

              <button onClick={handleRetry}>
                <RefreshCw size={15} />
                Try Again
              </button>
            </div>
          ) : mechanics.length === 0 ? (
            /* NO MECHANICS */
            <div className="nearby-empty">
              <Wrench size={32} color="#8b5cf6" />

              <h3>No mechanics found</h3>

              <p>
                No mechanics are available within 3 km of your selected
                location. Try searching another area.
              </p>

              <button onClick={handleChangeLocation}>
                <MapPin size={15} />
                Change Location
              </button>
            </div>
          ) : (
            /* MECHANIC CARDS */
            <div className="nearby-mechanics-grid">
              {mechanics.map((item) => (
                <NearbyMechanicCard
                  key={item.mechanic?._id || item._id}
                  mechanic={item.mechanic || item}
                  address={item.address}
                  distance={item.distance}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
