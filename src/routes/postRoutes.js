import { Router } from 'express';
import { createPost, addComment, getComments, getPosts } from '../controllers/postController.js';
import { protect } from '../middlewares/auth.js';

const router = Router();

router.get('/', getPosts);

router.post('/', protect, createPost);

router.post('/:postId/comments', protect, addComment);

router.get('/:postId/comments', getComments);

export default router;
