import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { v4 as uuidv4 } from "uuid";

import {
    createUser,
    findUserByEmail,
    findUserById,
} from "../models/user.model.js";

import ApiError from "../utils/ApiError.js";

class AuthService {

    // ===========================
    // Register User
    // ===========================
    async register(name, email, password) {

        if (!name || !email || !password) {
            throw new ApiError(400, "All fields are required");
        }

        const existingUser = await findUserByEmail(email);

        if (existingUser) {
            throw new ApiError(409, "User already exists");
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await createUser(
            uuidv4(),
            name,
            email,
            hashedPassword
        );

        return user;
    }

    // ===========================
    // Login User
    // ===========================
    async login(email, password) {

        if (!email || !password) {
            throw new ApiError(400, "Email and password are required");
        }

        const user = await findUserByEmail(email);

        if (!user) {
            throw new ApiError(401, "Invalid email or password");
        }

        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordCorrect) {
            throw new ApiError(401, "Invalid email or password");
        }

        const token = jwt.sign(
            {
                id: user.id,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES,
            }
        );

        const safeUser = {
            id: user.id,
            name: user.name,
            email: user.email,
            created_at: user.created_at,
        };

        return {
            user: safeUser,
            token,
        };
    }

    // ===========================
    // Current User
    // ===========================
    async getCurrentUser(userId) {

        const user = await findUserById(userId);

        if (!user) {
            throw new ApiError(404, "User not found");
        }

        return user;
    }
}

export default new AuthService();