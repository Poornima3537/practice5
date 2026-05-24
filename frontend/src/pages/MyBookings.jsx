import {
  useEffect,
  useState,
} from "react";

import {
  toast,
} from "react-toastify";

import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import BookingCard from "../components/BookingCard";

import bookingService from "../services/bookingService";

function MyBookings() {

  const [bookings, setBookings] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    fetchBookings();

  }, []);

  const fetchBookings =
    async () => {

      try {

        setLoading(true);

        const data =
          await bookingService
            .getUserBookings();

        setBookings(data);

      } catch (error) {

        toast.error(
          "Failed to load bookings"
        );

      } finally {

        setLoading(false);
      }
    };

  const handleCancel =
    async (bookingId) => {

      try {

        await bookingService
          .cancelBooking(
            bookingId
          );

        toast.success(
          "Booking Cancelled"
        );

        fetchBookings();

      } catch (error) {

        toast.error(
          "Cancellation Failed"
        );
      }
    };

  if (loading) {
    return <Loader />;
  }

  return (

    <>
      <Navbar />

      <div className="container mt-4">

        <h2 className="mb-4">
          My Bookings
        </h2>

        {
          bookings.length > 0 ? (

            bookings.map(
              (booking) => (

                <BookingCard
                  key={
                    booking.bookingId
                  }
                  booking={booking}
                  onCancel={
                    handleCancel
                  }
                />

              )
            )

          ) : (

            <h4>
              No Bookings Found
            </h4>

          )
        }

      </div>
    </>
  );
}

export default MyBookings;