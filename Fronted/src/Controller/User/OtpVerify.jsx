
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  VerifyOTPThunk,
  ResendOTPThunk,
} from "../../Store/User/userApi";
import toast from "react-hot-toast";

export const OtpVerify = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "";

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(60);
  const [isResending, setIsResending] = useState(false);

  const inputRefs = useRef([]);

  const { loading } = useSelector((state) => state.userReducer);

  // Countdown timer
  useEffect(() => {
    if (timer <= 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => Math.max(prev - 1, 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  // Redirect if email is missing
  useEffect(() => {
    if (!email) {
      toast.error("Please register first");
      navigate("/register");
    }
  }, [email, navigate]);

  // OTP input change
  const handleChange = (value, index) => {
    if (!/^[0-9]?$/.test(value)) return;

    const updatedOtp = [...otp];
    updatedOtp[index] = value;

    setOtp(updatedOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Backspace handling
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  // Paste OTP
  const handlePaste = (e) => {
    e.preventDefault();

    const pastedValue = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);

    if (!pastedValue) return;

    const updatedOtp = Array(6).fill("");

    pastedValue.split("").forEach((digit, index) => {
      updatedOtp[index] = digit;
    });

    setOtp(updatedOtp);

    const nextIndex = Math.min(pastedValue.length, 5);
    inputRefs.current[nextIndex]?.focus();
  };

  // Verify OTP
  const handleVerify = async (e) => {
    e.preventDefault();

    const enteredOtp = otp.join("");

    if (enteredOtp.length !== 6) {
      toast.error("Please enter complete 6-digit OTP");
      return;
    }

    try {
      const result = await dispatch(
        VerifyOTPThunk({
          email,
          otp: enteredOtp,
        }),
      ).unwrap();

      toast.success(result.message || "Email verified successfully!");

      navigate("/login");
    } catch (error) {
      toast.error(error?.message || "OTP verification failed");
    }
  };

  // RESEND OTP
  const handleResend = async () => {
    if (timer > 0 || isResending) return;

    try {
      setIsResending(true);

      const result = await dispatch(
        ResendOTPThunk({ email }),
      ).unwrap();

      toast.success(result.message || "New OTP sent successfully!");

      // Clear previous OTP
      setOtp(["", "", "", "", "", ""]);

      // Restart countdown after successful API response
      setTimer(60);

      // Focus first input
      inputRefs.current[0]?.focus();

    } catch (error) {
      toast.error(error?.message || "Unable to resend OTP");
    } finally {
      setIsResending(false);
    }
  };

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        .otp-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 30px 18px;
          background: #f8f5ff;
          font-family: Inter, Arial, sans-serif;
        }

        .otp-wrapper {
          width: 100%;
          max-width: 1050px;
          min-height: 610px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: white;
          border-radius: 25px;
          overflow: hidden;
          box-shadow: 0 20px 65px rgba(69, 39, 110, 0.12);
          animation: otpAppear .7s ease;
        }

        @keyframes otpAppear {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .otp-left {
          position: relative;
          overflow: hidden;
          padding: 55px 45px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          color: white;
          background: linear-gradient(145deg, #7c3aed, #c026d3, #ec4899);
        }

        .otp-brand {
          font-size: 28px;
          font-weight: 800;
          letter-spacing: -.8px;
        }

        .otp-brand span {
          color: #ffe4f1;
        }

        .otp-left-content {
          position: relative;
          z-index: 2;
        }

        .otp-left-content h1 {
          font-size: 42px;
          line-height: 1.2;
          margin: 0 0 20px;
          font-weight: 800;
        }

        .otp-left-content p {
          font-size: 15px;
          line-height: 1.8;
          color: #fce7f3;
          max-width: 350px;
        }

        .otp-shield {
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
          animation: floatShield 3s ease-in-out infinite;
        }

        @keyframes floatShield {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        .otp-decoration {
          position: absolute;
          width: 260px;
          height: 260px;
          border: 1px solid rgba(255,255,255,.15);
          border-radius: 50%;
          right: -90px;
          bottom: -80px;
        }

        .otp-decoration::after {
          content: "";
          position: absolute;
          width: 170px;
          height: 170px;
          border: 1px solid rgba(255,255,255,.15);
          border-radius: 50%;
          top: 35px;
          left: 35px;
        }

        .otp-left-footer {
          font-size: 12px;
          color: #fce7f3;
        }

        .otp-right {
          padding: 55px 45px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .otp-icon {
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

        .otp-right h2 {
          font-size: 30px;
          color: #211533;
          margin: 0 0 12px;
          font-weight: 800;
        }

        .otp-description {
          color: #777184;
          font-size: 14px;
          line-height: 1.7;
          margin-bottom: 12px;
        }

        .otp-email {
          color: #9333ea;
          font-weight: 700;
          word-break: break-all;
        }

        .otp-inputs {
          display: flex;
          gap: 10px;
          margin: 30px 0;
        }

        .otp-input {
          width: 100%;
          min-width: 0;
          height: 58px;
          border: 1.5px solid #e7e0ee;
          border-radius: 12px;
          outline: none;
          text-align: center;
          font-size: 23px;
          font-weight: 700;
          color: #7c3aed;
          background: #fcfaff;
          transition: .25s;
        }

        .otp-input:focus {
          border-color: #9333ea;
          background: white;
          box-shadow: 0 0 0 4px rgba(147,51,234,.10);
          transform: translateY(-2px);
        }

        .otp-verify-btn {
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

        .otp-verify-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 25px rgba(147,51,234,.3);
        }

        .otp-verify-btn:disabled {
          opacity: .65;
          cursor: not-allowed;
          transform: none;
        }

        .otp-resend {
          text-align: center;
          color: #777184;
          font-size: 13px;
          margin-top: 25px;
        }

        .otp-resend button {
          border: none;
          background: none;
          color: #9333ea;
          font-weight: 700;
          cursor: pointer;
          font-size: 13px;
        }

        .otp-resend button:disabled {
          color: #aaa;
          cursor: not-allowed;
        }

        .otp-back {
          display: block;
          text-align: center;
          margin-top: 25px;
          color: #777184;
          text-decoration: none;
          font-size: 13px;
        }

        .otp-back:hover {
          color: #9333ea;
        }

        @media (max-width: 800px) {
          .otp-wrapper {
            max-width: 520px;
            grid-template-columns: 1fr;
          }

          .otp-left {
            min-height: 230px;
            padding: 28px;
          }

          .otp-left-content h1 {
            font-size: 27px;
          }

          .otp-left-content p {
            margin-bottom: 0;
          }

          .otp-shield {
            display: none;
          }

          .otp-left-footer {
            display: none;
          }

          .otp-right {
            padding: 40px 28px;
          }
        }

        @media (max-width: 420px) {
          .otp-page {
            padding: 15px 10px;
          }

          .otp-right {
            padding: 32px 18px;
          }

          .otp-inputs {
            gap: 6px;
          }

          .otp-input {
            height: 50px;
            border-radius: 9px;
            font-size: 20px;
          }

          .otp-right h2 {
            font-size: 26px;
          }
        }
      `}</style>

      <div className="otp-page">
        <div className="otp-wrapper">

          {/* LEFT SIDE */}
          <div className="otp-left">
            <div className="otp-brand">
              Fix<span>Near</span>.
            </div>

            <div className="otp-left-content">
              <div className="otp-shield">🔐</div>

              <h1>One step away from getting started.</h1>

              <p>
                Verify your email address and join FixNear. Your home repair
                solution is just a step away.
              </p>
            </div>

            <div className="otp-left-footer">
              © 2026 FixNear. All rights reserved.
            </div>

            <div className="otp-decoration"></div>
          </div>

          {/* RIGHT SIDE */}
          <div className="otp-right">
            <div className="otp-icon">✉️</div>

            <h2>Verify your email</h2>

            <p className="otp-description">
              We've sent a 6-digit verification code to
              <br />
              <span className="otp-email">{email}</span>
            </p>

            <form onSubmit={handleVerify}>
              <div className="otp-inputs">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => (inputRefs.current[index] = el)}
                    className="otp-input"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleChange(e.target.value, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    onPaste={handlePaste}
                    aria-label={`OTP digit ${index + 1}`}
                  />
                ))}
              </div>

              <button
                type="submit"
                className="otp-verify-btn"
                disabled={loading || isResending}
              >
                {loading ? "Verifying..." : "Verify & Continue →"}
              </button>
            </form>

            {/* RESEND OTP */}
            <div className="otp-resend">
              Didn't receive the code?{" "}

              <button
                type="button"
                onClick={handleResend}
                disabled={timer > 0 || isResending}
              >
                {isResending
                  ? "Sending..."
                  : timer > 0
                    ? `Resend in ${timer}s`
                    : "Resend OTP"}
              </button>
            </div>

            <Link to="/register" className="otp-back">
              ← Back to registration
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};
