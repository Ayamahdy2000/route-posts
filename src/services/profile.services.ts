import api from "./api.services";
export const search = async (searchValue: string) => {
  const response = await api.get(`/users/search?q=${searchValue}&limit=10`);
  return response.data;
};
export const GetProfile = async () => {
  const response = await api.get(`/users/profile-data`);
  return response.data;
};

export const updateImage = async (file: File) => {
  const formData = new FormData();
  formData.append("photo", file);
  const response = await api.put("/users/upload-photo", formData);
  return response.data;
};
