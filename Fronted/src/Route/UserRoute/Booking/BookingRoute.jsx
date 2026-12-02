import { BookingDetail } from "../../../Controller/User/Booking/BookingDetail";
import { BookingService } from "../../../Controller/User/Booking/BookingService";
import { MyBooking } from "../../../Controller/User/Booking/MyBooking";
export const UserBookingRoute=[
    {
        path:"/book-service/:mechanic_id",
        element:<BookingService/>
    },{
        path:"/my-bookings",
        element:<MyBooking/>
    },{
        path:"/my-bookings/:bookingId",
        element:<BookingDetail/>
    }
]