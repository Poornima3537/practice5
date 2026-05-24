import {
  Link,
} from "react-router-dom";

import Navbar from "../components/Navbar";

function AdminDashboard() {

  return (

    <>
      <Navbar />

      <div className="container mt-5">

        <h2 className="mb-4">
          Admin Dashboard
        </h2>

        <div className="row">

          <div className="col-md-4 mb-4">

            <div className="card shadow p-4 text-center">

              <h4>
                Add Hotel
              </h4>

              <p>
                Create new hotels
              </p>

              <Link
                to="/admin/add-hotel"
                className="btn btn-primary"
              >
                Add Hotel
              </Link>

            </div>

          </div>

          <div className="col-md-4 mb-4">

            <div className="card shadow p-4 text-center">

              <h4>
                Add Room
              </h4>

              <p>
                Add rooms to hotels
              </p>

              <Link
                to="/admin/add-room"
                className="btn btn-success"
              >
                Add Room
              </Link>

            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default AdminDashboard;