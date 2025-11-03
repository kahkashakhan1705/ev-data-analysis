'use client';
import { Box, Grid } from '@mui/material';
import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import DashboardCard from '@/app/(DashboardLayout)/components/shared/DashboardCard';
import TopCountiesByEv from '@/app/(DashboardLayout)/geography/components/TopEv';
import ByCity from '@/app/(DashboardLayout)/geography/components/DistributionByCity';

import { useData } from '@/utils/store/csvSlice';
const SamplePage = () => {
   const { data, loading } = useData();
   
   if (loading) {
    return <div>Loading...</div>;
  }
  return (
    <PageContainer title="Geogrpahy" description="this is geography page">
      <DashboardCard title="Geogrpahy">
      <Box>
        <Grid container >
          <Grid item xs={12} lg={12}>
          <TopCountiesByEv data={data}/>
          </Grid>
        
          <Grid item xs={12} lg={2}>
          
          </Grid> 
          <Grid item xs={12} lg={8} >
          < ByCity data={data} />
          </Grid>
         
        </Grid>
      </Box>
        
      </DashboardCard>
    </PageContainer>
  );
};

export default SamplePage;

