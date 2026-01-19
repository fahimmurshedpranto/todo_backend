import PostService from "../services/PostService.js"

const CreatePost = async (req, res) => {
  try {
    const result = await PostService.CreatePost(req);

    if (result.status === "fail") {
      return res.status(400).json(result);
    }

    return res.status(201).json(result);
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
    });
  }
};

const GetAllPosts = async (req, res) => {
  try {
    const result = await PostService.GetAllPosts(req);

    if (result.status === "fail") {
      return res.status(400).json(result);
    }

    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
    });
  }
};

const GetSinglePost = async (req, res) => {
  try {
    const result = await PostService.GetSinglePost(req);

    if (result.status === "fail") {
      return res.status(400).json(result);
    }

    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
    });
  }
};

const GetPostByUserId = async (req, res) => {
  try {
    const result = await PostService.GetPostByUserId(req);

    if (result.status === "fail") {
      return res.status(400).json(result);
    }

    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
    });
  }
};

const UpdatePost = async (req, res) => {
  try {
    const result = await PostService.UpdatePost(req);

    if (result.status === "fail") {
      if (result.message.includes("Unauthorized")) {
        return res.status(403).json(result);
      }
      if (result.message.includes("not found")) {
        return res.status(404).json(result);
      }
      return res.status(400).json(result);
    }
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
    });
  }
};


const DeletePost = async (req, res) => {
  try {
    const result = await PostService.DeletePost(req);

    if (result.status === "fail") {
      if (result.message.includes("Unauthorized")) {
        return res.status(403).json(result);
      }
      if (result.message.includes("not found")) {
        return res.status(404).json(result);
      }
      return res.status(400).json(result);
    }

    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
    });
  }
};

export default {
    CreatePost,
    GetAllPosts,
    GetSinglePost,
    GetPostByUserId,
    UpdatePost,
    DeletePost
}