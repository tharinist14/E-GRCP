import { DataGrid } from "@mui/x-data-grid";
import { Paper, Button } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSelectedRequest } from "../../redux/procurementSlice";

const ProcurementDataGrid = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { filteredRequests } = useSelector(
        (state) => state.procurement
    );

    const columns = [

        { field: "id", headerName: "Request ID", flex: 1 },

        { field: "title", headerName: "Title", flex: 2 },

        { field: "department", headerName: "Department", flex: 1 },

        { field: "vendor", headerName: "Vendor", flex: 1 },

        { field: "amount", headerName: "Amount", flex: 1 },

        { field: "status", headerName: "Status", flex: 1 },

        {

            field: "action",

            headerName: "Action",

            sortable: false,

            renderCell: (params) => (

                <Button
                    variant="contained"
                    size="small"
                    onClick={() => {

                        dispatch(setSelectedRequest(params.row));

                        navigate(`/procurement/${params.row.id}`);

                    }}
                >

                    View

                </Button>

            )

        }

    ];

    return (

        <Paper sx={{ height: 600 }}>

            <DataGrid

                rows={filteredRequests}

                columns={columns}

                pageSizeOptions={[5, 10, 20]}

                initialState={{
                    pagination: {
                        paginationModel: {
                            pageSize: 10
                        }
                    }
                }}

                disableRowSelectionOnClick

            />

        </Paper>

    );

};

export default ProcurementDataGrid;