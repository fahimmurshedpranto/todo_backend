import { Router } from "express"
import UserController from "../controllers/UserController.js";
import PostController from "../controllers/PostController.js";
import { checkAuth } from "../middleware/AuthMiddleware.js";

const router = Router();

// User  API
router.post('/registration', UserController.CreateUser)
router.post('/login-user', UserController.LoginUser)

// Post  api
router.post('/create-post', checkAuth, PostController.CreatePost)

router.get("/all-posts", PostController.GetAllPosts);

router.get("/post/:title", PostController.GetSinglePost);

router.get("/postByUser", checkAuth, PostController.GetPostByUserId);

router.put("/postUpdate/:title", checkAuth, PostController.UpdatePost);

router.delete("/postDelete/:title", checkAuth, PostController.DeletePost);

export default router;