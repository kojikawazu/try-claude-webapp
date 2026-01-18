export type User = {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  createdAt: string;
};

export type Book = {
  id: string;
  title: string;
  author: string;
  publisher: string;
  publishedDate: string;
  description: string;
  coverImage: string;
  createdAt: string;
  createdBy: string;
};

export type Review = {
  id: string;
  bookId: string;
  userId: string;
  userName: string;
  rating: number;
  content: string;
  createdAt: string;
  updatedAt: string;
};

export type Session = {
  userId: string;
  email: string;
  name: string;
  expiresAt: string;
};
