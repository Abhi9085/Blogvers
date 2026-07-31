import { Router } from "express";
import upload from "../middleware/upload.middleware.js"
import { verifyJWT } from "../middleware/auth.middleware.js";
import { createPost, getPosts, getPostBySlug, updatePost, deletePost } from "../controllers/post.controller.js"
import { deflate } from "node:zlib";

const router = Router();

router.post(
    "/",
    verifyJWT,
    upload.single("image"),
    createPost
);
router.get("/", getPosts);
router.get("/:slug", getPostBySlug);
router.put(
    "/:slug",
    verifyJWT,
    upload.single("image"),
    updatePost
);
router.delete(
    "/:slug",
    verifyJWT,
    deletePost
);


export default router;