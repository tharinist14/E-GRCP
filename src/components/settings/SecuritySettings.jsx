import {
Card,
CardContent,
Typography,
TextField,
Button
} from "@mui/material";

const SecuritySettings=()=>{

return(

<Card>

<CardContent>

<Typography
variant="h6"
mb={2}
>

Change Password

</Typography>

<TextField

fullWidth

label="Current Password"

type="password"

margin="normal"

/>

<TextField

fullWidth

label="New Password"

type="password"

margin="normal"

/>

<TextField

fullWidth

label="Confirm Password"

type="password"

margin="normal"

/>

<Button

variant="contained"

sx={{mt:2}}

>

Update Password

</Button>

</CardContent>

</Card>

);

};

export default SecuritySettings;