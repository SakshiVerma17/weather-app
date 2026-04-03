const getLocation = async (city) => {
  try {
    // CITY SEARCH
    if (city) {
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
      );
      const data = await res.json();

      if (!data.results || data.results.length === 0) {
        return null; // ❌ DON'T THROW
      }

      return {
        lat: data.results[0].latitude,
        lon: data.results[0].longitude,
      };
    }

    // GPS
    return new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          resolve({
            lat: pos.coords.latitude,
            lon: pos.coords.longitude,
          });
        },
        () => {
          resolve(null); // ❌ DON'T THROW
        }
      );
    });

  } catch (err) {
    console.log(err);
    return null;
  }
};

export default getLocation;