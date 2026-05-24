import axiosInstance from "../api/axiosConfig";

const getAllHotels = async () => {

  const response =
    await axiosInstance.get(
      "/hotels"
    );

  return response.data;
};

const getHotelById = async (id) => {

  const response =
    await axiosInstance.get(
      `/hotels/${id}`
    );

  return response.data;
};

const searchHotels = async (city) => {

  const response =
    await axiosInstance.get(
      `/hotels/search?city=${city}`
    );

  return response.data;
};

const addHotel = async (hotelData) => {

  const response =
    await axiosInstance.post(
      "/hotels",
      hotelData
    );

  return response.data;
};

const hotelService = {
  getAllHotels,
  getHotelById,
  searchHotels,
  addHotel,
};

export default hotelService;