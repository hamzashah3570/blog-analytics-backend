import Post from '../models/Post.js';
import Comment from '../models/Comment.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import mongoose from 'mongoose';

// 1. Authors ranked by number of posts
export const topAuthors = asyncHandler(async (_req, res) => {
  const data = await Post.aggregate([
    { $group: { _id: '$author', postCount: { $sum: 1 } } },
    { $sort: { postCount: -1, _id: 1 } }
  ]);
  res.json(new ApiResponse(200, data));
});

// 2. Top 5 most commented posts
export const mostCommented = asyncHandler(async (_req, res) => {
  const data = await Comment.aggregate([
    { $group: { _id: '$post', commentCount: { $sum: 1 } } },
    { $sort: { commentCount: -1 } },
    { $limit: 5 },
    {
      $lookup: {
        from: 'posts',
        localField: '_id',
        foreignField: '_id',
        as: 'post'
      }
    },
    { $unwind: '$post' },
    {
      $project: {
        _id: 0,
        postId: '$post._id',
        title: '$post.title',
        author: '$post.author',
        commentCount: 1
      }
    }
  ]);
  res.json(new ApiResponse(200, data));
});

// 3. Number of posts created per day for the last 7 days
export const postsPerDay = asyncHandler(async (_req, res) => {
  const now = new Date();
  const sevenDaysAgo = new Date(now);
  sevenDaysAgo.setDate(now.getDate() - 6); // include today

  const data = await Post.aggregate([
    { $match: { createdAt: { $gte: new Date(sevenDaysAgo.setHours(0,0,0,0)) } } },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
        count: { $sum: 1 }
      }
    },
    { $sort: { _id: 1 } }
  ]);

  res.json(new ApiResponse(200, data));
});
