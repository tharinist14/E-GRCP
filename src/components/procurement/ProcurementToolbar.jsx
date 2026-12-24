import {
  Box,
  TextField,
  MenuItem
} from "@mui/material";

import { useDispatch } from "react-redux";

import {
  searchRequest,
  filterStatus
} from "../../redux/procurementSlice";

const ProcurementToolbar = () => {

  const dispatch = useDispatch();

  return (

    <Box
      sx={{
        display: "flex",
        gap: 2,
        mb: 3
      }}
    >

      <TextField
        label="Search"
        fullWidth
        onChange={(e) =>
          dispatch(searchRequest(e.target.value))
        }
      />

      <TextField
        select
        label="Status"
        sx={{ width: 220 }}
        defaultValue="All"
        onChange={(e) =>
          dispatch(filterStatus(e.target.value))
        }
      >
        <MenuItem value="All">All</MenuItem>
        <MenuItem value="Pending">Pending</MenuItem>
        <MenuItem value="Approved">Approved</MenuItem>
        <MenuItem value="Rejected">Rejected</MenuItem>
      </TextField>

    </Box>

  );

};

export default ProcurementToolbar;