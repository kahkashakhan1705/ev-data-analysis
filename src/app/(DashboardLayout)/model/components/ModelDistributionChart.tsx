import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

const ModelDistributionChart = ({ data }) => {
  const [chartData, setChartData] = useState({
    series: [],
    options: {},
  });

  useEffect(() => {
    if (data && data.length > 0) {
      processChartData(data);
    }
  }, [data]);

  const processChartData = (data) => {
    
    const modelCounts = data.reduce((acc, row) => {
        const model = row.Model || 'Unknown';
        acc[model] = (acc[model] || 0) + 1;
        return acc;
      }, {});
  


    const sortedModels = Object.entries(modelCounts)
      .sort((a, b) => Number(b[1]) - Number(a[1]))
      .slice(0, 10);

    const models = sortedModels.map(([model]) => model);
    const counts = sortedModels.map(([, count]) => count);

   
    setChartData({
        series: [{ name: 'Top Evs by Model', data: counts }],
      options: {
        chart: {
          type: "bar",
          toolbar: {
            show: true,
          },
        },
        title: {
          text: "Top 10 EV Models",
          align: "center",
        },
        xaxis: {
          categories: models,
          title: {
            text: "Count",
          },
        },
        yaxis: {
          title: {
            text: "Model",
          },
        },
        plotOptions: {
          bar: {
            horizontal: true,
            borderRadius: 4,
          },
        },
        tooltip: {
          y: {
            formatter: (val) => `${val} vehicles`,
          },
        },
      },
    });
  };

  return (
    <div>
      {chartData.series.length > 0 && (
        <ReactApexChart
          options={chartData.options}
          series={chartData.series}
          type="bar"
          height={400}
        />
      )}
    </div>
  );
};

export default ModelDistributionChart;
