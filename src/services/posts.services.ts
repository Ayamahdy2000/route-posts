import api from "./api.services";
import type { PostPrivacy } from "../types/posts.types";

export const getPosts = async (only: String, page: number) => {
  const response = await api.get(
    `/posts/feed?only=${only}&limit=2&page=${page}`,
  );
  return response.data;
};
export const getAllPosts = async (page: number) => {
  const response = await api.get(`/posts?&limit=2&page=${page}`);
  return response.data;
};
export const getPostById = async (postId: string) => {
  const response = await api.get(`/posts/${postId}`);
  return response.data;
};
export const getLikesByPostId = async (postId: string, page: number) => {
  const response = await api.get(
    `/posts/${postId}/likes?limit=10&page=${page}`,
  );
  return response.data;
};
export const toggleLike = async (postId: string) => {
  const response = await api.put(`/posts/${postId}/like`);
  return response.data;
};

export const sharePost = async (postId: string, body: string) => {
  const response = await api.post(`/posts/${postId}/share`, { body });
  return response.data;
};

export const toggleSavePost = async (postId: string) => {
  const response = await api.put(`/posts/${postId}/bookmark`);
  return response.data;
};
export const deletePost = async (postId: string) => {
  const response = await api.delete(`/posts/${postId}`);
  return response.data;
};

export const createPost = async (formData: FormData) => {
  const response = await api.post(`/posts`, formData);
  return response.data;
};
export const updatePost = async (postId: string, formData: FormData) => {
  const response = await api.put(`/posts/${postId}`, formData);
  return response.data;
};
