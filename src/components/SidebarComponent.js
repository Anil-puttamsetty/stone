import { useState } from "react";

export default function SidebarComponent({
    currentPage,
    setCurrentPage,
    showSidebar,
    toggleSidebar
}) {

    const [showCRM, setShowCRM] = useState(true);
    const [showQuotes, setShowQuotes] = useState(true);
    const [showProject, setShowProject] = useState(false);

    return (
        <div
            className="bg-light border-end"
            style={{
                position: "fixed",
                top: "70px",
                left: 0,
                width: showSidebar ? "300px" : "0px",
                height: "calc(100vh - 70px)",
                overflowX: "hidden",
                overflowY: "auto",
                backgroundColor: "#f8f9fa",
                transition: "0.3s ease",
                zIndex: 999
            }}
        >

            {/* CLOSE BUTTON */}
            {showSidebar && (
                <div className="p-2 text-end">
                    <span
                        style={{ cursor: "pointer", fontSize: "20px" }}
                        onClick={toggleSidebar}
                    >
                        ✖
                    </span>
                </div>
            )}

            {/* CRM */}
            <div
                className="d-flex justify-content-between p-2 rounded mb-2 mt-2"
                style={{ backgroundColor: "#f1f3f5", cursor: "pointer" }}
                onClick={() => setShowCRM(!showCRM)}
            >
                <span>📦 CRM</span>
                <span>{showCRM ? "⌄" : ">"}</span>
            </div>

             {showCRM && (
                <div
                    className="ms-4 ps-3 mb-3"
                    style={{ borderLeft: "1px solid #cfd8dc" }}
                >
                    <p className="bi bi-messenger">&nbsp; Message Center</p>
                    <p className="bi bi-calendar">&nbsp; Schedule</p>
                    <p className="bi bi-calendar">&nbsp; Schedule Templates</p>
                    <p className="bi bi-activity">&nbsp; Sales Tracker</p>
                    <p className="bi bi-calendar">&nbsp; Calendar</p>

                </div>
            )}

            {/* Quotes */}
            <div
                className="d-flex justify-content-between p-2 rounded mb-2"
                style={{ backgroundColor: "#f1f3f5", cursor: "pointer" }}
                onClick={() => setShowQuotes(!showQuotes)}
            >
                <span>📦 Quotes</span>
                <span>{showQuotes ? "⌄" : ">"}</span>
            </div>

            {showQuotes && (
                <div className="ms-4 ps-3 mb-3"
                    style={{ borderLeft: "1px solid #cfd8dc" }}
                >

                    <p
                        className="p-2 rounded"
                        style={{
                            cursor: "pointer",
                            backgroundColor:
                                currentPage === "dashboard"
                                    ? "#d9f2f2"
                                    : "transparent"
                        }}
                        onClick={() => setCurrentPage("dashboard")}
                    >
                        📊 Dashboard
                    </p>

                    <p
                        className="p-2 rounded"
                        style={{
                            cursor: "pointer",
                            backgroundColor:
                                currentPage === "quotes"
                                    ? "#d9f2f2"
                                    : "transparent"
                        }}
                        onClick={() => setCurrentPage("quotes")}
                    >
                        📦 Quotes
                    </p>

                    <p>👥 Customers</p>
                    <p>🏦 Accounts</p>

                </div>
            )}

            {/* Project */}
            <div
                className="d-flex justify-content-between p-2 rounded mb-2"
                style={{ backgroundColor: "#f1f3f5", cursor: "pointer" }}
                onClick={() => setShowProject(!showProject)}
            >
                <span>📋 Project</span>
                <span>{showProject ? "⌄" : ">"}</span>
            </div>

            {showProject && (
               <div className="ms-4 ps-3 mb-3"
                    style={{ borderLeft: "1px solid #cfd8dc" }}
                >

                    <p
                        className="p-2 rounded"
                        style={{
                            cursor: "pointer",
                            backgroundColor:
                                currentPage === "dashboard"
                                    ? "#d9f2f2"
                                    : "transparent"
                        }}
                        onClick={() => setCurrentPage("jobview")}
                    >
                        📊 Jobview
                    </p>
                    <p>📍 Scheduling Map</p>
                </div>
            )}

        </div>
    );
}