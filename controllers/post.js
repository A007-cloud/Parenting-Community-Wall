const Post = require("../models/Post");
const { v4: uuidv4 } = require("uuid");
const { StatusCodes } = require("http-status-codes");

const getPosts = async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.status(StatusCodes.OK).json(posts);
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send(error.message);
  }
};

const createPost = async (req, res) => {
  try {
    const { author, message } = req.body;
    if (!author || !message)
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: "author and message required" });

    const newPost = await Post.create({ author, message });
    res.status(StatusCodes.CREATED).json(newPost);
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send(error.message);
  }
};

const getPost = async (req, res) => {
  try {
    const post = await Post.findOne({ _id: req.params.id });
    if (!post)
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Post not found" });
    // res.json(post);
    res.status(StatusCodes.OK).json(post);
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send(error.message);
  }
};

const doLike = async (req, res) => {
  try {
    const post = await Post.findOneAndUpdate(
      { _id: req.params.id },
      { $inc: { likes: 1 } },
      { new: true }
    );
    if (!post)
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Post not found" });
    res.status(StatusCodes.CREATED).json(post);
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send(error.message);
  }
};

const addComment = async (req, res) => {
  try {
    const { author, text } = req.body;
    if (!author || !text)
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: "author and text required" });
    const post = await Post.findOne({ _id: req.params.id });
    if (!post)
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Post not found" });

    post.comments.push({ author, text });
    await post.save();
    res.status(StatusCodes.CREATED).json(post);
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send(error.message);
  }
};

module.exports = {
  getPosts,
  createPost,
  getPost,
  doLike,
  addComment,
};
