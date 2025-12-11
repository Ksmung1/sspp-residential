import axiosInstance from "../../api";

export const galleryData = async () => {
  const res = await axiosInstance.get('/api/residential-gallery');
  return res.data.data; 
};
