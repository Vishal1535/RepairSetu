import { Booking } from "../../../Controller/Mechanic/Booking/Booking";
import { BookingDetail } from "../../../Controller/Mechanic/Booking/BookingDetail";
import { MyBookings } from "../../../Controller/Mechanic/Booking/MyBookings";
export const BookingRoute = [
  {
    path: "/mechanic/bookings",
    element: <Booking />,
  },
  {
    path: "/mechanic/Booking/:BookingId",
    element: <BookingDetail />,
  },
  {
    path:"/mechanic/my-bookings",
    element:<MyBookings/>
  }
];
