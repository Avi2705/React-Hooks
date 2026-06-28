import React from "react";

const Expenselist = ({ expenses }) => {
  return (
    <div className="max-w-2xl mx-auto mt-8">
      {expenses.length > 0 ? (
        <ul className="space-y-3">
          {expenses.map((e, index) => (
            <li
              key={index}
              className="flex justify-between items-center bg-white p-4 rounded-lg shadow"
            >
              <div>
                <h3 className="font-semibold">{e.des}</h3>
                <p className="text-sm text-gray-500">
                  {e.cat} • {e.date}
                </p>
              </div>

              <span className="font-bold text-green-600">
                ₹{e.amount}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-center text-gray-500">
          No Expenses Found
        </p>
      )}
    </div>
  );
};

export default Expenselist;