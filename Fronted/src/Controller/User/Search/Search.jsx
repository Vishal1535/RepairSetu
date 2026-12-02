import React, { useCallback, useEffect, useRef, useState } from "react";

import { useDispatch, useSelector } from "react-redux";
import { useSearchParams, useNavigate } from "react-router-dom";

import {
  Search as SearchIcon,
  MapPin,
  Loader2,
  AlertCircle,
  RefreshCw,
  ArrowLeft,
} from "lucide-react";

import { NavBar } from "../../Navbar/NavBar";
import { Map } from "../Mechanic/Map";
import { NearbyMechanicCard } from "../Mechanic/NearbyMechanicCard";

import { searchNearbyMechanicsThunk } from "../../../Store/Mechanic/MechanicApi";

const LOCATION_STORAGE_KEY = "fixnear_user_location";

const SERVICE_KEYWORDS = [
  "Refrigerator",
  "Fridge",
  "AC",
  "Air Conditioner",
  "Washing Machine",
  "Washer",
  "TV",
  "Television",
  "Microwave",
  "Oven",
  "Water Purifier",
  "Water Filter",
  "Purifier",
  "RO",
  "Electrician",
  "Other Electronics",
];

const getDisplayKeyword = (query) => {
  const cleaned = query
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const ignoredWords = [
    "repair",
    "repairs",
    "service",
    "services",
    "near",
    "me",
    "nearby",
    "find",
    "search",
    "please",
    "for",
    "the",
    "my",
    "and",
  ];

  const words = cleaned
    .split(" ")
    .filter((word) => !ignoredWords.includes(word));

  const filteredQuery = words.join(" ");

  const matchedService = SERVICE_KEYWORDS.find((service) => {
    const normalizedService = service.toLowerCase();

    return (
      filteredQuery === normalizedService ||
      filteredQuery.includes(normalizedService)
    );
  });

  if (matchedService) {
    return matchedService;
  }

  return words
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

export const Search = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const mapRef = useRef(null);

  const [searchParams] = useSearchParams();

  const searchQuery = searchParams.get("q")?.trim() || "";

  const displayKeyword = getDisplayKeyword(searchQuery);

  const {
    searchMechanics = [],
    searchLoading,
    searchError,
  } = useSelector((state) => state.mechanicReducer);

  const [location, setLocation] = useState(null);
  const [needsLocation, setNeedsLocation] = useState(false);

  const fetchMechanics = useCallback(
    (latitude, longitude) => {
      if (!searchQuery) return;

      setLocation({ latitude, longitude });
      setNeedsLocation(false);

      dispatch(
        searchNearbyMechanicsThunk({
          latitude,
          longitude,
          search: searchQuery,
        }),
      );
    },
    [dispatch, searchQuery],
  );

  const handleLocationSelect = useCallback(
    ({ latitude, longitude }) => {
      fetchMechanics(latitude, longitude);
    },
    [fetchMechanics],
  );

  useEffect(() => {
    if (!searchQuery) {
      setNeedsLocation(false);
      return;
    }

    try {
      const savedLocation = sessionStorage.getItem(LOCATION_STORAGE_KEY);

      if (savedLocation) {
        const parsed = JSON.parse(savedLocation);

        const latitude = Number(parsed?.position?.[0]);
        const longitude = Number(parsed?.position?.[1]);

        if (
          Number.isFinite(latitude) &&
          Number.isFinite(longitude) &&
          latitude >= -90 &&
          latitude <= 90 &&
          longitude >= -180 &&
          longitude <= 180
        ) {
          fetchMechanics(latitude, longitude);
          return;
        }
      }
    } catch (error) {
      console.error("Saved location error:", error);
    }

    setNeedsLocation(true);
  }, [searchQuery, fetchMechanics]);

  const handleRetry = () => {
    if (location) {
      fetchMechanics(location.latitude, location.longitude);
      return;
    }

    setNeedsLocation(true);
    mapRef.current?.openMap?.();
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <NavBar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Heading */}
        <div className="mb-7">
          {/* Back Button */}
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 px-4 py-2 mb-5 rounded-xl border border-slate-200 bg-white text-slate-700 font-semibold text-sm hover:bg-purple-50 hover:text-purple-700 hover:border-purple-200 transition-all duration-200 shadow-sm"
          >
            <ArrowLeft size={18} />
            Back
          </button>

          <div className="flex items-center gap-2 text-sm text-purple-600 font-semibold mb-2">
            <SearchIcon size={16} />
            <span>Search Results</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
            Mechanics for{" "}
            <span className="text-purple-600">
              {displayKeyword || "Your Search"}
            </span>
          </h1>

          <p className="text-slate-500 mt-2 text-sm sm:text-base">
            Find matching repair professionals within 3 KM of your location.
          </p>
        </div>

        {/* Map / Location */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 mb-7 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
            <div>
              <h2 className="font-bold text-slate-800 flex items-center gap-2">
                <MapPin size={19} className="text-purple-600" />
                Your Search Location
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Search mechanics near your selected location.
              </p>
            </div>

            {location && (
              <button
                type="button"
                onClick={() => mapRef.current?.openMap?.()}
                className="px-4 py-2 rounded-xl bg-purple-50 text-purple-700 font-semibold text-sm hover:bg-purple-100 transition"
              >
                Change Location
              </button>
            )}
          </div>

          <Map
            ref={mapRef}
            compact={true}
            autoFetch={false}
            autoDetect={false}
            onLocationSelect={handleLocationSelect}
          />

          {needsLocation && (
            <div className="mt-4 rounded-xl bg-amber-50 border border-amber-200 p-4">
              <div className="flex items-start gap-3">
                <MapPin className="text-amber-600 mt-0.5" size={20} />

                <div>
                  <p className="font-semibold text-amber-800">
                    Select your location
                  </p>

                  <p className="text-sm text-amber-700 mt-1">
                    Please select your location on the map to find nearby
                    mechanics.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results Heading */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Matching Mechanics
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              {searchLoading
                ? "Searching nearby mechanics..."
                : `${searchMechanics.length} mechanics found`}
            </p>
          </div>

          {location && (
            <button
              type="button"
              onClick={handleRetry}
              disabled={searchLoading}
              className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl border border-purple-200 text-purple-700 font-semibold hover:bg-purple-50 disabled:opacity-50"
            >
              <RefreshCw size={16} />
              Refresh Results
            </button>
          )}
        </div>

        {/* Loading */}
        {searchLoading && (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 flex flex-col items-center justify-center">
            <Loader2 className="animate-spin text-purple-600" size={38} />

            <p className="font-semibold text-slate-700 mt-4">
              Finding nearby mechanics
            </p>

            <p className="text-sm text-slate-500 mt-1">
              Please wait while we search for matching services.
            </p>
          </div>
        )}

        {/* Error */}
        {!searchLoading && searchError && (
          <div className="bg-white rounded-2xl border border-red-200 p-8 text-center">
            <AlertCircle className="text-red-500 mx-auto" size={35} />

            <h3 className="font-bold text-slate-800 mt-3">
              Something went wrong
            </h3>

            <p className="text-sm text-slate-500 mt-2">{searchError}</p>

            <button
              type="button"
              onClick={handleRetry}
              className="mt-5 px-5 py-2.5 bg-purple-600 text-white rounded-xl font-semibold hover:bg-purple-700"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty Results */}
        {!searchLoading &&
          !searchError &&
          !needsLocation &&
          searchQuery &&
          searchMechanics.length === 0 && (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
              <div className="w-16 h-16 bg-purple-50 rounded-full flex items-center justify-center mx-auto">
                <SearchIcon className="text-purple-600" size={30} />
              </div>

              <h3 className="text-lg font-bold text-slate-800 mt-4">
                No Mechanics Found
              </h3>

              <p className="text-sm text-slate-500 max-w-md mx-auto mt-2">
                We couldn't find any matching mechanics within 3 KM. Try another
                search term or select a different location.
              </p>

              <button
                type="button"
                onClick={() => mapRef.current?.openMap?.()}
                className="mt-5 px-5 py-2.5 bg-purple-600 text-white rounded-xl font-semibold hover:bg-purple-700"
              >
                Change Location
              </button>
            </div>
          )}

        {/* Nearby Mechanic Cards */}
        {!searchLoading && !searchError && searchMechanics.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {searchMechanics.map((item) => (
              <NearbyMechanicCard
                key={item.mechanic?._id}
                mechanic={item.mechanic}
                address={item.address}
              />
            ))}
          </div>
        )}

        {/* Missing Query */}
        {!searchQuery && (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
            <SearchIcon size={35} className="text-purple-600 mx-auto" />

            <h3 className="font-bold text-slate-800 mt-3">Search Something</h3>

            <p className="text-sm text-slate-500 mt-2">
              Please enter a service or repair keyword in the navbar search.
            </p>
          </div>
        )}
      </main>
    </div>
  );
};
