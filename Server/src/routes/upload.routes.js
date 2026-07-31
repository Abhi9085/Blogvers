import { Router } from "express";

import upload from "../middleware/upload.middleware.js";
import { verifyJWT } from "../middleware/auth.middleware.js";
import { uploadImage } from "../controllers/upload.controller.js";

const router = Router();

router.post(
    "/",
    verifyJWT,
    upload.single("image"),
    uploadImage
);

export default router;