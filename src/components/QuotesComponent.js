export default function QuotesComponent() {
    return (
        <div
            className="container-fluid p-0"
            style={{
                minHeight: "calc(100vh - 70px)"
            }}
        >

            {/* Quotes Header */}
            <div
                className="d-flex justify-content-between align-items-center p-2 border-bottom bg-white"
                style={{
                    position: "sticky",
                    top: 0,
                    zIndex: 100
                }}
            >

                <div className="d-flex gap-2">
                    <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="Search quotes..."
                        style={{ width: "300px" }}
                    />

                    <button className="btn btn-outline-secondary btn-sm">
                        <i className="bi bi-arrow-clockwise"></i>
                    </button>
                </div>

                <div className="d-flex gap-2">

                    <select
                        className="form-select form-select-sm"
                        style={{ width: "150px" }}
                    >
                        <option>All Statuses</option>
                        <option>Approved</option>
                        <option>Pending</option>
                    </select>

                    <button className="btn btn-outline-dark btn-sm">
                        Process
                    </button>

                    <button className="btn btn-success btn-sm">
                        Create Quote
                    </button>

                </div>

            </div>

            {/* Quote Cards */}

            <div className="p-3">

                {[1, 2, 3, 4, 5, 6, 7, 8, 9,10,11,12,13,14,15].map((item) => (
                    <div
                        className="card mb-3 shadow-sm"
                        key={item}
                    >
                        <div className="card-body">

                            <div className="d-flex justify-content-between align-items-center">

                                <div>
                                    <h6 className="text-success fw-bold mb-1">
                                        #257{item} - Test Quote
                                    </h6>

                                    <div className="fw-bold">
                                        Version 1
                                    </div>

                                    <small className="text-muted">
                                        Created: 24/07/2026 |
                                        Expires: 24/08/2026
                                    </small>
                                </div>

                                <div className="text-end">

                                    <small className="text-muted d-block">
                                        Customer Name
                                    </small>

                                    <h6 className="text-success fw-bold mt-1">
                                        $305,556
                                    </h6>

                                    <span className="badge bg-success">
                                        Approved
                                    </span>

                                </div>

                            </div>

                        </div>
                    </div>
                ))}

            </div>

        </div>
    );
}