import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { Button, Input, Select, RTE } from "../index";
import postApi from "../../api/post.api";

function PostForm({ post }) {
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        control,
        getValues,
    } = useForm({
        defaultValues: {
            title: post?.title || "",
            content: post?.content || "",
            status: post?.status || "active",
        },
    });

    const submit = async (data) => {
        try {
            const formData = new FormData();

            formData.append("title", data.title);
            formData.append("content", data.content);
            formData.append("status", data.status);

            if (data.image && data.image[0]) {
                formData.append("image", data.image[0]);
            }

            let response;

            if (post) {
                response = await postApi.updatePost(
                    post.slug,
                    formData
                );
            } else {
                response = await postApi.createPost(
                    formData
                );
            }

            navigate(`/post/${response.slug}`);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <form
            onSubmit={handleSubmit(submit)}
            className="flex flex-wrap lg:flex-nowrap gap-6 p-4 sm:p-6 bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800"
        >
            {/* Left */}

            <div className="w-full lg:w-2/3 space-y-6">

                <Input
                    label="Title"
                    placeholder="Enter post title"
                    {...register("title", {
                        required: true,
                    })}
                />

                <div>

                    <label className="inline-block mb-1 pl-1 text-sm font-medium text-gray-700 dark:text-gray-300">
                        Content
                    </label>

                    <RTE
                        control={control}
                        name="content"
                        defaultValue={getValues("content")}
                    />

                </div>

            </div>

            {/* Right */}

            <div className="w-full lg:w-1/3 space-y-6 lg:border-l lg:border-gray-200 dark:lg:border-gray-700 lg:pl-6">

                <Input
                    type="file"
                    label="Featured Image"
                    accept="image/*"
                    {...register("image", {
                        required: !post,
                    })}
                />

                {post && (

                    <img
                        src={post.featured_image}
                        alt={post.title}
                        className="rounded-lg"
                    />

                )}

                <Select
                    options={["active", "inactive"]}
                    label="Status"
                    {...register("status")}
                />

                <Button
                    type="submit"
                    className="w-full"
                >
                    {post ? "Update Post" : "Publish Post"}
                </Button>

            </div>

        </form>
    );
}

export default PostForm;