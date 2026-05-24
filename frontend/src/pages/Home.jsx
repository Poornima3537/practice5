import {
  useEffect,
  useState,
} from "react";

import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import HotelCard from "../components/HotelCard";

import hotelService from "../services/hotelService";

import {
  toast,
} from "react-toastify";

function Home() {

  const [hotels, setHotels] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [city, setCity] =
    useState("");

  useEffect(() => {

    fetchHotels();

  }, []);

  const fetchHotels = async () => {

    try {

      setLoading(true);

      const data =
        await hotelService
          .getAllHotels();

      setHotels(data);

    } catch (error) {

      toast.error(
        "Failed to load hotels"
      );

    } finally {

      setLoading(false);
    }
  };

  const handleSearch =
    async (e) => {

      e.preventDefault();

      if (!city.trim()) {

        fetchHotels();
        return;
      }

      try {

        setLoading(true);

        const data =
          await hotelService
            .searchHotels(city);

        setHotels(data);

      } catch (error) {

        toast.error(
          "Search failed"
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

        <h2 className="mb-4">
          Explore Hotels
        </h2>

        <form
          onSubmit={handleSearch}
          className="row mb-4"
        >

          <div className="col-md-10">

            <input
              type="text"
              className="form-control"
              placeholder="Search by city"
              value={city}
              onChange={(e) =>
                setCity(
                  e.target.value
                )
              }
            />

          </div>

          <div className="col-md-2">

            <button
              className="btn btn-primary w-100"
            >
              Search
            </button>

          </div>

        </form>

        <div className="row">

          {hotels.length > 0 ? (

            hotels.map((hotel) => (

              <HotelCard
                key={hotel.hotelId}
                hotel={hotel}
              />

            ))

          ) : (

            <h4>
              No Hotels Found
            </h4>

          )}

        </div>

      </div>
    </>
  );
}

export default Home;