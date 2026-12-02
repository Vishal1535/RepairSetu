import AddressModel from "../Model/AddressModel.js";
import MechanicModel from "../Model/MechanicModel.js";
import mongoose from "mongoose";
import ReviewModel from "../Model/ReviewModel.js";
export const getNearbyMechanics = async (req, res) => {
  try {
    const { latitude, longitude, radius = 3000 } = req.body;

    if (
      latitude === undefined ||
      longitude === undefined ||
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

    const addresses = await AddressModel.find({
      location: {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [Number(longitude), Number(latitude)],
          },
          $maxDistance: Number(radius),
        },
      },
    });

    const mechanicIds = addresses.map((address) => address.mechanic);

    const mechanics = await MechanicModel.find({
      _id: { $in: mechanicIds },
      isApproved: true,
    }).populate("user", "name email phone profilePhoto");

    const addressMap = new Map(
      addresses.map((address) => [address.mechanic.toString(), address]),
    );

    const result = mechanics.map((mechanic) => ({
      mechanic,
      address: addressMap.get(mechanic._id.toString()),
    }));

    return res.status(200).json({
      success: true,
      count: result.length,
      mechanics: result,
    });
  } catch (error) {
    console.error("Nearby mechanics error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch nearby mechanics",
    });
  }
};

export const getMechanicById = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate mechanic ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid mechanic ID",
      });
    }

    // Find mechanic
    const mechanic = await MechanicModel.findOne({
      _id: id,
      isApproved: true,
    }).populate("user", "name email phone profilePhoto");

    if (!mechanic) {
      return res.status(404).json({
        success: false,
        message: "Mechanic not found",
      });
    }

    // Fetch mechanic address
    const address = await AddressModel.findOne({
      mechanic: mechanic._id,
    });

    // Fetch all customer reviews
    const reviews = await ReviewModel.find({
      mechanic: mechanic._id,
    })
      .populate("user", "name profilePhoto")
      .sort({ createdAt: -1 })
      .lean();

    // Prepare response
    return res.status(200).json({
      success: true,
      message: "Mechanic details fetched successfully",

      mechanic: {
        _id: mechanic._id,
        user: mechanic.user,
        shopName: mechanic.shopName,
        bio: mechanic.bio,
        experience: mechanic.experience,
        services: mechanic.services,
        skills: mechanic.skills,
        serviceCharges: mechanic.serviceCharges,
        isAvailable: mechanic.isAvailable,

        rating: mechanic.rating || 0,
        totalReviews: mechanic.totalReviews || 0,

        reviews: {
          averageRating: mechanic.rating || 0,
          totalReviews: mechanic.totalReviews || 0,
          items: reviews,
        },

        completedRepairs: mechanic.completedRepairs,
        isApproved: mechanic.isApproved,
        address,
      },
    });
  } catch (error) {
    console.error("Get mechanic details error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch mechanic details",
    });
  }
};

// ======================================
// GET NEARBY MECHANICS BY SELECTED SERVICE
// ======================================

export const getNearbyMechanicsByService = async (req, res) => {
  try {
    const { latitude, longitude, service } = req.body;

    if (
      latitude === undefined ||
      longitude === undefined ||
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

    if (typeof service !== "string" || !service.trim()) {
      return res.status(400).json({
        success: false,
        message: "Service is required",
      });
    }

    const addresses = await AddressModel.find({
      location: {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [Number(longitude), Number(latitude)],
          },
          $maxDistance: 3000,
        },
      },
    });

    const mechanicIds = addresses.map((address) => address.mechanic);

    const serviceRegex = new RegExp(
      `^${service.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`,
      "i",
    );

    const mechanics = await MechanicModel.find({
      _id: { $in: mechanicIds },
      isApproved: true,
      services: serviceRegex,
    }).populate("user", "name email phone profilePhoto");

    const mechanicMap = new Map(
      mechanics.map((mechanic) => [mechanic._id.toString(), mechanic]),
    );

    const result = addresses
      .map((address) => {
        const mechanic = mechanicMap.get(address.mechanic.toString());

        return mechanic ? { mechanic, address } : null;
      })
      .filter(Boolean);

    return res.status(200).json({
      success: true,
      count: result.length,
      mechanics: result,
      message: result.length
        ? "Service mechanics fetched successfully"
        : "No mechanics found for this service within 3 KM",
    });
  } catch (error) {
    console.error("Nearby mechanics by service error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch service mechanics",
    });
  }
};

// ======================================
// SEARCH NEARBY MECHANICS
// ======================================

const SERVICE_SYNONYMS = {
  Refrigerator: [
    "fridge",
    "refrigerator",
    "refridgerator",
    "refrigrator",
    "freezer",
    "cooling appliance",
    "fridge repair",
  ],

  AC: [
    "ac",
    "a c",
    "air conditioner",
    "air conditioning",
    "aircondition",
    "airconditioner",
    "air condition",
    "ac repair",
    "split ac",
    "window ac",
  ],

  "Washing Machine": [
    "washing machine",
    "washer",
    "washing",
    "laundry machine",
    "washingmachine",
  ],

  TV: ["tv", "television", "led tv", "lcd tv"],

  Microwave: ["microwave", "microwave oven", "oven"],

  "Water Purifier": [
    "ro",
    "water purifier",
    "water filter",
    "purifier",
    "water purification",
  ],

  Electrician: [
    "electrician",
    "electrical",
    "electric repair",
    "electrical repair",
  ],

  "Other Electronics": [
    "electronics",
    "electronic repair",
    "other electronics",
  ],
};

// Escape special regex characters
const escapeRegex = (value) => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

// Convert search phrase into safe regex
const createSearchRegex = (value) => {
  const escaped = escapeRegex(value.trim()).replace(/\s+/g, "\\s+");

  return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, "i");
};

// Identify services from user's search
const identifyServices = (search) => {
  const normalizedSearch = search
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const detectedServices = [];

  for (const [service, aliases] of Object.entries(SERVICE_SYNONYMS)) {
    const matched = aliases.some((alias) => {
      const normalizedAlias = alias.toLowerCase();

      const pattern = new RegExp(
        `(^|\\s)${escapeRegex(normalizedAlias).replace(/\s+/g, "\\s+")}(?=\\s|$)`,
        "i",
      );

      return pattern.test(normalizedSearch);
    });

    if (matched) {
      detectedServices.push(service);
    }
  }

  return detectedServices;
};

// Get all keywords for detected services
const getSearchKeywords = (services) => {
  const keywords = new Set();

  services.forEach((service) => {
    keywords.add(service);

    SERVICE_SYNONYMS[service]?.forEach((alias) => {
      keywords.add(alias);
    });
  });

  return [...keywords];
};

export const searchNearbyMechanics = async (req, res) => {
  try {
    const { latitude, longitude } = req.body || {};
    const { search } = req.query;

    // Validate location
    if (
      latitude === undefined ||
      longitude === undefined ||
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

    // Validate search
    if (typeof search !== "string" || !search.trim()) {
      return res.status(400).json({
        success: false,
        message: "Search value is required",
      });
    }

    // Remove unnecessary words
    const cleanedSearch = search
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .replace(
        /\b(please|find|search|near me|nearby|near|repair|repairs|service|services|and|or|for|the|a|an)\b/g,
        " ",
      )
      .replace(/\s+/g, " ")
      .trim();

    // Detect standard services
    const detectedServices = identifyServices(search);

    // Generate keywords
    let keywords = getSearchKeywords(detectedServices);

    // Fallback for unknown searches
    if (!keywords.length && cleanedSearch) {
      keywords = [cleanedSearch];
    }

    if (!keywords.length) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid service name",
      });
    }

    // Create regex patterns
    const searchPatterns = keywords.map(createSearchRegex);

    // Find addresses within 3 KM
    const addresses = await AddressModel.find({
      location: {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [Number(longitude), Number(latitude)],
          },
          $maxDistance: 3000,
        },
      },
    });

    if (!addresses.length) {
      return res.status(200).json({
        success: true,
        count: 0,
        mechanics: [],
        detectedServices,
        message: "No mechanics found within 3 KM",
      });
    }

    const mechanicIds = [
      ...new Set(addresses.map((address) => address.mechanic.toString())),
    ];

    // Search matching mechanics
    const mechanics = await MechanicModel.find({
      _id: { $in: mechanicIds },
      isApproved: true,
      $or: [
        { services: { $in: searchPatterns } },
        { skills: { $in: searchPatterns } },
        { shopName: { $in: searchPatterns } },
        { bio: { $in: searchPatterns } },
      ],
    }).populate("user", "name email phone profilePhoto");

    // Score mechanics according to matched services
    const scoredMechanics = mechanics.map((mechanic) => {
      const mechanicServices = Array.isArray(mechanic.services)
        ? mechanic.services
        : [mechanic.services || ""];

      const mechanicSkills = Array.isArray(mechanic.skills)
        ? mechanic.skills
        : [mechanic.skills || ""];

      const searchableText = [
        ...mechanicServices,
        ...mechanicSkills,
        mechanic.shopName || "",
        mechanic.bio || "",
      ]
        .join(" ")
        .toLowerCase();

      const matchedServices = detectedServices.filter((service) => {
        const aliases = SERVICE_SYNONYMS[service] || [service];

        return aliases.some((alias) => {
          const pattern = createSearchRegex(alias);
          return pattern.test(searchableText);
        });
      });

      return {
        mechanic,
        score: matchedServices.length,
        matchedServices,
      };
    });

    // Highest matching services first
    scoredMechanics.sort((a, b) => b.score - a.score);

    const mechanicMap = new Map(
      scoredMechanics.map((item) => [item.mechanic._id.toString(), item]),
    );

    // Attach address to each mechanic
    const result = addresses
      .map((address) => {
        const matched = mechanicMap.get(address.mechanic.toString());

        if (!matched) return null;

        return {
          mechanic: matched.mechanic,
          address,
          matchedServices: matched.matchedServices,
          matchScore: matched.score,
        };
      })
      .filter(Boolean);

    return res.status(200).json({
      success: true,
      count: result.length,
      search,
      detectedServices,
      mechanics: result,
      message: result.length
        ? "Matching mechanics found successfully"
        : "No matching mechanics found within 3 KM",
    });
  } catch (error) {
    console.error("Search nearby mechanics error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to search nearby mechanics",
    });
  }
};
