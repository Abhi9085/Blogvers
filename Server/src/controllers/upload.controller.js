import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import ApiError from "../utils/ApiError.js";

import cloudinaryService from "../services/cloudinary.service.js";

export const uploadImage = asyncHandler(async (req, res) => {

    if (!req.file) {
        throw new ApiError(400, "Image file is required");
    }

    const uploadedImage = await cloudinaryService.uploadImage(
        req.file.path
    );

    return res.status(200).json(
        new ApiResponse(
            200,
            uploadedImage,
            "Image uploaded successfully"
        )
    );

});