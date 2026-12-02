import React from "react";
import { Link } from "react-router-dom";

import {
  Wrench,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  ShieldCheck,
  Clock,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";

export const Footer = () => {
  const services = [
    "Refrigerator Repair",
    "Washing Machine Repair",
    "AC Repair",
    "TV Repair",
    "Microwave Repair",
    "Water Purifier Repair",
  ];

  const quickLinks = [
    ["Home", "/"],
    ["About Us", "/about"],
    ["All Services", "/"],
    ["Find Mechanics", "/search"],
    ["Contact Us", "/contact"],
  ];

  const socialLinks = [
    {
      name: "Facebook",
      icon: FaFacebookF,
      url: "#",
    },
    {
      name: "Instagram",
      icon: FaInstagram,
      url: "#",
    },
    {
      name: "LinkedIn",
      icon: FaLinkedinIn,
      url: "#",
    },
    {
      name: "Twitter",
      icon: FaXTwitter,
      url: "#",
    },
  ];

  return (
    <footer className="bg-white border-t border-slate-200">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand Section */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2">
              <div className="w-11 h-11 rounded-xl bg-purple-600 flex items-center justify-center shadow-md shadow-purple-200">
                <Wrench size={23} className="text-white" />
              </div>

              <span className="text-2xl font-extrabold text-slate-800">
                Fix<span className="text-purple-600">Near</span>
              </span>
            </Link>

            <p className="text-slate-500 text-sm leading-7 mt-5 max-w-xs">
              Find trusted repair professionals near you. Get your home
              appliances repaired with convenience and confidence.
            </p>

            {/* Social Media Icons */}
            <div className="flex items-center gap-3 mt-6">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.url}
                    aria-label={social.name}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-purple-600 hover:text-white hover:-translate-y-1 transition-all duration-300"
                  >
                    <Icon size={19} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-slate-800 mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {quickLinks.map(([label, path]) => (
                <li key={label}>
                  <Link
                    to={path}
                    className="text-sm text-slate-500 hover:text-purple-600 transition-colors flex items-center gap-2 group"
                  >
                    <ArrowRight
                      size={14}
                      className="text-purple-500 group-hover:translate-x-1 transition-transform"
                    />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold text-slate-800 mb-5">
              Our Services
            </h3>

            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    to="/"
                    className="text-sm text-slate-500 hover:text-purple-600 transition-colors flex items-center gap-2 group"
                  >
                    <Wrench size={14} className="text-purple-500" />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="text-lg font-bold text-slate-800 mb-5">
              Get In Touch
            </h3>

            <div className="space-y-5">
              {/* Location */}
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 shrink-0 rounded-lg bg-purple-50 flex items-center justify-center">
                  <MapPin size={18} className="text-purple-600" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-slate-700">
                    Location
                  </p>

                  <p className="text-sm text-slate-500 mt-1">
                    Serving your nearby areas
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 shrink-0 rounded-lg bg-purple-50 flex items-center justify-center">
                  <Mail size={18} className="text-purple-600" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-slate-700">Email</p>

                  <a
                    href="mailto:support@fixnear.com"
                    className="text-sm text-slate-500 hover:text-purple-600 mt-1 block"
                  >
                    support@fixnear.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 shrink-0 rounded-lg bg-purple-50 flex items-center justify-center">
                  <Phone size={18} className="text-purple-600" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-slate-700">Phone</p>

                  <p className="text-sm text-slate-500 mt-1">Contact support</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-12 pt-7 border-t border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
              <ShieldCheck className="text-green-600" size={21} />
            </div>

            <div>
              <p className="text-sm font-bold text-slate-800">
                Trusted Professionals
              </p>

              <p className="text-xs text-slate-500 mt-1">
                Find verified repair professionals
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:justify-end">
            <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
              <Clock className="text-purple-600" size={21} />
            </div>

            <div>
              <p className="text-sm font-bold text-slate-800">
                Convenient Service
              </p>

              <p className="text-xs text-slate-500 mt-1">
                Discover nearby repair services
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500 text-center">
            © {new Date().getFullYear()}{" "}
            <span className="font-bold text-purple-600">FixNear</span>. All
            rights reserved.
          </p>

          <div className="flex items-center gap-5 text-sm">
            <Link
              to="/privacy-policy"
              className="text-slate-500 hover:text-purple-600 transition"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              className="text-slate-500 hover:text-purple-600 transition"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
