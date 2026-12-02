import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { RegisterThunk } from "../../Store/User/userApi";

export const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const passwordsMatch =
    formData.confirmPassword &&
    formData.password === formData.confirmPassword;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, email, phone, password, confirmPassword } = formData;

    if (!name.trim() || !email.trim() || !phone.trim() || !password || !confirmPassword) {
      return toast.error("Please fill all fields");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return toast.error("Please enter a valid email");
    }

    if (!/^\d{10}$/.test(phone)) {
      return toast.error("Enter a valid 10-digit phone number");
    }

    if (password.length < 8) {
      return toast.error("Password must be at least 8 characters");
    }

    if (password !== confirmPassword) {
      return toast.error("Passwords do not match");
    }

    try {
      setLoading(true);

      const response = await dispatch(
        RegisterThunk({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          phone: phone.trim(),
          password,
        })
      ).unwrap();

      toast.success(response?.message || "Account created successfully!");

      navigate("/OtpVerify", {
        state: { email: email.trim().toLowerCase() },
      });
    } catch (error) {
      toast.error(error?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        .register-screen {
          min-height: 100vh;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 35px;
          background: #f8f7fb;
          font-family: "Inter", "Segoe UI", sans-serif;
          isolation: isolate;
        }

        .register-orb {
          position: absolute;
          border-radius: 50%;
          z-index: -1;
          pointer-events: none;
          animation: registerOrbFloat 9s ease-in-out infinite alternate;
        }

        .orb-one {
          width: 350px;
          height: 350px;
          background: #f8d9ea;
          top: -150px;
          right: -90px;
        }

        .orb-two {
          width: 300px;
          height: 300px;
          background: #e5dcff;
          bottom: -130px;
          left: -100px;
          animation-delay: 2s;
        }

        .register-layout {
          width: 100%;
          max-width: 1240px;
          min-height: 760px;
          display: grid;
          grid-template-columns: .95fr 1.05fr;
          background: white;
          border-radius: 30px;
          overflow: hidden;
          box-shadow: 0 25px 90px rgba(45,30,75,.11);
          animation: registerLayoutEnter .8s ease both;
        }

        /* HERO */

        .register-hero {
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 42px 48px;
          color: white;
          background: linear-gradient(145deg,#a83d91,#d64b91 50%,#ed789e);
        }

        .register-hero::before,
        .register-hero::after {
          content: "";
          position: absolute;
          border: 1px solid rgba(255,255,255,.16);
          border-radius: 50%;
          right: -240px;
          top: 100px;
        }

        .register-hero::before {
          width: 470px;
          height: 470px;
        }

        .register-hero::after {
          width: 350px;
          height: 350px;
          right: -180px;
          top: 160px;
        }

        .hero-top,
        .hero-bottom,
        .hero-main {
          position: relative;
          z-index: 2;
        }

        .fixnear-logo {
          display: inline-flex;
          align-items: center;
          gap: 11px;
          color: white;
          text-decoration: none;
          font-size: 25px;
          font-weight: 800;
          letter-spacing: -1px;
        }

        .logo-symbol {
          display: grid;
          place-items: center;
          width: 43px;
          height: 43px;
          border-radius: 13px;
          background: white;
          color: #c34591;
          font-size: 25px;
          box-shadow: 0 6px 20px rgba(80,20,70,.13);
        }

        .logo-light {
          font-weight: 400;
        }

        .hero-tag {
          display: inline-block;
          margin-top: 34px;
          padding: 9px 15px;
          border: 1px solid rgba(255,255,255,.35);
          border-radius: 30px;
          font-size: 10px;
          letter-spacing: 2px;
        }

        .hero-main {
          margin: 30px 0;
        }

        .hero-small-label {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #ffe4f0;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .hero-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #b9f6d3;
          box-shadow: 0 0 12px #b9f6d3;
        }

        .hero-main h1 {
          margin: 24px 0 18px;
          font-size: clamp(40px,4.2vw,59px);
          line-height: 1.13;
          letter-spacing: -2.5px;
          font-weight: 800;
        }

        .hero-main h1 span {
          color: #ffd8e9;
        }

        .hero-main > p {
          max-width: 390px;
          color: rgba(255,255,255,.83);
          font-size: 14px;
          line-height: 1.9;
        }

        /* FLOATING CARDS */

        .hero-visual {
          position: relative;
          height: 175px;
          margin-top: 32px;
        }

        .visual-glow {
          position: absolute;
          width: 200px;
          height: 200px;
          left: 80px;
          top: -15px;
          border-radius: 50%;
          background: rgba(255,255,255,.15);
          filter: blur(45px);
        }

        .visual-card {
          position: absolute;
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 15px;
          color: #393044;
          background: rgba(255,255,255,.94);
          border: 1px solid rgba(255,255,255,.5);
          border-radius: 17px;
          box-shadow: 0 12px 35px rgba(80,20,70,.15);
          backdrop-filter: blur(12px);
        }

        .visual-card-main {
          top: 15px;
          left: 0;
          width: 280px;
          animation: registerCardFloat 5s ease-in-out infinite;
        }

        .visual-icon {
          width: 45px;
          height: 45px;
          border-radius: 13px;
          display: grid;
          place-items: center;
          background: #fbe4f0;
          color: #c43c8d;
          font-size: 26px;
        }

        .visual-title {
          font-size: 13px;
          font-weight: 800;
          margin: 0;
        }

        .visual-subtitle {
          margin: 5px 0 0;
          color: #9991a0;
          font-size: 10px;
        }

        .visual-check {
          margin-left: auto;
          display: grid;
          place-items: center;
          width: 23px;
          height: 23px;
          border-radius: 50%;
          color: #168f62;
          background: #dff8eb;
        }

        .visual-card-small {
          top: 90px;
          left: 95px;
          z-index: 2;
          padding: 12px 15px;
          animation: registerCardFloat 5s ease-in-out infinite reverse;
        }

        .visual-mini-icon {
          color: #d24c95;
          font-size: 24px;
        }

        .visual-decoration {
          position: absolute;
          border: 1px solid rgba(255,255,255,.45);
          border-radius: 50%;
        }

        .decoration-one {
          width: 24px;
          height: 24px;
          right: 55px;
          top: 15px;
        }

        .decoration-two {
          width: 12px;
          height: 12px;
          right: 15px;
          bottom: 20px;
          background: rgba(255,255,255,.4);
        }

        .hero-bottom {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          color: rgba(255,255,255,.75);
          font-size: 11px;
        }

        /* FORM */

        .register-form-section {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 45px 55px;
          background: white;
        }

        .register-card {
          width: 100%;
          max-width: 440px;
          animation: registerFormEnter .9s .15s ease both;
        }

        .form-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 28px;
        }

        .form-eyebrow {
          color: #d44a94;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .form-top h2 {
          margin: 10px 0 8px;
          color: #292537;
          font-size: 30px;
          font-weight: 800;
          letter-spacing: -1.1px;
        }

        .form-top h2 span {
          color: #d64b91;
        }

        .form-top p {
          margin: 0;
          color: #9994a3;
          font-size: 12px;
          line-height: 1.7;
        }

        .form-icon {
          width: 43px;
          height: 43px;
          display: grid;
          place-items: center;
          border-radius: 14px;
          background: #fff0f7;
          color: #d64b91;
          font-size: 23px;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }

        .form-field {
          margin-bottom: 17px;
        }

        .form-field label {
          display: block;
          margin-bottom: 8px;
          color: #484253;
          font-size: 12px;
          font-weight: 700;
        }

        .form-field input {
          width: 100%;
          height: 47px;
          padding: 0 14px;
          border: 1px solid #e9e5ed;
          border-radius: 11px;
          outline: none;
          color: #383343;
          background: #fbfafc;
          font-size: 12px;
          transition: border .25s, box-shadow .25s, background .25s;
        }

        .form-field input::placeholder {
          color: #b7b1bf;
        }

        .form-field input:focus {
          background: white;
          border-color: #d85b9d;
          box-shadow: 0 0 0 4px rgba(216,91,157,.09);
        }

        .password-field {
          position: relative;
        }

        .password-field input {
          padding-right: 65px;
        }

        .password-field button {
          position: absolute;
          right: 13px;
          top: 50%;
          transform: translateY(-50%);
          border: none;
          background: transparent;
          color: #ce4b91;
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
        }

        .password-field.password-valid input {
          border-color: #42b883;
        }

        .password-field.password-invalid input {
          border-color: #e77c7c;
        }

        .field-hint,
        .match-message {
          display: block;
          margin-top: 6px;
          font-size: 10px;
        }

        .field-hint {
          color: #aaa4b1;
        }

        .match-success {
          color: #23996c;
        }

        .match-error {
          color: #df6262;
        }

        /* BUTTON */

        .register-button {
          width: 100%;
          min-height: 50px;
          margin-top: 5px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 13px;
          border: none;
          border-radius: 12px;
          color: white;
          background: linear-gradient(100deg,#c34291,#e45d98);
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 9px 22px rgba(201,63,143,.22);
          transition: transform .25s, box-shadow .25s, opacity .25s;
        }

        .register-button:hover:not(:disabled) {
          transform: translateY(-3px);
          box-shadow: 0 13px 27px rgba(201,63,143,.3);
        }

        .register-button:active:not(:disabled) {
          transform: translateY(0);
        }

        .register-button:disabled {
          opacity: .65;
          cursor: not-allowed;
        }

        .button-arrow {
          font-size: 19px;
          transition: transform .25s;
        }

        .register-button:hover .button-arrow {
          transform: translateX(5px);
        }

        /* FOOTER */

        .form-divider {
          display: flex;
          align-items: center;
          gap: 13px;
          margin: 25px 0 18px;
        }

        .form-divider span {
          flex: 1;
          height: 1px;
          background: #eeeaf0;
        }

        .form-divider p {
          margin: 0;
          color: #aaa3b1;
          font-size: 9px;
          letter-spacing: 1.3px;
          font-weight: 700;
        }

        .login-text {
          text-align: center;
          color: #817b89;
          font-size: 12px;
        }

        .login-text a {
          color: #ca448f;
          font-weight: 800;
          text-decoration: none;
        }

        .login-text a:hover {
          text-decoration: underline;
        }

        .secure-note {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          margin-top: 25px;
          color: #aaa4b0;
          font-size: 10px;
        }

        /* ANIMATIONS */

        @keyframes registerLayoutEnter {
          from { opacity: 0; transform: translateY(22px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes registerFormEnter {
          from { opacity: 0; transform: translateX(20px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes registerOrbFloat {
          from { transform: translate(0,0); }
          to { transform: translate(-25px,25px); }
        }

        @keyframes registerCardFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-9px); }
        }

        /* RESPONSIVE */

        @media (max-width: 1000px) {
          .register-screen { padding: 20px; }
          .register-hero { padding: 35px 30px; }
          .register-form-section { padding: 35px 30px; }
          .hero-main h1 { font-size: 43px; }
        }

        @media (max-width: 760px) {
          .register-screen { padding: 20px 14px; }

          .register-layout {
            max-width: 500px;
            grid-template-columns: 1fr;
            min-height: auto;
          }

          .register-hero {
            min-height: 260px;
            padding: 25px 28px;
          }

          .hero-tag { margin-top: 15px; }
          .hero-main { margin: 20px 0; }
          .hero-main h1 { font-size: 37px; margin: 13px 0; }
          .hero-main > p { max-width: 100%; font-size: 12px; }
          .hero-visual, .hero-bottom { display: none; }

          .register-form-section { padding: 35px 25px; }
        }

        @media (max-width: 420px) {
          .register-screen { padding: 10px; }
          .register-layout { border-radius: 20px; }
          .register-form-section { padding: 28px 18px; }
          .form-row { grid-template-columns: 1fr; gap: 0; }
          .form-top h2 { font-size: 26px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .register-layout,
          .register-card,
          .register-orb,
          .visual-card {
            animation: none;
          }

          .register-button,
          .form-field input {
            transition: none;
          }
        }
      `}</style>

      <div className="register-screen">
        <div className="register-orb orb-one"></div>
        <div className="register-orb orb-two"></div>

        <div className="register-layout">

          {/* LEFT HERO */}
          <section className="register-hero">

            <div className="hero-top">
              <Link to="/" className="fixnear-logo">
                <span className="logo-symbol">F</span>
                <span>Fix<span className="logo-light">Near</span></span>
              </Link>

              <span className="hero-tag">YOUR REPAIR PARTNER</span>
            </div>

            <div className="hero-main">
              <div className="hero-small-label">
                <span className="hero-dot"></span>
                REPAIRS MADE EASIER
              </div>

              <h1>
                Your home.
                <br />
                Your comfort.
                <br />
                <span>Our priority.</span>
              </h1>

              <p>
                Connect with trusted repair professionals around you.
                Get your problems fixed without the hassle.
              </p>

              <div className="hero-visual">
                <div className="visual-glow"></div>

                <div className="visual-card visual-card-main">
                  <div className="visual-icon">⌂</div>
                  <div>
                    <p className="visual-title">Home Repair</p>
                    <p className="visual-subtitle">
                      Help is closer than you think.
                    </p>
                  </div>
                  <span className="visual-check">✓</span>
                </div>

                <div className="visual-card visual-card-small">
                  <span className="visual-mini-icon">✦</span>
                  <div>
                    <p className="visual-title">Trusted Professionals</p>
                    <p className="visual-subtitle">Right around your area</p>
                  </div>
                </div>

                <div className="visual-decoration decoration-one"></div>
                <div className="visual-decoration decoration-two"></div>
              </div>
            </div>

            <div className="hero-bottom">
              <span>Made for your everyday needs.</span>
              <span>© 2026 FixNear</span>
            </div>
          </section>

          {/* RIGHT FORM */}
          <section className="register-form-section">
            <div className="register-card">

              <div className="form-top">
                <div>
                  <span className="form-eyebrow">GET STARTED</span>
                  <h2>Create your account<span>.</span></h2>
                  <p>
                    Enter your details and join the FixNear community.
                  </p>
                </div>

                <div className="form-icon">✦</div>
              </div>

              <form onSubmit={handleSubmit}>

                <div className="form-row">
                  <div className="form-field">
                    <label>Full Name</label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={handleChange}
                      autoComplete="name"
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label>Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="10-digit mobile number"
                      value={formData.phone}
                      onChange={handleChange}
                      maxLength={10}
                      inputMode="numeric"
                      autoComplete="tel"
                      required
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Password</label>

                  <div className="password-field">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder="Create a strong password"
                      value={formData.password}
                      onChange={handleChange}
                      autoComplete="new-password"
                      required
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>

                  <span className="field-hint">
                    Use at least 8 characters.
                  </span>
                </div>

                <div className="form-field">
                  <label>Confirm Password</label>

                  <div className={`password-field ${
                    formData.confirmPassword
                      ? passwordsMatch
                        ? "password-valid"
                        : "password-invalid"
                      : ""
                  }`}>
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      placeholder="Enter your password again"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      autoComplete="new-password"
                      required
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                    >
                      {showConfirmPassword ? "Hide" : "Show"}
                    </button>
                  </div>

                  {formData.confirmPassword && (
                    <span className={`match-message ${
                      passwordsMatch ? "match-success" : "match-error"
                    }`}>
                      {passwordsMatch
                        ? "✓ Passwords match"
                        : "✕ Passwords do not match"}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="register-button"
                >
                  {loading ? (
                    <>
                      <span className="loading loading-spinner loading-sm"></span>
                      Creating your account...
                    </>
                  ) : (
                    <>
                      Create Account
                      <span className="button-arrow">→</span>
                    </>
                  )}
                </button>
              </form>

              <div className="form-divider">
                <span></span>
                <p>ALREADY A MEMBER?</p>
                <span></span>
              </div>

              <p className="login-text">
                Welcome back!
                <Link to="/login"> Sign in to your account</Link>
              </p>

              <div className="secure-note">
                <span>🔒</span>
                Your information is securely handled.
              </div>

            </div>
          </section>

        </div>
      </div>
    </>
  );
};
