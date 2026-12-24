import { Button, Stack } from "@mui/material";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { useSelector } from "react-redux";

const ExportButtons = () => {

    const { filteredRequests } = useSelector(
        (state) => state.procurement
    );

    const exportExcel = () => {

        const worksheet = XLSX.utils.json_to_sheet(filteredRequests);

        const workbook = XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(
            workbook,
            worksheet,
            "Procurement"
        );

        const excelBuffer = XLSX.write(
            workbook,
            {
                bookType: "xlsx",
                type: "array"
            }
        );

        saveAs(
            new Blob([excelBuffer]),
            "procurement.xlsx"
        );

    };

    return (

        <Stack
            direction="row"
            spacing={2}
            sx={{ mb: 2 }}
        >

            <Button
                variant="contained"
                onClick={exportExcel}
            >

                Export Excel

            </Button>

        </Stack>

    );

};

export default ExportButtons;