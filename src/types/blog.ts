export interface IBlog {
  _id: string;
  title: string;
  slug: string;
  body: string;
  excerpt: string;
  coverImage?: string;
  tags: string[];
  author: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface BlogsResponse {
  blogs: IBlog[];
  total: number;
  page: number;
}

// Extends Express Request to carry the decoded JWT user
export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
  };
}