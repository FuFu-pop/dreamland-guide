
import { useEffect, useState } from "react";
import "./styles/App.css";
import { navigation } from "./data/navigation";
import { toolGroups } from "./data/toolGroups";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import MobileNav from "./components/MobileNav";
import BackToTop from "./components/BackToTop";
import ToolContent from "./components/ToolContent";
import PageRenderer from "./layouts/PageRenderer";
import useBackToTop from "./hooks/useBackToTop";
import useToolGroupScroll from "./hooks/useToolGroupScroll";
import useAppNavigation from "./hooks/useAppNavigation";

/* ===== 主程式 ===== */

export default function App() {
  const {
    activePage,
    selectedTool,
    selectedToolGroupId,
    selectedDatabaseItem,
    goToPage,
    selectTool,
    backToTools,
    selectDatabaseItem,
    backToDatabase,
    scrollToTop,
  } = useAppNavigation();

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("dreamland-dark-mode") === "true";
  });

  useEffect(() => {
    localStorage.setItem("dreamland-dark-mode", String(darkMode));
  }, [darkMode]);
  const showBackToTop = useBackToTop();

  useToolGroupScroll({
    activePage,
    selectedTool,
    selectedToolGroupId,
  });

  return (
    <div className={`app-shell ${darkMode ? "dark" : ""}`}>
      <Sidebar
        items={navigation}
        activePage={activePage}
        onNavigate={goToPage}
      />

      <main className="main-area">
        <Topbar
          darkMode={darkMode}
          onToggleTheme={() => setDarkMode((previous) => !previous)}
        />

        <div className="page-content">
          <PageRenderer
            activePage={activePage}
            navigation={navigation}
            toolGroups={toolGroups}
            selectedTool={selectedTool}
            selectedToolGroupId={selectedToolGroupId}
            selectedDatabaseItem={selectedDatabaseItem}
            onNavigate={goToPage}
            onSelectTool={selectTool}
            onBackToTools={backToTools}
            onSelectDatabaseItem={selectDatabaseItem}
            onBackToDatabase={backToDatabase}
          >
            {selectedTool && <ToolContent toolId={selectedTool.id} />}
          </PageRenderer>
        </div>

        <footer className="page-footer">
          <span>本站僅交流與查詢遊戲資訊使用。</span>
          <span>
            如有侵權疑慮，敬請透過
            <a
              href="https://github.com/FuFu-pop/dreamland-guide/issues"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub Issues
            </a>
            聯絡作者，將盡速移除。
          </span>
        </footer>
      </main>

      <MobileNav
        items={navigation}
        activePage={activePage}
        onNavigate={goToPage}
      />

      <BackToTop visible={showBackToTop} onClick={scrollToTop} />
    </div>
  );
}
