import express from "express";
import { healthCheck, handleBFHL } from "../controllers/bfhl.controller.js";

const router = express.Router();

router.get("/health", healthCheck);

router.post("/bfhl", handleBFHL);

export default router;