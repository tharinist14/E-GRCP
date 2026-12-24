import { Tabs, Tab, Box } from "@mui/material";
import { useState } from "react";

import OverviewTab from "./OverviewTab";
import AttachmentTab from "./AttachmentTab";
import ApprovalHistoryTab from "./ApprovalHistoryTab";
import CommentsTab from "./CommentsTab";
import AuditLogsTab from "./AuditLogsTab";

const ProcurementTabs = () => {

    const [value, setValue] = useState(0);

    return (

        <>

            <Tabs
                value={value}
                onChange={(e, v) => setValue(v)}
            >

                <Tab label="Overview" />

                <Tab label="Attachments" />

                <Tab label="Approval History" />

                <Tab label="Comments" />

                <Tab label="Audit Logs" />

            </Tabs>

            <Box sx={{ mt: 3 }}>

                {value === 0 && <OverviewTab />}

                {value === 1 && <AttachmentTab />}

                {value === 2 && <ApprovalHistoryTab />}

                {value === 3 && <CommentsTab />}

                {value === 4 && <AuditLogsTab />}

            </Box>

        </>

    );

};

export default ProcurementTabs;