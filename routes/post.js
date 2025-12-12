const express = require("express");
const router = express.Router();
const postController = require("../controllers/post");

// Get all posts
router.get("/", postController.getPosts);

// Get single post by id
router.get("/:id", postController.getPost);

// Create a new post
router.post("/", postController.createPost);

// Do like
router.post("/:id/like", postController.doLike);

// Add Comment
router.post("/:id/comments", postController.addComment);

module.exports = router;
