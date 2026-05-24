import {
  Link,
} from "react-router-dom";

function RoomCard({ room }) {

  return (

    <div className="card mb-3 shadow-sm">

      <div className="card-body">

        <h5>
          {room.categoryName}
        </h5>

        <p>
          Room Number:
          {" "}
          {room.roomNumber}
        </p>

        <p>
          Bed Type:
          {" "}
          {room.bedType}
        </p>

        <p>
          Capacity:
          {" "}
          {room.capacity}
        </p>

        <p>
          Price:
          {" "}
          ₹{room.pricePerNight}
        </p>

        <p>
          Status:
          {" "}
          {room.roomStatus}
        </p>

        {room.roomStatus ===
          "AVAILABLE" && (

          <Link
            to={`/book/${room.roomId}`}
            className="btn btn-success"
          >
            Book Now
          </Link>

        )}

      </div>

    </div>
  );
}

export default RoomCard;