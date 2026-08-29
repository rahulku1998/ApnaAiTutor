import mongoose from "mongoose";

const chapterSchema = new mongoose.Schema(
  {
    DocumentId:{
      type:mongoose.Schema.Types.ObjectId,
      ref:"Document",
      required: true
    },
    chapterNumber: {
      type: Number,
      required: true,
    },

    chapterTitle: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const Chapter = mongoose.model("Chapter", chapterSchema);

export default Chapter;