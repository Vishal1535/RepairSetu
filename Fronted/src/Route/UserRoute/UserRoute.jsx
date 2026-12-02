import { Home } from "../../Controller/Home";
import { Register } from "../../Controller/User/Register";
import { Login } from "../../Controller/User/Login";
import { ForgetPassword } from "../../Controller/User/ForgetPassword";
import { OtpVerify } from "../../Controller/User/OtpVerify";
import { ResetPassword } from "../../Controller/User/ResetPassword";
import { Profile } from "../../Controller/Profile/Profile";
import { MechanicDetails } from "../../Controller/User/Mechanic/MechanicDetails";
export const UserRoute = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/ForgetPassword",
    element: <ForgetPassword />,
  },
  {
    path: "/OtpVerify",
    element: <OtpVerify />,
  },
  {
    path: "/forgot-password",
    element: <ForgetPassword />,
  },
  {
    path: "/reset-password",
    element: <ResetPassword />,
  },
  {
    path: "/profile",
    element: <Profile />,
  },
  {
    path:"/mechanic-detail/:id",
    element:<MechanicDetails/>
  },
];
