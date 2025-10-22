import React, { useState } from "react";
import axios from "axios";

interface WeatherData {
  current_condition: { temp_C: string; weatherDesc: { value: string }[] }[];
}

const Weather: React.FC = () => {
  const [city, setCity] = useState("");
  const [data, setData] = useState<WeatherData | null>(null);

  const handleSearch = async () => {
    try {
      const res = await axios.get(`https://wttr.in/${city}?format=j1`);
      setData(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h2>Ứng dụng thời tiết</h2>
      <input
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Nhập tên thành phố"
      />
      <button onClick={handleSearch}>Tìm</button>
      {data && (
        <div>
          <p>Nhiệt độ: {data.current_condition[0].temp_C} °C</p>
          <p>Tình trạng: {data.current_condition[0].weatherDesc[0].value}</p>
        </div>
      )}
    </div>
  );
};

export default Weather;
