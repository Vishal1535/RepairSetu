import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { CreateMechanicThunk } from "../../../Store/Admin/MechanicManagement/MechanicManagementApi";

import { closeCreateMechanicPopup } from "../../../Store/Admin/MechanicManagement/MechanicManagementSlice";

import { ShopLocationMap } from "./ShopLocationMap";

import {
  X,
  UserRound,
  Store,
  MapPin,
  Wrench,
  Plus,
  Loader2,
  LocateFixed,
  IndianRupee,
  Navigation,
} from "lucide-react";

import toast from "react-hot-toast";

export const CreateMechanic = () => {
  const dispatch = useDispatch();

  const { actionLoading } = useSelector(
    (state) => state.mechanicManagementReducer,
  );

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    shopName: "",
    bio: "",
    services: [],
    experience: "",
    skills: [],
    serviceCharges: "",
    addressLine: "",
    landmark: "",
    city: "",
    state: "",
    pincode: "",
    coordinates: ["", ""],
  });

  const [skillInput, setSkillInput] = useState("");
  const [locationLoading, setLocationLoading] = useState(false);
  const [mapPickerOpen, setMapPickerOpen] = useState(false);

  const [mapCenter, setMapCenter] = useState([19.076, 72.8777]);

  const [selectedPosition, setSelectedPosition] = useState(null);

  const servicesList = [
    "Refrigerator Repair",
    "Washing Machine Repair",
    "AC Repair",
    "TV Repair",
    "Microwave Repair",
    "Water Purifier Repair",
    "Electrician",
    "Other Electronics Repair",
  ];

  // -----------------------------
  // FORM CHANGE
  // -----------------------------

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // -----------------------------
  // SERVICE SELECTION
  // -----------------------------

  const handleServiceChange = (service) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((item) => item !== service)
        : [...prev.services, service],
    }));
  };

  // -----------------------------
  // ADD SKILL
  // -----------------------------

  const handleAddSkill = () => {
    const skill = skillInput.trim();

    if (!skill) {
      toast.error("Please enter a skill");
      return;
    }

    if (formData.skills.includes(skill)) {
      toast.error("Skill already added");
      return;
    }

    setFormData((prev) => ({
      ...prev,
      skills: [...prev.skills, skill],
    }));

    setSkillInput("");
  };

  const handleRemoveSkill = (skill) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.filter((item) => item !== skill),
    }));
  };

  // -----------------------------
  // COORDINATES CHANGE
  // -----------------------------

  const handleCoordinates = (index, value) => {
    setFormData((prev) => {
      const coordinates = [...prev.coordinates];

      coordinates[index] = value;

      return {
        ...prev,
        coordinates,
      };
    });

    const longitude = Number(index === 0 ? value : formData.coordinates[0]);

    const latitude = Number(index === 1 ? value : formData.coordinates[1]);

    if (
      value !== "" &&
      formData.coordinates[1 - index] !== "" &&
      Number.isFinite(latitude) &&
      Number.isFinite(longitude)
    ) {
      setSelectedPosition([latitude, longitude]);
      setMapCenter([latitude, longitude]);
    }
  };

  // -----------------------------
  // REVERSE GEOCODING
  // COORDINATES -> ADDRESS
  // -----------------------------

  const fillAddressFromCoordinates = async (latitude, longitude) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&addressdetails=1&zoom=18`,
      );

      if (!response.ok) {
        throw new Error("Reverse geocoding failed");
      }

      const data = await response.json();
      const address = data.address || {};

      // Street / Address
      // Complete formatted address
      const addressLine = [
        address.house_number,
        address.road,
        address.neighbourhood,
        address.suburb,
      ]
        .filter(Boolean)
        .join(", ");

      // Landmark / Local Area
      const landmark =
        address.building ||
        address.amenity ||
        address.shop ||
        address.neighbourhood ||
        address.suburb ||
        address.quarter ||
        address.city_district ||
        "";

      // City
      const city =
        address.city ||
        address.town ||
        address.village ||
        address.municipality ||
        address.county ||
        "";

      // State
      const state = address.state || "";

      // Pincode
      const pincode = address.postcode || "";

      setFormData((prev) => ({
        ...prev,
        addressLine:
          addressLine ||
          address.neighbourhood ||
          address.suburb ||
          address.city_district ||
          "",
        landmark,
        city,
        state,
        pincode,
        coordinates: [longitude.toString(), latitude.toString()],
      }));

      return true;
    } catch (error) {
      console.error("Reverse Geocoding Error:", error);

      toast.error("Unable to fetch address");
      return false;
    }
  };

  // -----------------------------
  // GET CURRENT LOCATION
  // -----------------------------

  const handleCurrentLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported");
      return;
    }

    setLocationLoading(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        setSelectedPosition([latitude, longitude]);
        setMapCenter([latitude, longitude]);

        const success = await fillAddressFromCoordinates(latitude, longitude);

        if (success) {
          toast.success("Current location selected");
        }

        setLocationLoading(false);
      },
      (error) => {
        console.error(error);
        toast.error("Unable to get current location");

        setLocationLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
      },
    );
  };

  // -----------------------------
  // MANUAL ADDRESS -> COORDINATES
  // -----------------------------

  const fillCoordinatesFromAddress = async () => {
    const { addressLine, landmark, city, state, pincode } = formData;

    if (!addressLine || !city || !state) {
      toast.error("Please enter Address, City and State first");
      return;
    }

    setLocationLoading(true);

    const toastId = "coordinates-toast";

    try {
      toast.loading("Finding shop coordinates...", {
        id: toastId,
      });

      const searchQueries = [
        [addressLine, landmark, city, state, pincode, "India"]
          .filter(Boolean)
          .join(", "),

        [addressLine, city, state, "India"].filter(Boolean).join(", "),

        [landmark, city, state, "India"].filter(Boolean).join(", "),

        [city, state, pincode, "India"].filter(Boolean).join(", "),
      ];

      let locationData = null;

      for (const query of searchQueries) {
        const url =
          `https://nominatim.openstreetmap.org/search?` +
          `format=json&limit=1&countrycodes=in&q=${encodeURIComponent(query)}`;

        const response = await fetch(url);

        if (!response.ok) {
          continue;
        }

        const data = await response.json();

        if (data?.length > 0) {
          locationData = data[0];
          break;
        }
      }

      if (!locationData) {
        toast.error("Location not found. Please select on map.", {
          id: toastId,
        });
        return;
      }

      const latitude = Number(locationData.lat);
      const longitude = Number(locationData.lon);

      setFormData((prev) => ({
        ...prev,
        coordinates: [longitude.toString(), latitude.toString()],
      }));

      setSelectedPosition([latitude, longitude]);
      setMapCenter([latitude, longitude]);

      toast.success("Coordinates filled successfully!", {
        id: toastId,
      });
    } catch (error) {
      console.error("Coordinate search error:", error);

      toast.error("Unable to find coordinates", {
        id: toastId,
      });
    } finally {
      setLocationLoading(false);
    }
  };

  // -----------------------------
  // MAP LOCATION SELECT
  // -----------------------------

  const handleMapSelect = async (position) => {
    const [latitude, longitude] = position;

    setSelectedPosition(position);
    setMapCenter(position);

    await fillAddressFromCoordinates(latitude, longitude);
  };

  // -----------------------------
  // CLOSE POPUP
  // -----------------------------

  const handleClose = () => {
    if (actionLoading) return;

    dispatch(closeCreateMechanicPopup());
  };

  // -----------------------------
  // SUBMIT FORM
  // -----------------------------

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.services.length) {
      toast.error("Please select at least one service");
      return;
    }

    if (formData.coordinates[0] === "" || formData.coordinates[1] === "") {
      toast.error("Please select mechanic location");
      return;
    }

    const longitude = Number(formData.coordinates[0]);
    const latitude = Number(formData.coordinates[1]);

    if (
      !Number.isFinite(longitude) ||
      !Number.isFinite(latitude) ||
      longitude < -180 ||
      longitude > 180 ||
      latitude < -90 ||
      latitude > 90
    ) {
      toast.error("Please enter valid coordinates");
      return;
    }

    const payload = {
      ...formData,
      experience: Number(formData.experience),
      serviceCharges: Number(formData.serviceCharges),
      coordinates: [longitude, latitude],
    };

    try {
      const result = await dispatch(CreateMechanicThunk(payload));

      if (CreateMechanicThunk.fulfilled.match(result)) {
        toast.success(
          result.payload?.message || "Mechanic created successfully",
        );

        dispatch(closeCreateMechanicPopup());
      } else {
        toast.error(result.payload?.message || "Unable to create mechanic");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong");
    }
  };

  // -----------------------------
  // UI
  // -----------------------------

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 backdrop-blur-sm">
      <div className="flex max-h-[95vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        {/* HEADER */}

        <div className="flex items-center justify-between border-b bg-white px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-100 p-2.5 text-indigo-600">
              <Store size={22} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-gray-800">
                Create Mechanic
              </h2>
              <p className="text-xs text-gray-500">
                Add a new mechanic and shop details
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            disabled={actionLoading}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-800"
          >
            <X size={20} />
          </button>
        </div>

        {/* FORM */}

        <form
          onSubmit={handleSubmit}
          className="flex-1 space-y-6 overflow-y-auto p-5"
        >
          {/* PERSONAL INFORMATION */}

          <section className="rounded-xl border border-gray-200 p-4">
            <div className="mb-4 flex items-center gap-2">
              <UserRound className="text-indigo-600" size={20} />
              <h3 className="font-semibold text-gray-800">
                Personal Information
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Full Name"
                className="input input-bordered w-full"
                required
              />

              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address"
                className="input input-bordered w-full"
                required
              />

              <input
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                className="input input-bordered w-full"
                required
              />

              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                className="input input-bordered w-full"
                required
              />
            </div>
          </section>

          {/* SHOP INFORMATION */}

          <section className="rounded-xl border border-gray-200 p-4">
            <div className="mb-4 flex items-center gap-2">
              <Store className="text-indigo-600" size={20} />
              <h3 className="font-semibold text-gray-800">Shop Information</h3>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <input
                name="shopName"
                value={formData.shopName}
                onChange={handleChange}
                placeholder="Shop Name"
                className="input input-bordered w-full"
                required
              />

              <input
                name="experience"
                type="number"
                min="0"
                value={formData.experience}
                onChange={handleChange}
                placeholder="Experience (Years)"
                className="input input-bordered w-full"
                required
              />

              <input
                name="serviceCharges"
                type="number"
                min="0"
                value={formData.serviceCharges}
                onChange={handleChange}
                placeholder="Service Charges"
                className="input input-bordered w-full"
                required
              />

              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                placeholder="Shop Description"
                className="textarea textarea-bordered w-full"
                rows={2}
              />
            </div>
          </section>

          {/* SERVICES */}

          <section className="rounded-xl border border-gray-200 p-4">
            <div className="mb-4 flex items-center gap-2">
              <Wrench className="text-indigo-600" size={20} />
              <h3 className="font-semibold text-gray-800">Services</h3>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {servicesList.map((service) => (
                <label
                  key={service}
                  className={`flex cursor-pointer items-center gap-2 rounded-lg border p-3 text-sm transition ${
                    formData.services.includes(service)
                      ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                      : "border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={formData.services.includes(service)}
                    onChange={() => handleServiceChange(service)}
                    className="checkbox checkbox-primary checkbox-sm"
                  />

                  {service}
                </label>
              ))}
            </div>
          </section>

          {/* SKILLS */}

          <section className="rounded-xl border border-gray-200 p-4">
            <h3 className="mb-3 font-semibold text-gray-800">
              Mechanic Skills
            </h3>

            <div className="flex gap-2">
              <input
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddSkill();
                  }
                }}
                placeholder="Enter a skill"
                className="input input-bordered flex-1"
              />

              <button
                type="button"
                onClick={handleAddSkill}
                className="btn btn-primary"
              >
                <Plus size={18} />
                Add
              </button>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {formData.skills.map((skill) => (
                <span
                  key={skill}
                  className="badge badge-lg gap-2 border-indigo-200 bg-indigo-50 text-indigo-700"
                >
                  {skill}

                  <button
                    type="button"
                    onClick={() => handleRemoveSkill(skill)}
                    className="text-indigo-500 hover:text-red-500"
                  >
                    <X size={14} />
                  </button>
                </span>
              ))}
            </div>
          </section>

          {/* ADDRESS */}

          <section className="rounded-xl border border-gray-200 p-4">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <MapPin className="text-indigo-600" size={20} />
                <h3 className="font-semibold text-gray-800">Shop Address</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleCurrentLocation}
                  disabled={locationLoading}
                  className="btn btn-sm btn-outline"
                >
                  {locationLoading ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <LocateFixed size={16} />
                  )}
                  Get Location
                </button>

                <button
                  type="button"
                  onClick={fillCoordinatesFromAddress}
                  disabled={locationLoading}
                  className="btn btn-sm btn-outline"
                >
                  {locationLoading ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <Navigation size={16} />
                  )}
                  Get Coordinates
                </button>

                <button
                  type="button"
                  onClick={() => setMapPickerOpen(true)}
                  className="btn btn-sm btn-primary"
                >
                  <MapPin size={16} />
                  Select on Map
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <input
                name="addressLine"
                value={formData.addressLine}
                onChange={handleChange}
                placeholder="Address / Street"
                className="input input-bordered w-full"
                required
              />

              <input
                name="landmark"
                value={formData.landmark}
                onChange={handleChange}
                placeholder="Landmark"
                className="input input-bordered w-full"
              />

              <input
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="City"
                className="input input-bordered w-full"
                required
              />

              <input
                name="state"
                value={formData.state}
                onChange={handleChange}
                placeholder="State"
                className="input input-bordered w-full"
                required
              />

              <input
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                placeholder="Pincode"
                className="input input-bordered w-full"
              />
            </div>

            {/* COORDINATES */}

            <div className="mt-5 rounded-xl bg-indigo-50 p-4">
              <p className="mb-3 text-sm font-semibold text-indigo-800">
                Shop Coordinates
              </p>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs text-gray-600">
                    Longitude
                  </label>

                  <input
                    type="number"
                    step="any"
                    value={formData.coordinates[0]}
                    onChange={(e) => handleCoordinates(0, e.target.value)}
                    placeholder="Longitude"
                    className="input input-bordered w-full bg-white"
                    required
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs text-gray-600">
                    Latitude
                  </label>

                  <input
                    type="number"
                    step="any"
                    value={formData.coordinates[1]}
                    onChange={(e) => handleCoordinates(1, e.target.value)}
                    placeholder="Latitude"
                    className="input input-bordered w-full bg-white"
                    required
                  />
                </div>
              </div>

              <p className="mt-2 text-xs text-indigo-600">
                Enter the address first, then click "Get Coordinates" to
                automatically fill in the longitude and latitude.
              </p>
            </div>
          </section>

          {/* FOOTER */}

          <div className="flex justify-end gap-3 border-t pt-4">
            <button
              type="button"
              onClick={handleClose}
              disabled={actionLoading}
              className="btn btn-ghost"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={actionLoading}
              className="btn btn-primary min-w-36"
            >
              {actionLoading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Plus size={18} />
                  Create Mechanic
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* MAP POPUP */}

      {mapPickerOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm">
          <div className="flex max-h-[95vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b px-5 py-4">
              <div>
                <h3 className="font-bold text-gray-800">
                  Select Shop Location
                </h3>

                <p className="text-xs text-gray-500">
                  Map par click karke exact shop location select karo
                </p>
              </div>

              <button
                type="button"
                onClick={() => setMapPickerOpen(false)}
                className="rounded-lg p-2 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="h-[450px] w-full">
              <ShopLocationMap
                selectedPosition={selectedPosition}
                mapCenter={mapCenter}
                onSelect={handleMapSelect}
              />
            </div>

            <div className="flex justify-end gap-3 border-t p-4">
              <button
                type="button"
                onClick={() => setMapPickerOpen(false)}
                className="btn btn-ghost"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={() => {
                  if (!selectedPosition) {
                    toast.error("Please select a location on map");
                    return;
                  }

                  setMapPickerOpen(false);
                  toast.success("Location selected successfully");
                }}
                className="btn btn-primary"
              >
                Confirm Location
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
