/**
 * Виджет погоды: отображает текущую температуру, иконку погоды и краткий прогноз для региона пользователя.
 *
 * @param props - Свойства виджета
 * @param props.city - Название города
 * @param props.temperature - Текущая температура в °C
 * @param props.condition - Описание погоды (например, "Облачно")
 * @param props.iconUrl - URL иконки погоды
 */
export const WeatherWidget = ({
  city = "Москва",
  temperature = 15,
  condition = "Ясно",
  iconUrl = "https://yastatic.net/weather/i/icons/blueye/color/svg/01.svg",
}: {
  city?: string;
  temperature?: number;
  condition?: string;
  iconUrl?: string;
}) => {
  return (
    <div className="weather-widget">
      <div className="weather-location">{city}</div>
      <div className="weather-main">
        <img src={iconUrl} alt={condition} className="weather-icon" />
        <span className="temperature">{temperature}°</span>
      </div>
      <div className="weather-condition">{condition}</div>
    </div>
  );
};
