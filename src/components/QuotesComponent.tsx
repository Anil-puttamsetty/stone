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

  const filteredQuotes = quotes.filter(
    (quote) =>
      quote.id.toString().includes(searchText.toLowerCase()) ||
      quote.name.toLowerCase().includes(searchText.toLowerCase()) ||
      quote.quoteNo.toLowerCase().includes(searchText.toLowerCase()) ||
      quote.customer.toLowerCase().includes(searchText.toLowerCase())
  );

  if (showCreateQuote) {
    return (
      <CreateQuoteComponent
        onClose={() => setShowCreateQuote(false)}
      />
    );
  }

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        backgroundColor: isDark ? "#111827" : "#f5f7f9",
        color: isDark ? "#f9fafb" : "#111827",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          height: "64px",
          backgroundColor: isDark ? "#1f2937" : "#ffffff",
          borderBottom: isDark
            ? "1px solid #374151"
            : "1px solid #dce3ea",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 10px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "7px",
          }}
        >
          <div
            style={{
              width: "235px",
              height: "34px",
              border: isDark
                ? "1px solid #4b5563"
                : "1px solid #dce3ea",
              borderRadius: "5px",
              backgroundColor: isDark ? "#374151" : "#fff",
              display: "flex",
              alignItems: "center",
            }}
          >
            <i
              className="bi bi-search"
              style={{
                color: isDark ? "#9ca3af" : "#65758b",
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
                backgroundColor: "transparent",
                color: isDark ? "#ffffff" : "#334155",
                fontSize: "13px",
              }}
            />
          </div>

          <button
            onClick={() => setSearchText("")}
            style={{
              width: "34px",
              height: "34px",
              backgroundColor: isDark ? "#374151" : "#fff",
              color: isDark ? "#ffffff" : "#111827",
              border: isDark
                ? "1px solid #4b5563"
                : "1px solid #dce3ea",
              borderRadius: "5px",
              cursor: "pointer",
              fontSize: "18px",
            }}
          >
            <i className="bi bi-arrow-clockwise" />
          </button>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "9px",
          }}
        >
          <button
            style={{
              height: "34px",
              padding: "0 14px",
              backgroundColor: isDark ? "#374151" : "#fff",
              color: isDark ? "#ffffff" : "#111827",
              border: isDark
                ? "1px solid #4b5563"
                : "1px solid #dce3ea",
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
              border: isDark
                ? "1px solid #4b5563"
                : "1px solid #dce3ea",
              borderRadius: "5px",
              backgroundColor: isDark ? "#374151" : "#fff",
              color: isDark ? "#ffffff" : "#111827",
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
              border: isDark
                ? "1px solid #4b5563"
                : "1px solid #dce3ea",
              borderRadius: "5px",
              backgroundColor: isDark ? "#374151" : "#fff",
              color: isDark ? "#ffffff" : "#111827",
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
              backgroundColor: isDark ? "#374151" : "#fff",
              color: isDark ? "#ffffff" : "#111827",
              border: isDark
                ? "1px solid #4b5563"
                : "1px solid #dce3ea",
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
            key={quote.id}
            style={{
              minHeight: "103px",
              backgroundColor: isDark ? "#1f2937" : "#fff",
              border: isDark
                ? "1px solid #374151"
                : "1px solid #dce3ea",
              borderRadius: "7px",
              marginBottom: "7px",
              padding: "10px",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "7px",
                  height: "22px",
                }}
              >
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
                    color: isDark ? "#f9fafb" : "#111827",
                    fontSize: "16px",
                    fontWeight: 700,
                  }}
                >
                  - {quote.name}
                </span>

                <span
                  style={{
                    color: isDark ? "#f9fafb" : "#111827",
                    fontSize: "16px",
                    fontWeight: 700,
                  }}
                >
                  - {quote.quoteNo}
                </span>

                <span
                  style={{
                    border: isDark
                      ? "1px solid #4b5563"
                      : "1px solid #dce3ea",
                    borderRadius: "9px",
                    padding: "1px 7px",
                    fontSize: "10px",
                    fontWeight: 600,
                    color: isDark ? "#e5e7eb" : "#111827",
                    marginLeft: "4px",
                  }}
                >
                  RETAIL
                </span>

                <span
                  style={{
                    color: isDark ? "#9ca3af" : "#61738a",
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
                  color: isDark ? "#f9fafb" : "#111827",
                }}
              >
                Version 1

                <span
                  style={{
                    marginLeft: "8px",
                    padding: "3px 8px",
                    borderRadius: "10px",
                    backgroundColor: isDark ? "#14532d" : "#d9f8e6",
                    color: isDark ? "#86efac" : "#168d4c",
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
                  color: isDark ? "#9ca3af" : "#61738a",
                  fontSize: "12px",
                }}
              >
                Created: 21/8/2026 | Expires: 20/9/2026 | Approved:{" "}
                {quote.approvedDate}
              </div>
            </div>

            <div
              style={{
                minWidth: "150px",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-end",
                justifyContent: "space-between",
                paddingRight: "0",
              }}
            >
              <div
                style={{
                  color: isDark ? "#9ca3af" : "#61738a",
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
      </div>
    </div>
  );
}