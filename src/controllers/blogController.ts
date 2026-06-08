import type { Request, Response } from 'express';
import slugify from 'slugify';
import Blog from '../models/Blog.js';
import type { AuthRequest } from '../middleware/auth.js';

// GET /api/blogs — public, paginated
export const getBlogs = async (req: Request, res: Response): Promise<void> => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 9;
  const tag = req.query.tag as string | undefined;

  const filter: Record<string, unknown> = { published: true };
  if (tag) filter.tags = tag;

  const [blogs, total] = await Promise.all([
    Blog.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .select('title slug excerpt coverImage tags author createdAt'),
    Blog.countDocuments(filter),
  ]);

  res.json({ blogs, total, page });
};

// GET /api/blogs/:slug — public, single post
export const getBlogBySlug = async (req: Request, res: Response): Promise<void> => {
  const { slug } = req.params;
  if (!slug || Array.isArray(slug)) {
    res.status(400).json({ message: 'Invalid slug' });
    return;
  }

  const blog = await Blog.findOne({ slug, published: true });

  if (!blog) {
    res.status(404).json({ message: 'Blog not found' });
    return;
  }

  res.json(blog);
};

// POST /api/blogs — admin only
export const createBlog = async (req: AuthRequest, res: Response): Promise<void> => {
  const { title, body, excerpt, coverImage, tags, published, popular } = req.body as {
    title: string;
    body: string;
    excerpt?: string;
    coverImage?: string;
    tags?: string[];
    published?: boolean;
    popular?: boolean;
  };

  const slug = slugify(title, { lower: true, strict: true });
  const newBlogData: Record<string, unknown> = { title, slug, body };
  if (excerpt !== undefined) newBlogData.excerpt = excerpt;
  if (coverImage !== undefined) newBlogData.coverImage = coverImage;
  if (tags !== undefined) newBlogData.tags = tags;
  newBlogData.published = published ?? false;
  newBlogData.popular = popular ?? false;

  const blog = await Blog.create(newBlogData);
  res.status(201).json(blog);
};

// PUT /api/blogs/:id — admin only
export const updateBlog = async (req: AuthRequest, res: Response): Promise<void> => {
  const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });

  if (!blog) {
    res.status(404).json({ message: 'Not found' });
    return;
  }

  res.json(blog);
};

// GET /api/blogs/tags/counts — public, tag counts
export const getTagsWithCounts = async (req: Request, res: Response): Promise<void> => {
  const tagsWithCounts = await Blog.aggregate([
    { $match: { published: true, tags: { $exists: true, $ne: [] } } },
    { $unwind: '$tags' },
    { $group: { _id: '$tags', count: { $sum: 1 } } },
    { $project: { _id: 0, tag: '$_id', count: 1 } },
    { $sort: { count: -1, tag: 1 } },
  ]);

  res.json({ tags: tagsWithCounts });
};

// DELETE /api/blogs/:id — admin only
export const deleteBlog = async (req: AuthRequest, res: Response): Promise<void> => {
  await Blog.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
};

// PUT /api/blogs/:id/publish — admin toggle
export const togglePublish = async (req: AuthRequest, res: Response): Promise<void> => {
  const blog = await Blog.findById(req.params.id);

  if (!blog) {
    res.status(404).json({ message: 'Not found' });
    return;
  }

  blog.published = !blog.published;
  await blog.save();
  res.json({ published: blog.published });
};

// GET /api/blogs/popular — public, get popular blogs
export const getPopularBlogs = async (req: Request, res: Response): Promise<void> => {
  const limit = Number(req.query.limit) || 6;

  const blogs = await Blog.find({ published: true, popular: true })
    .sort({ createdAt: -1 })
    .limit(limit)
    .select('title slug excerpt coverImage tags author createdAt');

  res.json({ blogs });
};

// PUT /api/blogs/:id/popular — admin toggle popular status
export const togglePopular = async (req: AuthRequest, res: Response): Promise<void> => {
  const blog = await Blog.findById(req.params.id);

  if (!blog) {
    res.status(404).json({ message: 'Not found' });
    return;
  }

  blog.popular = !blog.popular;
  await blog.save();
  res.json({ popular: blog.popular });
};