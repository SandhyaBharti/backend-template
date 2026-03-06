import { Schema } from "mongoose";

const userSchema = new Schema({
    name: {
        type: string,
        required: true,
        unique : true
    },
    password: {
        type: string,
        required: true,
    },
    role: {
        type: string,
        enum: ["admin", "user", "moderator"],
        default: "user"
    }
}, { timestapms: true })

const User = model("User", userSchema);

export default User;

