/**
 * Быстрые ссылки под поиском: переход к специализированным поискам (Картинки, Видео, Новости и т.д.).
 *
 * @param props - Свойства блока
 * @param props.links - Массив ссылок в формате { title: string, url: string }
 */
export const QuickLinks = ({
  links = [
    { title: "Картинки", url: "/images" },
    { title: "Видео", url: "/video" },
    { title: "Карты", url: "/maps" },
    { title: "Маркет", url: "/market" },
    { title: "Новости", url: "/news" },
  ],
}: {
  links?: { title: string; url: string }[];
}) => {
  return (
    <div className="quick-links">
      {links.map((link) => (
        <a key={link.title} href={link.url} className="quick-link">
          {link.title}
        </a>
      ))}
    </div>
  );
};
