import React from "react";
import { NavBar } from "../Navbar/NavBar";

import {
  Wrench,
  MapPin,
  ShieldCheck,
  Clock,
  HeartHandshake,
  Target,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";

export const About = () => {
  const navigate = useNavigate();

  return (
    <>
      <style>{`
        .about-page {
          background: #faf8ff;
          min-height: 100vh;
          color: #241536;
          font-family: Inter, Arial, sans-serif;
          overflow: hidden;
        }

        .about-container {
          max-width: 1200px;
          margin: auto;
          padding: 0 24px;
        }

        .about-back-wrapper {
          padding-top: 24px;
        }

        .about-back-btn {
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

        .about-back-btn:hover {
          background: #f5efff;
          border-color: #d8bfff;
          transform: translateX(-3px);
        }

        .about-hero {
          padding: 65px 0 75px;
          background:
            radial-gradient(circle at 85% 20%, #fce7f3 0, transparent 30%),
            radial-gradient(circle at 10% 70%, #ede9fe 0, transparent 35%);
        }

        .about-hero-grid {
          display: grid;
          grid-template-columns: 1.1fr .9fr;
          align-items: center;
          gap: 65px;
        }

        .about-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 16px;
          background: white;
          border: 1px solid #ede5ff;
          border-radius: 30px;
          color: #7c3aed;
          font-size: 13px;
          font-weight: 700;
          margin-bottom: 25px;
        }

        .about-title {
          font-size: clamp(38px, 5vw, 64px);
          line-height: 1.12;
          letter-spacing: -2.5px;
          font-weight: 850;
          margin: 0 0 25px;
        }

        .about-title span {
          background: linear-gradient(100deg, #7c3aed, #ec4899);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .about-description {
          font-size: 17px;
          line-height: 1.9;
          color: #71627f;
          max-width: 550px;
          margin-bottom: 30px;
        }

        .about-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
        }

        .about-primary-btn,
        .about-secondary-btn {
          padding: 15px 22px;
          border-radius: 13px;
          text-decoration: none;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          transition: .25s;
        }

        .about-primary-btn {
          color: white;
          background: linear-gradient(120deg, #7c3aed, #9333ea);
          box-shadow: 0 10px 25px #8b5cf633;
        }

        .about-primary-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 30px #8b5cf644;
        }

        .about-secondary-btn {
          background: white;
          color: #6d28d9;
          border: 1px solid #e9ddff;
        }

        .about-secondary-btn:hover {
          background: #f5efff;
        }

        .about-visual {
          position: relative;
          min-height: 400px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .about-circle {
          width: 340px;
          height: 340px;
          border-radius: 50%;
          background: linear-gradient(145deg, #ede9fe, #fce7f3);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .about-tool-card {
          width: 220px;
          height: 220px;
          border-radius: 35px;
          background: linear-gradient(145deg, #8b5cf6, #ec4899);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          box-shadow: 0 25px 60px #8b5cf644;
          transform: rotate(-8deg);
        }

        .about-floating-card {
          position: absolute;
          background: white;
          padding: 16px 19px;
          border-radius: 17px;
          box-shadow: 0 15px 40px #31204b12;
          border: 1px solid #f2eafa;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .about-floating-card strong {
          display: block;
          font-size: 13px;
          color: #332047;
        }

        .about-floating-card small {
          color: #9585a5;
          font-size: 11px;
        }

        .about-float-one {
          top: 45px;
          right: -5px;
        }

        .about-float-two {
          bottom: 40px;
          left: -5px;
        }

        .about-icon-box {
          width: 42px;
          height: 42px;
          border-radius: 12px;
          background: #f3e8ff;
          color: #8b5cf6;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .about-section {
          padding: 85px 0;
        }

        .about-section-heading {
          text-align: center;
          max-width: 700px;
          margin: 0 auto 50px;
        }

        .about-section-heading h2 {
          font-size: clamp(30px, 4vw, 43px);
          letter-spacing: -1.5px;
          margin: 0 0 17px;
          font-weight: 850;
        }

        .about-section-heading h2 span {
          color: #9333ea;
        }

        .about-section-heading p {
          color: #84758f;
          line-height: 1.8;
          font-size: 15px;
        }

        .about-info-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .about-info-card {
          background: white;
          padding: 32px;
          border: 1px solid #f0e8fa;
          border-radius: 23px;
          transition: .3s;
        }

        .about-info-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 20px 45px #4c1d9510;
          border-color: #e3d4ff;
        }

        .about-card-icon {
          width: 57px;
          height: 57px;
          border-radius: 17px;
          background: linear-gradient(135deg, #ede9fe, #fce7f3);
          color: #9333ea;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 25px;
        }

        .about-info-card h3 {
          font-size: 20px;
          margin: 0 0 13px;
          font-weight: 800;
        }

        .about-info-card p {
          color: #81728f;
          font-size: 14px;
          line-height: 1.8;
          margin: 0;
        }

        .about-feature-section {
          background: white;
          padding: 85px 0;
        }

        .about-feature-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 70px;
          align-items: center;
        }

        .about-feature-title {
          font-size: 42px;
          line-height: 1.2;
          letter-spacing: -1.5px;
          font-weight: 850;
          margin: 0 0 20px;
        }

        .about-feature-title span {
          color: #9333ea;
        }

        .about-feature-description {
          color: #81728f;
          line-height: 1.9;
          margin-bottom: 30px;
        }

        .about-feature-list {
          display: grid;
          gap: 20px;
        }

        .about-feature-item {
          display: flex;
          gap: 14px;
          align-items: flex-start;
        }

        .about-feature-item svg {
          color: #9333ea;
          flex-shrink: 0;
          margin-top: 3px;
        }

        .about-feature-item strong {
          display: block;
          margin-bottom: 5px;
          font-size: 15px;
        }

        .about-feature-item p {
          color: #897b96;
          font-size: 13px;
          line-height: 1.7;
          margin: 0;
        }

        .about-feature-visual {
          background: linear-gradient(145deg, #f5efff, #fce7f3);
          border-radius: 30px;
          min-height: 390px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          padding: 35px;
        }

        .about-feature-inner {
          background: white;
          width: 100%;
          max-width: 350px;
          padding: 30px;
          border-radius: 24px;
          box-shadow: 0 20px 50px #5b21b510;
        }

        .about-feature-inner h3 {
          margin: 0 0 22px;
          font-size: 19px;
        }

        .about-feature-row {
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 15px 0;
          border-bottom: 1px solid #f4eef9;
        }

        .about-feature-row:last-child {
          border-bottom: none;
        }

        .about-feature-row strong {
          font-size: 13px;
          display: block;
        }

        .about-feature-row small {
          color: #9585a5;
          font-size: 11px;
        }

        .about-feature-row-icon {
          width: 43px;
          height: 43px;
          border-radius: 13px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f3e8ff;
          color: #9333ea;
        }

        .about-cta {
          padding: 85px 0;
          background: linear-gradient(120deg, #7c3aed, #a855f7, #ec4899);
          color: white;
          text-align: center;
        }

        .about-cta h2 {
          font-size: clamp(30px, 4vw, 45px);
          font-weight: 850;
          letter-spacing: -1.5px;
          margin: 0 0 20px;
        }

        .about-cta p {
          color: #f5eaff;
          line-height: 1.8;
          max-width: 650px;
          margin: 0 auto 30px;
          font-size: 15px;
        }

        .about-cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: white;
          color: #7c3aed;
          padding: 16px 25px;
          border-radius: 13px;
          font-weight: 800;
          text-decoration: none;
          transition: .25s;
        }

        .about-cta-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 35px #4c1d9525;
        }

        @media(max-width: 900px) {
          .about-hero-grid,
          .about-feature-grid {
            grid-template-columns: 1fr;
            gap: 45px;
          }

          .about-hero {
            padding: 65px 0;
          }

          .about-visual {
            min-height: 350px;
          }

          .about-circle {
            width: 290px;
            height: 290px;
          }

          .about-tool-card {
            width: 180px;
            height: 180px;
          }

          .about-info-grid {
            grid-template-columns: 1fr 1fr;
          }

          .about-feature-title {
            font-size: 36px;
          }
        }

        @media(max-width: 600px) {
          .about-container {
            padding: 0 18px;
          }

          .about-back-wrapper {
            padding-top: 18px;
          }

          .about-title {
            font-size: 43px;
            letter-spacing: -1.8px;
          }

          .about-description {
            font-size: 15px;
          }

          .about-info-grid {
            grid-template-columns: 1fr;
          }

          .about-section,
          .about-feature-section {
            padding: 60px 0;
          }

          .about-info-card {
            padding: 25px;
          }

          .about-feature-visual {
            min-height: 330px;
            padding: 20px;
          }

          .about-float-one {
            right: -2px;
            top: 20px;
          }

          .about-float-two {
            left: -2px;
            bottom: 20px;
          }

          .about-floating-card {
            padding: 12px;
          }

          .about-feature-title {
            font-size: 34px;
          }
        }
      `}</style>

      <div className="about-page">
        <NavBar />

        {/* BACK BUTTON */}
        <div className="about-container about-back-wrapper">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="about-back-btn"
          >
            <ArrowLeft size={18} />
            Back
          </button>
        </div>

        {/* HERO SECTION */}
        <section className="about-hero">
          <div className="about-container about-hero-grid">
            <div>
              <div className="about-badge">
                <Sparkles size={15} />
                ABOUT FIXNEAR
              </div>

              <h1 className="about-title">
                Repairs Made
                <br />
                <span>Simple & Nearby.</span>
              </h1>

              <p className="about-description">
                FixNear helps you discover nearby repair professionals for your
                home appliances. Finding the right mechanic for your repair
                needs becomes easier, faster and more convenient.
              </p>

              <div className="about-buttons">
                <Link to="/" className="about-primary-btn">
                  Explore FixNear <ArrowRight size={18} />
                </Link>

                <Link to="/contact" className="about-secondary-btn">
                  Contact Us
                </Link>
              </div>
            </div>

            <div className="about-visual">
              <div className="about-circle">
                <div className="about-tool-card">
                  <Wrench size={95} strokeWidth={1.5} />
                </div>
              </div>

              <div className="about-floating-card about-float-one">
                <div className="about-icon-box">
                  <MapPin size={21} />
                </div>
                <div>
                  <strong>Nearby Mechanics</strong>
                  <small>Find repair professionals</small>
                </div>
              </div>

              <div className="about-floating-card about-float-two">
                <div className="about-icon-box">
                  <ShieldCheck size={21} />
                </div>
                <div>
                  <strong>Convenient Repairs</strong>
                  <small>Connect with professionals</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className="about-section">
          <div className="about-container">
            <div className="about-section-heading">
              <h2>
                What is <span>FixNear?</span>
              </h2>
              <p>
                FixNear is a repair discovery platform designed to make finding
                appliance repair services more convenient. We aim to connect
                customers with nearby mechanics through a simple and accessible
                experience.
              </p>
            </div>

            <div className="about-info-grid">
              <div className="about-info-card">
                <div className="about-card-icon">
                  <Target size={27} />
                </div>
                <h3>Our Mission</h3>
                <p>
                  To simplify the process of finding nearby appliance repair
                  professionals and make repair services more accessible to
                  customers.
                </p>
              </div>

              <div className="about-info-card">
                <div className="about-card-icon">
                  <Sparkles size={27} />
                </div>
                <h3>Our Vision</h3>
                <p>
                  To build a convenient platform where customers can discover
                  repair professionals and connect with the right service
                  providers.
                </p>
              </div>

              <div className="about-info-card">
                <div className="about-card-icon">
                  <HeartHandshake size={27} />
                </div>
                <h3>Our Approach</h3>
                <p>
                  We focus on simplicity, accessibility and connecting people
                  with repair professionals in their nearby areas.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section className="about-feature-section">
          <div className="about-container about-feature-grid">
            <div>
              <h2 className="about-feature-title">
                Designed for
                <br />
                <span>Everyday Repairs.</span>
              </h2>

              <p className="about-feature-description">
                From discovering a repair professional to connecting with a
                mechanic, FixNear focuses on making the repair discovery
                experience straightforward.
              </p>

              <div className="about-feature-list">
                <div className="about-feature-item">
                  <CheckCircle2 size={21} />
                  <div>
                    <strong>Discover Nearby Mechanics</strong>
                    <p>Explore repair professionals around your location.</p>
                  </div>
                </div>

                <div className="about-feature-item">
                  <CheckCircle2 size={21} />
                  <div>
                    <strong>Appliance-Based Discovery</strong>
                    <p>Find professionals according to repair requirements.</p>
                  </div>
                </div>

                <div className="about-feature-item">
                  <CheckCircle2 size={21} />
                  <div>
                    <strong>Connect & Communicate</strong>
                    <p>Get in touch with mechanics for your repair needs.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="about-feature-visual">
              <div className="about-feature-inner">
                <h3>Your Repair Journey</h3>

                <div className="about-feature-row">
                  <div className="about-feature-row-icon">
                    <MapPin size={21} />
                  </div>
                  <div>
                    <strong>Discover</strong>
                    <small>Find nearby professionals</small>
                  </div>
                </div>

                <div className="about-feature-row">
                  <div className="about-feature-row-icon">
                    <Wrench size={21} />
                  </div>
                  <div>
                    <strong>Choose</strong>
                    <small>Select a suitable mechanic</small>
                  </div>
                </div>

                <div className="about-feature-row">
                  <div className="about-feature-row-icon">
                    <Clock size={21} />
                  </div>
                  <div>
                    <strong>Connect</strong>
                    <small>Discuss your repair requirements</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="about-cta">
          <div className="about-container">
            <h2>Need a Repair? Start Here.</h2>
            <p>
              Explore FixNear and discover a convenient way to find nearby
              appliance repair professionals.
            </p>

            <Link to="/" className="about-cta-btn">
              Get Started <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
};
