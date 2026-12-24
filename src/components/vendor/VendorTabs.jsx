import { Tabs,Tab,Box } from "@mui/material";

import { useState } from "react";

import BasicDetailsTab from "./BasicDetailsTab";
import ContactsTab from "./ContactsTab";
import DocumentsTab from "./DocumentsTab";
import RiskInformationTab from "./RiskInformationTab";
import HistoryTab from "./HistoryTab";

const VendorTabs=()=>{

const[value,setValue]=useState(0);

return(

<>

<Tabs
value={value}
onChange={(e,v)=>setValue(v)}
>

<Tab label="Basic Details"/>

<Tab label="Contacts"/>

<Tab label="Documents"/>

<Tab label="Risk Information"/>

<Tab label="History"/>

</Tabs>

<Box mt={3}>

{value===0 && <BasicDetailsTab/>}

{value===1 && <ContactsTab/>}

{value===2 && <DocumentsTab/>}

{value===3 && <RiskInformationTab/>}

{value===4 && <HistoryTab/>}

</Box>

</>

);

};

export default VendorTabs;