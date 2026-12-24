import { Typography } from "@mui/material";

import SettingsTabs from "../../components/settings/SettingsTabs";

const Settings=()=>{

return(

<>

<Typography
variant="h4"
fontWeight="bold"
mb={3}
>

User Settings

</Typography>

<SettingsTabs/>

</>

);

};

export default Settings;