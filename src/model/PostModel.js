import mongoose from "mongoose";

const DataSchema = mongoose.Schema({
    title: { type: String, unique: true, required: true },
    description: { type: String },
    userId: { type: mongoose.Schema.Types.ObjectId, required: true },
    author: { type: String },
    status: {
        type: String,
        enum: ["draft", "published", "archived", "scheduled"],
        default: "published",
    },
}, {
    versionKey: false,
    timestamps: true
})

const PostModel = mongoose.model("Post", DataSchema)

export default PostModel;