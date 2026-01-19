import UserModel from "../model/UserModel.js";
import bcryptjs from "bcryptjs";
import TokenHelper from "../utils/TokenHelper.js";

const CreateUser = async (req, res) => {
    const { name, email, password, ...rest } = req.body;

    try {
        if (!name || !email || !password) {
            return res.status(400).json({ 
                status: "fail", 
                message: "All fields are required" 
            });
        }

    
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
        if (!passwordRegex.test(password)) {
            return res.status(400).json({
                status: "fail",
                message: "Password must be at least 6 characters with uppercase, lowercase, number, and special character"
            });
        }


        let existUser = await UserModel.findOne({ email: email });
        if (existUser) {
            return res.status(409).json({ 
                status: "fail", 
                message: "User already exists" 
            });
        }


        const salt = bcryptjs.genSaltSync(10);
        const hashPassword = bcryptjs.hashSync(password, salt);


        let newUser = new UserModel({
            name: name,
            email: email,
            password: hashPassword,
            ...rest
        });


        let savedUser = await newUser.save();
        const { password: _, ...userData } = savedUser.toObject();
      
        return res.status(201).json({ 
            status: "success", 
            message: "User created successfully",
            data: userData 
        });

    } catch (error) {
        console.error("CreateUser error:", error);
        return res.status(500).json({ 
            status: "error", 
            message: error.message || "Server error" 
        });
    }
};


const LoginUser = async (req, res) => {
    const { email, password } = req.body;
    
    try {

        if (!email || !password) {
            return res.status(400).json({ 
                status: "fail", 
                message: "All fields are required" 
            });
        }


        const user = await UserModel.findOne({ email });
        if (!user) {
            return res.status(401).json({ 
                status: "fail", 
                message: "Invalid email or password" 
            });
        }


        const isPasswordCorrect = await bcryptjs.compare(password, user.password);
        if (!isPasswordCorrect) {
            return res.status(401).json({ 
                status: "fail", 
                message: "Invalid email or password" 
            });
        }


        let token = TokenHelper.EncodeToken(user.email, user._id);
        

        const { password: _, ...userData } = user.toObject();
        
        return {
            status: "success",
            message: "Login successful",
            token: token,
            data: userData
        };

    } catch (error) {
        console.error("LoginUser error:", error);
        return { 
            status: "error", 
            message: error.message || "Server error" 
        };
    }
};

export default {
    CreateUser,
    LoginUser
};