import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

function generateData(startDate, endDate) {
  const start = new Date(startDate);
  const end = new Date(endDate);

  const diffTime = end - start;
  const days = Math.max(
    1,
    Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1
  );

  let data = [];

  for (let i = 0; i < days; i++) {
    const date = new Date(start);
    date.setDate(start.getDate() + i);

    data.push({
      date: date.toLocaleDateString(),

      temp: 25 + Math.random() * 10,
      temp_min: 20 + Math.random() * 5,
      temp_max: 30 + Math.random() * 5,

      rain: Math.random() * 10,
      wind: Math.random() * 10,

      wind_dir: Math.floor(Math.random() * 360),

      pm10: Math.random() * 100,
      pm25: Math.random() * 80,
    });
  }

  return data;
}

export default function History() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [data, setData] = useState([]);

  const handleFetch = () => {
    if (!startDate || !endDate) return;

    const generated = generateData(startDate, endDate);
    setData(generated);
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        Weather History
      </h2>

      {/* DATE PICKER */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "12px",
          marginBottom: "30px",
          flexWrap: "wrap",
        }}
      >
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          style={{
            padding: "12px",
            borderRadius: "10px",
            border: "1px solid #ccc",
            minWidth: "180px",
          }}
        />

        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          style={{
            padding: "12px",
            borderRadius: "10px",
            border: "1px solid #ccc",
            minWidth: "180px",
          }}
        />

        <button
          onClick={handleFetch}
          style={{
            padding: "12px 20px",
            borderRadius: "10px",
            border: "none",
            background: "#3b82f6",
            color: "white",
            cursor: "pointer",
            fontWeight: "500",
          }}
        >
          Fetch Data
        </button>
      </div>

      {/* SHOW ONLY AFTER FETCH */}
      {data.length > 0 && (
        <>
          {/* TEMPERATURE */}
          <div className="card2">
            <h3>Temperature (Mean / Min / Max)</h3>

            <div style={{ overflowX: "auto" }}>
              <div style={{ minWidth: `${data.length * 20}px` }}>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="date" minTickGap={30} />
                    <YAxis />

                    <Tooltip />

                    <Line
                      dataKey="temp"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      dot={false}
                      isAnimationActive={false}
                    />
                    <Line
                      dataKey="temp_min"
                      stroke="#22c55e"
                      strokeWidth={2}
                      dot={false}
                      isAnimationActive={false}
                    />
                    <Line
                      dataKey="temp_max"
                      stroke="#ef4444"
                      strokeWidth={2}
                      dot={false}
                      isAnimationActive={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* RAIN */}
          <div className="card2">
            <h3>Precipitation</h3>

            <div style={{ overflowX: "auto" }}>
              <div style={{ minWidth: `${data.length * 20}px` }}>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" minTickGap={30} />
                    <YAxis />
                    <Tooltip />

                    <Line
                      dataKey="rain"
                      stroke="#06b6d4"
                      strokeWidth={2}
                      dot={false}
                      isAnimationActive={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* WIND SPEED */}
          <div className="card2">
            <h3>Wind Speed</h3>

            <div style={{ overflowX: "auto" }}>
              <div style={{ minWidth: `${data.length * 20}px` }}>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" minTickGap={30} />
                    <YAxis />
                    <Tooltip />

                    <Line
                      dataKey="wind"
                      stroke="#f59e0b"
                      strokeWidth={2}
                      dot={false}
                      isAnimationActive={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* WIND DIRECTION */}
          <div className="card2">
            <h3>Wind Direction (°)</h3>

            <div style={{ overflowX: "auto" }}>
              <div style={{ minWidth: `${data.length * 20}px` }}>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" minTickGap={30} />
                    <YAxis domain={[0, 360]} />

                    <Tooltip formatter={(val) => `${val}°`} />

                    <Line
                      dataKey="wind_dir"
                      stroke="#22c55e"
                      strokeWidth={2}
                      dot={false}
                      isAnimationActive={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* AIR QUALITY */}
          <div className="card2">
            <h3>PM10 & PM2.5</h3>

            <div style={{ overflowX: "auto" }}>
              <div style={{ minWidth: `${data.length * 20}px` }}>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" minTickGap={30} />
                    <YAxis />
                    <Tooltip />

                    <Line
                      dataKey="pm10"
                      stroke="#a855f7"
                      strokeWidth={2}
                      dot={false}
                      isAnimationActive={false}
                    />
                    <Line
                      dataKey="pm25"
                      stroke="#14b8a6"
                      strokeWidth={2}
                      dot={false}
                      isAnimationActive={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}