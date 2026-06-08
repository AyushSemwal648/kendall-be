import { type Response } from 'express';
import type { AuthRequest } from '../middleware/auth.js';
import cloudinary from '../config/cloudinary.js';

// Upload a single image — returns the Cloudinary URL
export const uploadImage = async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.file) {
    res.status(400).json({ message: 'No file uploaded' });
    return;
  }

  res.status(201).json({
    url: req.file.path,        // full Cloudinary URL — store this in blog.coverImage
    publicId: req.file.filename,    // store this too if you want to delete later
  });
};

// Delete an image from Cloudinary by publicId
export const deleteImage = async (req: AuthRequest, res: Response): Promise<void> => {
  const { publicId } = req.params;
  if (!publicId || Array.isArray(publicId)) {
    res.status(400).json({ message: 'publicId is required and must be a string' });
    return;
  }

  await cloudinary.uploader.destroy(publicId);
  res.json({ message: 'Image deleted' });
};