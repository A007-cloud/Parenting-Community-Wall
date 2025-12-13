const express = require("express");
const connectDB = require("./db/connect");
require("dotenv").config();
const postsRouter = require("./routes/post");

const app = express();
app.use(express.json());

app.use("/api/posts", postsRouter);

const PORT = process.env.PORT || 3000;
// const MONGO_URL = process.env.MONGO_URL;
const MONGO_URL = "mongodb://localhost:27017/communityWall";

const start = async () => {
  try {
    await connectDB(MONGO_URL);
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.log("error =>", error);
  }
};
start();
