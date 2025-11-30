/**
 * Виджет кратких новостей: отображает 1-2 самые важные новости с заголовками и источниками.
 *
 * @remarks
 * Не является основной лентой новостей! Показывает только топовые события.
 *
 * @param props - Свойства виджета
 * @param props.headlines - Массив заголовков новостей
 * @param props.source - Источник новости (например, "РИА Новости")
 */
export const NewsWidget = ({
  headlines = [
    "Курс рубля вырос на фоне нефтяных котировок",
    "Новый законопроект о цифровых активах принят в первом чтении",
  ],
  source = "Яндекс.Новости",
}: {
  headlines?: string[];
  source?: string;
}) => {
  return (
    <div className="news-widget">
      <div className="news-title">Новости</div>
      <div className="news-content">
        {headlines.slice(0, 2).map((headline, i) => (
          <div key={i} className="news-item">
            <span className="bullet">•</span>
            <a href="#" className="news-link">
              {headline}
            </a>
          </div>
        ))}
      </div>
      <div className="news-source">Источник: {source}</div>
    </div>
  );
};
