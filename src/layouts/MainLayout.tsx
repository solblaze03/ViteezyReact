import { Outlet } from "react-router-dom";
import TopBar from "../components/TopBar/TopBar";
import Footer from "../components/Footer/Footer";

export default function MainLayout(){
    return(
        <>
            <main className="m-auto flex-grow flex flex-col min-h-screen">
                <TopBar></TopBar>
                <Outlet></Outlet>

                <div className="flex-1 flex-grow"></div>
                
                <Footer></Footer>
            </main>
        </>
    )
}