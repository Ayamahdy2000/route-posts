import api from "./api.services";
export const getCommentsByPostId = async (postId: string, page: number) => {
  const response = await api.get(
    `/posts/${postId}/comments?limit=10&page=${page}`,
  );
  return response.data;
};
export const createComment = async (postId: string, content: FormData) => {
  const response = await api.post(`/posts/${postId}/comments`, content);
  return response.data;
};

export const deleteComment = async (postId: string, commentId: string) => {
  const response = await api.delete(`/posts/${postId}/comments/${commentId}`);
  return response.data;
};

export const updateComment = async (
  postId: string,
  commentId: string,
  content: FormData,
) => {
  const response = await api.put(`/posts/${postId}/comments/${commentId}`, content);
  return response.data;
};
