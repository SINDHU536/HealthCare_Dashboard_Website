import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";
import "./BloodPressureChart.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

interface BloodPressureChartProps {
  diagnosisHistory: any[];
}

function BloodPressureChart({
  diagnosisHistory,
}: BloodPressureChartProps) {
  const labels = diagnosisHistory.map(
    (item) => `${item.month} ${item.year}`
  );

  const systolicData = diagnosisHistory.map(
    (item) => item.blood_pressure.systolic.value
  );

  const diastolicData = diagnosisHistory.map(
    (item) => item.blood_pressure.diastolic.value
  );

  const latest =
    diagnosisHistory[diagnosisHistory.length - 1];

  const data = {
    labels,
    datasets: [
      {
        label: "Systolic",
        data: systolicData,
        borderColor: "#E66FD2",
        backgroundColor: "#E66FD2",
        tension: 0.4,
        pointRadius: 4,
      },
      {
        label: "Diastolic",
        data: diastolicData,
        borderColor: "#7E6AE6",
        backgroundColor: "#7E6AE6",
        tension: 0.4,
        pointRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        position: "top" as const,
      },
    },

    scales: {
      y: {
        min: 60,
        max: 180,
      },
    },
  };

  return (
    <div className="bp-card">
      <div className="bp-header">
        <h3>Blood Pressure</h3>

        <span className="months">
          Last 6 months ▼
        </span>
      </div>

      <div className="bp-content">
        <div className="chart-wrapper">
          <Line
            data={data}
            options={options}
          />
        </div>

        <div className="bp-summary">
          <div className="summary-item">
            <div className="summary-title">
              <span className="dot pink"></span>
              Systolic
            </div>

            <h2>
              {
                latest.blood_pressure.systolic
                  .value
              }
            </h2>

            <p>
              {
                latest.blood_pressure.systolic
                  .levels
              }
            </p>
          </div>

          <hr />

          <div className="summary-item">
            <div className="summary-title">
              <span className="dot purple"></span>
              Diastolic
            </div>

            <h2>
              {
                latest.blood_pressure.diastolic
                  .value
              }
            </h2>

            <p>
              {
                latest.blood_pressure.diastolic
                  .levels
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BloodPressureChart;