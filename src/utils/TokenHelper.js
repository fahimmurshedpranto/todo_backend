import { envVars } from "../config/env.js";
import jwt from "jsonwebtoken"

const EncodeToken = (email, userId) => {
    try {
        return jwt.sign(
            { email, userId },
            envVars.JWT_ACCESS_SECRET,
            { expiresIn: envVars.JWT_ACCESS_EXPIRES }
        );
    } catch (error) {
        console.error("Token generation error:", error);
        throw new Error("Token generation failed");
    }
};

const DecodeToken = (token) => {
    try {
        return jwt.verify(token, envVars.JWT_ACCESS_SECRET);
    } catch (err) {
        console.error("Token verification error:", err);
        return null;
    }
};

export default { EncodeToken, DecodeToken };