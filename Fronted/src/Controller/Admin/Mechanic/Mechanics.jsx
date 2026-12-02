import React, { useEffect, useMemo, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  Search,
  Plus,
  Users,
  ArrowLeft,
  RefreshCw,
  Wrench,
  ShieldCheck,
} from "lucide-react";

import { MechanicCard } from "./MechanicCard";
import { CreateMechanic } from "./CreateMechanic";
import { EditMechanics } from "./EditMechanics";
import { DeleteMechanic } from "./DeleteMechanic";
import { RejectMechanics } from "./RejectMechanics";

import { GetAllMechanicsThunk } from "../../../Store/Admin/MechanicManagement/MechanicManagementApi";

import { openCreateMechanicPopup } from "../../../Store/Admin/MechanicManagement/MechanicManagementSlice";

export const Mechanics = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    mechanics = [],
    isCreateMechanicPopupOpen,
    isEditMechanicPopupOpen,
    isDeleteMechanicPopupOpen,
    isRejectMechanicPopupOpen,
    loading,
  } = useSelector((state) => state.mechanicManagementReducer);

  const [search, setSearch] = useState("");

  // Fetch Mechanics
  useEffect(() => {
    dispatch(GetAllMechanicsThunk());
  }, [dispatch]);

  // Search Filter
  const filteredMechanics = useMemo(() => {
    const value = search.trim().toLowerCase();

    if (!value) return mechanics;

    return mechanics.filter((mechanic) => {
      const user = mechanic.user || {};

      const searchableData = [
        user.name,
        user.email,
        user.phone,
        mechanic.shopName,
        mechanic.services?.join(" "),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableData.includes(value);
    });
  }, [mechanics, search]);

  return (
    <div className="min-h-screen bg-base-200 p-4 md:p-6 lg:p-8">
      {/* ================= POPUPS ================= */}

      {isCreateMechanicPopupOpen && <CreateMechanic />}

      {isEditMechanicPopupOpen && <EditMechanics />}

      {isDeleteMechanicPopupOpen && <DeleteMechanic />}

      {isRejectMechanicPopupOpen && <RejectMechanics />}

      {/* ================= MAIN CONTAINER ================= */}

      <div className="max-w-[1600px] mx-auto space-y-6">
        {/* ================= HEADER ================= */}

        <div className="flex flex-col gap-5">
          {/* Heading + Back Button */}

          <div className="flex items-start gap-3">
            {/* Back Button */}

            <button
              onClick={() => navigate(-1)}
              title="Go Back"
              className="btn btn-square btn-ghost border border-base-300 bg-base-100 shadow-sm hover:bg-primary hover:text-primary-content transition-all"
            >
              <ArrowLeft size={21} />
            </button>

            {/* Header Content */}

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <div className="badge badge-primary badge-outline">
                  ADMIN PANEL
                </div>

                <div className="badge badge-ghost">Mechanics</div>
              </div>

              <h1 className="text-2xl md:text-3xl font-bold text-base-content">
                Mechanic Management
              </h1>

              <p className="text-sm text-base-content/60 mt-2">
                Manage, monitor and control all registered mechanics.
              </p>
            </div>
          </div>

          {/* Add Mechanic Button */}

          <div className="flex justify-end">
            <button
              className="btn btn-primary shadow-sm"
              onClick={() => dispatch(openCreateMechanicPopup())}
            >
              <Plus size={19} />
              Add New Mechanic
            </button>
          </div>
        </div>

        {/* ================= STATISTICS ================= */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Total Mechanics */}

          <div className="card bg-base-100 border border-base-300 shadow-sm">
            <div className="card-body p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-base-content/60">
                    Total Mechanics
                  </p>

                  <h2 className="text-3xl font-bold mt-2">
                    {mechanics.length}
                  </h2>

                  <p className="text-xs text-base-content/50 mt-2">
                    Registered mechanics
                  </p>
                </div>

                <div className="bg-primary/10 text-primary p-4 rounded-2xl">
                  <Users size={27} />
                </div>
              </div>
            </div>
          </div>

          {/* Approved Mechanics */}

          <div className="card bg-base-100 border border-base-300 shadow-sm">
            <div className="card-body p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-base-content/60">
                    Approved Mechanics
                  </p>

                  <h2 className="text-3xl font-bold mt-2">
                    {mechanics.filter((m) => m.isApproved).length}
                  </h2>

                  <p className="text-xs text-base-content/50 mt-2">
                    Verified service providers
                  </p>
                </div>

                <div className="bg-success/10 text-success p-4 rounded-2xl">
                  <ShieldCheck size={27} />
                </div>
              </div>
            </div>
          </div>

          {/* Services */}

          <div className="card bg-base-100 border border-base-300 shadow-sm">
            <div className="card-body p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-base-content/60">
                    Available Services
                  </p>

                  <h2 className="text-3xl font-bold mt-2">
                    {new Set(mechanics.flatMap((m) => m.services || [])).size}
                  </h2>

                  <p className="text-xs text-base-content/50 mt-2">
                    Unique repair services
                  </p>
                </div>

                <div className="bg-info/10 text-info p-4 rounded-2xl">
                  <Wrench size={27} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= SEARCH SECTION ================= */}

        <div className="card bg-base-100 border border-base-300 shadow-sm">
          <div className="card-body p-4 md:p-5">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              {/* Search */}

              <label className="input input-bordered flex items-center gap-3 w-full">
                <Search size={19} className="text-base-content/50" />

                <input
                  type="text"
                  className="grow"
                  placeholder="Search name, email, phone, shop or service..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />

                {search && (
                  <button
                    className="btn btn-ghost btn-xs"
                    onClick={() => setSearch("")}
                  >
                    Clear
                  </button>
                )}
              </label>

              {/* Refresh */}

              <button
                className="btn btn-outline"
                onClick={() => dispatch(GetAllMechanicsThunk())}
                disabled={loading}
              >
                <RefreshCw
                  size={17}
                  className={loading ? "animate-spin" : ""}
                />
                Refresh
              </button>
            </div>
          </div>
        </div>

        {/* ================= MECHANICS SECTION ================= */}

        <div>
          {/* Section Header */}

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
            <div>
              <h2 className="text-xl font-bold">Registered Mechanics</h2>

              <p className="text-sm text-base-content/60 mt-1">
                View and manage mechanic profiles.
              </p>
            </div>

            <div className="badge badge-primary badge-outline badge-lg">
              {filteredMechanics.length} Results
            </div>
          </div>

          {/* Loading */}

          {loading ? (
            <div className="card bg-base-100 border border-base-300">
              <div className="card-body items-center justify-center py-20">
                <span className="loading loading-spinner loading-lg text-primary"></span>

                <p className="text-base-content/60 mt-3">
                  Loading mechanics...
                </p>
              </div>
            </div>
          ) : filteredMechanics.length > 0 ? (
            /* Mechanics Grid */

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 items-start">
              {filteredMechanics.map((mechanic) => (
                <MechanicCard key={mechanic._id} mechanic={mechanic} />
              ))}
            </div>
          ) : (
            /* Empty State */

            <div className="card bg-base-100 border border-base-300 shadow-sm">
              <div className="card-body items-center text-center py-16">
                <div className="bg-primary/10 text-primary rounded-full p-5">
                  <Wrench size={38} />
                </div>

                <h3 className="text-xl font-bold mt-3">No Mechanics Found</h3>

                <p className="text-sm text-base-content/60 max-w-md">
                  {search
                    ? "No mechanics match your search. Try another name, email, shop or service."
                    : "There are currently no registered mechanics in your system."}
                </p>

                {!search && (
                  <button
                    className="btn btn-primary mt-3"
                    onClick={() => dispatch(openCreateMechanicPopup())}
                  >
                    <Plus size={18} />
                    Add First Mechanic
                  </button>
                )}

                {search && (
                  <button
                    className="btn btn-outline mt-3"
                    onClick={() => setSearch("")}
                  >
                    Clear Search
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
