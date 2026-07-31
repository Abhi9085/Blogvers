import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import postService from "../services/post.service.js";

export const createPost = asyncHandler(async(req, res) => {
    const post = await postService.createPost(
        req.body,
        req.file,
        req.user.id
    );

    return res.status(201).json(
        new ApiResponse(
            201,
            post,
            "Post created successfully"
        )
    );
});

export const getPosts = asyncHandler(async(req, res) => {
    const posts = await postService.getPosts();

    return res.status(200).json(
        new ApiResponse(
            200, 
            posts, 
            "Post fetched successfully"
        )
    )
});

export const getPostBySlug = asyncHandler(async (req, res) => {

    const post = await postService.getPostBySlug(
        req.params.slug
    );

    return res.status(200).json(
        new ApiResponse(
            200,
            post,
            "Post fetched successfully"
        )
    );

});

export const updatePost = asyncHandler(async(req, res) => {
    const post = await postService.updatePost(
        req.params.slug,
        req.body,
        req.file,
        req.user.id
    );

    return res.status(200).json(
        new ApiResponse(
            200,
            post,
            "Post update successfully"
        )
    );
});

export const deletePost = asyncHandler(async (req, res) => {

    await postService.deletePost(
        req.params.slug,
        req.user.id
    );

    return res.status(200).json(
        new ApiResponse(
            200,
            null,
            "Post deleted successfully"
        )
    );

});