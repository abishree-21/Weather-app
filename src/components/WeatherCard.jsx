function WeatherCard({ data }) {
  if (!data || !data.current) return null;

  return (
    <div className="weather-card">
      <h2>{data.city} Weather</h2>

      <p>🌡 Temperature: {data.current.temperature_2m} °C</p>
      <p>💧 Humidity: {data.current.relative_humidity_2m} %</p>
      <p>🌬 Wind Speed: {data.current.wind_speed_10m} km/h</p>
      <p>🧭 Wind Direction: {data.current.wind_direction_10m}°</p>
      <p>🔵 Pressure: {data.current.pressure_msl} hPa</p>
    </div>
  );
}

export default WeatherCard;