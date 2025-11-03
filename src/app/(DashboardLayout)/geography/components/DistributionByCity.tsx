import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';

const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });
const DistributionByCity = ({ data }) => {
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
    const cityCounts = data.reduce((acc, row) => {
      const city = row['City'];
      if (city) {
        acc[city] = (acc[city] || 0) + 1;
      }
      return acc;
    }, {});

    const seriesData = Object.entries(cityCounts).map(([city, count]) => ({
      x: city,
      y: count,
    }));

    setChartData({
      series: [
        {
          data: seriesData,
        },
      ],
      options: {
        chart: {
          type: 'treemap',
     
        },
        title: {
          text: 'EV Distribution by City (Treemap)',
          align: 'center',
        },
        // colors: ['#4CAF50', '#FFC107', '#FF5722', '#2196F3', '#9C27B0'], 
        dataLabels: {
          enabled: true,
          formatter: (val, opts) => `${opts.w.globals.labels[opts.dataPointIndex]}: ${val}`,
        },
      },
    });
  };

  return (
    <div>
      <Chart
        options={chartData.options}
        series={chartData.series}
        type="treemap"
      
      />
    </div>
  );
};

export default DistributionByCity;
