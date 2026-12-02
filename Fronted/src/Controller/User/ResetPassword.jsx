
import React, { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ResetPasswordThunk } from "../../Store/User/userApi";
import toast from "react-hot-toast";

export const ResetPassword = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "";

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const inputRefs = useRef([]);

  const { loading } = useSelector((state) => state.userReducer);

  // REDIRECT IF EMAIL IS MISSING
  React.useEffect(() => {
    if (!email) {
      toast.error("Please request a password reset first");
      navigate("/forgot-password");
    }
  }, [email, navigate]);

  // OTP INPUT CHANGE
  const handleOtpChange = (value, index) => {
    if (!/^[0-9]?$/.test(value)) return;

    const updatedOtp = [...otp];
    updatedOtp[index] = value;

    setOtp(updatedOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // BACKSPACE HANDLING
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  // PASTE OTP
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

  // RESET PASSWORD
  const handleSubmit = async (e) => {
    e.preventDefault();

    const enteredOtp = otp.join("");

    if (enteredOtp.length !== 6) {
      toast.error("Please enter complete 6-digit OTP");
      return;
    }

    if (!password || !confirmPassword) {
      toast.error("Please enter both passwords");
      return;
    }

    if (password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      const result = await dispatch(
        ResetPasswordThunk({
  email,
  otp: enteredOtp,
  newPassword: password,
}),
      ).unwrap();

      toast.success(result.message || "Password reset successfully!");

      navigate("/login", { replace: true });

    } catch (error) {
      toast.error(error?.message || "Password reset failed");
    }
  };

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        .reset-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 30px 18px;
          background: #f8f5ff;
          font-family: Inter, Arial, sans-serif;
        }

        .reset-wrapper {
          width: 100%;
          max-width: 1050px;
          min-height: 610px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: white;
          border-radius: 25px;
          overflow: hidden;
          box-shadow: 0 20px 65px rgba(69, 39, 110, 0.12);
          animation: resetAppear .7s ease;
        }

        @keyframes resetAppear {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .reset-left {
          position: relative;
          overflow: hidden;
          padding: 55px 45px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          color: white;
          background: linear-gradient(145deg, #7c3aed, #c026d3, #ec4899);
        }

        .reset-brand {
          font-size: 28px;
          font-weight: 800;
          letter-spacing: -.8px;
        }

        .reset-brand span {
          color: #ffe4f1;
        }

        .reset-left-content {
          position: relative;
          z-index: 2;
        }

        .reset-left-content h1 {
          font-size: 42px;
          line-height: 1.2;
          margin: 0 0 20px;
          font-weight: 800;
        }

        .reset-left-content p {
          font-size: 15px;
          line-height: 1.8;
          color: #fce7f3;
          max-width: 350px;
        }

        .reset-shield {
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

        .reset-decoration {
          position: absolute;
          width: 260px;
          height: 260px;
          border: 1px solid rgba(255,255,255,.15);
          border-radius: 50%;
          right: -90px;
          bottom: -80px;
        }

        .reset-decoration::after {
          content: "";
          position: absolute;
          width: 170px;
          height: 170px;
          border: 1px solid rgba(255,255,255,.15);
          border-radius: 50%;
          top: 35px;
          left: 35px;
        }

        .reset-left-footer {
          font-size: 12px;
          color: #fce7f3;
        }

        .reset-right {
          padding: 45px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .reset-icon {
          width: 60px;
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 18px;
          background: #f5eaff;
          font-size: 27px;
          margin-bottom: 20px;
        }

        .reset-right h2 {
          font-size: 29px;
          color: #211533;
          margin: 0 0 10px;
          font-weight: 800;
        }

        .reset-description {
          color: #777184;
          font-size: 13px;
          line-height: 1.7;
          margin-bottom: 18px;
        }

        .reset-email {
          color: #9333ea;
          font-weight: 700;
          word-break: break-all;
        }

        .reset-label {
          display: block;
          font-size: 13px;
          font-weight: 700;
          color: #342443;
          margin-bottom: 9px;
        }

        .reset-otp-inputs {
          display: flex;
          gap: 9px;
          margin: 15px 0 22px;
        }

        .reset-otp-input {
          width: 100%;
          min-width: 0;
          height: 50px;
          border: 1.5px solid #e7e0ee;
          border-radius: 10px;
          outline: none;
          text-align: center;
          font-size: 21px;
          font-weight: 700;
          color: #7c3aed;
          background: #fcfaff;
          transition: .25s;
        }

        .reset-otp-input:focus {
          border-color: #9333ea;
          background: white;
          box-shadow: 0 0 0 4px rgba(147,51,234,.10);
        }

        .reset-password-wrapper {
          position: relative;
          margin-bottom: 18px;
        }

        .reset-password-input {
          width: 100%;
          height: 52px;
          border: 1.5px solid #e7e0ee;
          border-radius: 11px;
          outline: none;
          padding: 0 48px 0 15px;
          font-size: 14px;
          color: #211533;
          background: #fcfaff;
          transition: .25s;
        }

        .reset-password-input:focus {
          border-color: #9333ea;
          background: white;
          box-shadow: 0 0 0 4px rgba(147,51,234,.10);
        }

        .reset-password-input::placeholder {
          color: #aaa3b5;
        }

        .reset-toggle {
          position: absolute;
          right: 14px;
          top: 50%;
          transform: translateY(-50%);
          border: none;
          background: transparent;
          color: #777184;
          cursor: pointer;
          font-size: 12px;
          font-weight: 700;
        }

        .reset-submit {
          width: 100%;
          border: none;
          border-radius: 12px;
          padding: 15px;
          color: white;
          background: linear-gradient(100deg, #7c3aed, #c026d3);
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: .25s;
          box-shadow: 0 8px 20px rgba(147,51,234,.22);
          margin-top: 5px;
        }

        .reset-submit:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 25px rgba(147,51,234,.3);
        }

        .reset-submit:disabled {
          opacity: .65;
          cursor: not-allowed;
          transform: none;
        }

        .reset-back {
          display: block;
          text-align: center;
          margin-top: 20px;
          color: #777184;
          text-decoration: none;
          font-size: 13px;
        }

        .reset-back:hover {
          color: #9333ea;
        }

        @media (max-width: 800px) {
          .reset-wrapper {
            max-width: 520px;
            grid-template-columns: 1fr;
          }

          .reset-left {
            min-height: 230px;
            padding: 28px;
          }

          .reset-left-content h1 {
            font-size: 27px;
          }

          .reset-left-content p {
            margin-bottom: 0;
          }

          .reset-shield {
            display: none;
          }

          .reset-left-footer {
            display: none;
          }

          .reset-right {
            padding: 35px 28px;
          }
        }

        @media (max-width: 420px) {
          .reset-page {
            padding: 15px 10px;
          }

          .reset-right {
            padding: 30px 18px;
          }

          .reset-otp-inputs {
            gap: 6px;
          }

          .reset-otp-input {
            height: 46px;
            font-size: 19px;
          }

          .reset-right h2 {
            font-size: 25px;
          }
        }
      `}</style>

      <div className="reset-page">
        <div className="reset-wrapper">

          {/* LEFT SIDE */}
          <div className="reset-left">
            <div className="reset-brand">
              Fix<span>Near</span>.
            </div>

            <div className="reset-left-content">
              <div className="reset-shield">🔐</div>

              <h1>Create a new password.</h1>

              <p>
                Secure your FixNear account with a new password.
                Enter the verification code and choose a password
                that you can remember.
              </p>
            </div>

            <div className="reset-left-footer">
              © 2026 FixNear. All rights reserved.
            </div>

            <div className="reset-decoration"></div>
          </div>

          {/* RIGHT SIDE */}
          <div className="reset-right">
            <div className="reset-icon">🔑</div>

            <h2>Reset Password</h2>

            <p className="reset-description">
              Enter the 6-digit OTP sent to
              <br />
              <span className="reset-email">{email}</span>
            </p>

            <form onSubmit={handleSubmit}>

              {/* OTP */}
              <label className="reset-label">
                Verification Code
              </label>

              <div className="reset-otp-inputs">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => (inputRefs.current[index] = el)}
                    className="reset-otp-input"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={1}
                    value={digit}
                    onChange={(e) =>
                      handleOtpChange(e.target.value, index)
                    }
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    onPaste={handlePaste}
                    aria-label={`OTP digit ${index + 1}`}
                  />
                ))}
              </div>

              {/* NEW PASSWORD */}
              <label className="reset-label">
                New Password
              </label>

              <div className="reset-password-wrapper">
                <input
                  className="reset-password-input"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter new password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                />

                <button
                  type="button"
                  className="reset-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              {/* CONFIRM PASSWORD */}
              <label className="reset-label">
                Confirm Password
              </label>

              <div className="reset-password-wrapper">
                <input
                  className="reset-password-input"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                />

                <button
                  type="button"
                  className="reset-toggle"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
              </div>

              <button
                type="submit"
                className="reset-submit"
                disabled={loading}
              >
                {loading ? "Resetting Password..." : "Reset Password →"}
              </button>
            </form>

            <Link to="/login" className="reset-back">
              ← Back to Login
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};
