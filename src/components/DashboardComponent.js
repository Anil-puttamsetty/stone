export default function DashboardComponent() {
    return (
        <div className="container-fluid">
            <div className="row">

                
                {/* Main Content */}
                <div className="col-10">

                    {/* Navbar */}
                    <div className="d-flex justify-content-between p-3 border-bottom">
                        <h2>Dashboard</h2>

                        <div>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Search..."
                            />
                        </div>
                    </div>

                    {/* Cards */}
                    <div className="row p-3">

                        <div className="col-md-4">
                            <div className="card shadow">
                                <div className="card-body">
                                    <h5>Total Quotes</h5>
                                    <h2>125</h2>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card shadow">
                                <div className="card-body">
                                    <h5>Customers</h5>
                                    <h2>52</h2>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card shadow">
                                <div className="card-body">
                                    <h5>Revenue</h5>
                                    <h2>$45,000</h2>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Table */}
                    <div className="p-3">
                        <div className="card shadow">
                            <div className="card-body">
                                <h4>Recent Quotes</h4>

                                <table className="table">
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Customer</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        <tr>
                                            <td>1001</td>
                                            <td>ABC Ltd</td>
                                            <td>Approved</td>
                                        </tr>

                                        <tr>
                                            <td>1002</td>
                                            <td>XYZ Pvt Ltd</td>
                                            <td>Pending</td>
                                        </tr>
                                    </tbody>
                                </table>

                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
}