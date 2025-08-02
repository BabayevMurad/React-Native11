import axios from 'axios';
import { WeatherData } from '../types/Weather';

const API_KEY = 'd0b94e1935cba0d3040833b1250572e8';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

export const fetchWeatherByCity = async (city: string): Promise<WeatherData> => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        q: city,
        appid: API_KEY,
        units: 'metric',
      },
    });
    console.log('Weather data:', response.data); // <--- Əlavə et
    return response.data;
  } catch (error: any) {
      console.error('City fetch error:', error.response?.data || error.message); // <--- Əlavə et
      throw error;
  }
};


export const fetchWeatherByCoords = async (
  lat: number,
  lon: number
): Promise<WeatherData> => {
  const response = await axios.get(BASE_URL, {
    params: {
      lat,
      lon,
      appid: API_KEY,
      units: 'metric',
    },
  });
  return response.data;
};
