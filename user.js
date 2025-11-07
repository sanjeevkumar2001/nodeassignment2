import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  id: {
    type: Number,
    required: [true, "ID is required"],
    unique: true,               // ensures no duplicate IDs
    min: [1, "ID must be a positive number"]
  },
  firstName: {
    type: String,
    required: [true, "First name is required"],
    trim: true,                 // removes extra whitespace
    minlength: [2, "First name must be at least 2 characters long"],
    maxlength: [50, "First name cannot exceed 50 characters"]
  },
  lastName: {
    type: String,
    required: [true, "Last name is required"],
    trim: true,
    minlength: [2, "Last name must be at least 2 characters long"],
    maxlength: [50, "Last name cannot exceed 50 characters"]
  },
  hobby: {
    type: String,
    trim: true,
    default: "None",            // optional, default value
    maxlength: [100, "Hobby cannot exceed 100 characters"]
  }
});

const User = mongoose.model("User",userSchema)
export default User;