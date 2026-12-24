import { DataGrid } from "@mui/x-data-grid";
import { Paper } from "@mui/material";
import { useSelector } from "react-redux";
import AuditStatusChip from "./AuditStatusChip";

const AuditTable = () => {

    const { filteredAudits } = useSelector(
        state => state.audit
    );

    const columns = [

        { field: "user", headerName: "User", flex: 1 },

        { field: "activity", headerName: "Activity", flex: 2 },

        { field: "module", headerName: "Module", flex: 1 },

        {
            field: "status",
            headerName: "Status",
            flex: 1,
            renderCell: (params) => (
                <AuditStatusChip
                    status={params.value}
                />
            )
        },

        { field: "time", headerName: "Timestamp", flex: 2 }

    ];

    return (

        <Paper sx={{ height: 550 }}>

            <DataGrid
                rows={filteredAudits}
                columns={columns}
                pageSizeOptions={[5, 10]}
            />

        </Paper>

    );

};

export default AuditTable;