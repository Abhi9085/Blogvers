import pool from "../config/db.js";

class PostModel {
    async createPost(postData) {
        const query = `INSERT INTO posts (
            id,
            title,
            slug,
            content,
            featured_image,
            image_public_id,
            status,
            user_id
        )
        VALUES (
        $1,$2,$3,$4,$5,$6,$7,$8
        )
        RETURNING *;    
        `;

        const valuse = [
            postData.id,
            postData.title,
            postData.slug,
            postData.content,
            postData.featured_image,
            postData.image_public_id,
            postData.status,
            postData.user_id
        ];

        const result = await pool.query(query, valuse);

        return result.rows[0];
    }

    //Find post by slug 
    async getPostBySlug(slug) {

        const result = await pool.query(
            `
            SELECT
                p.id,
                p.title,
                p.slug,
                p.content,
                p.featured_image,
                p.image_public_id,
                p.status,
                p.user_id,
                p.created_at,
                p.updated_at,

                u.id AS author_id,
                u.name AS author_name

            FROM posts p

            INNER JOIN users u
            ON p.user_id = u.id

            WHERE p.slug = $1
            `,
            [slug]
        );

        return result.rows[0];
    }

    // Internal service use
    async getPostBySlugInternal(slug) {

        const result = await pool.query(
            `
            SELECT *
            FROM posts
            WHERE slug = $1
            `,
            [slug]
        );

        return result.rows[0];
    }

    //Chech if slug is already exists
    async slugExists(slug) {
        const result = await pool.query(
            `SELECT EXISTS(
                SELECT 1
                FROM posts
                WHERE slug = $1
            )`, [slug]
        );
        return result.rows[0].exists;
    }

    //Fetch all active posts
    async getPosts() {

        const result = await pool.query(`
            SELECT
                p.id,
                p.title,
                p.slug,
                p.content,
                p.featured_image,
                p.status,
                p.created_at,
                p.updated_at,

                u.id AS author_id,
                u.name AS author_name

            FROM posts p

            INNER JOIN users u
            ON p.user_id = u.id

            WHERE p.status = 'active'

            ORDER BY p.created_at DESC
        `);

        return result.rows;
    }

    //update post
    async updatePost(postId, postData) {
        const query = `
            UPDATE posts
            SET 
                title=$1,
                slug=$2,
                content=$3,
                featured_image=$4,
                image_public_id=$5,
                status=$6,
                updated_at=NOW()
            WHERE id=$7
            RETURNING *;
        `;

        const values = [
            postData.title,
            postData.slug,
            postData.content,
            postData.featured_image,
            postData.image_public_id,
            postData.status,
            postId
        ];

        const result = await pool.query(query, values);

        return result.rows[0];
    }

    //Delete post
    async deletePost(postId) {
        const result = await pool.query(
            `
            DELETE FROM posts
            WHERE id = $1
            RETURNING *;
            `, [postId]
        );
        return result.rows[0];
    }

    //Verify the ownership
    async getPostBySlugAndUserId(slug, userId) {
        const result = await pool.query(
            `
                SELECT *
                FROM posts
                WHERE slug = $1
                AND user_Id = $2
            `, [slug, userId]
        );

        return result.rows[0];
    }
}

export default new PostModel();