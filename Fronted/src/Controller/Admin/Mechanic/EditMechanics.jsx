import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { UpdateMechanicThunk } from "../../../Store/Admin/MechanicManagement/MechanicManagementApi";
import { closeEditMechanicPopup } from "../../../Store/Admin/MechanicManagement/MechanicManagementSlice";

import {
  X,
  UserRound,
  Store,
  MapPin,
  Wrench,
  Loader2,
  Save,
} from "lucide-react";

import toast from "react-hot-toast";

export const EditMechanics = () => {
  const dispatch = useDispatch();

  const { selectedMechanic, actionLoading } = useSelector(
    (state) => state.mechanicManagementReducer,
  );
  console.log(selectedMechanic);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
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
  });

  // Services list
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

  // Load selected mechanic data

  // Load selected mechanic data
  useEffect(() => {
    if (!selectedMechanic) return;

    const mechanic = selectedMechanic;
    const user = selectedMechanic.user || {};
    const address = selectedMechanic.address || {};

    setFormData({
      // User Information
      name: user.name || "",
      email: user.email || "",
      phone: user.phone || "",

      // Mechanic Information
      shopName: mechanic.shopName || "",
      bio: mechanic.bio || "",
      services: mechanic.services || [],
      experience: mechanic.experience ?? "",
      skills: mechanic.skills || [],
      serviceCharges: mechanic.serviceCharges ?? "",

      // Address Information
      addressLine: address.addressLine || "",
      landmark: address.landmark || "",
      city: address.city || "",
      state: address.state || "",
      pincode: address.pincode || "",
    });
  }, [selectedMechanic]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Service selection
  const handleServiceChange = (service) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((item) => item !== service)
        : [...prev.services, service],
    }));
  };

  // Close popup
  const handleClose = () => {
    if (actionLoading) return;

    dispatch(closeEditMechanicPopup());
  };

  // Submit updated mechanic
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedMechanic?._id) {
      toast.error("Mechanic ID not found");
      return;
    }

    if (!formData.services.length) {
      toast.error("Please select at least one service");
      return;
    }

    const mechanicData = {
      ...formData,
      experience: Number(formData.experience),
      serviceCharges: Number(formData.serviceCharges),
    };

    try {
      const result = await dispatch(
        UpdateMechanicThunk({
          id: selectedMechanic._id,
          mechanicData,
        }),
      );

      if (UpdateMechanicThunk.fulfilled.match(result)) {
        toast.success(
          result.payload?.message || "Mechanic updated successfully",
        );

        dispatch(closeEditMechanicPopup());
      } else {
        toast.error(result.payload?.message || "Unable to update mechanic");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong");
    }
  };

  if (!selectedMechanic) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 backdrop-blur-sm">
      <div className="flex max-h-[95vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        {/* HEADER */}
        <div className="flex items-center justify-between border-b px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-purple-100 p-2.5 text-purple-600">
              <Store size={22} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-gray-800">Edit Mechanic</h2>
              <p className="text-xs text-gray-500">
                Update mechanic and shop details
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            disabled={actionLoading}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="flex-1 space-y-5 overflow-y-auto p-5"
        >
          {/* PERSONAL INFORMATION */}
          <section className="rounded-xl border border-gray-200 p-4">
            <div className="mb-4 flex items-center gap-2">
              <UserRound className="text-purple-600" size={20} />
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
              <Store className="text-purple-600" size={20} />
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
              <Wrench className="text-purple-600" size={20} />
              <h3 className="font-semibold text-gray-800">Services</h3>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {servicesList.map((service) => (
                <label
                  key={service}
                  className={`flex cursor-pointer items-center gap-2 rounded-lg border p-3 text-sm transition ${
                    formData.services.includes(service)
                      ? "border-purple-500 bg-purple-50 text-purple-700"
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

            <textarea
              name="skills"
              value={formData.skills.join(", ")}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  skills: e.target.value
                    .split(",")
                    .map((skill) => skill.trim())
                    .filter(Boolean),
                }))
              }
              placeholder="Skills separated by commas"
              className="textarea textarea-bordered w-full"
              rows={2}
            />

            <p className="mt-1 text-xs text-gray-500">
              Example: Motor Repair, Wiring, PCB Repair
            </p>
          </section>

          {/* ADDRESS */}
          <section className="rounded-xl border border-gray-200 p-4">
            <div className="mb-4 flex items-center gap-2">
              <MapPin className="text-purple-600" size={20} />
              <h3 className="font-semibold text-gray-800">Shop Address</h3>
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
              className="btn border-none bg-purple-600 text-white hover:bg-purple-700"
            >
              {actionLoading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Updating...
                </>
              ) : (
                <>
                  <Save size={18} />
                  Update Mechanic
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
