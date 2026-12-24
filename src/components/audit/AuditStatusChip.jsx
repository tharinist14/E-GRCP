import { Chip } from "@mui/material";

const AuditStatusChip = ({ status }) => {

    return (

        <Chip
            label={status}
            color={
                status === "Success"
                    ? "success"
                    : "error"
            }
        />

    );

};

export default AuditStatusChip;