import React, { useCallback, useEffect, useRef, useState } from "react";

import { NavBar } from "../../Navbar/NavBar";
import { useParams, useNavigate } from "react-router-dom";

import { NearbyMechanicCard } from "../Mechanic/NearbyMechanicCard";
import { Map } from "../Mechanic/Map";
import { AllRepairServices } from "./AllRepairServices";

import { getNearbyMechanicsByServiceThunk } from "../../../Store/Mechanic/MechanicApi";
import { useDispatch, useSelector } from "react-redux";

import {
  Wrench,
  MapPin,
  Loader2,
  Search,
  AlertCircle,
  RefreshCw,
  ArrowLeft,
} from "lucide-react";

const LOCATION_STORAGE_KEY = "fixnear_user_location";

export const RepairServiceMechanics = () => {
  const { service } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const mapRef = useRef(null);

  const [needsLocation, setNeedsLocation] = useState(false);

  const {
    serviceMechanics = [],
    serviceCount = 0,
    serviceLoading,
    serviceError,
  } = useSelector((state) => state.mechanicReducer);

  const selectedService = decodeURIComponent(service || "")
    .replace(/-/g, " ")
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());

  // Fetch mechanics according to selected service
  const fetchServiceMechanics = useCallback(
    (latitude, longitude) => {
      dispatch(
        getNearbyMechanicsByServiceThunk({
          latitude,
          longitude,
          service: selectedService,
          radius: 3000,
        }),
      );
    },
    [dispatch, selectedService],
  );

  // Handle location selected from map
  const handleLocationSelect = useCallback(
    ({ latitude, longitude }) => {
      setNeedsLocation(false);
      fetchServiceMechanics(latitude, longitude);
    },
    [fetchServiceMechanics],
  );

  // Check saved location
  useEffect(() => {
    let savedLocation = null;

    try {
      const saved = sessionStorage.getItem(LOCATION_STORAGE_KEY);

      if (saved) {
        savedLocation = JSON.parse(saved);
      }
    } catch (error) {
      console.error("Saved location error:", error);
    }

    const position = savedLocation?.position;

    const isValidLocation =
      Array.isArray(position) &&
      position.length === 2 &&
      Number.isFinite(Number(position[0])) &&
      Number.isFinite(Number(position[1])) &&
      Number(position[0]) >= -90 &&
      Number(position[0]) <= 90 &&
      Number(position[1]) >= -180 &&
      Number(position[1]) <= 180;

    if (isValidLocation) {
      setNeedsLocation(false);

      fetchServiceMechanics(Number(position[0]), Number(position[1]));
    } else {
      setNeedsLocation(true);
    }
  }, [fetchServiceMechanics]);

  // Retry fetching mechanics
  const handleRetry = () => {
    try {
      const saved = sessionStorage.getItem(LOCATION_STORAGE_KEY);

      if (!saved) {
        setNeedsLocation(true);
        mapRef.current?.openMap();
        return;
      }

      const parsed = JSON.parse(saved);
      const position = parsed?.position;

      const isValidLocation =
        Array.isArray(position) &&
        position.length === 2 &&
        Number.isFinite(Number(position[0])) &&
        Number.isFinite(Number(position[1])) &&
        Number(position[0]) >= -90 &&
        Number(position[0]) <= 90 &&
        Number(position[1]) >= -180 &&
        Number(position[1]) <= 180;

      if (!isValidLocation) {
        setNeedsLocation(true);
        mapRef.current?.openMap();
        return;
      }

      setNeedsLocation(false);

      fetchServiceMechanics(Number(position[0]), Number(position[1]));
    } catch (error) {
      console.error("Retry error:", error);

      setNeedsLocation(true);
      mapRef.current?.openMap();
    }
  };

  return (
    <div className="min-h-screen bg-[#faf9fd]">
      <NavBar />

      {/* LOCATION HEADER + BACK BUTTON + MAP */}
      <section className="mx-auto max-w-[1350px] px-4 pt-6 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          {/* LEFT SIDE */}
          <div className="flex min-w-0 items-center gap-3">
            {/* BACK BUTTON */}
            <button
              type="button"
              onClick={() => navigate(-1)}
              title="Go Back"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-100 bg-white text-purple-700 shadow-sm transition-all duration-200 hover:-translate-x-1 hover:border-purple-300 hover:bg-purple-50 hover:shadow-md sm:h-11 sm:w-11"
            >
              <ArrowLeft size={22} strokeWidth={2.5} />
            </button>

            {/* HEADING */}
            <div className="min-w-0">
              <h2 className="text-lg font-bold text-slate-800 sm:text-xl">
                Find Mechanics Near You
              </h2>

              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                Select your location to see available mechanics.
              </p>
            </div>
          </div>

          {/* MAP BUTTONS */}
          <div className="shrink-0">
            <Map
              ref={mapRef}
              compact={true}
              autoFetch={false}
              autoDetect={false}
              onLocationSelect={handleLocationSelect}
            />
          </div>
        </div>

        <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-purple-700">
          <MapPin size={14} />3 KM Search Radius
        </div>
      </section>

      {/* ALL SERVICES */}
      <AllRepairServices />

      <main className="mx-auto max-w-[1350px] px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        {/* MECHANICS */}
        <section>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-purple-600">
                <span className="h-1.5 w-6 rounded-full bg-purple-600" />
                Nearby Repair Experts
              </div>

              <h2 className="text-2xl font-extrabold text-slate-800 sm:text-3xl">
                Available Mechanics
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Choose a professional for your repair service.
              </p>
            </div>

            {!serviceLoading && serviceMechanics.length > 0 && (
              <div className="flex items-center gap-3 rounded-xl border border-purple-100 bg-white px-4 py-3 shadow-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                  <Wrench size={20} />
                </div>

                <div>
                  <p className="text-xl font-extrabold leading-none text-slate-800">
                    {serviceCount || serviceMechanics.length}
                  </p>

                  <p className="mt-1 text-xs font-medium text-slate-500">
                    Mechanics Found
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* LOADING */}
          {serviceLoading && (
            <div className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-50">
                <Loader2 size={30} className="animate-spin text-purple-600" />
              </div>

              <h3 className="font-bold text-slate-800">Finding Mechanics...</h3>

              <p className="mt-2 text-sm text-slate-500">
                Searching for nearby {selectedService.toLowerCase()} experts.
              </p>
            </div>
          )}

          {/* ERROR */}
          {!serviceLoading && serviceError && (
            <div className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-red-100 bg-white px-5 text-center">
              <AlertCircle size={38} className="mb-4 text-red-500" />

              <h3 className="text-xl font-bold text-slate-800">
                Something Went Wrong
              </h3>

              <p className="mt-2 max-w-md text-sm text-red-500">
                {typeof serviceError === "string"
                  ? serviceError
                  : serviceError?.message || "Unable to find mechanics."}
              </p>

              <button
                onClick={handleRetry}
                className="mt-5 flex items-center gap-2 rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-purple-700"
              >
                <RefreshCw size={16} />
                Try Again
              </button>
            </div>
          )}

          {/* MECHANIC CARDS */}
          {!serviceLoading && !serviceError && serviceMechanics.length > 0 && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {serviceMechanics.map((item, index) => {
                const mechanic = item.mechanic || item;

                return (
                  <NearbyMechanicCard
                    key={mechanic?._id || item?._id || index}
                    mechanic={mechanic}
                    address={item.address}
                    distance={item.distance}
                  />
                );
              })}
            </div>
          )}

          {/* EMPTY STATE */}
          {!serviceLoading &&
            !serviceError &&
            !needsLocation &&
            serviceMechanics.length === 0 && (
              <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-50 text-purple-600">
                  <Search size={30} />
                </div>

                <h3 className="text-xl font-bold text-slate-800">
                  No Mechanics Found
                </h3>

                <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                  No {selectedService.toLowerCase()} mechanics were found within
                  3 km. Try selecting another location.
                </p>

                <button
                  onClick={() => mapRef.current?.openMap()}
                  className="mt-5 flex items-center gap-2 rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-purple-700"
                >
                  <MapPin size={16} />
                  Change Location
                </button>
              </div>
            )}
        </section>
      </main>
    </div>
  );
};
