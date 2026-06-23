import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { revenueData } from "../../Data/revenueData";


function RevenueChart() {
  return (
    <LineChart
      width={800}
      height={300}
      data={revenueData}
    >
      <CartesianGrid strokeDasharray="3 3" />

      <XAxis dataKey="month" />

      <YAxis />

      <Tooltip />

      <Line
        type="monotone"
        dataKey="revenue"
        stroke="#8884d8"
      />
    </LineChart>
  );
}

export default RevenueChart;