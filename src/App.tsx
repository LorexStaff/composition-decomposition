import { MainLayout } from "./components/MainLayout";
import { SearchBox } from "./components/SearchBox";
import { QuickLinks } from "./components/QuickLinks";
import { WeatherWidget } from "./components/WeatherWidget";
import { TimeWidget } from "./components/TimeWidget";
import { CurrencyWidget } from "./components/CurrencyWidget";
import { NewsWidget } from "./components/NewsWidget";

export default function App() {
  return (
    <MainLayout>
      <div className="central-section">
        <SearchBox placeholder="Найти в Яндексе" />
        <QuickLinks />
      </div>

      <aside className="widgets-container">
        <TimeWidget />
        <WeatherWidget
          city="Санкт-Петербург"
          temperature={-2}
          condition="Снег"
          iconUrl="https://yastatic.net/weather/i/icons/blueye/color/svg/13.svg"
        />
        <CurrencyWidget usdRate={89.75} eurRate={97.3} lastUpdate="10:45" />
        <NewsWidget
          headlines={[
            "Главный тренер сборной России покинул пост",
            "Новый сервис Яндекса поможет найти лекарства в аптеках",
          ]}
        />
      </aside>
    </MainLayout>
  );
}
