import { useEffect, useState } from "react";

const useWeatherHistory = (lat, lon, startDate, endDate) => {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    if (!lat || !lon || !startDate || !endDate) return;

    const fetchHistory = async () => {
      try {
        const res = await fetch(
          `https://archive-api.open-meteo.com/v1/archive?latitude=${lat}&longitude=${lon}&start_date=${startDate}&end_date=${endDate}&daily=temperature_2m_max,temperature_2m_min,windspeed_10m_max&timezone=auto`
        );

        const data = await res.json();

        const formatted = data.daily.time.map((date, index) => ({
          date,
          tempMax: data.daily.temperature_2m_max[index],
          tempMin: data.daily.temperature_2m_min[index],
          wind: data.daily.windspeed_10m_max[index],
        }));

        setHistory(formatted);
      } catch (err) {
        console.error(err);
      }
    };

    fetchHistory();
  }, [lat, lon, startDate, endDate]);

  return history;
};

export default useWeatherHistory;