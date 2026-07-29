import DashboardLayout from "./DashboardLayout";
import dashboard from "./DashboardLayout";
import { Outlet, Navigate } from "react-router-dom";


const Private = () =>{
    const token = sessionStorage.getItem('token');
      console.log("Token:", token);  
    return(
        <>
        {
        token ? <Outlet/> : <Navigate to = "/" replace/>
        }
        </>
    )
}

export default Private;