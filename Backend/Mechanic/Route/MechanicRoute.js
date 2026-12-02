
import {
  getNearbyMechanics,
  getMechanicById,
  getNearbyMechanicsByService,
  searchNearbyMechanics,
} from "../Controller/MechanicController.js";

import express from "express";

const MechanicRouter = express.Router();

MechanicRouter.post("/nearby", getNearbyMechanics);

MechanicRouter.post("/nearby-by-service", getNearbyMechanicsByService);

MechanicRouter.post("/search-nearby", searchNearbyMechanics);

MechanicRouter.post("/nearby-test", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Nearby route working",
    body: req.body,
  });
});

MechanicRouter.get("/mechanic-detail/:id", getMechanicById);

export default MechanicRouter;
