import api from "./api.services";
export const getSuggestedUsers = async () => {
  const response = await api.get(
    `/users/suggestions?limit=10`,
  );
  return response.data;
};