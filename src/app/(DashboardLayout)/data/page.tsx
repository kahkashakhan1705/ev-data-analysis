'use client';
import { Box, Grid, Typography } from '@mui/material';
import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import DashboardCard from '@/app/(DashboardLayout)/components/shared/DashboardCard';

import { useData } from '@/utils/store/csvSlice';
import DataGridView from '@/app/(DashboardLayout)/data/DataGridView';
const DataView = () => {
   const { data, loading } = useData();
   
   if (loading) {
    return <div>Loading...</div>;
  }
  return (
    <PageContainer title="Data View" description="this is Data page">
      <DashboardCard title="Data View">
      <Box>
        <Grid container >
          <Grid item xs={12} lg={12}>
          <DataGridView data={data}/>
          </Grid>
         
        </Grid>
      </Box>
        
      </DashboardCard>
    </PageContainer>
  );
};

export default DataView;

