import { useState } from "react";
import logo from "../assets/colonial.jpg";

type Page = "dashboard" | "quotes" | "jobview";
type Theme = "light" | "dark";

interface SidebarComponentProps {
  currentPage: Page;
  setCurrentPage: React.Dispatch<React.SetStateAction<Page>>;
  showSidebar: boolean;
  toggleSidebar: () => void;
  theme: Theme;
}

interface MenuItemProps {
  icon: string;
  label: string;
  onClick?: () => void;
  active?: boolean;
}

export default function SidebarComponent({
  currentPage,
  setCurrentPage,
  showSidebar,
  toggleSidebar,
  theme,
}: SidebarComponentProps): JSX.Element {
  const [showCRM, setShowCRM] = useState<boolean>(false);
  const [showQuotes, setShowQuotes] = useState<boolean>(true);
  const [showProject, setShowProject] = useState<boolean>(false);

  const isDark = theme === "dark";

  const MenuItem = ({
    icon,
    label,
    onClick,
    active = false,
  }: MenuItemProps): JSX.Element => (
    <div
      onClick={onClick}
      className="d-flex align-items-center"
      style={{
        height: "36px",
        padding: "0 12px",
        margin: "1px 6px",
        borderRadius: "5px",
        cursor: onClick ? "pointer" : "default",
        backgroundColor: active
          ? isDark
            ? "#164e4a"
            : "#d9f7f5"
          : "transparent",
        color: active
          ? "#00a99d"
          : isDark
          ? "#d1d5db"
          : "#34495e",
        fontSize: "13px",
      }}
    >
      <i
        className={`bi ${icon}`}
        style={{
          width: "26px",
          fontSize: "15px",
          color: active
            ? "#00a99d"
            : isDark
            ? "#cbd5e1"
            : "#334155",
        }}
      ></i>

      <span>{label}</span>
    </div>
  );

  const SectionHeader = ({
    icon,
    label,
    open,
    onClick,
  }: {
    icon: string;
    label: string;
    open: boolean;
    onClick: () => void;
  }): JSX.Element => (
    <div
      onClick={onClick}
      className="d-flex align-items-center justify-content-between"
      style={{
        height: "42px",
        padding: "0 14px",
        margin: "3px 6px",
        borderRadius: "5px",
        cursor: "pointer",
        backgroundColor:
          label === "Quotes" && open
            ? isDark
              ? "#263a46"
              : "#eef3f7"
            : "transparent",
        color: isDark ? "#f1f5f9" : "#263746",
        fontSize: "13px",
        fontWeight: 500,
      }}
    >
      <div className="d-flex align-items-center">
        <i
          className={`bi ${icon}`}
          style={{
            width: "28px",
            fontSize: "16px",
            color: isDark ? "#d1d5db" : "#243746",
          }}
        ></i>

        <span>{label}</span>
      </div>

      <i
        className={`bi ${
          open ? "bi-chevron-down" : "bi-chevron-right"
        }`}
        style={{
          fontSize: "11px",
          color: isDark ? "#cbd5e1" : "#334155",
        }}
      ></i>
    </div>
  );

  return (
    <aside
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: showSidebar ? "280px" : "0px",
        height: "100vh",
        overflowX: "hidden",
        overflowY: "auto",
        backgroundColor: isDark ? "#1f2937" : "#f2fbfa",
        color: isDark ? "#f1f5f9" : "#111827",
        borderRight: showSidebar
          ? isDark
            ? "1px solid #374151"
            : "1px solid #dce7e7"
          : "none",
        transition: "width 0.3s ease",
        zIndex: 1100,
      }}
    >
      {showSidebar && (
        <>
          <div
            style={{
              padding: "18px 14px 14px 18px",
            }}
          >
            <img
              src={logo}
              alt="Colonial Marble & Granite"
              style={{
                width: "145px",
                height: "55px",
                objectFit: "contain",
                display: "block",
              }}
            />

            <div
              style={{
                marginTop: "5px",
                color: isDark ? "#9ca3af" : "#60758a",
                fontSize: "12px",
                lineHeight: "17px",
              }}
            >
              475 South Henderson Road
              <br />
              King of Prussia, PA, 19406
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              top: "14px",
              right: "6px",
            }}
          >
            <button
              type="button"
              onClick={toggleSidebar}
              className="btn border-0"
              style={{
                width: "30px",
                height: "30px",
                padding: 0,
                color: isDark ? "#9ca3af" : "#60758a",
              }}
            >
              <i className="bi bi-x-lg"></i>
            </button>
          </div>

          <SectionHeader
            icon="bi-diagram-3"
            label="CRM"
            open={showCRM}
            onClick={() => setShowCRM((prev) => !prev)}
          />

          {showCRM && (
            <div
              style={{
                marginLeft: "42px",
                borderLeft: isDark
                  ? "1px solid #374151"
                  : "1px solid #d2e4e4",
                paddingLeft: "3px",
                marginBottom: "4px",
              }}
            >
              <MenuItem
                icon="bi-chat-square-text"
                label="Message Center"
              />

              <MenuItem
                icon="bi-calendar3"
                label="Schedule"
              />

              <MenuItem
                icon="bi-calendar-check"
                label="Schedule Templates"
              />

              <MenuItem
                icon="bi-activity"
                label="Sales Tracker"
              />

              <MenuItem
                icon="bi-calendar3"
                label="Calendar"
              />
            </div>
          )}

          <SectionHeader
            icon="bi-box"
            label="Quotes"
            open={showQuotes}
            onClick={() => setShowQuotes((prev) => !prev)}
          />

          {showQuotes && (
            <div
              style={{
                marginLeft: "42px",
                borderLeft: isDark
                  ? "1px solid #374151"
                  : "1px solid #d2e4e4",
                paddingLeft: "3px",
                marginBottom: "6px",
              }}
            >
              <MenuItem
                icon="bi-bar-chart"
                label="Dashboard"
                active={currentPage === "dashboard"}
                onClick={() => setCurrentPage("dashboard")}
              />

              <MenuItem
                icon="bi-bullseye"
                label="Leads"
              />

              <MenuItem
                icon="bi-calendar3"
                label="Lead Calendar"
              />

              <MenuItem
                icon="bi-box"
                label="Quotes"
                active={currentPage === "quotes"}
                onClick={() => setCurrentPage("quotes")}
              />

              <MenuItem
                icon="bi-people"
                label="Customers"
              />

              <MenuItem
                icon="bi-people"
                label="Accounts"
              />
            </div>
          )}

          <SectionHeader
            icon="bi-journal-text"
            label="Project"
            open={showProject}
            onClick={() => setShowProject((prev) => !prev)}
          />

          {showProject && (
            <div
              style={{
                marginLeft: "42px",
                borderLeft: isDark
                  ? "1px solid #374151"
                  : "1px solid #d2e4e4",
                paddingLeft: "3px",
              }}
            >
              <MenuItem
                icon="bi-bar-chart"
                label="Jobview"
                active={currentPage === "jobview"}
                onClick={() => setCurrentPage("jobview")}
              />

              <MenuItem
                icon="bi-geo-alt"
                label="Scheduling Map"
              />
            </div>
          )}

          <SectionHeader
            icon="bi-cart3"
            label="Purchase"
            open={false}
            onClick={() => {}}
          />

          <SectionHeader
            icon="bi-box-seam"
            label="Inventory"
            open={false}
            onClick={() => {}}
          />

          <SectionHeader
            icon="bi-currency-dollar"
            label="Accounting"
            open={false}
            onClick={() => {}}
          />

          <SectionHeader
            icon="bi-people"
            label="Personnel"
            open={false}
            onClick={() => {}}
          />

          <SectionHeader
            icon="bi-gear"
            label="Settings"
            open={false}
            onClick={() => {}}
          />

          <SectionHeader
            icon="bi-database"
            label="Reports"
            open={false}
            onClick={() => {}}
          />

          <SectionHeader
            icon="bi-gear-wide-connected"
            label="System Admin"
            open={false}
            onClick={() => {}}
          />

          <div style={{ height: "20px" }}></div>
        </>
      )}
    </aside>
  );
}