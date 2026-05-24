import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";
import Home from "../pages/Home";
import HotelDetails from "../pages/HotelDetails";
import BookingPage from "../pages/BookingPage";
import MyBookings from "../pages/MyBookings";
import AdminDashboard from "../pages/AdminDashboard";
import AddHotel from "../pages/AddHotel";
import AddRoom from "../pages/AddRoom";

import ProtectedRoute from "../components/ProtectedRoute";

function AppRoutes() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/hotel/:id"
          element={<HotelDetails />}
        />

        <Route
          path="/book/:roomId"
          element={
            <ProtectedRoute>
              <BookingPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-bookings"
          element={
            <ProtectedRoute>
              <MyBookings />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/add-hotel"
          element={
            <ProtectedRoute>
              <AddHotel />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/add-room"
          element={
            <ProtectedRoute>
              <AddRoom />
            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default AppRoutes;