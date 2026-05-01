import { Outlet } from "react-router-dom";
import Navbar from "../navbar/Navbar";
import Footer from "../footer/Footer";
import { Main, PageWrapper } from "./style";


function Layout() {
    return (
        <PageWrapper>
            <Navbar/>
            <Main>
                <Outlet/>
            </Main>
            <Footer/>
        </PageWrapper>
    )
}

export default Layout