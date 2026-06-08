import { Router } from 'express';
import { protect } from '../middleware/auth.js';
import {
  getBlogs,
  getBlogBySlug,
  getPopularBlogs,
  getTagsWithCounts,
  createBlog,
  updateBlog,
  deleteBlog,
  togglePublish,
  togglePopular,
} from '../controllers/blogController.js';

const router = Router();

// Public
router.get('/', getBlogs);
router.get('/popular', getPopularBlogs);
router.get('/tags/counts', getTagsWithCounts);
router.get('/:slug', getBlogBySlug);

// Admin only
router.post('/', protect, createBlog);
router.put('/:id', protect, updateBlog);
router.delete('/:id', protect, deleteBlog);
router.put('/:id/publish', protect, togglePublish);
router.put('/:id/popular', protect, togglePopular);

export default router;