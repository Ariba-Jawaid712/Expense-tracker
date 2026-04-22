import { useState } from "react";
import { db, auth } from "../firebase";
import { addDoc, collection } from "firebase/firestore";

export default function IncomeForm({ fetchData }) {
  const [source, setSource] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    await addDoc(collection(db, "income"), {
      source,
      amount,
      userId: auth.currentUser.uid,
      date: new Date().toISOString()
    });

    setSource("");
    setAmount("");
    fetchData();
  };

  return (
    <form onSubmit={handleSubmit} className="form-card">
      <h3>Add Income</h3>

      <input
        placeholder="Source"
        value={source}
        onChange={(e)=>setSource(e.target.value)}
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e)=>setAmount(e.target.value)}
      />

      <button>Add Income</button>
    </form>
  );
}