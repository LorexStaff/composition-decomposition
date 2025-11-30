/**
 * Иконка или текстовая ссылка на сервис Яндекса (Почта, Диск, Маркет и т.д.).
 *
 * @param props - Свойства ссылки
 * @param props.name - Название сервиса
 * @param props.iconUrl - URL иконки (опционально)
 * @param props.isActive - Выделить как активный сервис
 */
export const ServiceLink = ({
  name,
  iconUrl,
  isActive = false,
}: {
  name: string;
  iconUrl?: string;
  isActive?: boolean;
}) => {
  return (
    <a href="#" className={`service-link ${isActive ? "active" : ""}`}>
      {iconUrl ? (
        <img src={iconUrl} alt={name} className="service-icon" />
      ) : (
        name
      )}
    </a>
  );
};
