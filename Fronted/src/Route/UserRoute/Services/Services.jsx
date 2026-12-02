import { RepairServiceMechanics } from "../../../Controller/User/Services/RepairServiceMechanics";
export const ServicesRoute = [
  {
    path: "/repair-services/:service",
    element: <RepairServiceMechanics />,
  },
];
