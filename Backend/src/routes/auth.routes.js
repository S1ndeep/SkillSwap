import { Router } from "express";
import {
  googleAuthCallback,
  googleAuthHandler,
  handleGoogleLoginCallback,
  handleLogout,
} from "../controllers/auth.controllers.js";

const router = Router();

// Log the configured callback and incoming requests to help debug redirect issues
router.get(
  "/google",
  (req, res, next) => {
    console.log("[AUTH] Initiating Google auth. Configured callback:", process.env.GOOGLE_CALLBACK_URL);
    console.log("[AUTH] Request host:", req.headers.host, "originalUrl:", req.originalUrl);
    next();
  },
  googleAuthHandler
);

router.get(
  "/google/callback",
  (req, res, next) => {
    console.log("[AUTH] Google callback received. Query:", req.query);
    console.log("[AUTH] Request host:", req.headers.host, "originalUrl:", req.originalUrl);
    next();
  },
  googleAuthCallback,
  handleGoogleLoginCallback
);

router.get("/logout", handleLogout);

export default router;
