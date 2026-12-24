import { List, ListItem, Typography } from "@mui/material";

const AuditLogsTab = () => (

    <>

        <Typography variant="h6">
            Audit Logs
        </Typography>

        <List>

            <ListItem>
                Request Created - 20 June 2026
            </ListItem>

            <ListItem>
                Submitted for Approval
            </ListItem>

        </List>

    </>

);

export default AuditLogsTab;