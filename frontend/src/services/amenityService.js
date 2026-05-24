import axiosInstance from "../api/axiosConfig";

const getAllAmenities =
  async () => {

    const response =
      await axiosInstance.get(
        "/amenities"
      );

    return response.data;
  };

const addAmenity = async (
  amenityData
) => {

  const response =
    await axiosInstance.post(
      "/amenities",
      amenityData
    );

  return response.data;
};

const amenityService = {
  getAllAmenities,
  addAmenity,
};

export default amenityService;