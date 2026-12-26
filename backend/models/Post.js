const mongoose = require('mongoose');
// Likes and comments are embedded inside each post document
// so the entire database uses ONLY TWO collections: "users" and "posts".
const likeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    username: {
      type: String,
      required: true,
    },
  },
  { _id: false }
);

const commentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    username: {
      type: String,
      required: true,
    },
    text: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: true }
);

// Collection 2: posts
const postSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    username: {
      type: String,
      required: true,
    },
    // Both text and image are optional individually; at least one is required in the route.
    text: {
      type: String,
      default: '',
      trim: true,
      maxlength: 1000,
    },
    image: {
      type: String,
      default: '', // Can be an image URL or a compressed base64 data URL
    },
    likes: {
      type: [likeSchema],
      default: [],
    },
    comments: {
      type: [commentSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

// Index makes newest-first feed queries fast
postSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Post', postSchema);
