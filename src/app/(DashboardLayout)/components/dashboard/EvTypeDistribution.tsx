import React, { useState, useEffect, useMemo } from 'react';
import dynamic from 'next/dynamic';
import { Box, Typography } from '@mui/material';

// Dynamically import ApexCharts
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

const EvTypeDistribution = ({ data }) => {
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
   
    const typeCounts = data.reduce((acc, row) => {
      const evType = row['Electric Vehicle Type'];
      if (evType) {
        acc[evType] = (acc[evType] || 0) + 1;
      }
      return acc;
    }, {});

    // Prepare data for the pie chart
    const labels = Object.keys(typeCounts);
    const series = Object.values(typeCounts);

    setChartData({
      series,
      options: {
        chart: {
          type: 'donut',
        },
        labels,
        colors: ['#2196F3', '#4CAF50', '#FFC107', '#FF5722', '#9C27B0'], // Customizable colors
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
      <Typography variant="h6">EV Type Distribution</Typography>
      <Chart options={chartData.options} series={chartData.series} type="donut" height={350} />
    </Box>
  );
};

export default EvTypeDistribution;
