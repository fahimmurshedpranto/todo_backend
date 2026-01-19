import PostModel from "../model/PostModel.js";

const CreatePost = async (req) => {
  try {
    const userId = req.user._id;
    const { title, description, author, status } = req.body;


    if (!title) {
      return {
        status: "fail",
        message: "Title is required",
      };
    }


    const existingPost = await PostModel.findOne({ title });

    if (existingPost) {
      return {
        status: "fail",
        message: "Post with this title already exists",
      };
    }


    const newPost = await PostModel.create({
      userId,
      title,
      description,
      author,
      status: status,
    });

    return {
      status: "success",
      message: "Post created successfully",
      data: newPost,
    };
  } catch (err) {
    return {
      status: "fail",
      message: err.message,
    };
  }
};
  

const GetAllPosts = async (req) => {
  try {
    const posts = await PostModel.find(); 

    return {
      status: "success",
      message: "Posts fetched successfully",
      data: posts,
    };
  } catch (err) {
    return {
      status: "fail",
      message: err.message,
    };
  }
};

const GetSinglePost = async (req) => {
  try {
    const title = req.params.title;
    const post = await PostModel.findOne({title}); 

    return {
      status: "success",
      message: "Single Post fetched successfully",
      data: post,
    };
  } catch (err) {
    return {
      status: "fail",
      message: err.message,
    };
  }
};

const GetPostByUserId = async (req) => {
  try {
     const userId = req.user._id;
    const post = await PostModel.find({userId}); 

    return {
      status: "success",
      message: "User Post fetched successfully",
      data: post,
    };
  } catch (err) {
    return {
      status: "fail",
      message: err.message,
    };
  }
};

const UpdatePost = async (req) => {
  try {
    const userId = req.user._id;
    const title = req.params.title;
    const { newTitle, description, author, status } = req.body;

    const post = await PostModel.findOne({ title });

    if (!post) {
      return {
        status: "fail",
        message: "Post not found",
      };
    }

 
    if (post.userId.toString() !== userId.toString()) {
      return {
        status: "fail",
        message: "Unauthorized: You can only update your own posts",
      };
    }

    if (newTitle && newTitle !== title) {
      const existingPost = await PostModel.findOne({ title: newTitle });
      if (existingPost) {
        return {
          status: "fail",
          message: "Post with this title already exists",
        };
      }
    }

    const updateData = {};
    if (newTitle) updateData.title = newTitle;
    if (description !== undefined) updateData.description = description;
    if (author !== undefined) updateData.author = author;
    if (status) updateData.status = status;


    const updatedPost = await PostModel.findOneAndUpdate(
      { title, userId },
      { $set: updateData },
      { new: true, runValidators: true }
    );

    return {
      status: "success",
      message: "Post updated successfully",
      data: updatedPost,
    };
  } catch (err) {
    return {
      status: "fail",
      message: err.message,
    };
  }
};


const DeletePost = async (req) => {
  try {
    const userId = req.user._id;
    const title = req.params.title;

    const post = await PostModel.findOne({ title });

    if (!post) {
      return {
        status: "fail",
        message: "Post not found",
      };
    }

    if (post.userId.toString() !== userId.toString()) {
      return {
        status: "fail",
        message: "Unauthorized: You can only delete your own posts",
      };
    }

    await PostModel.findOneAndDelete({ title, userId });

    return {
      status: "success",
      message: "Post deleted successfully",
      data: null,
    };
  } catch (err) {
    return {
      status: "fail",
      message: err.message,
    };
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