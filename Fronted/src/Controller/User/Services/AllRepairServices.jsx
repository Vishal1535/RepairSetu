import React from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  Refrigerator,
  WashingMachine,
  Snowflake,
  Tv,
  Microwave,
  Droplets,
  Zap,
  Wrench,
  ArrowUpRight,
  Grid2X2,
} from "lucide-react";

const services = [
  {
    name: "Refrigerator Repair",
    icon: Refrigerator,
    color: "bg-blue-50 text-blue-600",
  },
  {
    name: "Washing Machine Repair",
    icon: WashingMachine,
    color: "bg-violet-50 text-violet-600",
  },
  {
    name: "AC Repair",
    icon: Snowflake,
    color: "bg-cyan-50 text-cyan-600",
  },
  {
    name: "TV Repair",
    icon: Tv,
    color: "bg-pink-50 text-pink-600",
  },
  {
    name: "Microwave Repair",
    icon: Microwave,
    color: "bg-orange-50 text-orange-600",
  },
  {
    name: "Water Purifier Repair",
    icon: Droplets,
    color: "bg-sky-50 text-sky-600",
  },
  {
    name: "Electrician",
    icon: Zap,
    color: "bg-amber-50 text-amber-600",
  },
  {
    name: "Other Electronics Repair",
    icon: Wrench,
    color: "bg-emerald-50 text-emerald-600",
  },
];

export const AllRepairServices = () => {
  const navigate = useNavigate();
  const { service } = useParams();

  const activeService = decodeURIComponent(service || "")
    .replace(/-/g, " ")
    .trim()
    .toLowerCase();

  const handleServiceClick = (name) => {
    const slug = name.replace(/\s+/g, "-");
    navigate(`/repair-services/${encodeURIComponent(slug)}`);
  };

  const isAllServicesActive = !service;

  return (
    <section className="border-b border-slate-100 bg-white">
      <div className="mx-auto max-w-[1350px] px-4 py-5 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-5 w-1 rounded-full bg-purple-600" />

              <h2 className="text-lg font-extrabold text-slate-800">
                All Repair Services
              </h2>
            </div>

            <p className="ml-3 mt-1 text-xs text-slate-500 sm:text-sm">
              Choose a service to find nearby professionals
            </p>
          </div>

          <span className="rounded-full bg-purple-50 px-3 py-1.5 text-xs font-bold text-purple-700">
            08 Services
          </span>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5 sm:gap-3">
          {/* All Services Option */}
          <button
            onClick={() => navigate("/")}
            className={`group flex min-h-[68px] items-center gap-2.5 rounded-xl border p-2.5 text-left transition-all duration-200 sm:gap-3 sm:p-3 ${
              isAllServicesActive
                ? "border-purple-300 bg-purple-50 shadow-sm"
                : "border-slate-100 bg-white hover:border-purple-200 hover:bg-purple-50/50 hover:shadow-sm"
            }`}
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
              <Grid2X2 size={21} strokeWidth={1.9} />
            </div>

            <span
              className={`min-w-0 flex-1 text-xs font-bold leading-5 sm:text-sm ${
                isAllServicesActive ? "text-purple-700" : "text-slate-700"
              }`}
            >
              All Services
            </span>

            <ArrowUpRight
              size={15}
              className="shrink-0 text-purple-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </button>

          {/* Individual Services */}
          {services.map((item) => {
            const Icon = item.icon;
            const isActive = activeService === item.name.toLowerCase();

            return (
              <button
                key={item.name}
                onClick={() => handleServiceClick(item.name)}
                className={`group flex min-h-[68px] items-center gap-2.5 rounded-xl border p-2.5 text-left transition-all duration-200 sm:gap-3 sm:p-3 ${
                  isActive
                    ? "border-purple-300 bg-purple-50 shadow-sm"
                    : "border-slate-100 bg-white hover:border-purple-200 hover:bg-purple-50/50 hover:shadow-sm"
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.color}`}
                >
                  <Icon size={21} strokeWidth={1.9} />
                </div>

                <span
                  className={`min-w-0 flex-1 text-xs font-bold leading-5 sm:text-sm ${
                    isActive ? "text-purple-700" : "text-slate-700"
                  }`}
                >
                  {item.name}
                </span>

                <ArrowUpRight
                  size={15}
                  className={`shrink-0 transition ${
                    isActive
                      ? "text-purple-600"
                      : "text-slate-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-purple-600"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
