import { useEffect, useState } from "react";
import { fetchQuotes } from "../api/quoteApi";

interface Quote {
  id: number;
  customer: string;
  amount: string;
  status: string;
}

interface Props {
  searchText: string;
}

export default function QuoteListApiComponent({ searchText }: Props): JSX.Element {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    getQuotes();
  }, []);

  const getQuotes = async (): Promise<void> => {
    try {
      const data = await fetchQuotes();
      setQuotes(data);
    } catch (error) {
      console.error("Quote API Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredQuotes = quotes.filter((quote) =>
    quote.id.toString().includes(searchText) ||
    quote.customer.toLowerCase().includes(searchText.toLowerCase())
  );

  if (loading) {
    return (
      <div className="text-center mt-5">
        Loading Quotes...
      </div>
    );
  }

  return (
    <div>
      {filteredQuotes.map((quote) => (
        <div className="card mb-3 shadow-sm" key={quote.id}>
          <div className="card-body">
            <div className="d-flex justify-content-between">
              <div>
                <h6 className="text-success fw-bold">
                  #{quote.id} - Quote
                </h6>
                <div>Customer: {quote.customer}</div>
              </div>

              <div className="text-end">
                <h6 className="text-success fw-bold">
                  {quote.amount}
                </h6>
                <span className="badge bg-success">
                  {quote.status}
                </span>
              </div>
            </div>
          </div>
        </div>
      ))}

      {filteredQuotes.length === 0 && (
        <div className="text-center text-muted">
          No quotes found
        </div>
      )}
    </div>
  );
}