import * as Location from 'expo-location';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import WeatherDisplay from '../components/WeatherDisplay';
import { fetchWeatherByCity, fetchWeatherByCoords } from '../services/weatherService';
import { WeatherData } from '../types/Weather';
import { getWeatherFromCache, saveWeatherToCache } from '../utils/storage';

const HomeScreen = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  const loadWeatherFromLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('İcazə yoxdur', 'Lokasiya icazəsi tələb olunur.');
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      const data = await fetchWeatherByCoords(location.coords.latitude, location.coords.longitude);
      setWeather(data);
      await saveWeatherToCache(data);
    } catch (error) {
      const cached = await getWeatherFromCache();
      if (cached) setWeather(cached);
    } finally {
      setLoading(false);
    }
  };

  const loadWeatherByCity = async () => {
    setLoading(true);
    try {
      console.log('Sending request for city:', city); // <--- Əlavə et
      const data = await fetchWeatherByCity(city);
      console.log('Weather received:', data); // <--- Əlavə et
      setWeather(data);
      await saveWeatherToCache(data);
    } catch (err) {
      console.error('Error in city fetch:', err); // <--- Əlavə et
      Alert.alert('Xəta', 'Şəhər tapılmadı və ya internet yoxdu.');
      const cached = await getWeatherFromCache();
      if (cached) setWeather(cached);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    loadWeatherFromLocation();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hava Proqnozu</Text>
      <TextInput
        style={styles.input}
        placeholder="Şəhər adı daxil et"
        value={city}
        onChangeText={setCity}
      />
      <Button title="Sorğu göndər" onPress={loadWeatherByCity} />
      {loading ? (
        <ActivityIndicator size="large" style={{ marginTop: 20 }} />
      ) : weather ? (
        <WeatherDisplay data={weather} />
      ) : (
        <Text style={{ marginTop: 20 }}>Məlumat tapılmadı</Text>
      )}
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    padding: 20,
    marginTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#888',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
});
