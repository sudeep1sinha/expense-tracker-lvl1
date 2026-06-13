import Chart from "react-apexcharts";





const options = {
  labels: ["Income", "Expense"],
  colors: ["#213ebf", "#FD5E53"],

  legend: {
    show: false,
  },

  dataLabels: {
    enabled: false,
  },

  plotOptions: {
    pie: {
      expandOnClick: false,
    },
  },

  tooltip: {
    enabled: true,
    theme: "dark",
  },
};

export default function TransactionChartSummary({expense=100,income=100}){

  return (
    <Chart
  options={options}
  series={[income, expense]}
  type="pie"
  width="100%"
  height="100%"
/>
  )
}
