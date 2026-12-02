import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";

import { useDispatch } from "react-redux";
import { toast } from "react-hot-toast";

import { getNearbyMechanicsThunks } from "../../../Store/Mechanic/MechanicApi";

import {
  MapPin,
  LocateFixed,
  Loader2,
  Search,
  X,
  Map as MapIcon,
  Navigation,
  AlertCircle,
  ShieldCheck,
  Crosshair,
} from "lucide-react";

import L from "leaflet";

import {
  MapContainer,
  TileLayer,
  Marker,
  Circle,
  useMapEvents,
  useMap,
  ZoomControl,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

const DEFAULT_LOCATION = [19.076, 72.8777];

const LOCATION_STORAGE_KEY = "fixnear_user_location";
const RESULT_TOAST_STORAGE_KEY = "fixnear_result_toast_shown";

// Custom purple location marker
const customLocationIcon = L.divIcon({
  className: "fixnear-custom-marker",
  html: `
    <div class="fixnear-marker-wrapper">
      <div class="fixnear-marker-pin">
        <div class="fixnear-marker-inner"></div>
      </div>
      <div class="fixnear-marker-shadow"></div>
    </div>
  `,
  iconSize: [38, 48],
  iconAnchor: [19, 46],
});

// Get saved location
const getSavedLocation = () => {
  try {
    const saved = sessionStorage.getItem(LOCATION_STORAGE_KEY);

    if (!saved) return null;

    const location = JSON.parse(saved);

    if (
      !Array.isArray(location.position) ||
      location.position.length !== 2 ||
      !location.position.every((value) => Number.isFinite(Number(value)))
    ) {
      return null;
    }

    return {
      ...location,
      position: location.position.map(Number),
    };
  } catch {
    return null;
  }
};

// Map click handler
const LocationSelector = ({ position, setPosition }) => {
  useMapEvents({
    click(e) {
      setPosition([e.latlng.lat, e.latlng.lng]);
    },
  });

  return <Marker position={position} icon={customLocationIcon} />;
};

// Automatically fit the complete 3 KM circle inside the map
const MapViewport = ({ position }) => {
  const map = useMap();

  useEffect(() => {
    const timer = setTimeout(() => {
      map.invalidateSize();

      const center = L.latLng(position[0], position[1]);

      const bounds = center.toBounds(7000);

      map.fitBounds(bounds, {
        padding: [45, 45],
        maxZoom: 14,
        animate: true,
        duration: 1,
      });
    }, 250);

    return () => clearTimeout(timer);
  }, [map, position]);

  return null;
};

// Map component
export const Map = forwardRef(
  (
    {
      loading = false,
      onLocationSelect,
      autoFetch = true,
      autoDetect = true,
      compact = false,
    },
    ref,
  ) => {
    const dispatch = useDispatch();

    const [position, setPosition] = useState(() => {
      return getSavedLocation()?.position || DEFAULT_LOCATION;
    });

    const [locationLoading, setLocationLoading] = useState(false);

    const [locationAccuracy, setLocationAccuracy] = useState(
      () => getSavedLocation()?.accuracy ?? null,
    );

    const [locationSelected, setLocationSelected] = useState(() =>
      Boolean(getSavedLocation()),
    );

    const [isMapOpen, setIsMapOpen] = useState(false);

    const locationLoadingRef = useRef(false);
    const initialLoadRef = useRef(false);

    // Save location
    const saveLocation = useCallback(
      (lat, lng, accuracy = null, notifyParent = true) => {
        const location = {
          position: [lat, lng],
          accuracy,
        };

        sessionStorage.setItem(LOCATION_STORAGE_KEY, JSON.stringify(location));

        setPosition([lat, lng]);
        setLocationAccuracy(accuracy);
        setLocationSelected(true);

        if (notifyParent) {
          onLocationSelect?.({
            latitude: lat,
            longitude: lng,
          });
        }
      },
      [onLocationSelect],
    );

    // Fetch nearby mechanics
    const fetchMechanics = useCallback(
      async (lat, lng) => {
        const shouldShowToast =
          sessionStorage.getItem(RESULT_TOAST_STORAGE_KEY) !== "true";

        let toastId = null;

        if (shouldShowToast) {
          sessionStorage.setItem(RESULT_TOAST_STORAGE_KEY, "true");
          toastId = toast.loading("Finding nearby mechanics...");
        }

        try {
          const result = await dispatch(
            getNearbyMechanicsThunks({
              latitude: lat,
              longitude: lng,
              radius: 3000,
            }),
          );

          if (getNearbyMechanicsThunks.fulfilled.match(result)) {
            const count = result.payload?.count ?? 0;

            if (shouldShowToast) {
              if (count > 0) {
                toast.success(`${count} mechanics found near your location!`, {
                  id: toastId,
                });
              } else {
                toast("No mechanics found within 3 KM.", {
                  id: toastId,
                  icon: "📍",
                });
              }
            }
          } else if (shouldShowToast) {
            toast.error(
              result.payload?.message ||
                result.error?.message ||
                "Unable to find nearby mechanics.",
              { id: toastId },
            );
          }
        } catch (error) {
          console.error("Nearby mechanics error:", error);

          if (shouldShowToast) {
            toast.error("Something went wrong. Please try again.", {
              id: toastId,
            });
          }
        }
      },
      [dispatch],
    );

    // Detect current GPS location
    const detectCurrentLocation = useCallback(
      (showToast = true, notifyParent = true) => {
        if (!navigator.geolocation) {
          toast.error("Your browser does not support location.");
          return;
        }

        if (locationLoadingRef.current) return;

        locationLoadingRef.current = true;
        setLocationLoading(true);

        const toastId = showToast
          ? toast.loading("Detecting your current location...")
          : null;

        navigator.geolocation.getCurrentPosition(
          (location) => {
            const lat = location.coords.latitude;
            const lng = location.coords.longitude;
            const accuracy = location.coords.accuracy;

            saveLocation(lat, lng, accuracy, notifyParent);

            locationLoadingRef.current = false;
            setLocationLoading(false);

            if (showToast) {
              toast.success("Your location detected successfully!", {
                id: toastId,
              });
            }

            if (autoFetch) {
              fetchMechanics(lat, lng);
            }
          },
          (error) => {
            locationLoadingRef.current = false;
            setLocationLoading(false);

            if (showToast) {
              if (error.code === 1) {
                toast.error(
                  "Location permission denied. Please allow location access.",
                  { id: toastId },
                );
              } else if (error.code === 2) {
                toast.error("Location unavailable. Please try again.", {
                  id: toastId,
                });
              } else {
                toast.error("Location request timed out. Please try again.", {
                  id: toastId,
                });
              }
            }
          },
          {
            enableHighAccuracy: true,
            timeout: 20000,
            maximumAge: 0,
          },
        );
      },
      [saveLocation, fetchMechanics, autoFetch],
    );

    // Open map: use saved location, never redetect GPS here
    const handleOpenMap = () => {
      const savedLocation = getSavedLocation();

      if (savedLocation) {
        setPosition(savedLocation.position);
        setLocationAccuracy(savedLocation.accuracy ?? null);
        setLocationSelected(true);
      }

      setIsMapOpen(true);

      // GPS only if no saved location exists
      if (!savedLocation && !locationSelected) {
        detectCurrentLocation(true, false);
      }
    };

    // My Location button: manually detect GPS
    const handleCurrentLocation = () => {
      detectCurrentLocation(true, true);
    };

    // Initial location handling
    useEffect(() => {
      if (initialLoadRef.current) return;

      initialLoadRef.current = true;

      const savedLocation = getSavedLocation();

      if (savedLocation) {
        setPosition(savedLocation.position);
        setLocationAccuracy(savedLocation.accuracy ?? null);
        setLocationSelected(true);

        if (autoFetch) {
          fetchMechanics(savedLocation.position[0], savedLocation.position[1]);
        }

        return;
      }

      // First time only
      if (autoDetect) {
        detectCurrentLocation(false, true);
      }
    }, [autoDetect, autoFetch, detectCurrentLocation, fetchMechanics]);

    // Search selected location
    const handleSearchLocation = () => {
      saveLocation(position[0], position[1], locationAccuracy, true);

      if (autoFetch) {
        fetchMechanics(position[0], position[1]);
      }

      setIsMapOpen(false);
    };

    // Close popup using Escape
    useEffect(() => {
      const handleEscape = (e) => {
        if (e.key === "Escape") {
          setIsMapOpen(false);
        }
      };

      window.addEventListener("keydown", handleEscape);

      return () => {
        window.removeEventListener("keydown", handleEscape);
      };
    }, []);

    // Expose functions to parent
    useImperativeHandle(
      ref,
      () => ({
        openMap: handleOpenMap,
        closeMap: () => setIsMapOpen(false),
        fetchMechanics: () => {
          fetchMechanics(position[0], position[1]);
        },
      }),
      [position, fetchMechanics, locationSelected],
    );

    return (
      <>
        <style>{`
          .fixnear-location-section {
            padding: 18px 22px;
            background: #ffffff;
          }

          .fixnear-location-container {
            max-width: 1250px;
            margin: auto;
          }

          .fixnear-location-card {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 18px;
            padding: 20px 23px;
            background: linear-gradient(110deg, #faf7ff, #ffffff);
            border: 1px solid #eee5ff;
            border-radius: 17px;
            box-shadow: 0 4px 16px rgba(91,33,182,.045);
          }

          .fixnear-location-info {
            display: flex;
            align-items: center;
            gap: 14px;
            min-width: 0;
          }

          .fixnear-location-icon {
            width: 49px;
            height: 49px;
            flex-shrink: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #7c3aed;
            background: #f0eaff;
            border: 1px solid #e8dcff;
            border-radius: 14px;
          }

          .fixnear-location-text {
            min-width: 0;
          }

          .fixnear-location-label {
            display: flex;
            align-items: center;
            gap: 7px;
            color: #8b5cf6;
            font-size: 12px;
            font-weight: 800;
            letter-spacing: .8px;
            margin-bottom: 5px;
          }

          .fixnear-location-text h2 {
            color: #26163d;
            font-size: 19px;
            font-weight: 800;
            margin: 0;
          }

          .fixnear-location-text p {
            color: #91899d;
            font-size: 13px;
            margin: 5px 0 0;
          }

          .fixnear-location-actions {
            display: flex;
            align-items: center;
            gap: 10px;
            flex-shrink: 0;
          }

          .fixnear-select-btn,
          .fixnear-current-btn {
            min-height: 45px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 9px;
            padding: 11px 17px;
            border-radius: 11px;
            font-size: 14px;
            font-weight: 800;
            cursor: pointer;
            transition: all .2s ease;
          }

          .fixnear-select-btn {
            color: white;
            background: #7c3aed;
            border: 1px solid #7c3aed;
            box-shadow: 0 4px 12px rgba(124,58,237,.15);
          }

          .fixnear-select-btn:hover {
            background: #6d28d9;
            transform: translateY(-1px);
          }

          .fixnear-current-btn {
            color: #7135c8;
            background: white;
            border: 1px solid #e7d9ff;
          }

          .fixnear-current-btn:hover {
            background: #f5efff;
          }

          .fixnear-current-btn:disabled {
            opacity: .6;
            cursor: not-allowed;
          }

          .fixnear-location-bottom {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            margin-top: 11px;
            padding: 0 4px;
          }

          .fixnear-location-status {
            display: flex;
            align-items: center;
            gap: 7px;
            color: #77718a;
            font-size: 12px;
          }

          .fixnear-location-radius {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            color: #7c3aed;
            background: #f5f0ff;
            border: 1px solid #eee5ff;
            padding: 7px 12px;
            border-radius: 30px;
            font-size: 11px;
            font-weight: 800;
          }

          .fixnear-compact-actions {
            display: flex;
            align-items: center;
            gap: 9px;
          }

          .fixnear-compact-btn,
          .fixnear-compact-current {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 9px;
            min-height: 45px;
            padding: 11px 17px;
            border-radius: 11px;
            font-size: 14px;
            font-weight: 800;
            white-space: nowrap;
            cursor: pointer;
            transition: all .2s ease;
          }

          .fixnear-compact-btn {
            color: white;
            background: #7c3aed;
            border: 1px solid #7c3aed;
            box-shadow: 0 4px 12px rgba(124,58,237,.15);
          }

          .fixnear-compact-btn:hover {
            background: #6d28d9;
            transform: translateY(-1px);
          }

          .fixnear-compact-current {
            color: #7135c8;
            background: white;
            border: 1px solid #e7d9ff;
          }

          .fixnear-compact-current:hover {
            background: #f5efff;
          }

          .fixnear-compact-current:disabled {
            opacity: .6;
            cursor: not-allowed;
          }

          .fixnear-modal-overlay {
            position: fixed;
            inset: 0;
            z-index: 9999;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 22px;
            background: rgba(20,15,35,.68);
            backdrop-filter: blur(8px);
          }

          .fixnear-map-modal {
            width: 100%;
            max-width: 1250px;
            height: 88vh;
            max-height: 900px;
            display: flex;
            flex-direction: column;
            overflow: hidden;
            background: white;
            border: 1px solid #eee5ff;
            border-radius: 22px;
            box-shadow: 0 25px 80px rgba(0,0,0,.25);
          }

          .fixnear-modal-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 15px;
            padding: 19px 24px;
            background: white;
            border-bottom: 1px solid #eeeaf4;
          }

          .fixnear-modal-title {
            display: flex;
            align-items: center;
            gap: 14px;
          }

          .fixnear-modal-icon {
            width: 49px;
            height: 49px;
            flex-shrink: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #7c3aed;
            background: #f2eaff;
            border: 1px solid #e9ddff;
            border-radius: 15px;
          }

          .fixnear-modal-title h2 {
            color: #271642;
            font-size: 21px;
            font-weight: 850;
            margin: 0 0 5px;
          }

          .fixnear-modal-title p {
            color: #898296;
            font-size: 13px;
            margin: 0;
          }

          .fixnear-close-btn {
            width: 43px;
            height: 43px;
            flex-shrink: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #dc2626;
            background: #fff0f0;
            border: 1px solid #ffe0e0;
            border-radius: 12px;
            cursor: pointer;
            transition: .2s;
          }

          .fixnear-close-btn:hover {
            color: white;
            background: #dc2626;
          }

          .fixnear-modal-map {
            position: relative;
            flex: 1;
            min-height: 0;
            width: 100%;
            background: #edf1f5;
          }

          .fixnear-modal-map .leaflet-container {
            width: 100%;
            height: 100%;
            z-index: 1;
            background: #edf1f5;
            font-family: Arial, sans-serif;
          }

          .fixnear-custom-marker {
            background: transparent;
            border: none;
          }

          .fixnear-marker-wrapper {
            position: relative;
            width: 38px;
            height: 48px;
          }

          .fixnear-marker-pin {
            position: absolute;
            top: 0;
            left: 3px;
            width: 32px;
            height: 32px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #7c3aed;
            border: 3px solid white;
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            box-shadow: 0 3px 10px rgba(60,30,100,.3);
          }

          .fixnear-marker-inner {
            width: 9px;
            height: 9px;
            background: white;
            border-radius: 50%;
          }

          .fixnear-marker-shadow {
            position: absolute;
            bottom: 0;
            left: 12px;
            width: 14px;
            height: 5px;
            background: rgba(40,20,70,.2);
            border-radius: 50%;
            filter: blur(2px);
          }

          .fixnear-modal-map .leaflet-control-zoom {
            border: 1px solid #e5e7eb !important;
            border-radius: 11px !important;
            overflow: hidden;
            box-shadow: 0 3px 12px rgba(0,0,0,.14) !important;
          }

          .fixnear-modal-map .leaflet-control-zoom a {
            width: 39px !important;
            height: 39px !important;
            line-height: 39px !important;
            color: #334155 !important;
            background: white !important;
            font-size: 22px !important;
          }

          .fixnear-modal-map .leaflet-control-zoom a:hover {
            color: #7c3aed !important;
            background: #f5f0ff !important;
          }

          .fixnear-modal-map .leaflet-control-attribution {
            font-size: 10px;
            background: rgba(255,255,255,.9);
          }

          .fixnear-modal-info {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 14px;
            flex-wrap: wrap;
            padding: 15px 24px;
            background: white;
            border-top: 1px solid #f0edf5;
          }

          .fixnear-modal-info p {
            display: flex;
            align-items: center;
            gap: 9px;
            color: #6e6680;
            font-size: 13px;
            font-weight: 600;
            margin: 0;
          }

          .fixnear-radius {
            display: inline-flex;
            align-items: center;
            gap: 7px;
            color: #7135c8;
            background: #f2eaff;
            border: 1px solid #e9ddff;
            padding: 9px 14px;
            border-radius: 30px;
            font-size: 12px;
            font-weight: 850;
          }

          .fixnear-accuracy,
          .fixnear-warning {
            padding: 0 24px 12px;
            font-size: 12px;
            background: white;
          }

          .fixnear-accuracy {
            color: #7c3aed;
          }

          .fixnear-warning {
            display: flex;
            align-items: center;
            gap: 7px;
            color: #b45309;
          }

          .fixnear-modal-footer {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 14px;
            padding: 16px 24px;
            background: #fdfcff;
            border-top: 1px solid #eeeaf4;
          }

          .fixnear-modal-footer p {
            display: flex;
            align-items: center;
            gap: 9px;
            color: #716980;
            font-size: 13px;
            font-weight: 600;
            margin: 0;
          }

          .fixnear-search-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 9px;
            min-height: 47px;
            padding: 12px 22px;
            color: white;
            background: #7c3aed;
            border: none;
            border-radius: 11px;
            font-size: 14px;
            font-weight: 850;
            cursor: pointer;
            transition: .2s;
          }

          .fixnear-search-btn:hover {
            background: #6d28d9;
            transform: translateY(-1px);
          }

          .fixnear-search-btn:disabled {
            opacity: .6;
            cursor: not-allowed;
          }

          .fixnear-spin {
            animation: fixnear-spin 1s linear infinite;
          }

          @keyframes fixnear-spin {
            to {
              transform: rotate(360deg);
            }
          }

          .fixnear-map-loading {
            position: absolute;
            top: 15px;
            left: 50%;
            z-index: 500;
            transform: translateX(-50%);
            display: flex;
            align-items: center;
            gap: 9px;
            padding: 10px 16px;
            color: #7135c8;
            background: white;
            border: 1px solid #eee5ff;
            border-radius: 30px;
            box-shadow: 0 3px 15px rgba(0,0,0,.12);
            font-size: 13px;
            font-weight: 700;
          }

          @media(max-width: 700px) {
            .fixnear-location-section {
              padding: 13px 12px;
            }

            .fixnear-location-card {
              align-items: flex-start;
              flex-direction: column;
              padding: 16px;
              gap: 15px;
            }

            .fixnear-location-actions {
              width: 100%;
            }

            .fixnear-select-btn,
            .fixnear-current-btn {
              flex: 1;
              padding: 10px;
              font-size: 12px;
            }

            .fixnear-compact-btn,
            .fixnear-compact-current {
              min-height: 42px;
              padding: 9px 12px;
              font-size: 12px;
            }

            .fixnear-modal-overlay {
              padding: 9px;
            }

            .fixnear-map-modal {
              height: 93vh;
              max-height: 93vh;
              border-radius: 16px;
            }

            .fixnear-modal-header {
              padding: 14px;
            }

            .fixnear-modal-title h2 {
              font-size: 17px;
            }

            .fixnear-modal-title p {
              font-size: 11px;
            }

            .fixnear-modal-map {
              min-height: 280px;
            }

            .fixnear-modal-info {
              padding: 12px 14px;
            }

            .fixnear-modal-footer {
              padding: 13px 14px;
            }

            .fixnear-search-btn {
              min-height: 43px;
              padding: 10px 14px;
              font-size: 12px;
            }
          }

          @media(max-width: 420px) {
            .fixnear-compact-actions {
              gap: 6px;
            }

            .fixnear-compact-btn,
            .fixnear-compact-current {
              gap: 6px;
              padding: 8px 9px;
              font-size: 11px;
            }

            .fixnear-modal-footer {
              align-items: stretch;
              flex-direction: column;
            }

            .fixnear-search-btn {
              width: 100%;
            }

            .fixnear-modal-info {
              align-items: flex-start;
              flex-direction: column;
            }
          }
        `}</style>

        {/* LOCATION SECTION */}
        {compact ? (
          <div className="fixnear-compact-actions">
            <button
              type="button"
              className="fixnear-compact-btn"
              onClick={handleOpenMap}
            >
              <MapIcon size={19} />
              Select Location
            </button>

            <button
              type="button"
              className="fixnear-compact-current"
              onClick={handleCurrentLocation}
              disabled={locationLoading}
            >
              {locationLoading ? (
                <Loader2 size={18} className="fixnear-spin" />
              ) : (
                <LocateFixed size={18} />
              )}

              {locationLoading ? "Detecting..." : "My Location"}
            </button>
          </div>
        ) : (
          <section className="fixnear-location-section">
            <div className="fixnear-location-container">
              <div className="fixnear-location-card">
                <div className="fixnear-location-info">
                  <div className="fixnear-location-icon">
                    <MapPin size={24} />
                  </div>

                  <div className="fixnear-location-text">
                    <div className="fixnear-location-label">
                      FIXNEAR • LOCATION
                    </div>

                    <h2>Find Mechanics Near You</h2>

                    <p>
                      Select your location to discover nearby repair experts.
                    </p>
                  </div>
                </div>

                <div className="fixnear-location-actions">
                  <button
                    className="fixnear-select-btn"
                    onClick={handleOpenMap}
                  >
                    <MapIcon size={19} />
                    Select on Map
                  </button>

                  <button
                    className="fixnear-current-btn"
                    onClick={handleCurrentLocation}
                    disabled={locationLoading}
                  >
                    {locationLoading ? (
                      <Loader2 size={18} className="fixnear-spin" />
                    ) : (
                      <LocateFixed size={18} />
                    )}

                    {locationLoading ? "Detecting..." : "My Location"}
                  </button>
                </div>
              </div>

              <div className="fixnear-location-bottom">
                <span className="fixnear-location-status">
                  <ShieldCheck size={15} />

                  {locationSelected
                    ? "Your location is ready for searching"
                    : "Choose your location to get started"}
                </span>

                <span className="fixnear-location-radius">
                  <Navigation size={13} />3 KM RADIUS
                </span>
              </div>
            </div>
          </section>
        )}

        {/* MAP POPUP */}
        {isMapOpen && (
          <div
            className="fixnear-modal-overlay"
            onClick={() => setIsMapOpen(false)}
          >
            <div
              className="fixnear-map-modal"
              onClick={(e) => e.stopPropagation()}
            >
              {/* HEADER */}
              <div className="fixnear-modal-header">
                <div className="fixnear-modal-title">
                  <div className="fixnear-modal-icon">
                    <MapPin size={25} />
                  </div>

                  <div>
                    <h2>Select Your Location</h2>
                    <p>Your saved location is shown on the map</p>
                  </div>
                </div>

                <button
                  className="fixnear-close-btn"
                  onClick={() => setIsMapOpen(false)}
                  aria-label="Close map"
                >
                  <X size={22} />
                </button>
              </div>

              {/* MAP */}
              <div className="fixnear-modal-map">
                <MapContainer
                  center={position}
                  zoom={13}
                  minZoom={5}
                  maxZoom={19}
                  scrollWheelZoom={true}
                  zoomControl={false}
                  style={{
                    height: "100%",
                    width: "100%",
                  }}
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                    minZoom={5}
                    maxZoom={19}
                  />

                  <ZoomControl position="topleft" />

                  <MapViewport position={position} />

                  <LocationSelector
                    position={position}
                    setPosition={(newPosition) => {
                      // Save manually selected location immediately
                      saveLocation(newPosition[0], newPosition[1], null, false);
                    }}
                  />

                  {/* EXACT 3000 METERS RADIUS */}
                  <Circle
                    center={position}
                    radius={3000}
                    pathOptions={{
                      color: "#7c3aed",
                      weight: 3,
                      opacity: 0.95,
                      fillColor: "#8b5cf6",
                      fillOpacity: 0.16,
                    }}
                  />
                </MapContainer>

                {/* GPS LOADING */}
                {locationLoading && (
                  <div className="fixnear-map-loading">
                    <Loader2 size={17} className="fixnear-spin" />
                    Detecting your location...
                  </div>
                )}
              </div>

              {/* MAP INFO */}
              <div className="fixnear-modal-info">
                <p>
                  <Crosshair size={17} />
                  Click anywhere on the map to change your location
                </p>

                <span className="fixnear-radius">
                  <MapPin size={14} />3 KM SEARCH RADIUS
                </span>
              </div>

              {locationAccuracy !== null && (
                <div className="fixnear-accuracy">
                  GPS accuracy: approximately {Math.round(locationAccuracy)}{" "}
                  meters
                </div>
              )}

              {locationAccuracy !== null && locationAccuracy > 500 && (
                <div className="fixnear-warning">
                  <AlertCircle size={15} />
                  Location is approximate. You can select a point manually.
                </div>
              )}

              {/* FOOTER */}
              <div className="fixnear-modal-footer">
                <p>
                  <ShieldCheck size={17} />
                  {locationSelected
                    ? "Location selected successfully"
                    : "Select your location"}
                </p>

                <button
                  className="fixnear-search-btn"
                  onClick={handleSearchLocation}
                  disabled={loading || locationLoading}
                >
                  {loading ? (
                    <Loader2 size={17} className="fixnear-spin" />
                  ) : (
                    <Search size={18} />
                  )}
                  Search This Area
                </button>
              </div>
            </div>
          </div>
        )}
      </>
    );
  },
);
