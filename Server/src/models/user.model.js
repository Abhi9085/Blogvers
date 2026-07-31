import pool from "../config/db.js"

export const createUser = async (
    id, 
    name, 
    email, 
    hashedPassword
) => {
    const query = `
        INSERT INTO users(id, name, email, password)
        VALUES($1, $2, $3, $4) 
        RETURNING id, name, email
    `; //VALUES($1, $2, $3, $4) for preventing SQL injection

    const values = [
        id, 
        name,
        email,
        hashedPassword,
    ];

    const result = await pool.query(query, values);

    return result.rows[0];
};

export const findUserByEmail = async (email) => {
    const result = await pool.query(
        "SELECT * FROM users WHERE email = $1",
        [email]
    );

    return result.rows[0];
};

export const findUserById = async (id) => {
    const result = await pool.query(
        `SELECT id,
            name,
            email,
            created_at 
        FROM users WHERE id = $1`,
        [id]
    );

    return result.rows[0];
}