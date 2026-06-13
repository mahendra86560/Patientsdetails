import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Legend,
  Tooltip,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Legend,
  Tooltip
);

function DiagnosisChart({ history = [] }) {
  if (!history.length) {
    return (
      <div className="card">
        <h3>No Diagnosis Data Available</h3>
      </div>
    );
  }

  const chartData = {
    labels: history.map(
      (item) => `${item.month} ${item.year}`
    ),

    datasets: [
      {
        label: "Systolic",
        data: history.map(
          (item) => item.blood_pressure?.systolic?.value
        ),
        borderColor: "#E66FD2",
        backgroundColor: "#E66FD2",
        tension: 0.4,
      },

      {
        label: "Diastolic",
        data: history.map(
          (item) => item.blood_pressure?.diastolic?.value
        ),
        borderColor: "#7E6CF6",
        backgroundColor: "#7E6CF6",
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,

    plugins: {
      legend: {
        position: "top",
      },
    },

    scales: {
      y: {
        beginAtZero: false,
      },
    },
  };

  return (
    <div className="diagnosis-chart card">
      <h2>Diagnosis History</h2>

      <Line
        data={chartData}
        options={options}
      />
    </div>
  );
}

export default DiagnosisChart;