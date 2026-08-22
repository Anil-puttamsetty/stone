import { useState } from "react";
import LoginComponent from "./components/LoginComponent";
import SidebarComponent from "./components/SidebarComponent";
import HeaderComponent from "./components/HeaderComponent";
import DashboardComponent from "./components/DashboardComponent";
import JobviewComponent from "./components/JobviewComponent";
import QuoteComponet from "./components/QuoteComponent";

type Page = "dashboard" | "quotes" | "jobview";
type Theme = "light" | "dark";

export default function App(): JSX.Element {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(
    localStorage.getItem("isLoggedIn") === "true"
  );
  const [currentPage, setCurrentPage] = useState<Page>("quotes");
  const [showSidebar, setShowSidebar] = useState<boolean>(true);
  const [theme, setTheme] = useState<Theme>("light");

  const toggleSidebar = (): void => {
    setShowSidebar((prev) => !prev);
  };

  const toggleTheme = (): void => {
    setTheme((prev) =>
      prev === "light" ? "dark" : "light"
    );
  };

  const renderPage = (): JSX.Element => {
    switch (currentPage) {
      case "quotes":
        return <QuoteComponet theme={theme} />;

      case "dashboard":
        return <DashboardComponent />;

      case "jobview":
        return <JobviewComponent />;

      default:
        return <DashboardComponent />;
    }
  };

  if (!isLoggedIn) {
    return (
      <LoginComponent
        setIsLoggedIn={setIsLoggedIn}
      />
    );
  }

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        overflow: "hidden",
        backgroundColor:
          theme === "light" ? "#f5f7f9" : "#111827",
      }}
    >
      <SidebarComponent
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        showSidebar={showSidebar}
        toggleSidebar={toggleSidebar}
        theme={theme}
      />

      <div
        style={{
          position: "fixed",
          top: 0,
          left: showSidebar ? "280px" : "0px",
          right: 0,
          height: "64px",
          zIndex: 1000,
          transition: "left 0.3s ease",
        }}
      >
        <HeaderComponent
          toggleSidebar={toggleSidebar}
          theme={theme}
          toggleTheme={toggleTheme}
          setIsLoggedIn={setIsLoggedIn}
        />
      </div>

      <main
        style={{
          position: "fixed",
          top: "64px",
          left: showSidebar ? "280px" : "0px",
          right: 0,
          bottom: 0,
          overflowY: "auto",
          overflowX: "hidden",
          backgroundColor:
            theme === "light" ? "#f5f7f9" : "#111827",
          transition: "left 0.3s ease",
        }}
      >
        {renderPage()}
      </main>
    </div>
  );
}