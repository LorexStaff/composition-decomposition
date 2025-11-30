/**
 * Центральный поиск: поисковая строка с кнопками голосового ввода, скриншотов и быстрых фильтров.
 *
 * @param props - Свойства поисковой строки
 * @param props.placeholder - Текст-подсказка в поле ввода
 * @param props.onSearch - Callback при отправке поиска
 */
export const SearchBox = ({
  placeholder = "Найти в Яндексе",
  onSearch,
}: {
  placeholder?: string;
  onSearch?: (query: string) => void;
}) => {
  return (
    <div className="search-box">
      <input
        type="text"
        placeholder={placeholder}
        className="search-input"
        onKeyDown={(e) =>
          e.key === "Enter" && onSearch?.(e.currentTarget.value)
        }
      />

      <div className="search-buttons">
        <button className="voice-btn">🎤</button>
        <button className="screenshot-btn">🖼️</button>
        <button className="search-btn">Найти</button>
      </div>
    </div>
  );
};
