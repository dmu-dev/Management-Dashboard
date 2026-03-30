import React from "react";
import { Row, Col, Card, Typography } from "antd";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);


const { Title } = Typography;

const kpis = [
  { label: "Users", value: 1200 },
  { label: "Revenue", value: "$34,000" },
  { label: "Active", value: 320 },
  { label: "Errors", value: 2 },
];

const chartData = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May"],
  datasets: [
    {
      label: "Revenue",
      data: [5000, 7000, 8000, 6000, 9000],
      backgroundColor: "#1677ff",
    },
  ],
};

const chartOptions = {
  responsive: true,
  plugins: {
    legend: { display: true },
    title: { display: true, text: "Revenue Overview" },
  },
};


const Dashboard = () => (
  <div>
    <Row gutter={[16, 16]}>
      {kpis.map((kpi) => (
        <Col xs={24} sm={12} md={6} key={kpi.label}>
          <Card>
            <Title level={5}>{kpi.label}</Title>
            <Title level={3}>{kpi.value}</Title>
          </Card>
        </Col>
      ))}
    </Row>
    <Card style={{ marginTop: 32 }}>
      <Title level={5}>Revenue Overview</Title>
      <Bar data={chartData} />
    </Card>
  </div>
);

export default Dashboard;