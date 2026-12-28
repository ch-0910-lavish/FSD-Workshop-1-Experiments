import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    rollNo: {
      type: String,
      required: [true, "rollNo is required"],
      unique: true,
      trim: true
    },
    name: {
      type: String,
      required: [true, "name is required"],
      trim: true
    },
    age: {
      type: Number,
      required: [true, "age is required"],
      min: [15, "age must be at least 15"],
      max: [100, "age must be at most 100"]
    },
    branch: {
      type: String,
      required: [true, "branch is required"],
      trim: true
    }
  },
  {
    timestamps: true
  }
);

const Student = mongoose.model("Student", studentSchema);

export default Student;
