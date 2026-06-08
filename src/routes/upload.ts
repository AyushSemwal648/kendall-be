import { Router } from 'express';
import { protect } from '../middleware/auth.js';
import { uploadImage, deleteImage } from '../controllers/uploadController.js';
import { uploadBlogImage, uploadProductImage } from '../middleware/upload.js';

const router = Router();

// POST /api/upload/blog-image   — admin only, single image
router.post('/blog-image',    protect, uploadBlogImage.single('image'),    uploadImage);

// POST /api/upload/product-image
router.post('/product-image', protect, uploadProductImage.single('image'), uploadImage);

// DELETE /api/upload/:publicId  — admin only
router.delete('/:publicId',   protect, deleteImage);

export default router;