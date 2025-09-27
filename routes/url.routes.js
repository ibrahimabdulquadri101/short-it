import { Router } from "express";
import {
  checkClicks,
  redirectUrl,
  shortUrl,
} from "../controllers/url.controllers.js";
export const urlRouter = Router();
urlRouter.post("/short", shortUrl);
urlRouter.get("/:shortCode", redirectUrl);
urlRouter.get("/:shortCode/clicks", checkClicks);
