const postResponse = (post) => ({
    id: post.id,
    title: post.title,
    slug: post.slug,
    content: post.content,
    featured_image: post.featured_image,
    status: post.status,

    author: {
        id: post.author_id ?? post.user_id,
        name: post.author_name ?? null,
    },

    created_at: post.created_at,
    updated_at: post.updated_at,
});

export default postResponse;