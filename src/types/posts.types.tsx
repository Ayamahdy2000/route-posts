export type PostUser = {
  _id: string;
  name: string;
  username: string;
  photo: string;
};

export type PostPrivacy = "public" | "following" | "only_me";

export type PostComment = {
  _id: string;
  content: string;
  commentCreator: PostUser;
  post: string;
  parentComment: string | null;
  likes: string[];
  createdAt: string;
  image?: string | null;
};

export type SharedPost = {
  _id: string;
  body: string;
  image: string | null;
  privacy: PostPrivacy;
  user: PostUser;
  sharedPost: SharedPost | null;
  likes: string[];
  createdAt: string;
  commentsCount: number;
  topComment: PostComment | null;
  sharesCount: number;
  likesCount: number;
  isShare: boolean;
  id: string;
};

export type Post = {
  _id: string;
  body: string;
  image?: string | null;
  privacy: PostPrivacy;
  user: PostUser;
  sharedPost: SharedPost | null;
  likes: string[];
  createdAt: string;
  commentsCount: number;
  topComment: PostComment | null;
  sharesCount: number;
  likesCount: number;
  isShare: boolean;
  id: string;
  bookmarked: boolean;
};

export type PostLikes = {
  _id: string;
  name: string;
  username: string;
  photo: string;
  followersCount: number;
  followingCount: number;
  bookmarksCount: number;
  id: string;
};
