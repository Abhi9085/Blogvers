import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import authService from "../services/auth.service.js";
import ApiError from "../utils/ApiError.js";

export const register = asyncHandler(async (req, res) => {

    const { name, email, password } = req.body;

    const user = await authService.register(
        name,
        email,
        password
    );

    return res.status(201).json(
        new ApiResponse(
            201,
            user,
            "User registered successfully"
        )
    );
});

export const login = asyncHandler(async (req, res) => {

    const { email, password } = req.body;

    if(!email) {
        throw new ApiError(400, "Email and Password is Required")
    }

    const { user, token } = await authService.login(
        email,
        password
    );

    return res
        .cookie("token", token, {
            httpOnly: true,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
        })
        .status(200)
        .json(
            new ApiResponse(
                200,
                user,
                "Login successful"
            )
        );
});

export const getCurrentUser = asyncHandler(async (req, res) => {

    const user = await authService.getCurrentUser(
        req.user.id
    );

    return res.status(200).json(
        new ApiResponse(
            200,
            user,
            "Current user fetched successfully"
        )
    );
});

export const logout = asyncHandler(async (req, res) => {

    return res
        .clearCookie("token", {
            httpOnly: true,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
        })
        .status(200)
        .json(
            new ApiResponse(
                200,
                null,
                "Logged out successfully"
            )
        );
});