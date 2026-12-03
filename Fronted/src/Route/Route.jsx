import { createBrowserRouter } from "react-router-dom";
import { UserRoute } from "./UserRoute/UserRoute";
import { CompanyPagesRoute } from "./CompanyPages/CompanyPagesRoute";
import { MechanicsRoute } from "./Admin/Mechanic/MechanicRoute";
import { UserBookingRoute } from "./UserRoute/Booking/BookingRoute";
import { BookingRoute } from "./Mechanic/Booking/BookingRoute";
import { ChatRoute } from "./Chat/ChatRoute";
import { ServicesRoute } from "./UserRoute/Services/Services";
import { SearchRoute } from "./UserRoute/Search/Search";
import { MechanicDashBoardRoute } from "./Mechanic/DashBoard/MechanicDashBoardRoute";
import { AdminDashBoardRoute } from "./Admin/Dashboard/AdminDashBoardRoute";
export const router = createBrowserRouter([
  ...UserRoute,
  ...CompanyPagesRoute,
  ...MechanicsRoute,
  ...UserBookingRoute,
  ...BookingRoute,
  ...ChatRoute,
  ...ServicesRoute,
  ...SearchRoute,
  ...MechanicDashBoardRoute,
  ...AdminDashBoardRoute
]);
