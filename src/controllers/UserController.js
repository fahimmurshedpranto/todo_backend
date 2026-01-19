import UserServices from "../services/UserServices.js";

const CreateUser = async (req, res) => {
    try {
        const result = await UserServices.CreateUser(req, res);
        return result;
    } catch (error) {
        console.error("Controller error:", error);
        return res.status(500).json({
            status: "error",
            message: "Internal server error"
        });
    }
};

const LoginUser = async (req, res) => {
    try {
        const result = await UserServices.LoginUser(req, res);
        
        // If service returned a response object (with res.status().json()), return it
        if (result.headersSent || res.headersSent) {
            return;
        }
        
        // If there's an error status, return error response
        if (result.status === "fail" || result.status === "error") {
            return res.status(result.status === "fail" ? 400 : 500).json(result);
        }
        
        // Set cookie for successful login
        if (result.status === "success") {
            const cookieOptions = {
                maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
                httpOnly: true,
                sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
                secure: process.env.NODE_ENV === "production",
            };
            
            res.cookie("jwt", result.token, cookieOptions);
            
            return res.status(200).json({
                status: "success",
                message: result.message || "Login successful",
                data: result.data,
                token: result.token
            });
        }
        
    } catch (error) {
        console.error("Login Controller error:", error);
        return res.status(500).json({
            status: "error",
            message: "Internal server error"
        });
    }
}

export default {
    CreateUser,
    LoginUser
};