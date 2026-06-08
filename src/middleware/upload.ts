import multer from 'multer';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import cloudinary from '../config/cloudinary.js';

const blogImageStorage = new CloudinaryStorage({
  cloudinary,
  params: async (_req, file) => ({
    folder:         'blog-images',
    allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
    transformation: [{ width: 1200, crop: 'limit' }],  // auto resize, never bigger than 1200px
    public_id:      `${Date.now()}-${file.originalname.split('.')[0]}`,
  }),
});

const productImageStorage = new CloudinaryStorage({
  cloudinary,
  params: async (_req, file) => ({
    folder:          'product-images',
    allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
    transformation:  [{ width: 800, crop: 'limit' }],
    public_id:       `${Date.now()}-${file.originalname.split('.')[0]}`,
  }),
});

// File size + type validation
const fileFilter = (
  _req: Express.Request,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback
) => {
  const allowed = ['image/jpeg', 'image/png', 'image/webp'];
  if (allowed.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Only JPG, PNG, and WebP images are allowed'));
  }
};

export const uploadBlogImage    = multer({ storage: blogImageStorage,    fileFilter, limits: { fileSize: 5 * 1024 * 1024 } }); // 5MB
export const uploadProductImage = multer({ storage: productImageStorage, fileFilter, limits: { fileSize: 5 * 1024 * 1024 } });