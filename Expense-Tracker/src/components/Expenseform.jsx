import React, { useState } from "react";

function initialExpenses() {
  return {
    des: "",
    amount: "",
    cat: "",
    date: "",
  };
}
console.log(onsubmit);

const Expenseform = ({ isEditing, onSubmit }) => {
  const [expense, setExpense] = useState(initialExpenses());

  const handleExpenses = (e) => {
  e.preventDefault();

  onSubmit(expense);

  setExpense(initialExpenses());
};

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-center mb-6">
        {isEditing ? "Update Expense" : "Add Expense"}
      </h2>

      <form onSubmit={handleExpenses} className="space-y-4">

        <input
          required
          type="text"
          placeholder="Expense Description"
          value={expense.des}
          onChange={(e) =>
            setExpense({ ...expense, des: e.target.value })
          }
          className="w-full border p-3 rounded-md"
        />

        <input
          required
          type="number"
          placeholder="Amount"
          value={expense.amount}
          onChange={(e) =>
            setExpense({ ...expense, amount: e.target.value })
          }
          className="w-full border p-3 rounded-md"
        />

        <select
          value={expense.cat}
          onChange={(e) =>
            setExpense({ ...expense, cat: e.target.value })
          }
          className="w-full border p-3 rounded-md"
        >
          <option value="">Select Category</option>
          <option value="food">Food</option>
          <option value="bill">Bills</option>
          <option value="travel">Travel</option>
          <option value="shopping">Shopping</option>
        </select>

        <input
          required
          type="date"
          value={expense.date}
          onChange={(e) =>
            setExpense({ ...expense, date: e.target.value })
          }
          className="w-full border p-3 rounded-md"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700"
        >
          {isEditing ? "Update Expense" : "Add Expense"}
        </button>

      </form>
    </div>
  );
};

export default Expenseform;