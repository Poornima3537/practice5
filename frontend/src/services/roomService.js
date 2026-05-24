import axiosInstance from "../api/axiosConfig";

const getRoomsByHotel = async (
  hotelId
) => {

  const response =
    await axiosInstance.get(
      `/rooms/hotel/${hotelId}`
    );

  return response.data;
};

const getAvailableRooms = async (
  hotelId,
  checkIn,
  checkOut
) => {

  const response =
    await axiosInstance.get(
      `/rooms/available/${hotelId}?checkIn=${checkIn}&checkOut=${checkOut}`
    );

  return response.data;
};

const addRoom = async (roomData) => {

  const response =
    await axiosInstance.post(
      "/rooms",
      roomData
    );

  return response.data;
};

const roomService = {
  getRoomsByHotel,
  getAvailableRooms,
  addRoom,
};

export default roomService;