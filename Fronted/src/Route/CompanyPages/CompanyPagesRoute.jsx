import { About } from "../../Controller/CompanyPages/About";
import { Contact } from "../../Controller/CompanyPages/Contact";
export const CompanyPagesRoute=[
    {
        path:"/about",
        element:<About/>
    },
     {
        path:"/contact",
        element:<Contact/>
    }
]