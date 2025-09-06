import mongoose from "mongoose";
const { Schema } = mongoose;

const ActivitySchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      index: true,
      required: true,
    },
    type: {
      type: String,
      enum: [
        "conference",
        "workshop",
        "mooc",
        "internship",
        "club",
        "competition",
        "volunteer",
        "project",
        "leadership",
        "certification",
      ],
      required: true,
    },
    title: { 
      type: String, 
      required: true
     },
    org: String,
    startDate: Date,
    endDate: Date,
    description: String,
    status: {
      type: String,
      enum: ["draft", "submitted", "approved", "rejected"],
      default: "submitted",
    },
    tags: [String],
    evidenceUrls: [String],
  },
  { timestamps: true }
);

export default mongoose.model("Activity", ActivitySchema);
