import { useState } from "react";
import AddExpense from "./AddExpense.jsx";
export default function TripDetails({ trip, onAddExpense }) {
  const [addExpense, setAddExpense] = useState(false);

  const totalExpenses = trip.expenses.reduce(
    (sum, e) => sum + e.total,
    0
  );

  return (
    <section className="h-full flex flex-col bg-zinc-950">

      {/* Header */}
      <div className="border-b border-zinc-800 p-4">
        <h1 className="text-xl font-semibold text-zinc-100">
          {trip.title}
        </h1>
        <p className="text-zinc-400 text-sm">
          Total spent · ₹{totalExpenses}
        </p>
      </div>

      {/* Expense list */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {trip.expenses.length === 0 && (
          <p className="text-zinc-400 text-sm">
            No expenses added yet.
          </p>
        )}

        {trip.expenses.map(exp => (
          <div
            key={exp.id}
            className="bg-zinc-800 rounded-md p-3
                       flex justify-between items-center"
          >
            <div>
              <p className="text-zinc-100 font-medium">
                {exp.title}
              </p>
              <p className="text-zinc-400 text-xs">
                Paid by {exp.paidBy}
              </p>
            </div>

            <p className="text-zinc-100 font-semibold">
              ₹{exp.total}
            </p>
          </div>
        ))}
      </div>

      {/* Action */}
      <div className="border-t border-zinc-800 p-4">
        <button
          className="w-full bg-emerald-500 hover:bg-emerald-400
                     text-black font-medium py-2 rounded-md"
          onClick={() => setAddExpense(true)}
        >
          Add expense
        </button>
      </div>

      {addExpense && (
        <AddExpense
          trip={trip}
          showAddExpense={addExpense}
          setShowAddExpense={setAddExpense}
          onAddExpense={onAddExpense}
        />
      )}
    </section>
  );
}
