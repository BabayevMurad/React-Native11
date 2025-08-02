import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { WeatherData } from '../types/Weather';

const WeatherDisplay: React.FC<{ data: WeatherData }> = ({ data }) => {
  const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  return (
    <View style={styles.container}>
      <Text style={styles.city}>{data.name}</Text>
      <Image source={{ uri: iconUrl }} style={styles.icon} />
      <Text style={styles.temp}>{Math.round(data.main.temp)}°C</Text>
      <Text style={styles.desc}>{data.weather[0].description}</Text>
    </View>
  );
};

export default WeatherDisplay;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 16,
  },
  city: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  icon: {
    width: 100,
    height: 100,
  },
  temp: {
    fontSize: 32,
    fontWeight: '600',
  },
  desc: {
    fontSize: 18,
    textTransform: 'capitalize',
  },
});
