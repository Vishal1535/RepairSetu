
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { ForgotPasswordThunk } from "../../Store/User/userApi";
import toast from "react-hot-toast";

export const ForgetPassword = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const { loading } = useSelector((state) => state.userReducer);

  // SEND RESET OTP
  const handleSubmit = async (e) => {
    e.preventDefault();

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      toast.error("Please enter your email address");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail)) {
      toast.error("Please enter a valid email address");
      return;
    }

    try {
      const result = await dispatch(
        ForgotPasswordThunk({
          email: normalizedEmail,
        }),
      ).unwrap();

      toast.success(
        result.message || "Password reset OTP request submitted!"
      );

      navigate("/reset-password", {
        state: { email: normalizedEmail },
      });

    } catch (error) {
      toast.error(
        error?.message || "Unable to process request. Please try again."
      );
    }
  };

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        .forgot-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 30px 18px;
          background: #f8f5ff;
          font-family: Inter, Arial, sans-serif;
        }

        .forgot-wrapper {
          width: 100%;
          max-width: 1050px;
          min-height: 610px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: white;
          border-radius: 25px;
          overflow: hidden;
          box-shadow: 0 20px 65px rgba(69, 39, 110, 0.12);
          animation: forgotAppear .7s ease;
        }

        @keyframes forgotAppear {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .forgot-left {
          position: relative;
          overflow: hidden;
          padding: 55px 45px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          color: white;
          background: linear-gradient(145deg, #7c3aed, #c026d3, #ec4899);
        }

        .forgot-brand {
          font-size: 28px;
          font-weight: 800;
          letter-spacing: -.8px;
        }

        .forgot-brand span {
          color: #ffe4f1;
        }

        .forgot-left-content {
          position: relative;
          z-index: 2;
        }

        .forgot-left-content h1 {
          font-size: 42px;
          line-height: 1.2;
          margin: 0 0 20px;
          font-weight: 800;
        }

        .forgot-left-content p {
          font-size: 15px;
          line-height: 1.8;
          color: #fce7f3;
          max-width: 350px;
        }

        .forgot-shield {
          width: 110px;
          height: 110px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 48px;
          border-radius: 30px;
          background: rgba(255,255,255,.17);
          border: 1px solid rgba(255,255,255,.25);
          margin-bottom: 30px;
          backdrop-filter: blur(10px);
        }

        .forgot-decoration {
          position: absolute;
          width: 260px;
          height: 260px;
          border: 1px solid rgba(255,255,255,.15);
          border-radius: 50%;
          right: -90px;
          bottom: -80px;
        }

        .forgot-decoration::after {
          content: "";
          position: absolute;
          width: 170px;
          height: 170px;
          border: 1px solid rgba(255,255,255,.15);
          border-radius: 50%;
          top: 35px;
          left: 35px;
        }

        .forgot-left-footer {
          font-size: 12px;
          color: #fce7f3;
        }

        .forgot-right {
          padding: 55px 45px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .forgot-icon {
          width: 65px;
          height: 65px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 20px;
          background: #f5eaff;
          font-size: 29px;
          margin-bottom: 27px;
        }

        .forgot-right h2 {
          font-size: 30px;
          color: #211533;
          margin: 0 0 12px;
          font-weight: 800;
        }

        .forgot-description {
          color: #777184;
          font-size: 14px;
          line-height: 1.8;
          margin-bottom: 30px;
        }

        .forgot-label {
          display: block;
          font-size: 13px;
          font-weight: 700;
          color: #342443;
          margin-bottom: 10px;
        }

        .forgot-input {
          width: 100%;
          height: 55px;
          border: 1.5px solid #e7e0ee;
          border-radius: 12px;
          outline: none;
          padding: 0 16px;
          font-size: 14px;
          color: #211533;
          background: #fcfaff;
          transition: .25s;
          margin-bottom: 25px;
        }

        .forgot-input:focus {
          border-color: #9333ea;
          background: white;
          box-shadow: 0 0 0 4px rgba(147,51,234,.10);
        }

        .forgot-input::placeholder {
          color: #aaa3b5;
        }

        .forgot-submit {
          width: 100%;
          border: none;
          border-radius: 12px;
          padding: 16px;
          color: white;
          background: linear-gradient(100deg, #7c3aed, #c026d3);
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: .25s;
          box-shadow: 0 8px 20px rgba(147,51,234,.22);
        }

        .forgot-submit:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 25px rgba(147,51,234,.3);
        }

        .forgot-submit:disabled {
          opacity: .65;
          cursor: not-allowed;
          transform: none;
        }

        .forgot-back {
          display: block;
          text-align: center;
          margin-top: 28px;
          color: #777184;
          text-decoration: none;
          font-size: 13px;
          transition: .2s;
        }

        .forgot-back:hover {
          color: #9333ea;
        }

        @media (max-width: 800px) {
          .forgot-wrapper {
            max-width: 520px;
            grid-template-columns: 1fr;
          }

          .forgot-left {
            min-height: 230px;
            padding: 28px;
          }

          .forgot-left-content h1 {
            font-size: 27px;
          }

          .forgot-left-content p {
            margin-bottom: 0;
          }

          .forgot-shield {
            display: none;
          }

          .forgot-left-footer {
            display: none;
          }

          .forgot-right {
            padding: 40px 28px;
          }
        }

        @media (max-width: 420px) {
          .forgot-page {
            padding: 15px 10px;
          }

          .forgot-right {
            padding: 32px 18px;
          }

          .forgot-right h2 {
            font-size: 26px;
          }
        }
      `}</style>

      <div className="forgot-page">
        <div className="forgot-wrapper">

          {/* LEFT SIDE */}
          <div className="forgot-left">
            <div className="forgot-brand">
              Fix<span>Near</span>.
            </div>

            <div className="forgot-left-content">
              <div className="forgot-shield">🔐</div>

              <h1>Forgot your password?</h1>

              <p>
                Don't worry! It happens. Enter your registered email
                address and we'll send you a verification code to
                reset your password.
              </p>
            </div>

            <div className="forgot-left-footer">
              © 2026 FixNear. All rights reserved.
            </div>

            <div className="forgot-decoration"></div>
          </div>

          {/* RIGHT SIDE */}
          <div className="forgot-right">
            <div className="forgot-icon">✉️</div>

            <h2>Reset Password</h2>

            <p className="forgot-description">
              Enter the email address associated with your FixNear
              account. We'll send you a 6-digit OTP to reset your
              password.
            </p>

            <form onSubmit={handleSubmit}>
              <label className="forgot-label">
                Email Address
              </label>

              <input
                type="email"
                className="forgot-input"
                placeholder="Enter your registered email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />

              <button
                type="submit"
                className="forgot-submit"
                disabled={loading}
              >
                {loading ? "Sending OTP..." : "Send Reset OTP →"}
              </button>
            </form>

            <Link to="/login" className="forgot-back">
              ← Back to Login
            </Link>
          </div>

        </div>
      </div>
    </>
  );
};
