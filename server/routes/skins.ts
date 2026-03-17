import express from 'express';
import {
  getSkins,
  getSkin,
  uploadSkin,
  updateSkin,
  deleteSkin,
  likeSkin,
  downloadSkin,
  validateSkin,
  validateGetSkins,
} from '../controllers/skinController';
import { authenticateToken, optionalAuth } from '../middleware/auth';
import { skinUpload } from '../middleware/upload';

const router = express.Router();

router.get('/', validateGetSkins, optionalAuth, getSkins);
router.get('/:id', optionalAuth, getSkin);
router.post('/upload', authenticateToken, skinUpload.single('skin'), validateSkin, uploadSkin);
router.put('/:id', authenticateToken, updateSkin);
router.delete('/:id', authenticateToken, deleteSkin);
router.post('/:id/like', authenticateToken, likeSkin);
router.post('/:id/download', downloadSkin);

export default router;
