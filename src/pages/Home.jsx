import { useEffect, useState } from "react";
import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid
} from "recharts";

export default function Home() {
  const [city, setCity] = useState("Delhi");
  const [input, setInput] = useState("");
  const [weather, setWeather] = useState([]);
  const [air, setAir] = useState([]);
  const [unit, setUnit] = useState("C");
  const [loading, setLoading] = useState(false);

  const [sunrise, setSunrise] = useState("");
  const [sunset, setSunset] = useState("");

  // zoom
  const [zoomRange, setZoomRange] = useState(null);
  const [dragStart, setDragStart] = useState(null);

  // ================= WEATHER ICON =================
  const getWeatherIcon = (code) => {
    if (code === 0) return "☀️";
    if (code <= 3) return "🌤️";
    if (code <= 48) return "☁️";
    if (code <= 67) return "🌧️";
    if (code <= 77) return "🌨️";
    if (code <= 82) return "🌦️";
    if (code <= 99) return "⛈️";
    return "🌍";
  };

  // ================= FETCH =================
  const fetchWeather = async (lat, lon, cityName) => {
    try {
      setLoading(true);

      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m,relativehumidity_2m,precipitation,visibility,windspeed_10m,weathercode&daily=sunrise,sunset&timezone=auto`
      );

      const data = await res.json();

      const weatherData = data.hourly.time.map((t, i) => ({
        time: t.split("T")[1],
        temp: data.hourly.temperature_2m[i],
        humidity: data.hourly.relativehumidity_2m[i],
        precipitation: data.hourly.precipitation[i],
        visibility: data.hourly.visibility[i],
        wind: data.hourly.windspeed_10m[i],
        code: data.hourly.weathercode[i],
      }));

      setWeather(weatherData);
      setZoomRange(null);

      if (data.daily) {
        setSunrise(data.daily.sunrise[0].split("T")[1]);
        setSunset(data.daily.sunset[0].split("T")[1]);
      }

      const airRes = await fetch(
        `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&hourly=pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide`
      );

      const airData = await airRes.json();

      if (airData.hourly) {
        const airFormatted = airData.hourly.time.map((t, i) => ({
          time: t.split("T")[1],
          pm10: airData.hourly.pm10[i],
          pm25: airData.hourly.pm2_5[i],
          co: airData.hourly.carbon_monoxide[i],
          no2: airData.hourly.nitrogen_dioxide[i],
          so2: airData.hourly.sulphur_dioxide[i],
          aqi:
            (airData.hourly.pm2_5[i] || 0) +
            (airData.hourly.pm10[i] || 0),
        }));

        setAir(airFormatted);
      }

      setCity(cityName);

    } catch (err) {
      console.log(err);
      setWeather([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(28.61, 77.23, "Delhi");
  }, []);

  // ================= SEARCH =================
  const handleSearch = async () => {
    if (!input) return;

    const geo = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${input}`
    ).then((r) => r.json());

    if (!geo.results) return alert("City not found");

    const { latitude, longitude, name } = geo.results[0];
    fetchWeather(latitude, longitude, name);
  };

  // ================= GPS =================
  const handleLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        fetchWeather(
          pos.coords.latitude,
          pos.coords.longitude,
          "Your Location"
        );
      },
      () => alert("Permission denied")
    );
  };

  // ================= TEMP =================
  const convertTemp = (t) =>
    unit === "C" ? t : (t * 9) / 5 + 32;

  if (loading) return <p style={{ padding: 20 }}>Loading...</p>;
  if (!weather.length) return <p style={{ padding: 20 }}>No Data</p>;

  const current = weather[0];
  const currentAir = air[0] || {};

  // ================= ZOOM =================
  const handleMouseDown = (e) => {
    if (!e) return;
    setDragStart(e.activeTooltipIndex);
  };

  const handleMouseUp = (e, data) => {
    if (!e || dragStart === null) return;

    const end = e.activeTooltipIndex;
    if (end === undefined) return;

    const start = Math.min(dragStart, end);
    const finish = Math.max(dragStart, end);

    setZoomRange([start, finish]);
    setDragStart(null);
  };

  const getZoomedData = (data) => {
    if (!zoomRange) return data;
    return data.slice(zoomRange[0], zoomRange[1] + 1);
  };

  const resetZoom = () => setZoomRange(null);

  // ================= CHART =================
  const Chart = ({ data, keyName, title, color }) => {
    const zoomed = getZoomedData(data);

    return (
      <div className="chart-container" onDoubleClick={resetZoom}>
        <h3>{title}</h3>

        <div className="chart-scroll">
          <div className="chart-inner">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart
                data={zoomed}
                onMouseDown={handleMouseDown}
                onMouseUp={(e) => handleMouseUp(e, data)}
              >
                <defs>
                  <linearGradient id={`g-${keyName}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={color} stopOpacity={0.8}/>
                    <stop offset="95%" stopColor={color} stopOpacity={0.1}/>
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="time" />
                <YAxis />

                <Tooltip
                  contentStyle={{
                    background: "#1e293b",
                    border: "none",
                    borderRadius: "10px",
                    color: "#fff"
                  }}
                />

                <Line
                  type="monotone"
                  dataKey={keyName}
                  stroke={color}
                  strokeWidth={3}
                  dot={{ r: 3 }}
                  activeDot={{ r: 6 }}
                />

                {/* glow */}
                <Line
                  type="monotone"
                  dataKey={keyName}
                  stroke={color}
                  strokeWidth={8}
                  opacity={0.1}
                  dot={false}
                />

              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="dashboard">

      <div className="search-box">
        <input
          placeholder="Search city..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
        <button onClick={handleLocation}>📍</button>
      </div>

      <div className="weather-card">
        <div>
          <h2>Today - {city}</h2>
          <h1>{convertTemp(current.temp).toFixed(1)}°{unit}</h1>
          <p>Wind: {current.wind} km/h</p>

          <button onClick={() => setUnit(unit === "C" ? "F" : "C")}>
            °C / °F
          </button>
        </div>

        {/* ICON */}
        <div className="weather-icon">
          {getWeatherIcon(current.code)}
        </div>
      </div>

      <div className="grid2">
        <div className="card2"><h4>Humidity</h4>{current.humidity}%</div>
        <div className="card2"><h4>Precipitation</h4>{current.precipitation}</div>
        <div className="card2"><h4>Visibility</h4>{current.visibility}</div>
        <div className="card2"><h4>Wind</h4>{current.wind}</div>

        <div className="card2"><h4>Sunrise</h4>{sunrise}</div>
        <div className="card2"><h4>Sunset</h4>{sunset}</div>

        <div className="card2"><h4>AQI</h4>{currentAir.aqi}</div>
        <div className="card2"><h4>PM10</h4>{currentAir.pm10}</div>
        <div className="card2"><h4>PM2.5</h4>{currentAir.pm25}</div>
        <div className="card2"><h4>CO</h4>{currentAir.co}</div>
        <div className="card2"><h4>NO2</h4>{currentAir.no2}</div>
        <div className="card2"><h4>SO2</h4>{currentAir.so2}</div>
      </div>

      <Chart data={weather} keyName="temp" title="Temperature" color="#3b82f6"/>
      <Chart data={weather} keyName="humidity" title="Humidity" color="#22c55e"/>
      <Chart data={weather} keyName="precipitation" title="Precipitation" color="#06b6d4"/>
      <Chart data={weather} keyName="visibility" title="Visibility" color="#a78bfa"/>
      <Chart data={weather} keyName="wind" title="Wind" color="#f59e0b"/>

      <Chart data={air} keyName="aqi" title="AQI" color="#ef4444"/>
      <Chart data={air} keyName="pm10" title="PM10" color="#f97316"/>
      <Chart data={air} keyName="pm25" title="PM2.5" color="#14b8a6"/>
      <Chart data={air} keyName="co" title="CO" color="#eab308"/>
      <Chart data={air} keyName="no2" title="NO2" color="#10b981"/>
      <Chart data={air} keyName="so2" title="SO2" color="#f43f5e"/>

    </div>
  );
}