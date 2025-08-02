import AsyncStorage from '@react-native-async-storage/async-storage';
import { WeatherData } from '../types/Weather';

const STORAGE_KEY = 'WEATHER_CACHE';

export const saveWeatherToCache = async (data: WeatherData) => {
  try {
    const json = JSON.stringify(data);
    await AsyncStorage.setItem(STORAGE_KEY, json);
  } catch (error) {
    console.error('Cache yazmaq mümkün olmadı', error);
  }
};

export const getWeatherFromCache = async (): Promise<WeatherData | null> => {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEY);
    return json ? JSON.parse(json) : null;
  } catch (error) {
    console.error('Cache oxumaq mümkün olmadı', error);
    return null;
  }
};
