
import React from "react";
import { Card, Row, Col } from "antd";
import {
  CloudOutlined,
  ThunderboltOutlined,
  SunOutlined,
} from "@ant-design/icons";

const WeatherInfoShow = ({ weather }) => {
  // Sample data for demo
  const defaultWeather = {
    city: "Porto Alegre",
    country: "RS",
    day: "Segunda-feira, 15 de maio de 2023",
    time: "21:39",
    feels_like: 28,
    temp_min: 26,
    temp_max: 32,
    rain_probability: 0,
    wind_speed: 8,
    humidity: 40,
    uv_index: 5,
    next_days_temperature: {
      Tomorrow: { temp: 32, condition: "thunderstorm" },
      Wednesday: { temp: 32, condition: "rain" },
      Thursday: { temp: 32, condition: "clouds" },
      Friday: { temp: 32, condition: "cloudy" },
      Saturday: { temp: 32, condition: "sunny" }
    }
  };

  const data = weather || defaultWeather;

  const getWeatherIcon = (condition) => {
    switch(condition) {
      case "thunderstorm":
        return <ThunderboltOutlined style={{ fontSize: "40px", color: "#fff" }} />;
      case "rain":
        return <CloudOutlined style={{ fontSize: "40px", color: "#fff" }} />;
      case "clouds":
        return <CloudOutlined style={{ fontSize: "40px", color: "#fff" }} />;
      case "cloudy":
        return <CloudOutlined style={{ fontSize: "40px", color: "#fff" }} />;
      case "sunny":
        return <SunOutlined style={{ fontSize: "40px", color: "#FFAA00" }} />;
      default:
        return <CloudOutlined style={{ fontSize: "40px", color: "#fff" }} />;
    }
  };

  return (
    <div style={{ 
    //   background: "linear-gradient(180deg, #0a1929 0%, #1a2332 100%)", 
      minHeight: "100vh",
      padding: "20px"
    }}>
      <Row gutter={[20, 20]}>
        {/* LEFT SIDE - Main Weather Card */}
        <Col xs={24} lg={12}>
          <Card
            bordered={false}
            style={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              borderRadius: "16px",
              height: "400px",
              position: "relative",
              overflow: "hidden"
            }}
            bodyStyle={{ 
              padding: "24px",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between"
            }}
          >
            {/* Decorative stars */}
            <div style={{
              position: "absolute",
              top: "30%",
              left: "20%",
              width: "4px",
              height: "4px",
              background: "rgba(255,255,255,0.6)",
              borderRadius: "50%"
            }} />
            <div style={{
              position: "absolute",
              top: "45%",
              left: "15%",
              width: "3px",
              height: "3px",
              background: "rgba(255,255,255,0.5)",
              borderRadius: "50%"
            }} />
            <div style={{
              position: "absolute",
              top: "60%",
              left: "25%",
              width: "2px",
              height: "2px",
              background: "rgba(255,255,255,0.4)",
              borderRadius: "50%"
            }} />

            {/* Top Section */}
            <div>
              <Row justify="space-between" align="top">
                <Col>
                  <div style={{ color: "#fff", fontSize: "18px", fontWeight: "600", marginBottom: "4px" }}>
                    {data.city}, {data.country}
                  </div>
                  <div style={{ color: "rgba(255,255,255,0.8)", fontSize: "13px" }}>
                    {data.day}
                  </div>
                </Col>
                <Col>
                  <div style={{ color: "#fff", fontSize: "20px", fontWeight: "600" }}>
                    {data.time}
                  </div>
                </Col>
              </Row>
            </div>

            {/* UV Index line */}
            <div style={{
              position: "absolute",
              right: "0",
              top: "50%",
              transform: "translateY(-50%)",
              borderLeft: "2px dashed rgba(255,255,255,0.3)",
              height: "80%",
              display: "flex",
              alignItems: "center"
            }}>
              <div style={{
                color: "rgba(255,255,255,0.7)",
                fontSize: "11px",
                transform: "rotate(90deg)",
                whiteSpace: "nowrap",
                marginLeft: "40px"
              }}>
                UV Index
              </div>
            </div>

            {/* Bottom Section - Temperature and Icon */}
            <div>
              <Row justify="space-between" align="end">
                <Col>
                  <div style={{ 
                    color: "#fff", 
                    fontSize: "72px", 
                    fontWeight: "300",
                    lineHeight: "1",
                    marginBottom: "8px"
                  }}>
                    {data.feels_like}°<span style={{ fontSize: "48px" }}>C</span>
                  </div>
                  <div style={{ color: "rgba(255,255,255,0.9)", fontSize: "14px" }}>
                    {data.temp_min}° / {data.temp_max}° — Few Clouds
                  </div>
                </Col>
                <Col>
                  <div style={{ 
                    position: "relative",
                    width: "120px",
                    height: "100px"
                  }}>
                    {/* Sun */}
                    <div style={{
                      position: "absolute",
                      right: "20px",
                      top: "0",
                      width: "50px",
                      height: "50px",
                      background: "#FDB813",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}>
                      <div style={{
                        position: "absolute",
                        top: "-8px",
                        left: "10px",
                        color: "#FFF8DC",
                        fontSize: "20px"
                      }}>✨</div>
                    </div>
                    {/* Cloud */}
                    <div style={{
                      position: "absolute",
                      left: "0",
                      bottom: "10px"
                    }}>
                      <CloudOutlined style={{ fontSize: "80px", color: "rgba(255,255,255,0.95)" }} />
                    </div>
                  </div>
                </Col>
              </Row>
            </div>
          </Card>
        </Col>

        {/* RIGHT SIDE - Details Card */}
        <Col xs={24} lg={12}>
          <Card
            bordered={false}
            style={{
              background: "#1a2332",
              borderRadius: "16px",
              height: "400px"
            }}
            bodyStyle={{ 
              padding: "24px",
              color: "#fff"
            }}
          >
            <div style={{ fontSize: "14px", color: "rgba(255,255,255,0.6)", marginBottom: "20px" }}>
              Detalhes de dara hoje
            </div>

            {/* Details List */}
            <div style={{ marginBottom: "24px" }}>
              <Row justify="space-between" style={{ marginBottom: "16px" }}>
                <Col style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px" }}>Feels Like</Col>
                <Col style={{ color: "#fff", fontSize: "14px", fontWeight: "500" }}>{data.feels_like}°C</Col>
              </Row>
              <Row justify="space-between" style={{ marginBottom: "16px" }}>
                <Col style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px" }}>Probability of Rain</Col>
                <Col style={{ color: "#fff", fontSize: "14px", fontWeight: "500" }}>{data.rain_probability}%</Col>
              </Row>
              <Row justify="space-between" style={{ marginBottom: "16px" }}>
                <Col style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px" }}>Wind Speed</Col>
                <Col style={{ color: "#fff", fontSize: "14px", fontWeight: "500" }}>{data.wind_speed} km/h</Col>
              </Row>
              <Row justify="space-between" style={{ marginBottom: "16px" }}>
                <Col style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px" }}>Air Humidity</Col>
                <Col style={{ color: "#fff", fontSize: "14px", fontWeight: "500" }}>{data.humidity}%</Col>
              </Row>
              <Row justify="space-between" style={{ marginBottom: "16px" }}>
                <Col style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px" }}>UV Index</Col>
                <Col style={{ color: "#fff", fontSize: "14px", fontWeight: "500" }}>{data.uv_index}</Col>
              </Row>
            </div>

            <div style={{ 
              borderTop: "1px solid rgba(255,255,255,0.1)", 
              paddingTop: "20px" 
            }}>
              <div style={{ fontSize: "14px", color: "rgba(255,255,255,0.6)", marginBottom: "16px" }}>
                Previsão para 5 dias
              </div>

              {/* 5 Day Forecast */}
              <Row gutter={8}>
                {Object.entries(data.next_days_temperature).map(([day, info], index) => (
                  <Col key={index} span={4} style={{ textAlign: "center" }}>
                    <div style={{ 
                      color: "rgba(255,255,255,0.7)", 
                      fontSize: "12px",
                      marginBottom: "8px"
                    }}>
                      {day}
                    </div>
                    <div style={{ marginBottom: "8px" }}>
                      {getWeatherIcon(info.condition)}
                    </div>
                    <div style={{ 
                      color: "#fff", 
                      fontSize: "13px",
                      fontWeight: "500"
                    }}>
                      {info.temp}° <span style={{ color: "rgba(255,255,255,0.5)" }}>28°</span>
                    </div>
                  </Col>
                ))}
              </Row>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default WeatherInfoShow;