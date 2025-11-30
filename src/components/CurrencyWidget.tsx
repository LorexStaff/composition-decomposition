/**
 * Виджет курсов валют: отображает текущие курсы USD и EUR к RUB.
 *
 * @param props - Свойства виджета
 * @param props.usdRate - Курс доллара (по умолчанию 90.50)
 * @param props.eurRate - Курс евро (по умолчанию 98.75)
 * @param props.lastUpdate - Время последнего обновления
 */
export const CurrencyWidget = ({
  usdRate = 90.5,
  eurRate = 98.75,
  lastUpdate = "10:15",
}: {
  usdRate?: number;
  eurRate?: number;
  lastUpdate?: string;
}) => {
  return (
    <div className="currency-widget">
      <div className="currency-title">Курсы валют</div>
      <div className="currency-item">
        <span>USD</span>
        <span>{usdRate.toFixed(2)} ₽</span>
      </div>
      <div className="currency-item">
        <span>EUR</span>
        <span>{eurRate.toFixed(2)} ₽</span>
      </div>
      <div className="currency-update">Обновлено: {lastUpdate}</div>
    </div>
  );
};
