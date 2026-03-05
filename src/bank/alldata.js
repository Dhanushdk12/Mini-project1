function AllData({ accounts }) {

 
  const downloadCSV = () => {

    if (accounts.length === 0) {
      alert("No data to download");
      return;
    }

    const headers = ["Account ID", "Name", "Type", "Balance"];

    const rows = accounts.map(acc =>
      [acc.id, acc.name, acc.type, acc.balance].join(",")
    );

    const csvContent = [headers.join(","), ...rows].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });

    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "accounts_data.csv";
    link.click();

    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="allDataPage">
      <div className="allDataCard">
        <h2>All Account Data</h2>

        {/* Download Button */}
        <button onClick={downloadCSV} className="downloadBtn">
          DOWNLOAD DATA
        </button>

        <table>
          <thead>
            <tr>
              <th>Account ID</th>
              <th>Name</th>
              <th>Type</th>
              <th>Balance</th>
            </tr>
          </thead>

          <tbody>
            {accounts.length === 0 ? (
              <tr>
                <td colSpan="4">No accounts found</td>
              </tr>
            ) : (
              accounts.map((acc) => (
                <tr key={acc.id}>
                  <td>{acc.id}</td>
                  <td>{acc.name}</td>
                  <td>{acc.type}</td>
                  <td>₹ {acc.balance}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>

      </div>
    </div>
  );
}

export default AllData;