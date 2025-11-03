import React, { useEffect, useState } from 'react';
import dynamic from "next/dynamic";
import { Box, Typography } from '@mui/material';
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });


const YearlyGrowth = ({data}) => {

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
        // Group EVs by Model Year
        const yearCounts = data.reduce((acc, row) => {
          const year = row['Model Year'];
          if (year) {
            acc[year] = (acc[year] || 0) + 1;
          }
          return acc;
        }, {});
    
        const sortedYears = Object.keys(yearCounts).sort((a, b) =>  Number(a) - Number(b));
    
        const seriesData = sortedYears.map((year) => ({
          x: year,
          y: yearCounts[year],
        }));
    
        setChartData({
          series: [
            {
              name: 'EV Growth',
              data: seriesData,
            },
          ],
          options: {
            chart: {
              type: 'line',
              height: 350,
            },
            xaxis: {
              type: 'category',
              title: {
                text: 'Model Year',
              },
            },
            yaxis: {
              title: {
                text: 'Number of EVs',
              },
            },
            tooltip: {
              x: {
                format: 'yyyy',
              },
            },
          },
        });
      };
    
      return (
        <Box>
          <Typography variant="h6">Year-to-Year EV Growth</Typography>
          <Chart options={chartData.options} series={chartData.series} type="line" height={350} />
        </Box>
      );
};

export default YearlyGrowth;
