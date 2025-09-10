import { Router } from 'express';
import { protect } from '../middlewares/auth.js';
import { topAuthors, mostCommented, postsPerDay } from '../controllers/analyticsController.js';

const router = Router();

// You can protect analytics if desired; leaving them unprotected for demo, or toggle protect
router.get('/top-authors', topAuthors);
router.get('/most-commented', mostCommented);
router.get('/posts-per-day', postsPerDay);

export default router;
