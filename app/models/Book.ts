import mongoose, { Schema, models, model } from "mongoose";

const BookSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    originalFileName: {
      type: String,
      required: true,
    },
    filePath: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["uploaded", "extracting", "ready", "failed"],
      default: "uploaded",
    },
    chapterCount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

export default models.Book || model("Book", BookSchema);