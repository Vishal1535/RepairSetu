import { AdminDashBoard } from "../../../Controller/Admin/Dashboard/AdminDashBoard";
import { AllBooking } from "../../../Controller/Admin/Dashboard/AllBooking";
import { BookingDetail } from "../../../Controller/Admin/Dashboard/BookingDetail";
export const AdminDashBoardRoute=[
    {
        path:"/admin/dashboard",
        element:<AdminDashBoard/>
    },
    {
        path:"/admin/bookings",
        element:<AllBooking/>
    },
    {
        path:"/admin/booking/:id",
        element:<BookingDetail/>

    }

]