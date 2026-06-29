import { useState } from "react";
import LoginComponent from "./components/LoginComponent";
import SidebarComponent from "./components/SidebarComponent";
import HeaderComponent from "./components/HeaderComponent";
import DashboardComponent from "./components/DashboardComponent";
import QuotesComponent from "./components/QuotesComponent";
import JobviewComponent from "./components/JobviewComponent";

function App() {

    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const [currentPage, setCurrentPage] = useState("dashboard");

    // ✅ SINGLE SOURCE OF TRUTH FOR SIDEBAR
    const [showSidebar, setShowSidebar] = useState(true);

    const toggleSidebar = () => {
        setShowSidebar(prev => !prev);
    };

    return (
        <>
            {
                isLoggedIn ? (
                    <>
                        {/* HEADER */}
                        <HeaderComponent toggleSidebar={toggleSidebar} />

                        <div className="d-flex" style={{ marginTop: "70px" }}>

                            {/* SIDEBAR */}
                            <SidebarComponent
                                currentPage={currentPage}
                                setCurrentPage={setCurrentPage}
                                showSidebar={showSidebar}
                                toggleSidebar={toggleSidebar}
                            />

                            {/* MAIN CONTENT */}
                            <div
                                className="flex-grow-1"
                                style={{
                                    marginLeft: showSidebar ? "300px" : "0px",
                                    height: "calc(100vh - 70px)",
                                    overflowY: "auto",
                                    backgroundColor: "#f5f5f5",
                                    transition: "0.3s"
                                }}
                            >
                                

                                {currentPage === "quotes" && (
                                    <QuotesComponent />
                                )}

                                {currentPage === "dashboard" && (
                                    <DashboardComponent />
                                )}


                                {currentPage === "jobview" && (
                                    <JobviewComponent />
                                )}
                            </div>

                        </div>
                    </>
                ) : (
                    <LoginComponent setIsLoggedIn={setIsLoggedIn} />
                )
            }
        </>
    );
}

export default App;