import React from "react";
import {
  MapPin,
  Navigation,
  Clock,
  ArrowRight,
  UserRound,
  Wrench,
  IndianRupee,
  BriefcaseBusiness,
  Star,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
export const NearbyMechanicCard = ({
  mechanic,
  address,
  distance,
  onViewDetails,
}) => {
  const user = mechanic?.user;
  const navigate = useNavigate();

  const profilePhoto = user?.profilePhoto;
  const mechanicName = user?.name || "Mechanic";

  const formatDistance = (distance) => {
    if (distance == null) return "Distance unavailable";

    return distance < 1000
      ? `${Math.round(distance)} m away`
      : `${(distance / 1000).toFixed(1)} km away`;
  };

  const formatPrice = (price) => {
    if (price == null || price === "") return "Not specified";

    return `₹${Number(price).toLocaleString("en-IN")}`;
  };

  const services = mechanic?.services || [];

  return (
    <div className="nearby-card">
      <style>{`
        .nearby-card {
          background: #fff;
          border: 1px solid #eee7ff;
          border-radius: 19px;
          overflow: hidden;
          transition: all .3s ease;
          box-shadow: 0 5px 20px rgba(80,40,120,.04);
        }

        .nearby-card:hover {
          transform: translateY(-5px);
          border-color: #d8b4fe;
          box-shadow: 0 15px 35px rgba(124,58,237,.12);
        }

        .nearby-card-top {
          min-height: 105px;
          padding: 18px;
          background: linear-gradient(120deg,#ede9fe,#fdf2f8);
          display: flex;
          align-items: center;
          gap: 14px;
          position: relative;
        }

        .nearby-card-photo,
        .nearby-card-placeholder {
          width: 67px;
          height: 67px;
          border-radius: 50%;
          border: 3px solid white;
          box-shadow: 0 4px 13px rgba(124,58,237,.15);
          flex-shrink: 0;
        }

        .nearby-card-photo {
          object-fit: cover;
        }

        .nearby-card-placeholder {
          background: white;
          color: #8b5cf6;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .nearby-card-profile {
          min-width: 0;
          padding-right: 65px;
        }

        .nearby-card-profile h3 {
          color: #271642;
          font-size: 17px;
          font-weight: 800;
          margin: 0 0 5px;
          overflow-wrap: anywhere;
        }

        .nearby-card-profile p {
          color: #8b5cf6;
          font-size: 12px;
          font-weight: 650;
          margin: 0;
          overflow-wrap: anywhere;
        }

        .nearby-card-status {
          position: absolute;
          top: 14px;
          right: 12px;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 7px 9px;
          border-radius: 30px;
          background: white;
          font-size: 10px;
          font-weight: 800;
        }

        .nearby-card-status.available {
          color: #15803d;
        }

        .nearby-card-status.unavailable {
          color: #d97706;
        }

        .nearby-card-status-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: currentColor;
        }

        .nearby-card-body {
          padding: 18px;
        }

        .nearby-card-location {
          display: flex;
          align-items: center;
          gap: 7px;
          color: #77718a;
          font-size: 12px;
          margin-bottom: 17px;
        }

        .nearby-card-location svg {
          color: #8b5cf6;
          flex-shrink: 0;
        }

        .nearby-card-section-title {
          display: flex;
          align-items: center;
          gap: 7px;
          font-size: 12px;
          font-weight: 800;
          color: #45365e;
          margin-bottom: 10px;
        }

        .nearby-card-services {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          min-height: 28px;
        }

        .nearby-service-tag {
          background: #f3edff;
          color: #7137c8;
          border: 1px solid #eadfff;
          padding: 6px 9px;
          border-radius: 7px;
          font-size: 10px;
          font-weight: 700;
        }

        .nearby-service-more {
          background: #faf5ff;
          color: #8b5cf6;
          padding: 6px 9px;
          border-radius: 7px;
          font-size: 10px;
          font-weight: 800;
        }

        .nearby-no-service {
          color: #9991a7;
          font-size: 11px;
        }

        .nearby-card-stats {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          margin-top: 18px;
        }

        .nearby-card-stat {
          padding: 12px;
          background: #faf9fd;
          border: 1px solid #f0eafa;
          border-radius: 12px;
        }

        .nearby-card-stat-label {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #8b8498;
          font-size: 10px;
          font-weight: 650;
          margin-bottom: 7px;
        }

        .nearby-card-stat-label svg {
          color: #8b5cf6;
        }

        .nearby-card-stat-value {
          color: #271642;
          font-size: 16px;
          font-weight: 850;
        }

        .nearby-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          border-top: 1px solid #f3edff;
          margin-top: 17px;
          padding-top: 14px;
        }

        .nearby-card-distance {
          display: flex;
          align-items: center;
          gap: 5px;
          color: #77718a;
          font-size: 11px;
          font-weight: 700;
        }

        .nearby-card-distance svg {
          color: #8b5cf6;
        }

        .nearby-card-details-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          background: #7c3aed;
          color: white;
          padding: 10px 13px;
          border-radius: 10px;
          border: none;
          font-size: 11px;
          font-weight: 750;
          cursor: pointer;
          transition: .2s;
          white-space: nowrap;
        }

        .nearby-card-details-btn:hover {
          background: #6d28d9;
          transform: translateX(2px);
        }

        @media(max-width:400px) {
          .nearby-card-body {
            padding: 15px;
          }

          .nearby-card-profile h3 {
            font-size: 15px;
          }

          .nearby-card-footer {
            flex-wrap: wrap;
          }
        }
      `}</style>

      {/* PROFILE HEADER */}

      <div className="nearby-card-top">
        {profilePhoto ? (
          <img
            src={profilePhoto}
            alt={mechanicName}
            className="nearby-card-photo"
            onError={(e) => {
              e.currentTarget.style.display = "none";
              e.currentTarget.nextElementSibling.style.display = "flex";
            }}
          />
        ) : null}

        <div
          className="nearby-card-placeholder"
          style={{ display: profilePhoto ? "none" : "flex" }}
        >
          <UserRound size={30} />
        </div>

        <div className="nearby-card-profile">
          <h3>{mechanicName}</h3>
          <p>{mechanic?.shopName || "Repair Service"}</p>
        </div>

        <div
          className={`nearby-card-status ${
            mechanic?.isAvailable ? "available" : "unavailable"
          }`}
        >
          <span className="nearby-card-status-dot" />
          {mechanic?.isAvailable ? "Available" : "Unavailable"}
        </div>
      </div>

      {/* MAIN DETAILS */}

      <div className="nearby-card-body">
        {/* LOCATION */}

        <div className="nearby-card-location">
          <MapPin size={15} />
          <span>
            {address?.city || "Location unavailable"}
            {address?.state ? `, ${address.state}` : ""}
          </span>
        </div>

        {/* SERVICES */}

        <div className="nearby-card-section-title">
          <Wrench size={15} />
          Services Offered
        </div>

        <div className="nearby-card-services">
          {services.length > 0 ? (
            <>
              {services.slice(0, 2).map((service, index) => (
                <span className="nearby-service-tag" key={index}>
                  {service}
                </span>
              ))}

              {services.length > 2 && (
                <span className="nearby-service-more">
                  +{services.length - 2} more
                </span>
              )}
            </>
          ) : (
            <span className="nearby-no-service">Services not specified</span>
          )}
        </div>

        {/* PRICE AND EXPERIENCE */}

        <div className="nearby-card-stats">
          <div className="nearby-card-stat">
            <div className="nearby-card-stat-label">
              <IndianRupee size={13} />
              Service Charges
            </div>

            <div className="nearby-card-stat-value">
              {formatPrice(mechanic?.serviceCharges)}
            </div>
          </div>

          <div className="nearby-card-stat">
            <div className="nearby-card-stat-label">
              <BriefcaseBusiness size={13} />
              Experience
            </div>

            <div className="nearby-card-stat-value">
              {mechanic?.experience != null
                ? `${mechanic.experience} years`
                : "Not specified"}
            </div>
          </div>
        </div>

        {/* FOOTER */}

        <div className="nearby-card-footer">
          <div className="nearby-card-distance">
            <Navigation size={14} />
            {formatDistance(distance)}
          </div>

          <button
            className="nearby-card-details-btn"
         onClick={()=>{
          navigate(`/mechanic-detail/${mechanic?._id}`)
         }}
          >
            View Details
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};
