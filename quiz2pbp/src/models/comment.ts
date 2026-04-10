export interface Comment {
  id: string;
  postId: string;
  userName: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}
