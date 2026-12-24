import { DataGrid } from "@mui/x-data-grid";
import { Paper } from "@mui/material";
import { useSelector } from "react-redux";
import ApprovalActions from "./ApprovalActions";

const ApprovalTable = () => {

  const { filteredApprovals } = useSelector(
    (state) => state.approval
  );

  const columns = [
    { field: "id", headerName: "Request ID", flex: 1 },
    { field: "employee", headerName: "Employee", flex: 1.5 },
    { field: "department", headerName: "Department", flex: 1 },
    { field: "title", headerName: "Title", flex: 2 },
    { field: "amount", headerName: "Amount", flex: 1 },
    { field: "status", headerName: "Status", flex: 1 },
    {
      field: "actions",
      headerName: "Actions",
      flex: 3,
      sortable: false,
      renderCell: (params) => (
        <ApprovalActions row={params.row} />
      )
    }
  ];

  return (
    <Paper sx={{ height: 600 }}>
      <DataGrid
        rows={filteredApprovals}
        columns={columns}
        pageSizeOptions={[5, 10]}
      />
    </Paper>
  );
};

export default ApprovalTable;