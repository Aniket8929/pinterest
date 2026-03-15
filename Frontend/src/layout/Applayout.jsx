import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
function Applayout() {
  return (
    <div>
      <Navbar />
      <Outlet />
    </div>
  );
}

export default Applayout;
