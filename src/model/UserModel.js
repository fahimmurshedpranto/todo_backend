import mongoose from "mongoose";

const DataSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    address: {
        type: String,
        trim: true,
    },
    password: {
        type: String,
        required: true,
        trim: true,

    },
   
}, {
    timestamps: true,
    versionKey: false,
}
)

const UserModel = mongoose.model("User", DataSchema);

export default UserModel;