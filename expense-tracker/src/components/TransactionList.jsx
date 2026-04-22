export default function TransactionList({ data, type, onDelete }) {
  return (
    <div className="list-container">
      <h3 className="list-title">
        {type === "expense" ? "Expenses 💸" : "Income 💰"}
      </h3>

      {data.length === 0 && <p className="empty">No data found</p>}

      {data.map((item) => (
        <div key={item.id} className="transaction-card">
          <div>
            <strong>
              {type === "expense" ? item.title : item.source}
            </strong>
            <p className="category">{item.category || "General"}</p>
            <small>{new Date(item.date).toLocaleDateString()}</small>
          </div>

          <div className="right">
            <span className={type === "expense" ? "expense" : "income"}>
              Rs {item.amount}
            </span>
            <button onClick={() => onDelete(item.id, type)}>❌</button>
          </div>
        </div>
      ))}
    </div>
  );
}