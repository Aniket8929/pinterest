import mongoose from "mongoose"

const Userschema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        message: "Email already taken"
    },
    password: {
        type: String,
        required: true
    },
    bio: {
        type: String,
    },
    profileImage:{
        type: String,
        default : "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"
    }
});

const User = mongoose.model("User", Userschema)
export default User;