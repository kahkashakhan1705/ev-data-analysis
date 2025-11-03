'use client';
import { Box, Grid, Typography } from '@mui/material';
import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import DashboardCard from '@/app/(DashboardLayout)/components/shared/DashboardCard';
import ModelDistributionChart from '@/app/(DashboardLayout)/model/components/ModelDistributionChart';
import MakeDistributionChart from '@/app/(DashboardLayout)/model/components/MakeDistributionChart';
import { useData } from '@/utils/store/csvSlice';

const ModelPage = () => {
    const { data, loading } = useData();
      
      if (loading) {
       return <div>Loading...</div>;
     }
    
   
  return (
    <PageContainer title="Model" description="this is model page">
      <DashboardCard title="Model">
      <Box>
        <Grid container >
         
           <Grid item xs={12} lg={12}>
          < ModelDistributionChart data={data} />
          </Grid>
           <Grid item xs={12} lg={12}>
          <MakeDistributionChart data={data}/>
          </Grid>
          
       
         
         
        </Grid>
      </Box>
        
      </DashboardCard>
    </PageContainer>
  );
};

export default ModelPage;

