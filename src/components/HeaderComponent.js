import { useState } from "react";
import logo from "./colonial.jpg";

export default function HeaderComponent({ toggleSidebar }) {

    const [theme, setTheme] = useState("light");
    const [location, setLocation] = useState("All");

    const toggleTheme = () => {
        setTheme(theme === "light" ? "dark" : "light");
    };

    return (
        <div
            className={`d-flex justify-content-between align-items-center px-4 border-bottom shadow-sm ${
                theme === "light"
                    ? "bg-white text-dark"
                    : "bg-dark text-white"
            }`}
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                height: "70px",
                zIndex: 1000,
            }}
        >

            {/* LEFT */}
            <div className="d-flex align-items-center gap-3">

                {/* Sidebar Toggle */}
                <i
                    className="bi bi-layout-sidebar fs-4"
                    style={{ cursor: "pointer" }}
                    onClick={toggleSidebar}
                ></i>

                <img
                    src={logo}
                    alt="Colonial"
                    style={{
                        width: "150px",
                        height: "45px",
                        objectFit: "contain",
                    }}
                />

                <h5 className="m-0 fw-bold">
                    COLONIAL MARBLE & GRANITE
                </h5>
            </div>

            {/* CENTER */}
            <div
                className="d-flex align-items-center border rounded px-3 py-2"
                style={{
                    width: "320px",
                    backgroundColor: theme === "light" ? "#fff" : "#343a40",
                }}
            >
                <i className="bi bi-geo-alt text-success fs-5 me-2"></i>

                <select
                    className="form-select border-0 shadow-none"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    style={{
                        background: theme === "light" ? "#fff" : "#343a40",
                        color: theme === "light" ? "#000" : "#fff",
                    }}
                >
                    <option>All</option>
                    <option>Sales</option>
                    <option>CRM</option>
                    <option>Warehouse</option>
                    <option>Inventory</option>
                </select>
            </div>

            {/* RIGHT */}
            <div className="d-flex align-items-center gap-4">

                <i
                    className="bi bi-bell fs-5"
                    style={{ cursor: "pointer" }}
                    onClick={() => alert("No new notifications")}
                ></i>

                <i
                    className={`bi ${
                        theme === "light"
                            ? "bi-brightness-high"
                            : "bi-moon-stars"
                    } fs-5`}
                    style={{ cursor: "pointer" }}
                    onClick={toggleTheme}
                ></i>

                <div
                    className="rounded-circle bg-success text-white d-flex justify-content-center align-items-center"
                    style={{
                        width: "42px",
                        height: "42px",
                        fontWeight: "bold",
                        cursor: "pointer",
                    }}
                >
                    S
                </div>

            </div>
        </div>
    );
}