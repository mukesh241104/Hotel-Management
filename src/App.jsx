import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Hotels from "./pages/Hotels";
import HotelDetails from "./pages/HotelDetails";
import Compare from "./pages/Compare";
import ProtectedLayout from "./components/protected-layout";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/auth/login" element={<Login />} />
      <Route path="/auth/sign-up" element={<SignUp />} />

      {/* Protected Routes */}
      <Route element={<ProtectedLayout />}>
        <Route path="/hotels" element={<Hotels />} />
        <Route path="/hotels/:hotelCode" element={<HotelDetails />} />
        <Route path="/compare" element={<Compare />} />
        {/* <Route path="/dashboard" element={<Dashboard />} /> */}
      </Route>
    </Routes>
  );
}

export default App;
