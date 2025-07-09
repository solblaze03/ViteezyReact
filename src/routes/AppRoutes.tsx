import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home/Home";
import DashBoard from "../pages/Dashboard/DashBoard";

export default function AppRoutes() {
    return(
        <>
        
            <Routes>
                <Route element={<MainLayout/>}>
                    <Route path="/Home" element={<Home/>}/>
                    <Route path="/DashBoard" element={<DashBoard/>}/>
                    <Route path="*" element={<Navigate to="/Home"/>}/>
                </Route>
            </Routes>
        
        </>
    )
}