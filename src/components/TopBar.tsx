import { ServiceLink } from "./ServiceLink";

/**
 * Верхняя панель навигации: отображает логотип Яндекса, сервисы (Почта, Диск и т.д.), поиск в сервисах и аватар пользователя.
 *
 * @example
 * ```tsx
 * <TopBar services={["Почта", "Диск", "Карты"]} />
 * ```
 *
 * @param props - Свойства верхней панели
 * @param props.services - Массив названий сервисов для отображения
 */
export const TopBar = ({
  services = ["Почта", "Диск", "Маркет", "Карты"],
}: {
  services?: string[];
}) => {
  return (
    <div className="top-bar">
      <div className="logo">Yandex</div>

      <div className="services">
        {services.map((service) => (
          <ServiceLink key={service} name={service} />
        ))}
      </div>

      <div className="user">
        <button className="search-in-services">🔍 Поиск по сервисам</button>
        <div className="avatar">👤</div>
      </div>
    </div>
  );
};
