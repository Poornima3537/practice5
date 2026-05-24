import {
  useState,
} from "react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  toast,
} from "react-toastify";

import Navbar from "../components/Navbar";

import bookingService from "../services/bookingService";

function BookingPage() {

  const { roomId } =
    useParams();

  const navigate =
    useNavigate();

  const [formData, setFormData] =
    useState({
      checkInDate: "",
      checkOutDate: "",
      numberOfGuests: 1,
    });

  const [loading, setLoading] =
    useState(false);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        setLoading(true);

        const bookingData = {
          roomId: roomId,
          ...formData,
        };

        await bookingService
          .createBooking(
            bookingData
          );

        toast.success(
          "Booking Successful"
        );

        navigate("/my-bookings");

      } catch (error) {

        toast.error(
          error.response?.data?.message
          || "Booking Failed"
        );

      } finally {

        setLoading(false);
      }
    };

  return (

    <>
      <Navbar />

      <div className="container mt-5">

        <div className="row justify-content-center">

          <div className="col-md-6">

            <div className="card shadow p-4">

              <h2 className="text-center mb-4">
                Book Room
              </h2>

              <form
                onSubmit={handleSubmit}
              >

                <div className="mb-3">

                  <label className="form-label">
                    Check In Date
                  </label>

                  <input
                    type="date"
                    name="checkInDate"
                    className="form-control"
                    value={
                      formData.checkInDate
                    }
                    onChange={
                      handleChange
                    }
                    required
                  />

                </div>

                <div className="mb-3">

                  <label className="form-label">
                    Check Out Date
                  </label>

                  <input
                    type="date"
                    name="checkOutDate"
                    className="form-control"
                    value={
                      formData.checkOutDate
                    }
                    onChange={
                      handleChange
                    }
                    required
                  />

                </div>

                <div className="mb-3">

                  <label className="form-label">
                    Number Of Guests
                  </label>

                  <input
                    type="number"
                    name="numberOfGuests"
                    className="form-control"
                    value={
                      formData.numberOfGuests
                    }
                    onChange={
                      handleChange
                    }
                    min="1"
                    required
                  />

                </div>

                <button
                  type="submit"
                  className="btn btn-success w-100"
                  disabled={loading}
                >
                  {
                    loading
                    ? "Booking..."
                    : "Confirm Booking"
                  }
                </button>

              </form>

            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default BookingPage;