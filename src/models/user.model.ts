import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "Please Provide a username"],
      unique: true,
      trim:true
    },
    email: {
      type: String,
      required: [true, "Please Provide a email"],
      unique: true,
        lowercase: true,
    },
    password: {
      type: String,
      required: [true, "Please Provide a password"],
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    isAdmin: {
      type: Boolean,
      default: false,
    },
    forgetPasswordToken:String,
    forgetPasswordExpiry:Date,
      verifyToken:String,
    verifyTokenExpiry:Date
  },
  { timestamps: true },
);


const User = mongoose.models.users || mongoose.model("users", userSchema);

export default User;