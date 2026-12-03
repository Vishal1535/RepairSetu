
import { analyzeRepairProblem } from "./AiService.js";

import MechanicModel from "../Mechanic/Model/MechanicModel.js";
import AddressModel from "../Mechanic/Model/AddressModel.js";

const MAX_HISTORY = 10;
const SEARCH_RADIUS = 3000;

// ------------------------------------
// DISTANCE CALCULATION
// ------------------------------------

const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const toRadians = (degree) => (degree * Math.PI) / 180;

  const earthRadius = 6371;

  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return earthRadius * c;
};

// ------------------------------------
// HISTORY VALIDATION
// ------------------------------------

const prepareHistory = (history) => {
  if (!Array.isArray(history)) return [];

  return history
    .slice(-MAX_HISTORY)
    .filter(
      (item) =>
        item &&
        typeof item === "object" &&
        ["user", "ai", "assistant"].includes(item.role),
    )
    .map((item) => ({
      role: item.role,
      text:
        typeof item.text === "string"
          ? item.text.trim().slice(0, 500)
          : "",
      category:
        typeof item.category === "string"
          ? item.category
          : item.data?.category || null,
      data:
        item.data && typeof item.data === "object"
          ? item.data
          : null,
    }))
    .filter((item) => item.text);
};

// ------------------------------------
// AI ANALYZE REPAIR PROBLEM
// ------------------------------------

export const analyzeProblem = async (req, res) => {
  try {
    const {
      problem,
      latitude,
      longitude,
      history = [],
    } = req.body;

    

   

    // STEP 1: Validate problem

    if (
      typeof problem !== "string" ||
      !problem.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please describe your repair problem",
      });
    }

    if (problem.trim().length > 1000) {
      return res.status(400).json({
        success: false,
        message: "Problem description must be under 1000 characters",
      });
    }

    // STEP 2: Validate history

    if (!Array.isArray(history)) {
      return res.status(400).json({
        success: false,
        message: "Invalid conversation history",
      });
    }

    const safeHistory = prepareHistory(history);

   

    // STEP 3: Validate location

    if (
      latitude == null ||
      longitude == null ||
      !Number.isFinite(Number(latitude)) ||
      !Number.isFinite(Number(longitude)) ||
      Number(latitude) < -90 ||
      Number(latitude) > 90 ||
      Number(longitude) < -180 ||
      Number(longitude) > 180
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid latitude and longitude are required",
      });
    }

    const userLatitude = Number(latitude);
    const userLongitude = Number(longitude);

    // STEP 4: AI ANALYSIS



    const aiResult = await analyzeRepairProblem(
      problem.trim(),
      safeHistory,
    );

    if (!aiResult || typeof aiResult !== "object") {
      throw new Error("Invalid response received from AI service");
    }

   ("\n========== AI RESULT ==========");

    
    // STEP 5: Check relevance

    if (!aiResult.isRelevant) {
      return res.status(200).json({
        success: true,
        message: "This question is not related to FixNear services",
        ai: aiResult,
        mechanics: [],
        mechanicCount: 0,
      });
    }

    // STEP 6: Check category

    if (!aiResult.category) {
      return res.status(200).json({
        success: true,
        message: "More information is required",
        ai: aiResult,
        mechanics: [],
        mechanicCount: 0,
      });
    } 
    // STEP 7: Check mechanic requirement

    if (!aiResult.needMechanic) {
      return res.status(200).json({
        success: true,
        message: "AI suggestions generated successfully",
        ai: aiResult,
        mechanics: [],
        mechanicCount: 0,
      });
    }

    // STEP 8: Find addresses within 3 KM

    

    const addresses = await AddressModel.find({
      location: {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [
              userLongitude,
              userLatitude,
            ],
          },
          $maxDistance: SEARCH_RADIUS,
        },
      },
    }).lean();

   

    // STEP 9: Get mechanic IDs

    const mechanicIds = addresses
      .map((address) => address.mechanic)
      .filter(Boolean);

    if (!mechanicIds.length) {
      return res.status(200).json({
        success: true,
        message: "No mechanics found within 3 km",
        ai: aiResult,
        mechanics: [],
        mechanicCount: 0,
        radius: SEARCH_RADIUS,
      });
    }

    // STEP 10: Find matching mechanics

    const mechanics = await MechanicModel.find({
      _id: { $in: mechanicIds },
      services: aiResult.category,
      isApproved: true,
      isAvailable: true,
    })
      .populate("user", "name email phone profilePhoto")
      .lean();

   

    // STEP 11: Create address map

    const addressMap = new Map(
      addresses
        .filter((address) => address.mechanic)
        .map((address) => [
          address.mechanic.toString(),
          address,
        ]),
    );

    // STEP 12: Calculate distance and sort

    const nearbyMechanics = mechanics
      .map((mechanic) => {
        const address = addressMap.get(
          mechanic._id.toString(),
        );

        const coordinates = address?.location?.coordinates;

        if (
          !Array.isArray(coordinates) ||
          coordinates.length !== 2
        ) {
          return null;
        }

        const [
          mechanicLongitude,
          mechanicLatitude,
        ] = coordinates;

        if (
          !Number.isFinite(mechanicLongitude) ||
          !Number.isFinite(mechanicLatitude)
        ) {
          return null;
        }

        const distanceKm = calculateDistance(
          userLatitude,
          userLongitude,
          mechanicLatitude,
          mechanicLongitude,
        );

        return {
          mechanic,
          address,
          distanceKm: Number(distanceKm.toFixed(2)),
        };
      })
      .filter(Boolean)
      .sort((a, b) => a.distanceKm - b.distanceKm);

    // STEP 13: Final response

 

    return res.status(200).json({
      success: true,

      message: nearbyMechanics.length
        ? "Nearby mechanics fetched successfully"
        : `No matching ${aiResult.category} mechanics are available within 3 km`,

      ai: aiResult,
      mechanicCount: nearbyMechanics.length,
      radius: SEARCH_RADIUS,
      mechanics: nearbyMechanics,
    });

  } catch (error) {
    console.error("\nAI Analyze Problem Error:", error);

    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "Unable to analyse your problem. Please try again.",
    });
  }
};
