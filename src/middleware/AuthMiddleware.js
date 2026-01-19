import UserModel from "../model/UserModel.js";
import TokenHelper from "../utils/TokenHelper.js";

export const checkAuth = async (req, res, next) => {
  try {
    let token = req.headers["jwt"];
    if (!token) {
      token = req.cookies["jwt"];
    }

    let decoded = TokenHelper.DecodeToken(token);

    if (!decoded) {
      return res
        .status(401)
        .json({ status: "fail", message: "unauthorized user" });
    } else {
      const user = await UserModel.findById(decoded.userId).select("-password");
      if (!user) {
        return res.status(404).json({ message: "User Not Found" });
      }

      console.log({user});
      
      
      req.user = user;
      
      next();
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};