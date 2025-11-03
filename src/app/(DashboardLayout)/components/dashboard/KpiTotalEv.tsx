
import dynamic from "next/dynamic";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });
import { useTheme } from '@mui/material/styles';
import { Grid, Stack, Typography, Avatar } from '@mui/material';
import { IconArrowUpLeft } from '@tabler/icons-react';

import DashboardCard from '@/app/(DashboardLayout)/components/shared/DashboardCard';

const KpiTotalEv = ({ total }) => {


  return (
    <DashboardCard title="Total Electric Vehicles">
      <Grid container spacing={3}>
        <Grid item xs={7} sm={7}>
          <Typography variant="h3" fontWeight="700">
            {total}          </Typography>
          <Stack direction="row" spacing={1} mt={1} alignItems="center">


          </Stack>

        </Grid>

      </Grid>
    </DashboardCard>
  );
};

export default KpiTotalEv;
