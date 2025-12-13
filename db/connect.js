const mongoose = require("mongoose");
// const url = "mongodb://localhost:27017/communityWall";
const connectDB = (url) => {
  return mongoose.connect(url);
};

module.exports = connectDB;
