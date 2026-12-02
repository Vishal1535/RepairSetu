
import React, { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { LogoutThunk } from "../../Store/User/userApi";
import { ProfileSlide } from "./ProfileSlide";
import toast from "react-hot-toast";

export const Auth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, isAuthorized, loading } = useSelector(
    (state) => state.userReducer
  );
  
  

  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const handleLogout = async () => {
    try {
      await dispatch(LogoutThunk()).unwrap();

      toast.success("Logged out successfully!");
      setIsOpen(false);
      navigate("/login");
    } catch (error) {
      toast.error(error?.message || "Logout failed");
    }
  };

  if (!isAuthorized || !user) {
    return (
      <>
        <style>{`
          .fn-auth-buttons {
            display: flex;
            align-items: center;
            gap: 12px;
          }

          .fn-login-btn {
            padding: 10px 19px;
            border-radius: 10px;
            color: #7c3aed;
            font-size: 13px;
            font-weight: 700;
            text-decoration: none;
            border: 1px solid #e9d5ff;
            transition: .2s;
          }

          .fn-login-btn:hover {
            background: #faf5ff;
          }

          .fn-register-btn {
            padding: 11px 20px;
            border-radius: 10px;
            color: white;
            background: linear-gradient(100deg, #7c3aed, #c026d3);
            font-size: 13px;
            font-weight: 700;
            text-decoration: none;
            transition: .2s;
          }

          .fn-register-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 15px #9333ea30;
          }
        `}</style>

        <div className="fn-auth-buttons">
          <Link to="/login" className="fn-login-btn">
            Login
          </Link>

          <Link to="/register" className="fn-register-btn">
            Get Started
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{`
        .fn-auth {
          position: relative;
          font-family: Inter, Arial, sans-serif;
        }

        .fn-profile-trigger {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 5px 9px 5px 5px;
          background: white;
          border: 1px solid #eee5f5;
          border-radius: 40px;
          cursor: pointer;
          transition: .2s;
        }

        .fn-profile-trigger:hover {
          background: #faf5ff;
          border-color: #d8b4fe;
        }

        .fn-avatar {
          width: 39px;
          height: 39px;
          border-radius: 50%;
          object-fit: cover;
          background: linear-gradient(135deg, #9333ea, #ec4899);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 16px;
          font-weight: 800;
          flex-shrink: 0;
        }

        .fn-trigger-name {
          max-width: 115px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          color: #342442;
          font-size: 13px;
          font-weight: 700;
        }

        .fn-arrow {
          font-size: 12px;
          color: #8b5cf6;
          transition: .2s;
        }

        .fn-arrow.open {
          transform: rotate(180deg);
        }

        .fn-dropdown {
          position: absolute;
          top: calc(100% + 15px);
          right: 0;
          width: 310px;
          background: white;
          border: 1px solid #f0e8f6;
          border-radius: 18px;
          padding: 14px;
          box-shadow: 0 15px 45px rgba(45, 20, 70, .15);
          animation: fnDrop .2s ease;
          z-index: 2000;
        }

        @keyframes fnDrop {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .fn-dropdown-profile {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px;
        }

        .fn-dropdown-avatar {
          width: 49px;
          height: 49px;
          border-radius: 50%;
          object-fit: cover;
          flex-shrink: 0;
        }

        .fn-dropdown-avatar-fallback {
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #9333ea, #ec4899);
          color: white;
          font-weight: 800;
          font-size: 20px;
        }

        .fn-user-details {
          min-width: 0;
        }

        .fn-user-details h4 {
          margin: 0 0 5px;
          font-size: 14px;
          color: #2d1b3d;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .fn-user-details p {
          margin: 0;
          font-size: 11px;
          color: #8b8095;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .fn-role-badge {
          display: inline-block;
          margin-top: 6px;
          padding: 4px 9px;
          border-radius: 20px;
          color: #7c3aed;
          background: #f3e8ff;
          font-size: 10px;
          font-weight: 800;
          text-transform: capitalize;
        }

        .fn-dropdown-divider {
          height: 1px;
          background: #f1ebf5;
          margin: 10px 0;
        }

        .fn-dropdown-heading {
          padding: 5px 10px;
          color: #a197ad;
          font-size: 10px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .fn-menu-link {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 11px 12px;
          border-radius: 10px;
          text-decoration: none;
          color: #51445f;
          font-size: 12px;
          font-weight: 600;
          transition: .2s;
        }

        .fn-menu-link:hover {
          background: #faf5ff;
          color: #9333ea;
          transform: translateX(3px);
        }

        .fn-menu-icon {
          width: 22px;
          text-align: center;
          font-size: 16px;
        }

        .fn-logout-btn {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          border: none;
          border-radius: 10px;
          background: #fff1f2;
          color: #e11d48;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          transition: .2s;
        }

        .fn-logout-btn:hover {
          background: #ffe4e6;
        }

        @media(max-width: 420px) {
          .fn-dropdown {
            position: fixed;
            top: 76px;
            right: 10px;
            width: min(310px, calc(100vw - 20px));
          }

          .fn-trigger-name {
            display: none;
          }
        }
      `}</style>

      <div className="fn-auth" ref={dropdownRef}>
        <button
          type="button"
          className="fn-profile-trigger"
          onClick={() => setIsOpen(!isOpen)}
        >
          {user.profilePhoto ? (
            <img
              src={user.profilePhoto}
              alt="Profile"
              className="fn-avatar"
            />
          ) : (
            <div className="fn-avatar">
              {user.name?.charAt(0)?.toUpperCase() || "U"}
            </div>
          )}

          <span className="fn-trigger-name">
            {user.name}
          </span>

          <span className={`fn-arrow ${isOpen ? "open" : ""}`}>
            ▼
          </span>
        </button>

        {isOpen && (
          <div className="fn-dropdown">
            <div className="fn-dropdown-profile">
              {user.profilePhoto ? (
                <img
                  src={user.profilePhoto}
                  alt="Profile"
                  className="fn-dropdown-avatar"
                />
              ) : (
                <div className="fn-dropdown-avatar fn-dropdown-avatar-fallback">
                  {user.name?.charAt(0)?.toUpperCase() || "U"}
                </div>
              )}

              <div className="fn-user-details">
                <h4>{user.name}</h4>
                <p>{user.email}</p>

                <span className="fn-role-badge">
                  {user.role || "user"} Account
                </span>
              </div>
            </div>

            <div className="fn-dropdown-divider"></div>

            <div className="fn-dropdown-heading">
              Account Menu
            </div>

            <ProfileSlide
              user={user}
              closeDropdown={() => setIsOpen(false)}
            />

            <div className="fn-dropdown-divider"></div>

            <button
              type="button"
              className="fn-logout-btn"
              onClick={handleLogout}
              disabled={loading}
            >
              <span className="fn-menu-icon">↪</span>
              {loading ? "Logging out..." : "Logout"}
            </button>
          </div>
        )}
      </div>
    </>
  );
};
