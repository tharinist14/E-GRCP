import {
    Box,
    Button,
    Typography
} from "@mui/material";

const ErrorFallback = ({ error }) => {

    return (

        <Box

            sx={{

                display: "flex",

                flexDirection: "column",

                justifyContent: "center",

                alignItems: "center",

                height: "100vh"

            }}

        >

            <Typography
                variant="h3"
                color="error"
            >

                Something Went Wrong

            </Typography>

            <Typography sx={{ mt: 2 }}>

                {error?.message}

            </Typography>

            <Button

                variant="contained"

                sx={{ mt: 4 }}

                onClick={() => window.location.reload()}

            >

                Reload Application

            </Button>

        </Box>

    );

};

export default ErrorFallback;