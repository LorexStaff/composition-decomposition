import { useEffect, useState } from "react";

/**
 * Виджет текущего времени: отображает часы, минуты и дату в формате "Сб, 30 ноября".
 *
 * @remarks
 * Автоматически обновляется каждую минуту.
 *
 * @param props - Свойства виджета
 * @param props.timezone - Часовой пояс (по умолчанию "Europe/Moscow")
 */
export const TimeWidget = ({
  timezone = "Europe/Moscow",
}: {
  timezone?: string;
}) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const formattedTime = currentTime.toLocaleTimeString("ru-RU", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: timezone,
  });

  const formattedDate = currentTime.toLocaleDateString("ru-RU", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });

  return (
    <div className="time-widget">
      <div className="current-time">{formattedTime}</div>
      <div className="current-date">{formattedDate}</div>
    </div>
  );
};
