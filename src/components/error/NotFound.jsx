import {
Box,
Typography,
Button
} from "@mui/material";

import { useNavigate } from "react-router-dom";

const NotFound=()=>{

const navigate=useNavigate();

return(

<Box
textAlign="center"
mt={10}
>

<Typography
variant="h1"
color="primary"
>

404

</Typography>

<Typography
variant="h5"
mb={3}
>

Page Not Found

</Typography>

<Button

variant="contained"

onClick={()=>navigate("/dashboard")}

>

Back to Dashboard

</Button>

</Box>

);

};

export default NotFound;