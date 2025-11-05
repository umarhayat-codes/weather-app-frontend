import React from "react";
import { Routes, Route } from "react-router-dom";
import WeatherInfoShow from "./WeatherApp/WeatherShowInfo";
import WeatherApp from "./WeatherApp/WeatherApp";

export default function Frontend() {
  return (
    <Routes>
      <Route path="/" element={<WeatherApp />} />
      <Route path="weather-info" element={<WeatherInfoShow />} />
    </Routes>
  );
}
