import { useState } from "react";

interface CreateQuoteComponentProps {
  onClose: () => void;
}

export default function CreateQuoteComponent({
  onClose,
}: CreateQuoteComponentProps): JSX.Element {
  const [account, setAccount] = useState(true);
  const [retail, setRetail] = useState(true);
  const [sameAsJob, setSameAsJob] = useState(false);
  const [quoteName, setQuoteName] = useState("");

  const selectStyle: React.CSSProperties = {
    height: "36px",
    border: "1px solid #dbe3ec",
    borderRadius: "5px",
    fontSize: "14px",
    color: "#1f2937",
  };

  const inputStyle: React.CSSProperties = {
    height: "36px",
    border: "1px solid #dbe3ec",
    borderRadius: "5px",
    fontSize: "14px",
    color: "#1f2937",
  };

  const labelStyle: React.CSSProperties = {
    fontSize: "13px",
    fontWeight: 500,
    color: "#172033",
    marginBottom: "5px",
  };

  const requiredStyle: React.CSSProperties = {
    color: "#ef4444",
    marginLeft: "3px",
  };

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        backgroundColor: "#fff",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      <div
        className="d-flex align-items-center justify-content-between"
        style={{
          height: "55px",
          padding: "0 10px 0 14px",
          borderBottom: "1px solid #dce4eb",
        }}
      >
        <h4
          className="mb-0 fw-bold"
          style={{
            fontSize: "21px",
            color: "#142235",
          }}
        >
          CREATE QUOTE
        </h4>

        <div className="d-flex align-items-center gap-2">
          <button
            type="button"
            className="btn"
            style={{
              height: "40px",
              padding: "0 16px",
              backgroundColor: "#109f95",
              color: "#fff",
              fontWeight: 600,
              fontSize: "14px",
              borderRadius: "5px",
            }}
          >
            SAVE QUOTE
          </button>

          <button
            type="button"
            className="btn"
            onClick={onClose}
            style={{
              width: "40px",
              height: "40px",
              backgroundColor: "#ef4444",
              color: "#fff",
              borderRadius: "5px",
              fontSize: "20px",
            }}
          >
            ×
          </button>
        </div>
      </div>

      <div
        style={{
          flex: 1,
          display: "flex",
          minHeight: 0,
        }}
      >
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "18px 22px 25px",
          }}
        >
          <div
            className="d-flex align-items-center gap-4"
            style={{ marginBottom: "17px" }}
          >
            <div className="form-check d-flex align-items-center gap-2 mb-0">
              <input
                className="form-check-input"
                type="checkbox"
                id="account"
                checked={account}
                onChange={(e) => setAccount(e.target.checked)}
              />

              <label
                className="form-check-label"
                htmlFor="account"
              >
                Account
              </label>
            </div>

            <div className="form-check d-flex align-items-center gap-2 mb-0">
              <input
                className="form-check-input"
                type="checkbox"
                id="retail"
                checked={retail}
                onChange={(e) => setRetail(e.target.checked)}
              />

              <label
                className="form-check-label"
                htmlFor="retail"
              >
                Retail
              </label>
            </div>
          </div>

          <div className="row g-2">
            <div className="col-md-4">
              <label style={labelStyle}>
                Lead Type <span style={requiredStyle}>*</span>
              </label>

              <select className="form-select" style={selectStyle}>
                <option>Select</option>
                <option>Phone</option>
                <option>Website</option>
                <option>Referral</option>
              </select>
            </div>

            <div className="col-md-4">
              <label style={labelStyle}>
                Hear About Us <span style={requiredStyle}>*</span>
              </label>

              <select className="form-select" style={selectStyle}>
                <option>Select</option>
                <option>Google</option>
                <option>Referral</option>
                <option>Advertisement</option>
              </select>
            </div>

            <div className="col-md-4"></div>

            <div className="col-md-4">
              <label style={labelStyle}>
                Territory Rep <span style={requiredStyle}>*</span>
              </label>

              <select className="form-select" style={selectStyle}>
                <option>Select</option>
                <option>Representative 1</option>
                <option>Representative 2</option>
              </select>
            </div>

            <div className="col-md-4">
              <label style={labelStyle}>Design Consultant</label>

              <select className="form-select" style={selectStyle}>
                <option>Select</option>
                <option>Consultant 1</option>
                <option>Consultant 2</option>
              </select>
            </div>

            <div className="col-md-4">
              <label style={labelStyle}>Estimator</label>

              <select className="form-select" style={selectStyle}>
                <option>Select</option>
                <option>Estimator 1</option>
                <option>Estimator 2</option>
              </select>
            </div>

            <div className="col-md-4">
              <label style={labelStyle}>
                Location <span style={requiredStyle}>*</span>
              </label>

              <select
                className="form-select"
                style={selectStyle}
                defaultValue="King of Prussia"
              >
                <option>King of Prussia</option>
                <option>Philadelphia</option>
              </select>
            </div>

            <div className="col-md-4">
              <label style={labelStyle}>Region</label>

              <select className="form-select" style={selectStyle}>
                <option>Select Region</option>
                <option>East</option>
                <option>West</option>
              </select>
            </div>

            <div className="col-md-4">
              <label style={labelStyle}>
                Price Book <span style={requiredStyle}>*</span>
              </label>

              <select
                className="form-select"
                style={selectStyle}
                defaultValue="RETAIL"
              >
                <option>RETAIL</option>
                <option>STANDARD</option>
                <option>PREMIUM</option>
              </select>
            </div>
          </div>

          <div
            className="row"
            style={{ marginTop: "18px" }}
          >
            <div className="col-md-4 pe-3">
              <div
                className="d-flex align-items-center mb-3"
                style={{
                  color: "#263746",
                  fontSize: "14px",
                  fontWeight: 600,
                }}
              >
                <i
                  className="bi bi-building me-2"
                  style={{ color: "#00a99d" }}
                ></i>
                ACCOUNT
              </div>

              <label style={labelStyle}>
                Account <span style={requiredStyle}>*</span>
              </label>

              <div className="d-flex gap-1 mb-3">
                <div
                  className="d-flex align-items-center flex-grow-1"
                  style={{
                    border: "1px solid #dbe3ec",
                    borderRadius: "5px",
                    height: "36px",
                  }}
                >
                  <i className="bi bi-search ms-2 me-2"></i>

                  <input
                    type="text"
                    placeholder="Search Account..."
                    className="form-control border-0 shadow-none p-0"
                  />
                </div>

                <button
                  type="button"
                  className="btn border"
                  style={{
                    width: "40px",
                    height: "36px",
                    fontSize: "20px",
                  }}
                >
                  +
                </button>
              </div>
            </div>

            <div className="col-md-4 px-2">
              <div className="d-flex justify-content-between align-items-center">
                <div
                  className="d-flex align-items-center mb-3"
                  style={{
                    color: "#263746",
                    fontSize: "14px",
                    fontWeight: 600,
                  }}
                >
                  <i
                    className="bi bi-building me-2"
                    style={{ color: "#00a99d" }}
                  ></i>
                  BILL TO
                </div>

                <div className="form-check mb-3">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="sameAsJob"
                    checked={sameAsJob}
                    onChange={(e) =>
                      setSameAsJob(e.target.checked)
                    }
                  />

                  <label
                    className="form-check-label"
                    htmlFor="sameAsJob"
                  >
                    Same as Job
                  </label>
                </div>
              </div>

              <label style={labelStyle}>
                Customer <span style={requiredStyle}>*</span>
              </label>

              <div
                className="d-flex align-items-center mb-3"
                style={{
                  border: "1px solid #dbe3ec",
                  borderRadius: "5px",
                  height: "36px",
                }}
              >
                <i className="bi bi-search ms-2 me-2"></i>

                <input
                  type="text"
                  placeholder="Enter / Search Customer"
                  className="form-control border-0 shadow-none p-0"
                />
              </div>

              <div className="row g-1 mb-3">
                <div className="col-6">
                  <label style={labelStyle}>First Name</label>
                  <input
                    className="form-control"
                    style={inputStyle}
                  />
                </div>

                <div className="col-6">
                  <label style={labelStyle}>Last Name</label>
                  <input
                    className="form-control"
                    style={inputStyle}
                  />
                </div>
              </div>

              <div className="row g-1 mb-3">
                <div className="col-6">
                  <label style={labelStyle}>Phone</label>
                  <input
                    className="form-control"
                    style={inputStyle}
                  />
                </div>

                <div className="col-6">
                  <label style={labelStyle}>Email</label>
                  <input
                    className="form-control"
                    style={inputStyle}
                  />
                </div>
              </div>

              <label style={labelStyle}>
                Address Line 1
              </label>

              <input
                className="form-control mb-3"
                placeholder="Address Line 1"
                style={inputStyle}
              />

              <label style={labelStyle}>
                Address Line 2
              </label>

              <input
                className="form-control mb-3"
                placeholder="Address Line 2"
                style={inputStyle}
              />

              <div className="row g-1">
                <div className="col-4">
                  <label style={labelStyle}>City</label>
                  <input
                    className="form-control"
                    style={inputStyle}
                  />
                </div>

                <div className="col-4">
                  <label style={labelStyle}>State</label>

                  <select
                    className="form-select"
                    style={selectStyle}
                  >
                    <option>Select</option>
                    <option>PA</option>
                    <option>NJ</option>
                  </select>
                </div>

                <div className="col-4">
                  <label style={labelStyle}>Zipcode</label>
                  <input
                    className="form-control"
                    style={inputStyle}
                  />
                </div>
              </div>
            </div>

            <div className="col-md-4 ps-2">
              <div
                className="d-flex align-items-center mb-3"
                style={{
                  color: "#263746",
                  fontSize: "14px",
                  fontWeight: 600,
                }}
              >
                <i
                  className="bi bi-briefcase me-2"
                  style={{ color: "#00a99d" }}
                ></i>
                JOB
              </div>

              <label style={labelStyle}>
                Job Name <span style={requiredStyle}>*</span>
              </label>

              <input
                className="form-control mb-3"
                value={quoteName}
                onChange={(e) =>
                  setQuoteName(e.target.value)
                }
                style={inputStyle}
              />

              <label style={labelStyle}>Lot #</label>

              <input
                className="form-control mb-3"
                style={inputStyle}
              />

              <div className="row g-1 mb-3">
                <div className="col-6">
                  <label style={labelStyle}>Phone</label>
                  <input
                    className="form-control"
                    style={inputStyle}
                  />
                </div>

                <div className="col-6">
                  <label style={labelStyle}>Email</label>
                  <input
                    className="form-control"
                    style={inputStyle}
                  />
                </div>
              </div>

              <label style={labelStyle}>
                Job Address
              </label>

              <input
                type="text"
                placeholder="Start typing an address..."
                className="form-control mb-1"
                style={inputStyle}
              />

              <div
                style={{
                  fontSize: "12px",
                  color: "#64748b",
                  marginBottom: "16px",
                }}
              >
                <i className="bi bi-geo-alt me-1"></i>
                Set on map
              </div>

              <label style={labelStyle}>
                Address Line 2
              </label>

              <input
                className="form-control mb-3"
                placeholder="Address Line 2"
                style={inputStyle}
              />

              <div className="row g-1">
                <div className="col-4">
                  <label style={labelStyle}>City</label>
                  <input
                    className="form-control"
                    style={inputStyle}
                  />
                </div>

                <div className="col-4">
                  <label style={labelStyle}>State</label>

                  <select
                    className="form-select"
                    style={selectStyle}
                  >
                    <option>Select</option>
                    <option>PA</option>
                    <option>NJ</option>
                  </select>
                </div>

                <div className="col-4">
                  <label style={labelStyle}>Zipcode</label>
                  <input
                    className="form-control"
                    style={inputStyle}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            width: "315px",
            borderLeft: "1px solid #dce4eb",
            backgroundColor: "#fafcfd",
          }}
        >
          <div
            className="d-flex align-items-center px-3 border-bottom"
            style={{ height: "50px" }}
          >
            <i
              className="bi bi-file-earmark-text me-2"
              style={{ color: "#60758a" }}
            ></i>

            <span
              style={{
                fontSize: "13px",
                fontWeight: 600,
                color: "#475569",
              }}
            >
              MATCHED RECORDS
            </span>
          </div>

          <div
            className="text-center"
            style={{
              paddingTop: "33px",
              color: "#71839a",
              fontSize: "14px",
            }}
          >
            No existing records found
          </div>
        </div>
      </div>
    </div>
  );
}