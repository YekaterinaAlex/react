import type { CachedWeather, GeoResult, Units } from '../types';
import { describeWeather, formatTemp, weatherIcon } from '../utils';

type WeatherCardProps = {
  place: GeoResult;
  weather: CachedWeather;
  units: Units;
};

export function WeatherCard({ place, weather, units }: WeatherCardProps) {
  const describedWeather = describeWeather(weather.code);
  const wIcon = weatherIcon(weather.code);

  return (
    <article>
      <h2>{place.name}</h2>
      {place.country && <p>{place.country}</p>}
      <p className="temperature">{formatTemp(weather.tempC, units)}</p>
      <p>
        {describedWeather} {<span aria-hidden="true">{wIcon}</span>}
      </p>
    </article>
  );
}
