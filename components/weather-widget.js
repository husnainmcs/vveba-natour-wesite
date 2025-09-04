'use client';
import { useState, useEffect } from 'react';
import {
    WiDaySunny, WiCloudy, WiRain, WiSnow, WiThunderstorm,
    WiFog, WiDayCloudy, WiHumidity, WiStrongWind
} from 'react-icons/wi';
import { FaTemperatureHigh, FaMapMarkerAlt, FaSync } from 'react-icons/fa';

const WeatherWidget = () => {
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [location, setLocation] = useState(null);

    const fetchWeather = async (lat, lon) => {
        try {
            setLoading(true);
            setError(null);

            const response = await fetch(`/api/weather?lat=${lat}&lon=${lon}`);

            if (!response.ok) {
                throw new Error(`API request failed with status ${response.status}`);
            }

            const data = await response.json();

            if (data.cod && data.cod !== 200) {
                throw new Error(data.message || 'Weather data unavailable');
            }

            setWeather(data);

            // Fetch location name
            try {
                const locationResponse = await fetch(
                    `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
                );

                if (locationResponse.ok) {
                    const locationData = await locationResponse.json();
                    setLocation(locationData.city || locationData.locality || 'Your Location');
                }
            } catch {
                setLocation(`${lat.toFixed(2)}, ${lon.toFixed(2)}`);
            }

            setLoading(false);
        } catch (err) {
            console.error('Weather fetch error:', err);
            setError('Using demo data: ' + err.message);

            // Mock fallback data
            const mockWeather = {
                main: {
                    temp: Math.floor(Math.random() * 30) + 10,
                    feels_like: Math.floor(Math.random() * 30) + 10,
                    humidity: Math.floor(Math.random() * 50) + 30
                },
                weather: [{ id: 800, description: 'Sunny' }],
                wind: { speed: Math.floor(Math.random() * 20) + 5 },
                name: 'Current Location'
            };

            setWeather(mockWeather);
            setLocation('Current Location');
            setLoading(false);
        }
    };

    const getWeatherIcon = (conditionCode) => {
        if (conditionCode >= 200 && conditionCode < 300) return <WiThunderstorm />;
        if (conditionCode >= 300 && conditionCode < 400) return <WiRain />;
        if (conditionCode >= 500 && conditionCode < 600) return <WiRain />;
        if (conditionCode >= 600 && conditionCode < 700) return <WiSnow />;
        if (conditionCode >= 700 && conditionCode < 800) return <WiFog />;
        if (conditionCode === 800) return <WiDaySunny />;
        if (conditionCode > 800) return <WiCloudy />;
        return <WiDayCloudy />;
    };

    useEffect(() => {
        if (!navigator.geolocation) {
            setError('Geolocation is not supported by your browser');
            fetchWeather(40.7128, -74.0060); // Default NY
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                fetchWeather(latitude, longitude);
            },
            () => {
                setError('Location access denied. Using default location.');
                fetchWeather(40.7128, -74.0060);
            }
        );
    }, []);

    const handleRefresh = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;
                    fetchWeather(latitude, longitude);
                },
                () => {
                    if (weather && weather.coord) {
                        fetchWeather(weather.coord.lat, weather.coord.lon);
                    } else {
                        fetchWeather(40.7128, -74.0060);
                    }
                }
            );
        }
    };

    if (loading) {
        return (
            <div className="weather">
                <div className="weather__container">
                    <div className="weather__loading">
                        <div className="weather__spinner"></div>
                        Loading weather data...
                    </div>
                </div>
            </div>
        );
    }

    return (
        <>
            <div className="u-center-text">
                <h2 className="heading-secondary">Real-Time Weather Widget</h2>
            </div>
            <div className="weather">
                <div className="weather__container">

                    <div className="weather__header">
                        <div className="weather__title">
                            <FaMapMarkerAlt className="weather__location-icon" />
                            <h2 className="weather__location">{location || weather.name || 'Current Location'}</h2>
                        </div>
                        <button className="weather__refresh" onClick={handleRefresh}>
                            <FaSync />
                        </button>
                    </div>

                    {error && <div className="weather__warning">{error}</div>}

                    <div className="weather__main">
                        <div className="weather__icon">{getWeatherIcon(weather.weather[0].id)}</div>
                        <div className="weather__temp">{Math.round(weather.main.temp)}°C</div>
                        <div className="weather__condition">{weather.weather[0].description}</div>
                    </div>

                    <div className="weather__details">
                        <div className="weather__detail">
                            <FaTemperatureHigh className="weather__detail-icon" />
                            <span className="weather__detail-label">Feels like</span>
                            <span className="weather__detail-value">{Math.round(weather.main.feels_like)}°C</span>
                        </div>

                        <div className="weather__detail">
                            <WiHumidity className="weather__detail-icon" />
                            <span className="weather__detail-label">Humidity</span>
                            <span className="weather__detail-value">{weather.main.humidity}%</span>
                        </div>

                        <div className="weather__detail">
                            <WiStrongWind className="weather__detail-icon" />
                            <span className="weather__detail-label">Wind</span>
                            <span className="weather__detail-value">{Math.round(weather.wind.speed * 3.6)} km/h</span>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default WeatherWidget;
