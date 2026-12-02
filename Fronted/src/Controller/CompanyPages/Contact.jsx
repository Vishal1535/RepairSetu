import React, { useState } from "react";
import { NavBar } from "../Navbar/NavBar";

import {
  Mail,
  Phone,
  MapPin,
  HeartHandshake,
  Clock,
  Send,
  MessageCircle,
  Headphones,
  Sparkles,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";

export const Contact = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);
  };

  return (
    <>
      <style>{`
        .fn-contact-page {
          min-height: 100vh;
          background: #faf8ff;
          font-family: Inter, Arial, sans-serif;
          color: #241536;
          overflow: hidden;
        }

        .fn-contact-container {
          max-width: 1200px;
          margin: auto;
          padding: 0 24px;
        }

        /* BACK BUTTON */
        .fn-contact-back-wrapper {
          padding-top: 24px;
        }

        .fn-contact-back-btn {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 11px 17px;
          border-radius: 13px;
          background: white;
          border: 1px solid #ede5ff;
          color: #6d28d9;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 4px 15px #4c1d9508;
          transition: .25s ease;
        }

        .fn-contact-back-btn:hover {
          background: #f5efff;
          border-color: #d8bfff;
          transform: translateX(-3px);
        }

        .fn-contact-hero {
          padding: 65px 0 65px;
          text-align: center;
          background:
            radial-gradient(circle at 15% 30%, #ede9fe 0, transparent 30%),
            radial-gradient(circle at 85% 30%, #fce7f3 0, transparent 30%);
        }

        .fn-contact-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 17px;
          background: white;
          border: 1px solid #eee5ff;
          border-radius: 30px;
          color: #9333ea;
          font-size: 13px;
          font-weight: 700;
          margin-bottom: 23px;
        }

        .fn-contact-hero h1 {
          font-size: clamp(38px, 5vw, 60px);
          letter-spacing: -2px;
          line-height: 1.15;
          font-weight: 850;
          margin: 0 0 20px;
        }

        .fn-contact-hero h1 span {
          background: linear-gradient(100deg, #7c3aed, #ec4899);
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
        }

        .fn-contact-hero p {
          max-width: 650px;
          margin: auto;
          color: #81728f;
          line-height: 1.9;
          font-size: 16px;
        }

        .fn-contact-info-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
          margin-top: 15px;
          margin-bottom: 65px;
        }

        .fn-contact-info-card {
          background: white;
          border: 1px solid #f0e8fa;
          border-radius: 22px;
          padding: 28px;
          display: flex;
          gap: 17px;
          align-items: flex-start;
          transition: .25s;
        }

        .fn-contact-info-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 40px #4c1d9510;
          border-color: #e3d4ff;
        }

        .fn-contact-icon {
          width: 53px;
          height: 53px;
          min-width: 53px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #ede9fe, #fce7f3);
          color: #9333ea;
        }

        .fn-contact-info-card h3 {
          font-size: 16px;
          font-weight: 800;
          margin: 3px 0 9px;
        }

        .fn-contact-info-card p {
          font-size: 13px;
          color: #8a7b96;
          line-height: 1.8;
          margin: 0;
        }

        .fn-contact-info-card a {
          color: #9333ea;
          text-decoration: none;
          font-weight: 600;
          font-size: 13px;
          word-break: break-word;
        }

        .fn-contact-main {
          display: grid;
          grid-template-columns: .85fr 1.15fr;
          gap: 45px;
          align-items: stretch;
          padding-bottom: 85px;
        }

        .fn-contact-left {
          background: linear-gradient(145deg, #7c3aed, #a855f7, #ec4899);
          border-radius: 28px;
          padding: 40px;
          color: white;
          position: relative;
          overflow: hidden;
        }

        .fn-contact-left::before {
          content: "";
          position: absolute;
          width: 240px;
          height: 240px;
          border: 1px solid #ffffff30;
          border-radius: 50%;
          bottom: -110px;
          right: -80px;
        }

        .fn-contact-left h2 {
          font-size: 32px;
          line-height: 1.25;
          letter-spacing: -1px;
          font-weight: 850;
          margin: 0 0 20px;
        }

        .fn-contact-left > p {
          font-size: 14px;
          line-height: 1.9;
          color: #f5eaff;
          margin-bottom: 35px;
        }

        .fn-contact-support-item {
          display: flex;
          align-items: center;
          gap: 14px;
          margin: 24px 0;
        }

        .fn-contact-support-icon {
          width: 45px;
          height: 45px;
          border-radius: 14px;
          background: #ffffff20;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .fn-contact-support-item strong {
          display: block;
          font-size: 14px;
          margin-bottom: 5px;
        }

        .fn-contact-support-item small {
          font-size: 12px;
          color: #f5eaff;
        }

        .fn-contact-form-card {
          background: white;
          border: 1px solid #f0e8fa;
          border-radius: 28px;
          padding: 40px;
          box-shadow: 0 15px 50px #4c1d9507;
        }

        .fn-contact-form-card h2 {
          font-size: 27px;
          font-weight: 850;
          letter-spacing: -1px;
          margin: 0 0 12px;
        }

        .fn-contact-form-card > p {
          font-size: 14px;
          color: #8a7b96;
          margin-bottom: 30px;
          line-height: 1.8;
        }

        .fn-contact-form {
          display: grid;
          gap: 20px;
        }

        .fn-contact-form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px;
        }

        .fn-contact-field {
          display: flex;
          flex-direction: column;
          gap: 9px;
        }

        .fn-contact-field label {
          font-size: 13px;
          font-weight: 700;
          color: #51445f;
        }

        .fn-contact-field input,
        .fn-contact-field textarea {
          width: 100%;
          box-sizing: border-box;
          padding: 14px 15px;
          border: 1px solid #e9e1f2;
          border-radius: 12px;
          outline: none;
          font-family: inherit;
          font-size: 14px;
          color: #332047;
          background: #fdfcff;
          transition: .2s;
        }

        .fn-contact-field input:focus,
        .fn-contact-field textarea:focus {
          border-color: #a855f7;
          box-shadow: 0 0 0 4px #a855f710;
          background: white;
        }

        .fn-contact-field textarea {
          min-height: 145px;
          resize: vertical;
        }

        .fn-contact-submit {
          width: 100%;
          border: none;
          border-radius: 13px;
          padding: 16px 20px;
          background: linear-gradient(120deg, #7c3aed, #9333ea);
          color: white;
          font-size: 14px;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          cursor: pointer;
          transition: .25s;
          box-shadow: 0 10px 25px #8b5cf625;
        }

        .fn-contact-submit:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 30px #8b5cf640;
        }

        .fn-contact-bottom {
          background: white;
          border-top: 1px solid #f0e8fa;
          padding: 30px 0;
        }

        .fn-contact-bottom-inner {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          flex-wrap: wrap;
        }

        .fn-contact-bottom p {
          color: #8a7b96;
          font-size: 13px;
          margin: 0;
        }

        .fn-contact-bottom a {
          text-decoration: none;
          color: #9333ea;
          font-size: 13px;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 7px;
        }

        @media(max-width: 900px) {
          .fn-contact-info-grid {
            grid-template-columns: 1fr;
          }

          .fn-contact-main {
            grid-template-columns: 1fr;
            gap: 25px;
          }
        }

        @media(max-width: 600px) {
          .fn-contact-container {
            padding: 0 17px;
          }

          .fn-contact-back-wrapper {
            padding-top: 18px;
          }

          .fn-contact-hero {
            padding: 60px 0 45px;
          }

          .fn-contact-hero h1 {
            font-size: 42px;
            letter-spacing: -1.5px;
          }

          .fn-contact-hero p {
            font-size: 14px;
          }

          .fn-contact-info-card {
            padding: 22px;
          }

          .fn-contact-left,
          .fn-contact-form-card {
            padding: 27px;
            border-radius: 22px;
          }

          .fn-contact-form-row {
            grid-template-columns: 1fr;
          }

          .fn-contact-main {
            padding-bottom: 60px;
          }

          .fn-contact-left h2 {
            font-size: 28px;
          }

          .fn-contact-form-card h2 {
            font-size: 24px;
          }
        }
      `}</style>

      <div className="fn-contact-page">
        <NavBar />

        {/* BACK BUTTON */}
        <div className="fn-contact-container fn-contact-back-wrapper">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="fn-contact-back-btn"
          >
            <ArrowLeft size={18} />
            Back
          </button>
        </div>

        {/* HERO */}
        <section className="fn-contact-hero">
          <div className="fn-contact-container">
            <div className="fn-contact-badge">
              <Sparkles size={15} />
              CONTACT FIXNEAR
            </div>

            <h1>
              Let's Start a <span>Conversation.</span>
            </h1>

            <p>
              Have a question, suggestion or need help? We would love to hear
              from you. Connect with the FixNear team.
            </p>
          </div>
        </section>

        <div className="fn-contact-container">
          {/* CONTACT INFO */}
          <section className="fn-contact-info-grid">
            <div className="fn-contact-info-card">
              <div className="fn-contact-icon">
                <Mail size={24} />
              </div>
              <div>
                <h3>Email Us</h3>
                <p>For questions and general enquiries</p>
                <a href="mailto:support@fixnear.com">support@fixnear.com</a>
              </div>
            </div>

            <div className="fn-contact-info-card">
              <div className="fn-contact-icon">
                <MessageCircle size={24} />
              </div>
              <div>
                <h3>Need Assistance?</h3>
                <p>We are here to help with your queries</p>
                <a href="mailto:support@fixnear.com">Get Support</a>
              </div>
            </div>

            <div className="fn-contact-info-card">
              <div className="fn-contact-icon">
                <Clock size={24} />
              </div>
              <div>
                <h3>Support Hours</h3>
                <p>Monday – Saturday</p>
                <p>10:00 AM – 6:00 PM</p>
              </div>
            </div>
          </section>

          {/* CONTACT FORM */}
          <section className="fn-contact-main">
            <div className="fn-contact-left">
              <Headphones size={38} />

              <h2>
                We are always
                <br />
                happy to help.
              </h2>

              <p>
                Whether you have a question about finding mechanics, using
                FixNear or sharing feedback, send us a message.
              </p>

              <div className="fn-contact-support-item">
                <div className="fn-contact-support-icon">
                  <Mail size={20} />
                </div>
                <div>
                  <strong>Email Support</strong>
                  <small>Reach us through email</small>
                </div>
              </div>

              <div className="fn-contact-support-item">
                <div className="fn-contact-support-icon">
                  <HeartHandshake size={20} />
                </div>
                <div>
                  <strong>Customer First</strong>
                  <small>Your feedback matters to us</small>
                </div>
              </div>
            </div>

            <div className="fn-contact-form-card">
              <h2>Send Us a Message</h2>
              <p>Fill in the details below and tell us how we can help.</p>

              <form className="fn-contact-form" onSubmit={handleSubmit}>
                <div className="fn-contact-form-row">
                  <div className="fn-contact-field">
                    <label htmlFor="contact-name">Full Name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="fn-contact-field">
                    <label htmlFor="contact-email">Email Address</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="fn-contact-field">
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="What is this regarding?"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="fn-contact-field">
                  <label htmlFor="contact-message">Your Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="fn-contact-submit">
                  Send Message <Send size={17} />
                </button>
              </form>
            </div>
          </section>
        </div>

        {/* BOTTOM CTA */}
        <section className="fn-contact-bottom">
          <div className="fn-contact-container fn-contact-bottom-inner">
            <p>Need to find a repair professional?</p>
            <Link to="/">
              Explore FixNear <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
};
