import React, { useMemo } from "react";

import { DataGrid, GridColDef, GridToolbar } from '@mui/x-data-grid';
import { Box } from '@mui/material';


const DataGridView = ({ data }) => {
  const columnsToKeep = [
    'VIN (1-10)', 
    'Make',
    'Model',
    'County',
    'State',
    'City',
    'Electric Vehicle Type',
    'Electric Range',

  ];

  const columns: GridColDef[] = useMemo(
    () =>
      columnsToKeep.map((key) => ({
        field: key,
        headerName: key.toUpperCase(),
        flex: 1,
        sortable: true,
        filterable: true,
      })),
    []
  );


  const filteredData = useMemo(
    () =>
      data.map((row, index) =>
        columnsToKeep.reduce(
          (acc, col) => ({ ...acc, id: index, [col]: row[col] }),
          {}
        )
      ),
    [data]
  );

  return (
    <Box sx={{ height: 600, width: '100%' }}>
     
      <DataGrid
        rows={filteredData}
        columns={columns}
      
        checkboxSelection
   
        slots={{ toolbar: GridToolbar }}
        slotProps={{
          toolbar: {
            showQuickFilter: true,
          },
        }}
        sx={{
          backgroundColor: 'white',
          '& .MuiDataGrid-columnHeaders': {
            backgroundColor: 'primary.main',
            color: '#5D87FF',
            fontSize: 12,
          },
          '& .MuiDataGrid-row:hover': {
            backgroundColor: 'grey.100',
          },
        }}
      />
    </Box>
  );
};

export default DataGridView;
