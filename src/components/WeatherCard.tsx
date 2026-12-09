import type { CachedWeather, GeoResult, Units } from '../types';
import { describeWeather, toFahrenheit, weatherIcon } from '../utils';

type WeatherCardProps = {
  place: GeoResult;
  weather: CachedWeather;
  units: Units;
};

export function WeatherCard({ place, weather, units }: WeatherCardProps) {
  const temp = units === 'imperial' ? toFahrenheit(weather.tempC) : weather.tempC;
  const symbol = units === 'imperial' ? '°F' : '°C';
  const describedWeather = describeWeather(weather.code);
  const wIcon = weatherIcon(weather.code);
  return (
    <article>
      <h2>{place.name}</h2>
      {place.country && <p>{place.country}</p>}
      <p className="temperature">
        {temp}
        {symbol}
      </p>
      <p>
        {describedWeather} {wIcon}
      </p>
    </article>
  );
}
