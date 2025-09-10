# Blog Analytics Backend (Node.js + Express + MongoDB)

Implements the backend required by the "MERN Stack Developer Evaluation Task – Mini Analytics Dashboard".
Core features:
- Create posts
- Add comments
- Get posts with comment counts (with pagination, search, filter by author)
- Analytics: top authors, most commented posts, posts per day (last 7 days)
- Bonus: JWT-based auth for protected routes
- Clean folder structure with controllers, models, routes, middlewares, utils

## Quick Start

1) Copy `.env.example` to `.env` and set values.
2) Install deps: `npm install`
3) Start dev: `npm run dev` (requires nodemon) or `npm start`

### API Overview

Auth:
- POST /api/auth/register { name, email, password }
- POST /api/auth/login { email, password }

Posts:
- POST /api/posts (protected) { title, content, author }
- GET /api/posts?search=...&author=...&page=1&limit=10
- POST /api/posts/:postId/comments (protected) { commenter, text }

Analytics:
- GET /api/analytics/top-authors
- GET /api/analytics/most-commented
- GET /api/analytics/posts-per-day

## Notes
- MongoDB full-text index is built on `title` via `index: 'text'` for search.
- For real-world auth, you may store users and attach user id to posts/comments.
