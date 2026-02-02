export interface PostImage {
  url: string;
  thumbnailURL: string | null;
  alt: string;
  filename: string;
}
export interface Post {
  id?: string;
  title: string;
  image: PostImage;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

// Media type for relation
export interface PostResponse {
  docs: Post[];
  totalDocs: number;
  limit: number;
  totalPages: number;
  page: number;
  pagingCounter: number;
  hasPrevPage: boolean;
  hasNextPage: boolean;
  prevPage: number | null;
  nextPage: number | null;
}
