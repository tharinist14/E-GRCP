import {
Tabs,
Tab,
Box
} from "@mui/material";

import { useState } from "react";

import ProfileCard from "./ProfileCard";
import ThemeSettings from "./ThemeSettings";
import PreferenceSettings from "./PreferenceSettings";
import SecuritySettings from "./SecuritySettings";

const SettingsTabs=()=>{

const[value,setValue]=useState(0);

return(

<>

<Tabs

value={value}

onChange={(e,v)=>setValue(v)}

>

<Tab label="Profile"/>

<Tab label="Theme"/>

<Tab label="Preferences"/>

<Tab label="Security"/>

</Tabs>

<Box mt={3}>

{value===0 && <ProfileCard/>}

{value===1 && <ThemeSettings/>}

{value===2 && <PreferenceSettings/>}

{value===3 && <SecuritySettings/>}

</Box>

</>

);

};

export default SettingsTabs;