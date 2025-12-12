const mongoose = require("mongoose");
const { v4: uuidv4 } = require("uuid");

const CommentSchema = new mongoose.Schema(
  {
    author: { type: String, required: true },
    text: { type: String, required: true },
  },
  { _id: false }
);

const PostSchema = new mongoose.Schema({
  _id: {
    type: mongoose.Schema.Types.UUID,
    default: uuidv4,
  },
  author: { type: String, required: true },
  message: { type: String, required: true },
  likes: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
  comments: { type: [CommentSchema], default: [] },
});

module.exports = mongoose.model("Post", PostSchema);
