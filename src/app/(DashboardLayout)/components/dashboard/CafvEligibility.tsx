
import {
    Typography, Box,
 
} from '@mui/material';
import { memoize } from 'lodash';
import dynamic from 'next/dynamic';
import { useEffect, useMemo, useState } from 'react';

const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });


const CafvEligibility = ({data}) => {
    const [chartData, setChartData] = useState({
        series: [],
        options: {},
      });
    
      useEffect(() => {
        if (data.length > 0) {
          processChartData(data);
        }
      }, [data]);
    
      const processChartData = (data) => {
        const eligibleCount = data.filter(
          (item) => item['Clean Alternative Fuel Vehicle (CAFV) Eligibility'] === 'Clean Alternative Fuel Vehicle Eligible'
        ).length;
        // console.log("ekligible count", eligibleCount)
        const notEligibleCount = data.length - eligibleCount;

       
    
        setChartData({
          series: [eligibleCount, notEligibleCount],
          options: {
            chart: {
              type: 'donut',
            },
            labels: ['Eligible', 'Not Eligible'],
            colors: ['#4CAF50', '#F44336'],
            legend: {
              position: 'bottom',
            },
            dataLabels: {
              enabled: true,
              formatter: (val) => `${val.toFixed(1)}%`,
            },
          },
        });
      };
    
     
    
      return (
        <Box>
          <Typography variant="h6">CAFV Eligibility</Typography>
          <Chart options={chartData.options} series={chartData.series} type="donut" height={300} />
        </Box>
      );
};

export default CafvEligibility;
