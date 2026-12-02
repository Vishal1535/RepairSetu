
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { LoginThunk } from "../../Store/User/userApi";
import { clearUserError } from "../../Store/User/userSlice";
import toast from "react-hot-toast";

export const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading } = useSelector((state) => state.userReducer);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!formData.email.trim() || !formData.password) {
      toast.error("Please enter email and password");
      return;
    }

    try {
      dispatch(clearUserError());

      const result = await dispatch(
        LoginThunk({
          email: formData.email.trim(),
          password: formData.password,
        })
      ).unwrap();

      toast.success(result.message || "Login successful!");

      // Navigate according to user role
      const role = result.user?.role;

      if (role === "admin") {
        navigate("/");
      } else if (role === "mechanic") {
        navigate("/");
      } else {
        navigate("/");
      }
    } catch (error) {
      toast.error(error?.message || "Login failed");
    }
  };

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        .login-page {
          min-height: 100vh;
          padding: 30px 18px;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #f8f5ff;
          font-family: Inter, Arial, sans-serif;
        }

        .login-wrapper {
          width: 100%;
          max-width: 1050px;
          min-height: 610px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: white;
          border-radius: 25px;
          overflow: hidden;
          box-shadow: 0 20px 65px rgba(69, 39, 110, .12);
          animation: loginAppear .7s ease;
        }

        @keyframes loginAppear {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .login-left {
          position: relative;
          overflow: hidden;
          padding: 55px 45px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          color: white;
          background: linear-gradient(145deg, #7c3aed, #c026d3, #ec4899);
        }

        .login-brand {
          font-size: 28px;
          font-weight: 800;
          letter-spacing: -.8px;
        }

        .login-brand span {
          color: #ffe4f1;
        }

        .login-left-content {
          position: relative;
          z-index: 2;
        }

        .login-illustration {
          width: 110px;
          height: 110px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 30px;
          background: rgba(255,255,255,.17);
          border: 1px solid rgba(255,255,255,.25);
          font-size: 48px;
          margin-bottom: 30px;
          backdrop-filter: blur(10px);
          animation: loginFloat 3s ease-in-out infinite;
        }

        @keyframes loginFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        .login-left-content h1 {
          font-size: 42px;
          line-height: 1.2;
          margin: 0 0 20px;
          font-weight: 800;
        }

        .login-left-content p {
          font-size: 15px;
          line-height: 1.8;
          color: #fce7f3;
          max-width: 350px;
        }

        .login-left-footer {
          font-size: 12px;
          color: #fce7f3;
        }

        .login-decoration {
          position: absolute;
          width: 260px;
          height: 260px;
          border: 1px solid rgba(255,255,255,.15);
          border-radius: 50%;
          right: -90px;
          bottom: -80px;
        }

        .login-decoration::after {
          content: "";
          position: absolute;
          width: 170px;
          height: 170px;
          border: 1px solid rgba(255,255,255,.15);
          border-radius: 50%;
          top: 35px;
          left: 35px;
        }

        .login-right {
          padding: 55px 45px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .login-heading-icon {
          width: 65px;
          height: 65px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 20px;
          background: #f5eaff;
          font-size: 29px;
          margin-bottom: 25px;
        }

        .login-right h2 {
          font-size: 31px;
          color: #211533;
          margin: 0 0 10px;
          font-weight: 800;
        }

        .login-subtitle {
          color: #777184;
          font-size: 14px;
          margin-bottom: 32px;
          line-height: 1.7;
        }

        .login-field {
          margin-bottom: 21px;
        }

        .login-field label {
          display: block;
          color: #332641;
          font-size: 13px;
          font-weight: 700;
          margin-bottom: 9px;
        }

        .login-input-wrapper {
          position: relative;
        }

        .login-input {
          width: 100%;
          height: 52px;
          padding: 0 15px;
          border: 1.5px solid #e7e0ee;
          border-radius: 11px;
          outline: none;
          background: #fcfaff;
          color: #211533;
          font-size: 14px;
          transition: .25s;
        }

        .login-input:focus {
          border-color: #9333ea;
          background: white;
          box-shadow: 0 0 0 4px rgba(147,51,234,.09);
        }

        .login-password-input {
          padding-right: 65px;
        }

        .login-show-btn {
          position: absolute;
          right: 13px;
          top: 50%;
          transform: translateY(-50%);
          border: none;
          background: transparent;
          color: #9333ea;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
        }

        .login-options {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          margin: 3px 0 27px;
        }

        .login-remember {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #777184;
          font-size: 12px;
          cursor: pointer;
        }

        .login-remember input {
          accent-color: #9333ea;
          width: 15px;
          height: 15px;
          cursor: pointer;
        }

        .login-forgot {
          color: #9333ea;
          font-size: 12px;
          font-weight: 700;
          text-decoration: none;
        }

        .login-forgot:hover {
          text-decoration: underline;
        }

        .login-submit {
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

        .login-submit:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 25px rgba(147,51,234,.3);
        }

        .login-submit:disabled {
          opacity: .65;
          cursor: not-allowed;
          transform: none;
        }

        .login-register {
          text-align: center;
          margin-top: 28px;
          color: #777184;
          font-size: 13px;
        }

        .login-register a {
          color: #9333ea;
          font-weight: 700;
          text-decoration: none;
        }

        .login-register a:hover {
          text-decoration: underline;
        }

        @media (max-width: 800px) {
          .login-wrapper {
            max-width: 520px;
            grid-template-columns: 1fr;
          }

          .login-left {
            min-height: 230px;
            padding: 28px;
          }

          .login-left-content h1 {
            font-size: 27px;
          }

          .login-left-content p {
            margin-bottom: 0;
          }

          .login-illustration,
          .login-left-footer {
            display: none;
          }

          .login-right {
            padding: 40px 28px;
          }
        }

        @media (max-width: 420px) {
          .login-page {
            padding: 15px 10px;
          }

          .login-right {
            padding: 32px 18px;
          }

          .login-right h2 {
            font-size: 27px;
          }

          .login-options {
            align-items: flex-start;
          }
        }
      `}</style>

      <div className="login-page">
        <div className="login-wrapper">

          {/* LEFT SIDE */}
          <div className="login-left">
            <div className="login-brand">
              Fix<span>Near</span>.
            </div>

            <div className="login-left-content">
              <div className="login-illustration">
                🏠
              </div>

              <h1>Welcome back to a hassle-free home.</h1>

              <p>
                Your trusted home repair partners are just
                a few clicks away. Sign in and get things
                fixed with FixNear.
              </p>
            </div>

            <div className="login-left-footer">
              © 2026 FixNear. All rights reserved.
            </div>

            <div className="login-decoration"></div>
          </div>

          {/* RIGHT SIDE */}
          <div className="login-right">
            <div className="login-heading-icon">
              👋
            </div>

            <h2>Welcome Back!</h2>

            <p className="login-subtitle">
              Enter your details to access your FixNear account.
            </p>

            <form onSubmit={handleLogin}>
              {/* EMAIL */}
              <div className="login-field">
                <label htmlFor="login-email">Email Address</label>

                <input
                  id="login-email"
                  className="login-input"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>

              {/* PASSWORD */}
              <div className="login-field">
                <label htmlFor="login-password">Password</label>

                <div className="login-input-wrapper">
                  <input
                    id="login-password"
                    className="login-input login-password-input"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="login-show-btn"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* OPTIONS */}
              <div className="login-options">
                <label className="login-remember">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  Remember me
                </label>

                <Link
                  to="/forgot-password"
                  className="login-forgot"
                >
                  Forgot Password?
                </Link>
              </div>

              {/* LOGIN BUTTON */}
              <button
                type="submit"
                className="login-submit"
                disabled={loading}
              >
                {loading ? "Signing in..." : "Sign In →"}
              </button>
            </form>

            <div className="login-register">
              Don't have an account?{" "}
              <Link to="/register">Create Account</Link>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};
