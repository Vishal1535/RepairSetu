
import React, { useEffect, useState } from "react";

import {
  MapContainer,
  TileLayer,
  useMap,
  useMapEvents,
  Marker,
  ZoomControl,
} from "react-leaflet";

import L from "leaflet";

import "leaflet/dist/leaflet.css";

import {
  MapPin,
  LocateFixed,
  Search,
  MousePointerClick,
} from "lucide-react";

import toast from "react-hot-toast";

// Selected location marker
const selectedIcon = L.divIcon({
  className: "",
  html: `
    <div style="
      width:42px;
      height:42px;
      background:#4f46e5;
      border:4px solid white;
      border-radius:50% 50% 50% 0;
      transform:rotate(-45deg);
      box-shadow:0 4px 15px rgba(0,0,0,0.25);
      display:flex;
      align-items:center;
      justify-content:center;
    ">
      <div style="
        width:12px;
        height:12px;
        background:white;
        border-radius:50%;
      "></div>
    </div>
  `,
  iconSize: [42, 42],
  iconAnchor: [21, 42],
});

// Click-to-select map
const MapClickHandler = ({ onSelect }) => {
  useMapEvents({
    click(e) {
      onSelect([e.latlng.lat, e.latlng.lng]);
    },
  });

  return null;
};

// Map controller
const MapController = ({ position }) => {
  const map = useMap();

  useEffect(() => {
    if (!position) return;

    map.flyTo(position, 17, {
      duration: 1.2,
    });
  }, [position, map]);

  return null;
};

// Map resize
const MapResize = () => {
  const map = useMap();

  useEffect(() => {
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 300);

    return () => clearTimeout(timer);
  }, [map]);

  return null;
};

export const ShopLocationMap = ({
  selectedPosition,
  onSelect,
  mapCenter,
}) => {
  const [search, setSearch] = useState("");
  const [searchLoading, setSearchLoading] = useState(false);
  const [currentLocationLoading, setCurrentLocationLoading] =
    useState(false);

  const [flyPosition, setFlyPosition] = useState(null);
  const [clickedPosition, setClickedPosition] = useState(null);

  const initialPosition =
    mapCenter || [19.076, 72.8777];

  // Only map click selects location
  const handleMapClick = (position) => {
    setClickedPosition(position);

    onSelect?.(position);

    toast.success("Shop location selected");
  };

  // Search location
  const handleSearch = async (e) => {
    e.preventDefault();

    if (!search.trim()) {
      toast.error("Please enter a location");
      return;
    }

    try {
      setSearchLoading(true);

      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          search
        )}&limit=1&countrycodes=in`
      );

      if (!response.ok) {
        throw new Error("Search failed");
      }

      const data = await response.json();

      if (!data.length) {
        toast.error("Location not found");
        return;
      }

      const latitude = Number(data[0].lat);
      const longitude = Number(data[0].lon);

      // Search only moves map
      setFlyPosition([latitude, longitude]);

      toast.success("Area found. Click the map to select.");
    } catch (error) {
      console.error(error);
      toast.error("Unable to search location");
    } finally {
      setSearchLoading(false);
    }
  };

  // GPS only moves map
  const handleCurrentLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Location is not supported");
      return;
    }

    setCurrentLocationLoading(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        setFlyPosition([latitude, longitude]);

        setCurrentLocationLoading(false);

        toast.success("Click the map to select this location");
      },
      (error) => {
        console.error(error);

        toast.error(
          error.code === 1
            ? "Please allow location permission"
            : "Unable to get current location"
        );

        setCurrentLocationLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      }
    );
  };

  // Clear previous marker when opening
  useEffect(() => {
    setClickedPosition(null);
  }, []);

  return (
    <div className="relative h-full w-full overflow-hidden bg-slate-100">

      {/* Map */}
      <MapContainer
        center={initialPosition}
        zoom={15}
        zoomControl={false}
        scrollWheelZoom
        className="absolute inset-0 h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <ZoomControl position="bottomleft" />

        <MapClickHandler onSelect={handleMapClick} />

        <MapController position={flyPosition} />

        <MapResize />

        {/* Selected Marker */}
        {clickedPosition && (
          <Marker
            position={clickedPosition}
            icon={selectedIcon}
          />
        )}
      </MapContainer>

      {/* Search Bar */}
      <form
        onSubmit={handleSearch}
        className="absolute top-4 left-4 right-16 z-[1000]"
      >
        <div className="flex items-center gap-3 rounded-2xl bg-white p-2 shadow-xl border border-slate-200">

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50">
            <MapPin
              size={20}
              className="text-indigo-600"
            />
          </div>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search area, street or shop"
            className="min-w-0 flex-1 bg-transparent text-sm text-slate-700 outline-none"
          />

          <button
            type="submit"
            disabled={searchLoading}
            className="flex h-10 items-center gap-2 rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
          >
            {searchLoading ? (
              <span className="loading loading-spinner loading-xs" />
            ) : (
              <>
                <Search size={15} />
                Search
              </>
            )}
          </button>
        </div>
      </form>

      {/* Click Instruction */}
      {!clickedPosition && (
        <div className="absolute left-1/2 top-1/2 z-[500] -translate-x-1/2 -translate-y-1/2 pointer-events-none">
          <div className="flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-4 py-3 shadow-xl border border-slate-200 text-sm font-medium text-slate-700">
            <MousePointerClick
              size={18}
              className="text-indigo-600"
            />
            Click on the map to select location
          </div>
        </div>
      )}

      {/* Current Location */}
      <button
        type="button"
        onClick={handleCurrentLocation}
        disabled={currentLocationLoading}
        className="absolute bottom-5 right-4 z-[1000] flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-xl border border-slate-200 transition hover:bg-indigo-50"
        title="Go to current location"
      >
        {currentLocationLoading ? (
          <span className="loading loading-spinner loading-sm text-indigo-600" />
        ) : (
          <LocateFixed
            size={22}
            className="text-indigo-600"
          />
        )}
      </button>

      {/* Selected Location Badge */}
      {clickedPosition && (
        <div className="absolute bottom-5 left-4 z-[1000] rounded-xl bg-white px-3 py-2 shadow-lg border border-slate-200">
          <div className="flex items-center gap-2 text-xs font-semibold text-green-600">
            <MapPin size={15} />
            Location Selected
          </div>
        </div>
      )}

    </div>
  );
};
