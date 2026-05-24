import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import {
  toast,
} from "react-toastify";

import Navbar from "../components/Navbar";

import hotelService from "../services/hotelService";
import roomService from "../services/roomService";

function AddRoom() {

  const navigate =
    useNavigate();

  const [hotels, setHotels] =
    useState([]);

  const [formData, setFormData] =
    useState({
      hotelId: "",
      categoryName: "",
      pricePerNight: "",
      capacity: "",
      bedType: "",
      totalRooms: "",
      roomNumber: "",
      floorNumber: "",
      roomStatus: "AVAILABLE",
    });

  const [loading, setLoading] =
    useState(false);

  useEffect(() => {

    fetchHotels();

  }, []);

  const fetchHotels =
    async () => {

      try {

        const data =
          await hotelService
            .getAllHotels();

        setHotels(data);

      } catch (error) {

        toast.error(
          "Failed to load hotels"
        );
      }
    };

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

        await roomService
          .addRoom(formData);

        toast.success(
          "Room Added Successfully"
        );

        navigate("/admin");

      } catch (error) {

        toast.error(
          error.response?.data?.message
          || "Failed to add room"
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

          <div className="col-md-7">

            <div className="card shadow p-4">

              <h2 className="text-center mb-4">
                Add Room
              </h2>

              <form
                onSubmit={handleSubmit}
              >

                <div className="mb-3">

                  <label className="form-label">
                    Select Hotel
                  </label>

                  <select
                    name="hotelId"
                    className="form-select"
                    value={formData.hotelId}
                    onChange={handleChange}
                    required
                  >

                    <option value="">
                      Choose Hotel
                    </option>

                    {
                      hotels.map(
                        (hotel) => (

                          <option
                            key={
                              hotel.hotelId
                            }
                            value={
                              hotel.hotelId
                            }
                          >
                            {
                              hotel.hotelName
                            }
                          </option>

                        )
                      )
                    }

                  </select>

                </div>

                <div className="mb-3">

                  <label className="form-label">
                    Category Name
                  </label>

                  <input
                    type="text"
                    name="categoryName"
                    className="form-control"
                    value={
                      formData.categoryName
                    }
                    onChange={
                      handleChange
                    }
                    required
                  />

                </div>

                <div className="row">

                  <div className="col-md-6 mb-3">

                    <label className="form-label">
                      Price Per Night
                    </label>

                    <input
                      type="number"
                      name="pricePerNight"
                      className="form-control"
                      value={
                        formData.pricePerNight
                      }
                      onChange={
                        handleChange
                      }
                      required
                    />

                  </div>

                  <div className="col-md-6 mb-3">

                    <label className="form-label">
                      Capacity
                    </label>

                    <input
                      type="number"
                      name="capacity"
                      className="form-control"
                      value={
                        formData.capacity
                      }
                      onChange={
                        handleChange
                      }
                      required
                    />

                  </div>

                </div>

                <div className="row">

                  <div className="col-md-6 mb-3">

                    <label className="form-label">
                      Bed Type
                    </label>

                    <input
                      type="text"
                      name="bedType"
                      className="form-control"
                      value={
                        formData.bedType
                      }
                      onChange={
                        handleChange
                      }
                      required
                    />

                  </div>

                  <div className="col-md-6 mb-3">

                    <label className="form-label">
                      Total Rooms
                    </label>

                    <input
                      type="number"
                      name="totalRooms"
                      className="form-control"
                      value={
                        formData.totalRooms
                      }
                      onChange={
                        handleChange
                      }
                      required
                    />

                  </div>

                </div>

                <div className="row">

                  <div className="col-md-6 mb-3">

                    <label className="form-label">
                      Room Number
                    </label>

                    <input
                      type="text"
                      name="roomNumber"
                      className="form-control"
                      value={
                        formData.roomNumber
                      }
                      onChange={
                        handleChange
                      }
                      required
                    />

                  </div>

                  <div className="col-md-6 mb-3">

                    <label className="form-label">
                      Floor Number
                    </label>

                    <input
                      type="number"
                      name="floorNumber"
                      className="form-control"
                      value={
                        formData.floorNumber
                      }
                      onChange={
                        handleChange
                      }
                      required
                    />

                  </div>

                </div>

                <div className="mb-3">

                  <label className="form-label">
                    Room Status
                  </label>

                  <select
                    name="roomStatus"
                    className="form-select"
                    value={
                      formData.roomStatus
                    }
                    onChange={
                      handleChange
                    }
                  >

                    <option value="AVAILABLE">
                      AVAILABLE
                    </option>

                    <option value="BOOKED">
                      BOOKED
                    </option>

                    <option value="MAINTENANCE">
                      MAINTENANCE
                    </option>

                  </select>

                </div>

                <button
                  type="submit"
                  className="btn btn-success w-100"
                  disabled={loading}
                >
                  {
                    loading
                    ? "Adding..."
                    : "Add Room"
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

export default AddRoom;