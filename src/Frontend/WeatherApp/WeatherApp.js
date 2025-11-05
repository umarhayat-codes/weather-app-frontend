import React, { useState } from "react";
import { Input, message, Spin } from "antd";
import { CloudOutlined } from "@ant-design/icons";
import axios from "axios";
import WeatherInfoShow from "./WeatherShowInfo";
import "bootstrap/dist/css/bootstrap.min.css";

const WeatherApp = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showWeatherInfo, setShowWeatherInfo] = useState(false);

  const handleShowWeatherInfo = (data) => {
    setWeather(data);
    setShowWeatherInfo(true);
  };

  const onSearch = async (city) => {
    if (!city) return message.warning("Please enter a city name.");

    try {
      setLoading(true);
     const res = await axios.get(`http://127.0.0.1:8000/weather/city?city=${city}`);

      if (res.data.error) {
        message.error("City not found!");
        setWeather(null);
        setShowWeatherInfo(false);
      } else {
        message.success("Weather loaded!");
        console.log('res.data', res.data)
        handleShowWeatherInfo(res.data); // 👈 call function to show WeatherInfoShow
      }
    } catch (err) {
      console.error("Error:", err);
      message.error("Error fetching weather data");
      setWeather(null);
      setShowWeatherInfo(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        backgroundColor: "#000",
        minHeight: "100vh",
        color: "#fff",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px 20px",
      }}
    >
      {showWeatherInfo && weather ? (
        <div style={{ width: "90%", maxWidth: "900px" }}>
          <WeatherInfoShow weather={weather} />
        </div>
      ) : (
        <div className="text-center">
          <div className="d-flex align-items-center justify-content-center" style={{ gap: "8px" }}>
            <CloudOutlined style={{ fontSize: 28, color: "#8BB4FF" }} />
            <h3>Weather App</h3>
          </div>

          <h2 className="mt-5">
            Welcome to <span style={{ color: "#8BB4FF" }}>Weather App</span>
          </h2>
          <p style={{ opacity: 0.7 }}>Choose a location to see weather forecast</p>

          <div style={{ width: "400px", maxWidth: "90%", margin: "30px auto" }}>
            <Input.Search
              enterButton="Search"
              placeholder="Search Location"
              size="large"
              onSearch={onSearch}
              loading={loading}
            />
          </div>

          {loading && <Spin size="large" />}
        </div>
      )}
    </div>
  );
};

export default WeatherApp;
