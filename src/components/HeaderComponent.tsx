import { ChangeEvent, useState } from "react";

interface HeaderComponentProps {
  toggleSidebar: () => void;
  theme: "light" | "dark";
  toggleTheme: () => void;
  setIsLoggedIn: (value: boolean) => void;
}

export default function HeaderComponent({
  toggleSidebar,
  theme,
  toggleTheme,
  setIsLoggedIn,
}: HeaderComponentProps): JSX.Element {
  const [location, setLocation] = useState("All");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const isDark = theme === "dark";

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
  };

  return (
    <div
      className="d-flex align-items-center justify-content-between px-3"
      style={{
        width: "100%",
        height: "70px",
        backgroundColor: isDark ? "#1f2937" : "#ffffff",
        color: isDark ? "#ffffff" : "#111827",
        borderBottom: isDark
          ? "1px solid #374151"
          : "1px solid #e5e7eb",
        position: "relative",
      }}
    >
      <button
        className="btn border-0"
        onClick={toggleSidebar}
        style={{
          fontSize: "20px",
          color: isDark ? "#ffffff" : "#111827",
        }}
      >
        <i className="bi bi-layout-sidebar"></i>
      </button>

      <div
        className="d-flex align-items-center border rounded"
        style={{
          width: "265px",
          height: "40px",
          backgroundColor: isDark ? "#374151" : "#ffffff",
        }}
      >
        <i
          className="bi bi-geo-alt-fill ms-2 me-2"
          style={{ color: "#00a99d" }}
        ></i>

        <select
          className="form-select border-0 shadow-none"
          value={location}
          onChange={(e: ChangeEvent<HTMLSelectElement>) =>
            setLocation(e.target.value)
          }
          style={{
            backgroundColor: isDark ? "#374151" : "#ffffff",
            color: isDark ? "#ffffff" : "#111827",
          }}
        >
          <option value="All">All</option>
          <option value="Sales">Sales</option>
          <option value="CRM">CRM</option>
          <option value="Warehouse">Warehouse</option>
          <option value="Inventory">Inventory</option>
        </select>
      </div>

      <div className="d-flex align-items-center gap-3">
        <button
          className="btn border"
          onClick={() => {
            setShowNotifications(!showNotifications);
            setShowProfile(false);
          }}
          style={{
            width: "40px",
            height: "40px",
            color: isDark ? "#ffffff" : "#111827",
          }}
        >
          <i className="bi bi-bell fs-5"></i>
        </button>

        <button
          className="btn border-0"
          onClick={toggleTheme}
          style={{
            fontSize: "19px",
            color: isDark ? "#ffffff" : "#111827",
          }}
        >
          <i className={`bi ${isDark ? "bi-sun" : "bi-moon-stars"}`}></i>
        </button>

        <div
          className="rounded-circle d-flex align-items-center justify-content-center"
          style={{
            width: "40px",
            height: "40px",
            backgroundColor: "#16a39a",
            color: "white",
          }}
        >
          A
        </div>

        <div
          className="d-flex align-items-center gap-2"
          onClick={() => {
            setShowProfile(!showProfile);
            setShowNotifications(false);
          }}
          style={{
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          <span>ANIL</span>
          <i className="bi bi-chevron-down"></i>
        </div>
      </div>

      {showNotifications && (
        <div
          style={{
            position: "fixed",
            top: "70px",
            right: "0",
            width: "520px",
            height: "calc(100vh - 70px)",
            backgroundColor: "white",
            border: "1px solid #e5e7eb",
            zIndex: 1000,
          }}
        >
          <div className="d-flex justify-content-between align-items-center p-3 border-bottom">
            <strong>
              <i
                className="bi bi-bell me-2"
                style={{ color: "#00a99d" }}
              ></i>
              Notifications
            </strong>

            <button
              className="btn border-0"
              onClick={() => setShowNotifications(false)}
            >
              <i className="bi bi-x fs-5"></i>
            </button>
          </div>

          <div className="d-flex gap-4 p-3 border-bottom">
            <span style={{ color: "#00a99d" }}>
              <i className="bi bi-bell me-2"></i>
              All
            </span>

            <span>
              <i className="bi bi-envelope me-2"></i>
              Emails
            </span>

            <span>
              <i className="bi bi-phone me-2"></i>
              SMS
            </span>

            <span>
              <i className="bi bi-chat-square me-2"></i>
              IM
            </span>
          </div>

          <div className="d-flex flex-column align-items-center justify-content-center">
            <i
              className="bi bi-bell"
              style={{
                fontSize: "45px",
                color: "#d1d7df",
                marginTop: "100px",
              }}
            ></i>

            <p>No notifications</p>
          </div>
        </div>
      )}

      {showProfile && (
        <div
          style={{
            position: "absolute",
            top: "65px",
            right: "20px",
            width: "300px",
            backgroundColor: "white",
            border: "1px solid #dfe5eb",
            borderRadius: "5px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
            zIndex: 2000,
          }}
        >
          <div className="p-3 border-bottom">
            <strong>Anil</strong>

            <div className="text-muted mt-2">
              Anil.Puttamsetty@gmail.com
            </div>
          </div>

          <button className="btn w-100 text-start border-0">
            <i className="bi bi-person-gear me-3"></i>
            Edit Profile
          </button>

          <button className="btn w-100 text-start border-0">
            <i className="bi bi-key me-3"></i>
            Update Credentials
          </button>

          <button className="btn w-100 text-start border-0">
            <i className="bi bi-envelope me-3"></i>
            Email Config
          </button>

          <hr className="my-0" />

          <button
            className="btn w-100 text-start border-0"
            onClick={handleLogout}
            style={{ color: "red" }}
          >
            <i className="bi bi-box-arrow-right me-3"></i>
            Log out
          </button>
        </div>
      )}
    </div>
  );
}