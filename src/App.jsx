import { useState, useEffect } from 'react'
import './App.css'

function App() {
  // State for total sales
  const [totalSales, setTotalSales] = useState(null);
  const [salesLoading, setSalesLoading] = useState(false);

  // Function to fetch total sales from backend
  const fetchTotalSales = async () => {
    setSalesLoading(true);
    try {
      const res = await fetch('http://localhost:3001/api/total-sales');
      if (!res.ok) throw new Error('Failed to fetch total sales');
      const data = await res.json();
      setTotalSales(data.totalSales);
    } catch (err) {
      setTotalSales('Error fetching data');
      console.error(err);
    }
    setSalesLoading(false);
  };
  // KPI Dashboard State
  const [kpi, setKpi] = useState({
    revenue: { value: 100000, prev: 95000 },
    orders: { value: 1200, prev: 1100 },
    customers: { value: 350, prev: 340 }
  });

  // Auto-refresh KPI data every 10 seconds from backend
  useEffect(() => {
    const fetchKpi = async () => {
      try {
        const res = await fetch('http://localhost:3001/api/kpi');
        if (!res.ok) throw new Error('Failed to fetch KPI data');
        const data = await res.json();
        setKpi(data);
        console.log(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchKpi();
    const interval = setInterval(fetchKpi, 10000);
    return () => clearInterval(interval);
  }, []);
  // Removed unused count state
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [columns, setColumns] = useState([]);

  // Function to send question to backend and display answer
  const handleQuery = async () => {
    setLoading(true);
    setResults([]);
    setColumns([]);
    try {
      const res = await fetch(`http://localhost:3001/api/query?q=${encodeURIComponent(query)}`);
      if (!res.ok) throw new Error('Failed to fetch answer');
      const data = await res.json();
      // If answer is an array, display as table
      if (Array.isArray(data.answer)) {
        if (data.answer.length > 0 && typeof data.answer[0] === 'object') {
          setColumns(Object.keys(data.answer[0]));
          setResults(data.answer);
        } else {
          setColumns(['Answer']);
          setResults(data.answer.map(item => ({ Answer: item })));
        }
      } else {
        setColumns(['Answer']);
        setResults([{ Answer: data.answer }]);
      }
    } catch (err) {
      setColumns(['Error']);
      setResults([{ Error: 'Could not get answer' }]);
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <>
      {/* ...existing code... */}
      {/* KPI Dashboard */}
      <div style={{ display: "flex", gap: "2em", margin: "2em 0" }}>
        {[
          { label: "Revenue", key: "revenue", prefix: "$" },
          { label: "Orders", key: "orders" },
          { label: "Customers", key: "customers" }
        ].map(card => {
          const value = kpi[card.key].value;
          const prev = kpi[card.key].prev;
          const trend = value > prev ? "up" : value < prev ? "down" : "flat";
          const color = trend === "up" ? "green" : trend === "down" ? "red" : "gray";
          return (
            <div key={card.key} style={{
              background: "#f8f8f8",
              borderRadius: "12px",
              boxShadow: "0 2px 8px #ddd",
              padding: "1.5em 2em",
              minWidth: "160px",
              textAlign: "center"
            }}>
              <div style={{ fontSize: "1.1em", color: "#555" }}>{card.label}</div>
              <div style={{ fontSize: "2em", fontWeight: "bold" }}>
                {card.prefix || ""}{value.toLocaleString()}
              </div>
              <div style={{ color, fontWeight: "bold", fontSize: "1.2em" }}>
                {trend === "up" && "▲"}
                {trend === "down" && "▼"}
                {trend === "flat" && "■"}
                <span style={{ marginLeft: "0.5em", fontSize: "0.9em" }}>
                  {card.prefix || ""}{Math.abs(value - prev).toLocaleString()}
                </span>
              </div>
              <div style={{ fontSize: "0.8em", color: "#888" }}>
                vs last update
              </div>
            </div>
          );
        })}
      </div>
      {/* Query UI */}
      <h1>Natural Language Query Interface</h1>
      <div className="card">
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Ask a business question..."
          style={{ width: "60%", marginRight: "1em" }}
        />
        <button onClick={handleQuery} disabled={loading || !query}>
          {loading ? "Processing..." : "Submit"}
        </button>
      </div>
      {results.length > 0 && (
        <div style={{ marginTop: "2em" }}>
          <h2>Results</h2>
          <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", minWidth: "300px" }}>
            <thead>
              <tr>
                {columns.map(col => (
                  <th key={col}>{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {results.map((row, idx) => (
                <tr key={idx}>
                  {columns.map(col => (
                    <td key={col}>{row[col]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="read-the-docs">
        Enter a business question in plain English. Example: "Show top 5 customers by revenue".
      </p>
    </>
  );
}

export default App
