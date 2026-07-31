import cloudinary from "../config/cloudinary.js";
import { unlink } from "fs/promises";
import ApiError from "../utils/ApiError.js";

class CloudinaryService {
    async uploadImage(localFilePath) {
        if (!localFilePath) return null;
        try {
            const result = await cloudinary.uploader.upload(
                localFilePath,
                {
                    folder: "blogverse",
                }
            );
            return {
                imageUrl: result.secure_url,
                publicId: result.public_id,
            };
        } catch (error) {
            console.error("Cloudinary upload failed:", error);
            throw new ApiError(
            500,
            "Failed to upload image.");
        } finally {
            try {
                await unlink(localFilePath);
            } catch (error) {
                console.error(
                    "Temporary file cleanup failed:",
                    error.message
                );
            }
        }
    }
    async deleteImage(publicId) {
        if (!publicId) return;
        await cloudinary.uploader.destroy(publicId);
    }
}
export default new CloudinaryService();