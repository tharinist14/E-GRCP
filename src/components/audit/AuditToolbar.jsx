import {
    Box,
    MenuItem,
    TextField
} from "@mui/material";

import { useDispatch } from "react-redux";

import {
    searchAudit,
    filterAudit
} from "../../redux/auditSlice";

const AuditToolbar = () => {

    const dispatch = useDispatch();

    return (

        <Box
            display="flex"
            gap={2}
            mb={3}
        >

            <TextField
                fullWidth
                label="Search User"
                onChange={(e) =>
                    dispatch(searchAudit(e.target.value))
                }
            />

            <TextField
                select
                label="Status"
                defaultValue="All"
                sx={{ width: 200 }}
                onChange={(e) =>
                    dispatch(filterAudit(e.target.value))
                }
            >

                <MenuItem value="All">All</MenuItem>

                <MenuItem value="Success">
                    Success
                </MenuItem>

                <MenuItem value="Failed">
                    Failed
                </MenuItem>

            </TextField>

        </Box>

    );

};

export default AuditToolbar;