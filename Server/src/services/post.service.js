import { v4 as uuidv4 } from "uuid";
import postModel from "../models/post.model.js";
import cloudinaryService from "./cloudinary.service.js";
import ApiError from "../utils/ApiError.js";
import { generateUniqueSlug } from "../utils/slugify.js";
import postResponse from "../utils/postResponse.js";

class PostService {
    async createPost(data, file, userId) {
        const {
            title,
            content,
            status = "active",
        } = data;

        //validation
        if(!title || !content) {
            throw new ApiError(
                400,
                "Title and content are required"
            );
        }

        if(!file) {
            throw new ApiError(
                400, 
                "Featured image is required"
            );
        }

        //Generate Slug
        const slug = await generateUniqueSlug(
            title,
            postModel.slugExists.bind(postModel)
        )

        //upload image 
        const uploadedImage = await cloudinaryService.uploadImage(file.path);
    
        const post = await postModel.createPost({
            id: uuidv4(),
            title,
            slug,
            content,
            featured_image: uploadedImage.imageUrl,
            image_public_id: uploadedImage.publicId,
            status,
            user_id: userId,
        });
        const createdPost =
            await postModel.getPostBySlug(post.slug);

        return postResponse(createdPost);
    }

    async getPosts() {
        const posts = await postModel.getPosts();
        return posts.map(postResponse);
    }

    async getPostBySlug(slug) {

        const post = await postModel.getPostBySlug(slug);

        if (!post) {
            throw new ApiError(404, "Post not found");
        }

        return postResponse(post);
    }

    async findPostOrThrow(slug) {
        const post = await postModel.getPostBySlugInternal(slug);

        if (!post) {
            throw new ApiError(404, "Post not found");
        }

        return post;
    }

    async verifyOwnership(post, userId) {

        if (post.user_id !== userId) {
            throw new ApiError(
                403,
                "You are not authorized to modify this post"
            );
        }

    }

    async updatePost(slug, data, file, userId) {
        //find post
        const existingPost = await this.findPostOrThrow(slug);

        //verify ownership
        await this.verifyOwnership(existingPost, userId);

        //update fields
        const title = data.title ?? existingPost.title;
        const content = data.content ?? existingPost.content;
        const status = data.status ?? existingPost.status;

        //generate new slug if title get changed
        let newSlug = existingPost.slug;

        if (title !== existingPost.title) {
            newSlug = await generateUniqueSlug(
                title,
                postModel.slugExists.bind(postModel)
            );
        }

        //image handeling
        let featured_image = existingPost.featured_image;
        let image_public_id = existingPost.image_public_id;

        if(file) {
            
            //upload new image
            const uploadedImage = await cloudinaryService.uploadImage(file.path);
            featured_image = uploadedImage.imageUrl;
            image_public_id = uploadedImage.publicId;

            if(uploadedImage) {
                //delete old image
                await cloudinaryService.deleteImage(existingPost.image_public_id);
            }
        }

        //update database
        await postModel.updatePost(
            existingPost.id,
            {
                title,
                slug: newSlug,
                content,
                featured_image,
                image_public_id,
                status,
            }
        );

        //fetch complete post with json
        const post = await postModel.getPostBySlug(newSlug);
        return postResponse(post);
    }

    async deletePost(slug, userId) {

        // Find post
        const existingPost =
            await this.findPostOrThrow(slug);

        // Verify owner
        await this.verifyOwnership(
            existingPost,
            userId
        );

        // Delete image from Cloudinary
        if (existingPost.image_public_id) {

            await cloudinaryService.deleteImage(
                existingPost.image_public_id
            );

        }

        // Delete database row
        await postModel.deletePost(existingPost.id);

    }
}

export default new PostService();