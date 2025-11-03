'use client'
import { Grid, Box } from '@mui/material';
import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';

import YearlyGrowth from '@/app/(DashboardLayout)/components/dashboard/YearlyGrowth';
import KpiTotalEv from '@/app/(DashboardLayout)/components/dashboard/KpiTotalEv';
import EvTypeDistribution from '@/app/(DashboardLayout)/components/dashboard/EvTypeDistribution';
import CafvEligibility from '@/app/(DashboardLayout)/components/dashboard/CafvEligibility';
import KpiAvgElectricRange from '@/app/(DashboardLayout)/components/dashboard/KpiAvgElectricRange';
import { useEffect, useMemo, useState } from 'react';

import { useData } from '@/utils/store/csvSlice';

const Dashboard = () => {
  const { data, loading } = useData();

  
  const [totalEVs, setTotalEVs] = useState(0);

  const [avgElectricRange, setAvgElectricRange] = useState(0);
  
  useEffect(() => {
    if (data.length > 0) {
      calculateMetrics(data);
    }
  }, [data]);
  const calculateMetrics = (data) => {
    const total = data.length;

    const totalRange = data.reduce((sum, row) => sum + parseFloat(row['Electric Range'] || 0), 0);
    const avgRange = total > 0 ? totalRange / total : 0;

   
    setTotalEVs(total);
   
    setAvgElectricRange(avgRange);
  };

 
  if (loading) {
    return <div>Loading...</div>;
  }
  return (
    <PageContainer title="Dashboard" description="this is Dashboard">
      <Box>
        <Grid container spacing={3}>
          <Grid item xs={12} lg={8}>
            <YearlyGrowth data={data}/>
          </Grid>
          <Grid item xs={12} lg={4}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <KpiTotalEv total={totalEVs} />
              </Grid>
              <Grid item xs={12}>
                <KpiAvgElectricRange avgElectricRange={avgElectricRange}/>
              </Grid>
            </Grid>
          </Grid>
          <Grid item xs={12} lg={6}>
            <EvTypeDistribution  data={data}/>
          </Grid>
          <Grid item xs={12} lg={6}>
            <CafvEligibility data={data}/>
          </Grid>
         
        </Grid>
      </Box>
    </PageContainer>
  )
}


export default Dashboard;
