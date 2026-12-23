import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import WeatherForm from "./Components/WeatherForm";
import { useState } from "react";
import ListWheaterData from "./Components/ListWheaterData";

function App() {
  const [weatherData, setWeatherData] = useState([]);
  const handleWeatherSubmit = (data) => {
    setWeatherData((prevData) => [...prevData, data]);
  };
  return (
    <>
      <WeatherForm onSubmit={handleWeatherSubmit} />
      <ListWheaterData data={weatherData} />
    </>
  );
}

export default App;
