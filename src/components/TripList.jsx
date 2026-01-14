import { useState } from "react";
import AddExpense from "./AddExpense.jsx";  
export default function TripDetails({ trip }) {
  const [addExpense, setAddExpense] = useState(false);

  if (!trip) return null;

  const totalExpenses = trip.expenses.reduce(
    (sum, expense) => sum + expense.total,
    0
  );

  return (
    <>
      {!addExpense && (
        <div className="flex flex-col gap-4 w-full min-h-screen bg-black p-4">

          {/* Total */}
          <p className="text-3xl text-white">
            Total Expenses : ₹{totalExpenses}
          </p>

          <h2 className="text-xl font-bold text-white">Expenses</h2>

          {/* Expense List */}
          {trip.expenses.length === 0 && (
            <p className="text-gray-400">No expenses added yet</p>
          )}

          {trip.expenses.map(expense => (
            <div
              key={expense.id}
              className="bg-gray-800 p-4 rounded-md"
            >
              <h3 className="text-lg font-semibold text-white">
                {expense.title}
              </h3>
              <p className="text-white">Amount: ₹{expense.total}</p>
              <p className="text-white">Paid By: {expense.paidBy}</p>
            </div>
          ))}

          {/* Add Expense */}
          <button
            className="bg-green-600 text-white p-2 rounded-md w-40 mt-4"
            onClick={() => setAddExpense(true)}
          >
            Add Expense
          </button>

        </div>
      )}
      addExpense && (
        <AddExpense
          tripId={trip.id}  
          showAddExpense={addExpense}
          setShowAddExpense={setAddExpense}
          onAddExpense={(tripId, expense) => {
            trip.expenses.push(expense);
            
          }}
            trips={trip}
        />

      )
    </>
  );
}
