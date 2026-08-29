import mongoose from "mongoose";

const sectionSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      required: true
    },

    number: {
      type: String,
      default: null
    },

    title: {
      type: String,
      required: true
    },

    heading: {
      type: String,
      required: true
    },

    content: {
      type: String,
      required: true
    }
  },
  {
    _id: false
  }
);


const documentSchema = new mongoose.Schema(
  {
    fileName: {
      type: String,
      required: true
    },

    filePath: {
      type: String,
      required: true
    },

    sections: {
      type: [sectionSchema],
      default: []
    }
  },
  {


    
    timestamps: true
  }
);


const Document = mongoose.model("Document", documentSchema);

export default Document;