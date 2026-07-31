import api from "./api";

class PostApi {
    async createPost(formData) {
        const response = await api.post(
            "/posts",
            formData,
            {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            }
        );
        return response.data.data;
    }

    async getPosts() {
        const response = await api.get(
            "/posts"
        );
        return response.data.data;
    }

    async getPost(slug) {
        const response = await api.get(
            `/posts/${slug}`
        );
        return response.data.data;
    }

    async updatePost(slug, formData) {
        const response = await api.put(
            `/posts/${slug}`,
            formData,
            {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            }
        );
        return response.data.data;
    }

    async deletePost(slug) {
        await api.delete (
            `/posts/${slug}`
        );
    }
}

export default new PostApi();