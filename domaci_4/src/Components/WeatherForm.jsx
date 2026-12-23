import { useState } from "react";

const WeatherForm = ({ onSubmit }) => {
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [temperature, setTemperature] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ city, country, temperature });
    setCity("");
    setCountry("");
    setTemperature("");
  };

  const handleChangeName = (e) => {
    const { name, value } = e.target;
    if (name === "city") {
      if (value.trim() === "") {
        return;
      }
      setCity(value);
    } else if (name === "country") {
      if (value.trim() === "") {
        return;
      }
      setCountry(value);
    } else if (name === "temperature") {
      if (value.trim() === "") {
        return;
      }
      setTemperature(value);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-50 mx-auto mt-3 border rounded p-4">
      <div className="mb-3">
        <label htmlFor="city" className="form-label">
          City:
        </label>
        <input
          type="text"
          id="city"
          className="form-control"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          required
        />
      </div>

      <div className="mb-3">
        <label htmlFor="country" className="form-label">
          Country:
        </label>
        <input
          type="text"
          id="country"
          className="form-control"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          required
        />
      </div>

      <div className="mb-3">
        <label htmlFor="temperature" className="form-label">
          Temperature:
        </label>
        <input
          type="number"
          id="temperature"
          className="form-control"
          value={temperature}
          onChange={(e) => setTemperature(e.target.value)}
          required
        />
      </div>

      <div className="text-center">
        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </div>
    </form>
  );
};

export default WeatherForm;
