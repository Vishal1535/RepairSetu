import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-hot-toast";

import { closeDeleteMechanicPopup } from "../../../Store/Admin/MechanicManagement/MechanicManagementSlice";

import { DeleteMechanicThunk } from "../../../Store/Admin/MechanicManagement/MechanicManagementApi";

import {
  X,
  Trash2,
  AlertTriangle,
  Store,
  Loader2,
  ShieldAlert,
} from "lucide-react";

export const DeleteMechanic = () => {
  const dispatch = useDispatch();

  const { selectedMechanic, actionLoading } = useSelector(
    (state) => state.mechanicManagementReducer,
  );

  if (!selectedMechanic) return null;

  const handleClose = () => {
    dispatch(closeDeleteMechanicPopup());
  };

  const handleDelete = async () => {
    try {
      const response = await dispatch(
        DeleteMechanicThunk(selectedMechanic._id),
      ).unwrap();

      toast.success(response.message || "Mechanic deleted successfully!");

      dispatch(closeDeleteMechanicPopup());
    } catch (error) {
      toast.error(error.message || "Failed to delete mechanic!");
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      {/* Popup */}
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-100 text-red-600">
              <Trash2 size={20} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-gray-800">
                Delete Mechanic
              </h2>
              <p className="text-xs text-gray-500">Permanent deletion</p>
            </div>
          </div>

          <button
            onClick={handleClose}
            disabled={actionLoading}
            className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="px-6 py-7">
          {/* Warning Icon */}
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
            <AlertTriangle size={32} className="text-red-500" />
          </div>

          <h3 className="text-center text-xl font-bold text-gray-800">
            Are you absolutely sure?
          </h3>

          <p className="mt-2 text-center text-sm leading-6 text-gray-500">
            You are about to delete this mechanic from FixNear. This action
            cannot be undone.
          </p>

          {/* Mechanic Details */}
          <div className="mt-6 rounded-xl border border-red-100 bg-red-50/50 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-red-500 shadow-sm">
                <Store size={22} />
              </div>

              <div className="min-w-0">
                <p className="truncate font-semibold text-gray-800">
                  {selectedMechanic.shopName || "Unknown Shop"}
                </p>

                <p className="truncate text-sm text-gray-500">
                  {selectedMechanic.user?.name || "Unknown Mechanic"}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2 border-t border-red-100 pt-3">
              <ShieldAlert size={16} className="mt-0.5 shrink-0 text-red-500" />

              <p className="text-xs leading-5 text-red-600">
                Deleting this mechanic may also remove associated mechanic and
                address information depending on your backend implementation.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-3 border-t border-gray-100 bg-gray-50 px-6 py-4">
          <button
            onClick={handleClose}
            disabled={actionLoading}
            className="flex-1 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            onClick={handleDelete}
            disabled={actionLoading}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {actionLoading ? (
              <>
                <Loader2 size={17} className="animate-spin" />
                Deleting...
              </>
            ) : (
              <>
                <Trash2 size={17} />
                Delete Mechanic
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
