import { Box } from "@mui/material";

import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

import { Outlet } from "react-router-dom";

const MainLayout = () => {

    return (

        <Box sx={{ display: "flex" }}>

            <Sidebar />

            <Box
                sx={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    minHeight: "100vh"
                }}
            >

                <Header />

                <Box
                    sx={{
                        flex: 1,
                        background: "#F4F7FC",
                        p: 3
                    }}
                >

                    <Outlet />

                </Box>

                <Footer />

            </Box>

        </Box>

    );

};

export default MainLayout;