import { useEffect, useState } from "react";

const useWeather = (lat, lon) => {
  const [current, setCurrent] = useState(null);
  const [hourly, setHourly] = useState([]);
  const [daily, setDaily] = useState(null);

  useEffect(() => {
    if (!lat || !lon) return;

    const fetchWeather = async () => {
      try {
        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,precipitation,windspeed_10m&hourly=temperature_2m,relative_humidity_2m,precipitation,windspeed_10m,visibility&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_probability_max&timezone=auto`
        );

        const data = await res.json();

        // CURRENT
        setCurrent({
          temp: data.current.temperature_2m,
          wind: data.current.windspeed_10m,
          humidity: data.current.relative_humidity_2m,
          precipitation: data.current.precipitation,
        });

        // DAILY
        setDaily({
          max: data.daily.temperature_2m_max[0],
          min: data.daily.temperature_2m_min[0],
          sunrise: data.daily.sunrise[0],
          sunset: data.daily.sunset[0],
          uv: data.daily.uv_index_max[0],
          rainProb: data.daily.precipitation_probability_max[0],
        });

        // HOURLY
        const formatted = data.hourly.time.map((t, i) => ({
          time: t.slice(11, 16),
          temp: data.hourly.temperature_2m[i],
          humidity: data.hourly.relative_humidity_2m[i],
          wind: data.hourly.windspeed_10m[i],
          rain: data.hourly.precipitation[i],
          visibility: data.hourly.visibility[i],

          // SAFE DEFAULTS (IMPORTANT)
          pm10: 0,
          pm25: 0,
        }));

        setHourly(formatted);
      } catch (err) {
        console.error("Weather error:", err);
      }
    };

    fetchWeather();
  }, [lat, lon]);

  return { current, hourly, daily };
};

export default useWeather;