import { useState } from "react";
import { db, auth } from "../firebase";
import { addDoc, collection } from "firebase/firestore";

export default function ExpenseForm({ fetchData }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    await addDoc(collection(db, "expenses"), {
      title,
      amount,
      category,
      userId: auth.currentUser.uid,
      date: new Date().toISOString()
    });

    setTitle("");
    setAmount("");
    setCategory("");
    fetchData();
  };

  return (
    <form onSubmit={handleSubmit} className="form-card">
      <h3>Add Expense</h3>

      <input placeholder="Title" onChange={(e)=>setTitle(e.target.value)} />
      <input type="number" placeholder="Amount" onChange={(e)=>setAmount(e.target.value)} />
      <input placeholder="Category" onChange={(e)=>setCategory(e.target.value)} />

      <button>Add Expense</button>
    </form>
  );
}