/**
 * Нижняя панель страницы: содержит служебные ссылки (Реклама, Вакансии, Условия использования) и копирайт.
 *
 * @param props - Свойства футера
 * @param props.links - Массив ссылок в формате { text: string, url: string }
 */
export const Footer = ({
  links = [
    { text: "Реклама", url: "/ads" },
    { text: "Вакансии", url: "/jobs" },
    { text: "Условия использования", url: "/terms" },
    { text: "Справка", url: "/help" },
  ],
}: {
  links?: { text: string; url: string }[];
}) => {
  return (
    <div className="footer">
      <div className="footer-links">
        {links.map((link) => (
          <a key={link.text} href={link.url} className="footer-link">
            {link.text}
          </a>
        ))}
      </div>
      <div className="copyright">
        © 1997–{new Date().getFullYear()} ООО «Яндекс»
      </div>
    </div>
  );
};
