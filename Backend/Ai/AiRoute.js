
import express from "express";

import { analyzeProblem } from "./AiController.js";

const AIRouter = express.Router();

// Analyze user problem using Groq AI
AIRouter.post("/analyze-problem", analyzeProblem);

export default AIRouter;
