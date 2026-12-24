import { Outlet } from "react-router-dom";
import { Box } from "@mui/material";

const AuthLayout = () => {

    return (

        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background: "#f4f6f9"
            }}
        >

            <Outlet />

        </Box>

    );

};

export default AuthLayout;