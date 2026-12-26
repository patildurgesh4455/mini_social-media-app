const express = require('express');
const mongoose = require('mongoose');
const Post = require('../models/Post');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Simple helper to keep image URLs safe (allows http(s) URLs or base64 image data URLs)
function isValidImageValue(value) {
  if (!value) return true;
  return (
    value.startsWith('http://') ||
    value.startsWith('https://') ||
    value.startsWith('data:image/')
  );
}

// GET /api/posts — Public feed with pagination and optional filter
// Query params: ?page=1&limit=10&filter=all|images|mine&userId=...
router.get('/', async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 50);
    const filter = req.query.filter || 'all';
    const userId = req.query.userId || '';

    const query = {};
    if (filter === 'images') {
      query.image = { $ne: '' };
    } else if (filter === 'mine' && mongoose.isValidObjectId(userId)) {
      query.user = userId;
    }

    const total = await Post.countDocuments(query);
    const posts = await Post.find(query)
      .sort({ createdAt: -1 }) // Newest posts first
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({
      posts,
      page,
      limit,
      total,
      hasMore: page * limit < total,
    });
  } catch (error) {
    console.error('Fetch posts error:', error.message);
    res.status(500).json({ message: 'Failed to load feed.' });
  }
});

// POST /api/posts — Create a new post (text, image, or both)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const text = (req.body.text || '').trim();
    const image = (req.body.image || '').trim();

    if (!text && !image) {
      return res.status(400).json({ message: 'Please add text or an image to post.' });
    }

    if (!isValidImageValue(image)) {
      return res.status(400).json({ message: 'Image must be a valid URL or uploaded image file.' });
    }

    const post = await Post.create({
      user: req.user.id,
      username: req.user.username,
      text,
      image,
      likes: [],
      comments: [],
    });

    res.status(201).json(post);
  } catch (error) {
    console.error('Create post error:', error.message);
    res.status(500).json({ message: 'Could not create post.' });
  }
});

// POST /api/posts/:id/like — Toggle like / unlike on a post
router.post('/:id/like', authMiddleware, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid post ID.' });
    }

    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found.' });
    }

    const existingIndex = post.likes.findIndex(
      (like) => like.user.toString() === req.user.id
    );

    if (existingIndex >= 0) {
      // Already liked -> remove like (unlike)
      post.likes.splice(existingIndex, 1);
    } else {
      // Not liked yet -> save user id and username
      post.likes.push({
        user: req.user.id,
        username: req.user.username,
      });
    }

    await post.save();
    res.json(post);
  } catch (error) {
    console.error('Like toggle error:', error.message);
    res.status(500).json({ message: 'Could not update like.' });
  }
});

// POST /api/posts/:id/comment — Add a comment to a post
router.post('/:id/comment', authMiddleware, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid post ID.' });
    }

    const text = (req.body.text || '').trim();
    if (!text) {
      return res.status(400).json({ message: 'Comment cannot be empty.' });
    }

    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found.' });
    }

    // Save commenter user id, username, and text directly in the post document
    post.comments.push({
      user: req.user.id,
      username: req.user.username,
      text,
    });

    await post.save();
    res.status(201).json(post);
  } catch (error) {
    console.error('Comment error:', error.message);
    res.status(500).json({ message: 'Could not add comment.' });
  }
});

// DELETE /api/posts/:id — Delete a post (only allowed for the post owner)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid post ID.' });
    }

    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found.' });
    }

    if (post.user.toString() !== req.user.id) {
      return res.status(403).json({ message: 'You can only delete your own posts.' });
    }

    await post.deleteOne();
    res.json({ message: 'Post deleted.' });
  } catch (error) {
    console.error('Delete post error:', error.message);
    res.status(500).json({ message: 'Could not delete post.' });
  }
});

module.exports = router;
