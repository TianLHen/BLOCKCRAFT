import express from 'express';
import {
  getPosts,
  getPost,
  createPost,
  updatePost,
  deletePost,
  likePost,
  validatePost,
  validateGetPosts,
} from '../controllers/postController';
import {
  createComment,
  deleteComment,
  likeComment,
  getComments,
  validateComment,
} from '../controllers/commentController';
import { authenticateToken, optionalAuth } from '../middleware/auth';

const router = express.Router();

router.get('/', validateGetPosts, optionalAuth, getPosts);
router.get('/:id', optionalAuth, getPost);
router.post('/', authenticateToken, validatePost, createPost);
router.put('/:id', authenticateToken, updatePost);
router.delete('/:id', authenticateToken, deletePost);
router.post('/:id/like', authenticateToken, likePost);

router.get('/:postId/comments', getComments);
router.post('/:postId/comments', authenticateToken, validateComment, createComment);
router.delete('/comments/:id', authenticateToken, deleteComment);
router.post('/comments/:id/like', authenticateToken, likeComment);

export default router;
