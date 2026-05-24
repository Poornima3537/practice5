function BookingCard({
  booking,
  onCancel,
}) {

  return (

    <div className="card mb-3 shadow-sm">

      <div className="card-body">

        <h5>
          Booking #{booking.bookingId}
        </h5>

        <p>
          Hotel:
          {" "}
          {booking.hotelName}
        </p>

        <p>
          Room:
          {" "}
          {booking.roomNumber}
        </p>

        <p>
          Check In:
          {" "}
          {booking.checkInDate}
        </p>

        <p>
          Check Out:
          {" "}
          {booking.checkOutDate}
        </p>

        <p>
          Amount:
          {" "}
          ₹{booking.totalAmount}
        </p>

        <p>
          Status:
          {" "}
          {booking.bookingStatus}
        </p>

        {booking.bookingStatus !==
          "CANCELLED" && (

          <button
            className="btn btn-danger"
            onClick={() =>
              onCancel(
                booking.bookingId
              )
            }
          >
            Cancel Booking
          </button>

        )}

      </div>

    </div>
  );
}

export default BookingCard;