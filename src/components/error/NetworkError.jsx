import {
Box,
Typography,
Button
} from "@mui/material";

const NetworkError=()=>{

return(

<Box
textAlign="center"
mt={10}
>

<Typography
variant="h4"
color="error"
>

No Internet Connection

</Typography>

<Typography
mt={2}
>

Please check your network and try again.

</Typography>

<Button
variant="contained"
sx={{mt:3}}
onClick={()=>window.location.reload()}
>

Retry

</Button>

</Box>

);

};

export default NetworkError;