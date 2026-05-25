import mongoose from "mongoose";

const userShema = mongoose.Schema({
    userName: {
        type: String,
        required: true,
        unique: true
    },
    userEmail: {
        type: String,
        required: true,
        unique: true
    },
    userPassword: {
        type: String,
        required: true,
        select: false
    },
    userRole: {
        type: String,
        required: true,
        enum: ["user", "Admin"],
        default: "user"
    }
}, {
    timestamps: true
})

const User = mongoose.model("User",userShema);

export default User;