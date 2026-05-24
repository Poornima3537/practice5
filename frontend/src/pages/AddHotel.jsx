import {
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

function AddHotel() {

  const navigate =
    useNavigate();

  const [formData, setFormData] =
    useState({
      hotelName: "",
      address: "",
      city: "",
      state: "",
      country: "",
      rating: "",
      contactNumber: "",
      description: "",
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

        await hotelService
          .addHotel(formData);

        toast.success(
          "Hotel Added Successfully"
        );

        navigate("/admin");

      } catch (error) {

        toast.error(
          error.response?.data?.message
          || "Failed to add hotel"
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
                Add Hotel
              </h2>

              <form
                onSubmit={handleSubmit}
              >

                <div className="mb-3">
                  <label className="form-label">
                    Hotel Name
                  </label>

                  <input
                    type="text"
                    name="hotelName"
                    className="form-control"
                    value={formData.hotelName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Address
                  </label>

                  <input
                    type="text"
                    name="address"
                    className="form-control"
                    value={formData.address}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="row">

                  <div className="col-md-6 mb-3">

                    <label className="form-label">
                      City
                    </label>

                    <input
                      type="text"
                      name="city"
                      className="form-control"
                      value={formData.city}
                      onChange={handleChange}
                      required
                    />

                  </div>

                  <div className="col-md-6 mb-3">

                    <label className="form-label">
                      State
                    </label>

                    <input
                      type="text"
                      name="state"
                      className="form-control"
                      value={formData.state}
                      onChange={handleChange}
                    />

                  </div>

                </div>

                <div className="mb-3">

                  <label className="form-label">
                    Country
                  </label>

                  <input
                    type="text"
                    name="country"
                    className="form-control"
                    value={formData.country}
                    onChange={handleChange}
                  />

                </div>

                <div className="mb-3">

                  <label className="form-label">
                    Rating
                  </label>

                  <input
                    type="number"
                    step="0.1"
                    name="rating"
                    className="form-control"
                    value={formData.rating}
                    onChange={handleChange}
                  />

                </div>

                <div className="mb-3">

                  <label className="form-label">
                    Contact Number
                  </label>

                  <input
                    type="text"
                    name="contactNumber"
                    className="form-control"
                    value={formData.contactNumber}
                    onChange={handleChange}
                  />

                </div>

                <div className="mb-3">

                  <label className="form-label">
                    Description
                  </label>

                  <textarea
                    name="description"
                    className="form-control"
                    rows="4"
                    value={formData.description}
                    onChange={handleChange}
                  />

                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100"
                  disabled={loading}
                >
                  {
                    loading
                    ? "Adding..."
                    : "Add Hotel"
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

export default AddHotel;