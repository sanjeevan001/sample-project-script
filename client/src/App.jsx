import { useEffect, useState } from "react";

export default function App() {
  const [loading, setLoading] = useState(false);
  const [headers, setHeaders] = useState([]);
  const [rows, setRows] = useState([]);
  const [error, setError] = useState("");

  const loadData = () => {
    setError("");

    if (!window.google?.script?.run) {
      setError(
        "⚠️ google.script.run not available – are you running inside Google Sheets?"
      );
      return;
    }

    setLoading(true);

    window.google.script.run
      .withSuccessHandler((res) => {
        setHeaders(res?.headers || []);
        setRows(res?.rows || []);
        setLoading(false);
      })
      .withFailureHandler((e) => {
        setError(e?.message || "Failed to load data");
        setLoading(false);
      })
      .getSheetTable();
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div style={{ padding: 12, fontFamily: "Arial" }}>
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <h3 style={{ margin: 0 }}>Sheet Data</h3>
        <button onClick={loadData} disabled={loading}>
          {loading ? "Loading..." : "Refresh"}
        </button>
      </div>

      {error && <p style={{ color: "crimson" }}>{error}</p>}

      {headers.length > 0 && (
        <table
          style={{ marginTop: 10, borderCollapse: "collapse", width: "100%" }}
        >
          <thead>
            <tr>
              {headers.map((h, i) => (
                <th
                  key={i}
                  style={{
                    border: "1px solid #ddd",
                    padding: 6,
                    textAlign: "left",
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, ri) => (
              <tr key={ri}>
                {headers.map((_, ci) => (
                  <td key={ci} style={{ border: "1px solid #ddd", padding: 6 }}>
                    {r?.[ci] ?? ""}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
