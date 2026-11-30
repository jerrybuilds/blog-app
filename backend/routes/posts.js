const express = require('express');
const mongoose = require('mongoose');
const Post = require('../models/Post');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

const checkId = (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid post id' });
  }
  next();
};

// GET /api/posts?search=react
router.get('/', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.search) {
      const rx = new RegExp(req.query.search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [{ title: rx }, { content: rx }];
    }
    const posts = await Post.find(filter)
      .populate('author', 'name')
      .sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    next(err);
  }
});

router.get('/:id', checkId, async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id).populate('author', 'name');
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.json(post);
  } catch (err) {
    next(err);
  }
});

router.post('/', requireAuth, async (req, res, next) => {
  try {
    const { title, content } = req.body;
    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required' });
    }
    const post = await Post.create({ title, content, author: req.userId });
    await post.populate('author', 'name');
    res.status(201).json(post);
  } catch (err) {
    next(err);
  }
});

router.put('/:id', requireAuth, checkId, async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    if (post.author.toString() !== req.userId) {
      return res.status(403).json({ message: 'You can edit only your own posts' });
    }
    const { title, content } = req.body;
    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required' });
    }
    post.title = title;
    post.content = content;
    await post.save();
    await post.populate('author', 'name');
    res.json(post);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', requireAuth, checkId, async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    if (post.author.toString() !== req.userId) {
      return res.status(403).json({ message: 'You can delete only your own posts' });
    }
    await post.deleteOne();
    res.json({ message: 'Post deleted' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
