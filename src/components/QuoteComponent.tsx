import { useState } from "react";
import CreateQuoteComponent from "./CreateQuoteComponent";

type Theme = "light" | "dark";

interface QuoteComponentProps {
  theme: Theme;
}

interface Quote {
  id: number;
  name: string;
  quoteNo: string;
  customer: string;
  amount: string;
  approvedDate: string;
}

export default function QuotesComponent({
  theme,
}: QuoteComponentProps): JSX.Element {
  const [showCreateQuote, setShowCreateQuote] = useState(false);
  const [searchText, setSearchText] = useState("");

  const isDark = theme === "dark";

  const colors = {
    page: isDark ? "#111827" : "#f5f7f9",
    card: isDark ? "#1f2937" : "#ffffff",
    border: isDark ? "#374151" : "#dce3ea",
    text: isDark ? "#f9fafb" : "#111827",
    muted: isDark ? "#9ca3af" : "#61738a",
    input: isDark ? "#374151" : "#ffffff",
    inputText: isDark ? "#ffffff" : "#334155",
  };

  const quotes: Quote[] = [
    {
      id: 3768,
      name: "BOOKMAN",
      quoteNo: "508940",
      customer: "LEISA NNE BOOKMAN",
      amount: "$0.00",
      approvedDate: "21/8/2026",
    },
    {
      id: 3767,
      name: "frye",
      quoteNo: "508897",
      customer: "debbie frye",
      amount: "$1,245.00",
      approvedDate: "21/8/2026",
    },
    {
      id: 3766,
      name: "SPENCER",
      quoteNo: "508877",
      customer: "MELISSA SPENCER",
      amount: "$3,749.00",
      approvedDate: "21/8/2026",
    },
    {
      id: 3765,
      name: "McDuck",
      quoteNo: "508845",
      customer: "Scrooge McDuck",
      amount: "$8,674.00",
      approvedDate: "20/8/2026",
    },
    {
      id: 3764,
      name: "Customer",
      quoteNo: "508846",
      customer: "Test Customer",
      amount: "$12,843.20",
      approvedDate: "20/8/2026",
    },
    {
      id: 3763,
      name: "Sowers",
      quoteNo: "508838",
      customer: "George Sowers",
      amount: "$8,363.99",
      approvedDate: "20/8/2026",
    },
    {
      id: 3762,
      name: "Mouse",
      quoteNo: "508837",
      customer: "Mickey Mouse",
      amount: "$5,250.00",
      approvedDate: "20/8/2026",
    },
  ];

  const search = searchText.toLowerCase();

  const filteredQuotes = quotes.filter(
    (quote) =>
      quote.id.toString().includes(search) ||
      quote.name.toLowerCase().includes(search) ||
      quote.quoteNo.toLowerCase().includes(search) ||
      quote.customer.toLowerCase().includes(search)
  );

  if (showCreateQuote) {
    return (
      <CreateQuoteComponent
        onClose={() => setShowCreateQuote(false)}
      />
    );
  }

  return (
    <>
      <style>
        {`
          .quotes-toolbar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            min-height: 64px;
            padding: 8px 10px;
          }

          .quotes-search-area {
            display: flex;
            align-items: center;
            gap: 7px;
          }

          .quotes-actions {
            display: flex;
            align-items: center;
            gap: 9px;
          }

          .quote-card {
            min-height: 103px;
            display: flex;
            justify-content: space-between;
          }

          .quote-main {
            min-width: 0;
          }

          .quote-title {
            display: flex;
            align-items: center;
            gap: 7px;
            flex-wrap: wrap;
          }

          .quote-right {
            min-width: 150px;
            display: flex;
            flex-direction: column;
            align-items: flex-end;
            justify-content: space-between;
          }

          @media (max-width: 768px) {
            .quotes-toolbar {
              flex-direction: column;
              align-items: stretch;
              height: auto !important;
            }

            .quotes-search-area {
              width: 100%;
            }

            .quotes-search-box {
              flex: 1 !important;
              width: auto !important;
            }

            .quotes-actions {
              width: 100%;
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 7px;
            }

            .quotes-actions button,
            .quotes-actions select {
              width: 100% !important;
            }

            .quote-card {
              flex-direction: column;
              gap: 12px;
            }

            .quote-right {
              width: 100%;
              min-width: 0;
              flex-direction: row;
              align-items: center;
            }

            .quote-title {
              gap: 5px;
            }
          }

          @media (max-width: 480px) {
            .quotes-toolbar {
              padding: 8px;
            }

            .quotes-search-area {
              width: 100%;
            }

            .quotes-actions {
              grid-template-columns: 1fr 1fr;
            }

            .quote-card {
              padding: 10px !important;
            }

            .quote-title {
              display: block;
              line-height: 22px;
            }

            .quote-title span {
              margin-right: 5px;
            }

            .quote-customer {
              display: block;
              margin-left: 0 !important;
              margin-top: 4px;
            }

            .quote-right {
              padding-top: 5px;
            }
          }
        `}
      </style>

      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: colors.page,
          overflow: "hidden",
        }}
      >
        <div
          className="quotes-toolbar"
          style={{
            backgroundColor: colors.card,
            borderBottom: `1px solid ${colors.border}`,
          }}
        >
          <div className="quotes-search-area">
            <div
              className="quotes-search-box"
              style={{
                width: "235px",
                height: "34px",
                border: `1px solid ${colors.border}`,
                borderRadius: "5px",
                backgroundColor: colors.input,
                display: "flex",
                alignItems: "center",
              }}
            >
              <i
                className="bi bi-search"
                style={{
                  color: colors.muted,
                  fontSize: "15px",
                  marginLeft: "10px",
                  marginRight: "8px",
                }}
              />

              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Search quotes..."
                style={{
                  width: "100%",
                  height: "100%",
                  border: "none",
                  outline: "none",
                  fontSize: "13px",
                  color: colors.inputText,
                  backgroundColor: "transparent",
                }}
              />
            </div>

            <button
              onClick={() => setSearchText("")}
              style={{
                width: "34px",
                height: "34px",
                flexShrink: 0,
                backgroundColor: colors.input,
                color: colors.text,
                border: `1px solid ${colors.border}`,
                borderRadius: "5px",
                cursor: "pointer",
                fontSize: "18px",
              }}
            >
              <i className="bi bi-arrow-clockwise" />
            </button>
          </div>

          <div className="quotes-actions">
            <button
              style={{
                height: "34px",
                padding: "0 14px",
                backgroundColor: colors.input,
                color: colors.text,
                border: `1px solid ${colors.border}`,
                borderRadius: "5px",
                fontSize: "13px",
                fontWeight: 500,
              }}
            >
              <i className="bi bi-upload me-2" />
              Import
            </button>

            <select
              style={{
                width: "145px",
                height: "34px",
                border: `1px solid ${colors.border}`,
                borderRadius: "5px",
                backgroundColor: colors.input,
                color: colors.text,
                padding: "0 10px",
                fontSize: "13px",
                outline: "none",
              }}
            >
              <option>All Statuses</option>
              <option>Approved</option>
              <option>Pending</option>
              <option>Rejected</option>
            </select>

            <select
              style={{
                width: "140px",
                height: "34px",
                border: `1px solid ${colors.border}`,
                borderRadius: "5px",
                backgroundColor: colors.input,
                color: colors.text,
                padding: "0 10px",
                fontSize: "13px",
                outline: "none",
              }}
            >
              <option>Quote No</option>
              <option>Customer</option>
              <option>Amount</option>
            </select>

            <button
              style={{
                width: "34px",
                height: "34px",
                backgroundColor: colors.input,
                color: colors.text,
                border: `1px solid ${colors.border}`,
                borderRadius: "5px",
                fontSize: "16px",
              }}
            >
              <i className="bi bi-arrow-down" />
            </button>

            <button
              onClick={() => setShowCreateQuote(true)}
              style={{
                height: "34px",
                padding: "0 14px",
                border: "none",
                borderRadius: "5px",
                backgroundColor: "#109f95",
                color: "#fff",
                fontSize: "13px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Create Quote
            </button>
          </div>
        </div>

        <div
          style={{
            height: "calc(100% - 64px)",
            overflowY: "auto",
            padding: "8px 4px 0 4px",
          }}
        >
          {filteredQuotes.map((quote) => (
            <div
              className="quote-card"
              key={quote.id}
              style={{
                backgroundColor: colors.card,
                border: `1px solid ${colors.border}`,
                borderRadius: "7px",
                marginBottom: "7px",
                padding: "10px",
              }}
            >
              <div className="quote-main">
                <div className="quote-title">
                  <span
                    style={{
                      color: "#009c92",
                      fontSize: "16px",
                      fontWeight: 600,
                    }}
                  >
                    #{quote.id}
                  </span>

                  <span
                    style={{
                      color: colors.text,
                      fontSize: "16px",
                      fontWeight: 700,
                    }}
                  >
                    - {quote.name}
                  </span>

                  <span
                    style={{
                      color: colors.text,
                      fontSize: "16px",
                      fontWeight: 700,
                    }}
                  >
                    - {quote.quoteNo}
                  </span>

                  <span
                    style={{
                      border: `1px solid ${colors.border}`,
                      borderRadius: "9px",
                      padding: "1px 7px",
                      fontSize: "10px",
                      fontWeight: 600,
                      color: colors.text,
                    }}
                  >
                    RETAIL
                  </span>

                  <span
                    className="quote-customer"
                    style={{
                      color: colors.muted,
                      fontSize: "12px",
                      marginLeft: "6px",
                    }}
                  >
                    <i className="bi bi-person me-1" />
                    {quote.customer}
                  </span>
                </div>

                <div
                  style={{
                    marginTop: "8px",
                    fontSize: "15px",
                    fontWeight: 600,
                    color: colors.text,
                  }}
                >
                  Version 1

                  <span
                    style={{
                      marginLeft: "8px",
                      padding: "3px 8px",
                      borderRadius: "10px",
                      backgroundColor: isDark
                        ? "#14532d"
                        : "#d9f8e6",
                      color: isDark
                        ? "#86efac"
                        : "#168d4c",
                      fontSize: "11px",
                      fontWeight: 500,
                    }}
                  >
                    Approved
                  </span>
                </div>

                <div
                  style={{
                    marginTop: "5px",
                    color: colors.muted,
                    fontSize: "12px",
                  }}
                >
                  Created: 21/8/2026 | Expires: 20/9/2026 | Approved:{" "}
                  {quote.approvedDate}
                </div>
              </div>

              <div className="quote-right">
                <div
                  style={{
                    color: colors.muted,
                    fontSize: "12px",
                  }}
                >
                  <i className="bi bi-person me-1" />
                  STONE GRID
                </div>

                <div
                  style={{
                    color: "#009c45",
                    fontSize: "16px",
                    fontWeight: 700,
                  }}
                >
                  {quote.amount}
                </div>
              </div>
            </div>
          ))}

          {filteredQuotes.length === 0 && (
            <div
              style={{
                textAlign: "center",
                padding: "40px",
                color: colors.muted,
              }}
            >
              No quotes found
            </div>
          )}
        </div>
      </div>
    </>
  );
}