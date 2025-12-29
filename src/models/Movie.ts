import mongoose, { Schema } from "mongoose";
import { IMovie } from "../types";

const movieSchema = new Schema<IMovie>(
  {
    title: {
      type: String,
      required: [true, "Movie title is required"],
      trim: true,
      maxlength: [200, "Title cannot exceed 200 characters"],
    },
    yearReleased: {
      type: Number,
      required: [true, "Year released is required"],
      min: [1888, "Year cannot be before 1888"],
      max: [
        new Date().getFullYear() + 5,
        "Year cannot be too far in the future",
      ],
    },
    rating: {
      type: String,
      required: [true, "Rating is required"],
      enum: {
        values: ["G", "PG", "M", "MA", "R"],
        message: "{VALUE} is not a valid rating",
      },
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for better query performance
movieSchema.index({ title: "text" });
movieSchema.index({ yearReleased: 1 });
movieSchema.index({ rating: 1 });

export default mongoose.model<IMovie>("Movie", movieSchema);
