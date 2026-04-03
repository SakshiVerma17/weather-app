import { useEffect, useState } from "react";

export const useAirQuality = (lat, lon) => {
  const [data, setData] = useState(null);

  useEffect(() => {
    if (!lat || !lon) return;

    const fetchAQI = async () => {
      try {
        const res = await fetch(
          `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&hourly=pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide`
        );
        const json = await res.json();
        setData(json);
      } catch (err) {
        console.error(err);
      }
    };

    fetchAQI();
  }, [lat, lon]);

  return data;
};