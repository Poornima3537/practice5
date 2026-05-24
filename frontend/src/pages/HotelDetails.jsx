import {
  useEffect,
  useState,
} from "react";

import {
  useParams,
} from "react-router-dom";

import {
  toast,
} from "react-toastify";

import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import RoomCard from "../components/RoomCard";

import hotelService from "../services/hotelService";
import roomService from "../services/roomService";

function HotelDetails() {

  const { id } = useParams();

  const [hotel, setHotel] =
    useState(null);

  const [rooms, setRooms] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    fetchHotelDetails();

  }, [id]);

  const fetchHotelDetails =
    async () => {

      try {

        setLoading(true);

        const hotelData =
          await hotelService
            .getHotelById(id);

        const roomData =
          await roomService
            .getRoomsByHotel(id);

        setHotel(hotelData);

        setRooms(roomData);

      } catch (error) {

        toast.error(
          "Failed to load hotel details"
        );

      } finally {

        setLoading(false);
      }
    };

  if (loading) {
    return <Loader />;
  }

  return (

    <>
      <Navbar />

      <div className="container mt-4">

        {hotel && (

          <div className="card shadow p-4 mb-4">

            <h2>
              {hotel.hotelName}
            </h2>

            <p>
              {hotel.address},
              {" "}
              {hotel.city},
              {" "}
              {hotel.state}
            </p>

            <p>
              ⭐ {hotel.rating}
            </p>

            <p>
              {hotel.description}
            </p>

            <p>
              Contact:
              {" "}
              {hotel.contactNumber}
            </p>

            <h5 className="mt-3">
              Amenities
            </h5>

            <div>

              {hotel.amenities &&
                hotel.amenities.map(
                  (amenity, index) => (

                    <span
                      key={index}
                      className="badge bg-primary me-2 mb-2"
                    >
                      {amenity}
                    </span>

                  )
                )}

            </div>

          </div>

        )}

        <h3 className="mb-3">
          Available Rooms
        </h3>

        {
          rooms.length > 0 ? (

            rooms.map((room) => (

              <RoomCard
                key={room.roomId}
                room={room}
              />

            ))

          ) : (

            <h5>
              No Rooms Available
            </h5>

          )
        }

      </div>
    </>
  );
}

export default HotelDetails;