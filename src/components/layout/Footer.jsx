import { Box, Typography } from "@mui/material";

const Footer = () => {

    return (

        <Box

            sx={{

                textAlign: "center",

                p: 2,

                background: "#fff",

                borderTop: "1px solid #ddd"

            }}

        >

            <Typography variant="body2">

                © 2026 Enterprise Governance Platform

            </Typography>

        </Box>

    );

};

export default Footer;