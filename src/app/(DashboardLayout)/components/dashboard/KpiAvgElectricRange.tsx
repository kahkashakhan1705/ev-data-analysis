
import { useTheme } from '@mui/material/styles';
import { Grid, Stack, Typography, Avatar, Fab } from '@mui/material';
import DashboardCard from '@/app/(DashboardLayout)/components/shared/DashboardCard';

const KpiAvgElectricRange = ({ avgElectricRange }) => {
  return (
    <DashboardCard
      title="Average Electric Range"
      >
      <Grid container spacing={3}>
    
        <Grid item xs={7} sm={7}>
          <Typography variant="h3" fontWeight="700">
            {avgElectricRange}          </Typography>
          <Stack direction="row" spacing={1} mt={1} alignItems="center">


          </Stack>

        </Grid>
     
      </Grid>



    </DashboardCard>
  );
};

export default KpiAvgElectricRange;
