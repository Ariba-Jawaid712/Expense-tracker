import { useEffect, useState } from "react";
import { db, auth } from "../firebase";
import {
  collection,
  getDocs,
  deleteDoc,
  doc,
  query,
  where
} from "firebase/firestore";

import Navbar from "../components/Navbar";
import ExpenseForm from "../components/ExpenseForm";
import IncomeForm from "../components/IncomeForm";
import TransactionList from "../components/TransactionList";

export default function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [income, setIncome] = useState([]);

  const fetchData = async () => {
    const user = auth.currentUser;

    const expQuery = query(
      collection(db, "expenses"),
      where("userId", "==", user.uid)
    );

    const incQuery = query(
      collection(db, "income"),
      where("userId", "==", user.uid)
    );

    const expSnap = await getDocs(expQuery);
    const incSnap = await getDocs(incQuery);

    setExpenses(expSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    setIncome(incSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id, type) => {
    await deleteDoc(doc(db, type === "expense" ? "expenses" : "income", id));
    fetchData();
  };

  const totalExpense = expenses.reduce((a, b) => a + Number(b.amount), 0);
  const totalIncome = income.reduce((a, b) => a + Number(b.amount), 0);

  return (
    <div className="container">
      <Navbar />

      <div className="summary">
        <h3>Income: Rs {totalIncome}</h3>
        <h3>Expense: Rs {totalExpense}</h3>
        <h2>Balance: Rs {totalIncome - totalExpense}</h2>
      </div>

      <ExpenseForm fetchData={fetchData} />
      <IncomeForm fetchData={fetchData} />

      <TransactionList
        data={expenses}
        type="expense"
        onDelete={handleDelete}
      />

      <TransactionList
        data={income}
        type="income"
        onDelete={handleDelete}
      />
    </div>
  );
}