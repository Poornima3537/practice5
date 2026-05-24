import axiosInstance from "../api/axiosConfig";

const createBooking = async (
  bookingData
) => {

  const response =
    await axiosInstance.post(
      "/bookings",
      bookingData
    );

  return response.data;
};

const getUserBookings =
  async () => {

    const response =
      await axiosInstance.get(
        "/bookings/my-bookings"
      );

    return response.data;
  };

const cancelBooking = async (
  bookingId
) => {

  const response =
    await axiosInstance.put(
      `/bookings/cancel/${bookingId}`
    );

  return response.data;
};

const bookingService = {
  createBooking,
  getUserBookings,
  cancelBooking,
};

export default bookingService;