import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Box, Typography } from '@mui/material';

const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });
const TopCountiesByEv = ({ data }) => {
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
      // Group data by county and sort by number of EVs
      const countyCounts = data.reduce((acc, row) => {
        const county = row.County || 'Unknown';
        acc[county] = (acc[county] || 0) + 1;
        return acc;
      }, {});
  
      const sorted = Object.entries(countyCounts)
        .sort((a, b) =>Number(b[1]) - Number(a[1]))
        .slice(0, 5); 
  
      const labels = sorted.map(([county]) => county);
      const series = sorted.map(([, count]) => count);
  
      setChartData({
        series: [{ name: 'Number of EVs', data: series }],
        options: {
          chart: {
            type: 'bar',
          },
          plotOptions: {
            bar: {
              horizontal: true,
            },
          },
          xaxis: {
            categories: labels,
          },
          
          colors: ['#FF5722'],
          title: {
            text: 'Top 10 Counties by EV Population',
            align: 'center',
          },
        },
      });
    };
  
    return (
       
        <Box>
        <Chart options={chartData.options} series={chartData.series} type="bar" height={350} />
      </Box>
      
     
    );
  };
  
  export default TopCountiesByEv;
  