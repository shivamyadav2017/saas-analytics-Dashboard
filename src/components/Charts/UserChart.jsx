import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { userData } from "../../Data/userData";


function UserChart() {
  return (
    <LineChart
      width={800}
      height={300}
      data={userData}
    >
      <CartesianGrid strokeDasharray="3 3" />

      <XAxis dataKey="month" />

      <YAxis />

      <Tooltip />

      <Line
        type="monotone"
        dataKey="users"
        stroke="#8884d8"
      />
    </LineChart>
  );
}

export default UserChart;