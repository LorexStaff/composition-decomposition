import { Footer } from "./Footer";
import { TopBar } from "./TopBar";

/**
 * Корневой макет страницы: определяет общую структуру (верхняя панель, центральный контент, футер).
 *
 * @remarks
 * Использует CSS Grid для адаптивного расположения областей.
 * Центральная область занимает 80% ширины экрана по центру.
 */
export const MainLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="main-layout">
      <header>
        <TopBar />
      </header>

      <main className="main-content">{children}</main>

      <footer>
        <Footer />
      </footer>
    </div>
  );
};
