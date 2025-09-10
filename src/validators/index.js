import { body, param, query } from 'express-validator';

export const validateCreatePost = [
  body('title').isString().trim().notEmpty().withMessage('Title is required'),
  body('content').isString().trim().notEmpty().withMessage('Content is required'),
  body('author').isString().trim().notEmpty().withMessage('Author is required'),
];

export const validateAddComment = [
  param('postId').isMongoId().withMessage('Valid postId is required'),
  body('commenter').isString().trim().notEmpty().withMessage('Commenter is required'),
  body('text').isString().trim().notEmpty().withMessage('Comment text is required'),
];

export const validatePagination = [
  query('page').optional().isInt({ min: 1 }).toInt(),
  query('limit').optional().isInt({ min: 1, max: 100 }).toInt(),
  query('author').optional().isString().trim(),
  query('search').optional().isString().trim()
];
