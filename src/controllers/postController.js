import Post from '../models/Post.js';
import Comment from '../models/Comment.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import mongoose from 'mongoose';

// Create a new blog post
export const createPost = asyncHandler(async (req, res) => {
  const { title, content, author } = req.body;
  const post = await Post.create({ title, content, author });
  res.status(201).json(new ApiResponse(201, post, 'Post created'));
});

// Add a comment to a post
export const addComment = asyncHandler(async (req, res) => {
  const { postId } = req.params;
  const { commenter, text } = req.body;

  const post = await Post.findById(postId);
  if (!post) throw new ApiError(404, 'Post not found');

  const commentData = {
    post: post._id,
    commenter,
    text
  };

  // if logged-in user, attach their id too
  if (req.user) {
    commentData.commenterId = req.user._id;
  }

  const comment = await Comment.create(commentData);

  res.status(201).json(new ApiResponse(201, comment, 'Comment added'));
});


export const getPosts = asyncHandler(async (req, res) => {
  const page = req.query.page ? parseInt(req.query.page) : 1;
  const limit = req.query.limit ? parseInt(req.query.limit) : 10;
  const skip = (page - 1) * limit;
   const { author, search } = req.query;

  const match = {};
  if (author) match.author = author;
  if (search) {
    match.$text = { $search: search };
  }

  const pipeline = [
    { $match: match },
    {
      $lookup: {
        from: 'comments',
        localField: '_id',
        foreignField: 'post',
        as: 'comments'
      }
    },
    {
      $addFields: { commentCount: { $size: '$comments' } }
    },
    {
      $project: { comments: 0 }
    },
    { $sort: { createdAt: -1 } },
    { $skip: skip },
    { $limit: limit }
  ];

  const countPipeline = [{ $match: match }, { $count: 'total' }];
  const [posts, totalArr] = await Promise.all([
    Post.aggregate(pipeline),
    Post.aggregate(countPipeline)
  ]); 

  const total = totalArr.length ? totalArr[0].total : 0;
  res.json(new ApiResponse(200, { posts, page, limit, total, pages: Math.ceil(total / limit) }));
});
// Get all comments for a post
export const getComments = asyncHandler(async (req, res) => {
  const { postId } = req.params;
  const page = req.query.page ? parseInt(req.query.page) : 1;
  const limit = req.query.limit ? parseInt(req.query.limit) : 10;
  const skip = (page - 1) * limit;
console.log("postid:: ",postId);
  // Check if post exists
  const post = await Post.findById(postId);
  if (!post) throw new ApiError(404, 'Post not found');

  // Fetch comments with pagination
  const [comments, total] = await Promise.all([
    Comment.find({ post: postId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Comment.countDocuments({ post: postId })
  ]);

  res.json(
    new ApiResponse(200, {
      comments,
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    }, 'Comments fetched')
  );
});