import {
Card,
CardContent,
Typography,
Switch,
Stack
} from "@mui/material";

import {
useDispatch,
useSelector
} from "react-redux";

import {
toggleTheme
} from "../../redux/uiSlice";

const ThemeSettings=()=>{

const dispatch=useDispatch();

const {darkMode}=useSelector(
state=>state.ui
);

return(

<Card>

<CardContent>

<Stack
direction="row"
justifyContent="space-between"
alignItems="center"
>

<Typography variant="h6">

Dark Theme

</Typography>

<Switch

checked={darkMode}

onChange={()=>dispatch(toggleTheme())}

/>

</Stack>

</CardContent>

</Card>

);

};

export default ThemeSettings;