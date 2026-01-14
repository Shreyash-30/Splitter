import { useState } from "react";

export default function AddExpense({
  trip,
  showAddExpense,
  setShowAddExpense,
  onAddExpense
}) {
  const [expense, setExpense] = useState({
    id: crypto.randomUUID(),
    title: "",
    total: "",
    paidBy: ""
  });

  if (!showAddExpense) return null;

  function handleAddExpense() {
    if (!expense.title || !expense.total || !expense.paidBy) return;

    onAddExpense(trip.id, {
      ...expense,
      total: Number(expense.total)
    });

    // reset & close
    setExpense({
      id: crypto.randomUUID(),
      title: "",
      total: "",
      paidBy: ""
    });

    setShowAddExpense(false);
  }

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-zinc-900 w-full max-w-md rounded-lg p-6 space-y-4">

        <h2 className="text-zinc-100 text-lg font-semibold">
          Add expense
        </h2>

        <input
          className="w-full bg-zinc-800 border border-zinc-700 rounded-md px-3 py-2 text-zinc-100"
          placeholder="What was this for?"
          value={expense.title}
          onChange={e =>
            setExpense(prev => ({ ...prev, title: e.target.value }))
          }
        />

        <input
          type="number"
          className="w-full bg-zinc-800 border border-zinc-700 rounded-md px-3 py-2 text-zinc-100"
          placeholder="Amount"
          value={expense.total}
          onChange={e =>
            setExpense(prev => ({ ...prev, total: e.target.value }))
          }
        />

        <select
          className="w-full bg-zinc-800 border border-zinc-700 rounded-md px-3 py-2 text-zinc-100"
          value={expense.paidBy}
          onChange={e =>
            setExpense(prev => ({ ...prev, paidBy: e.target.value }))
          }
        >
          <option value="">Paid by</option>
          {trip.members.map(m => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>

        <div className="flex justify-end gap-2 pt-2">
          <button
            className="text-zinc-400 text-sm"
            onClick={() => setShowAddExpense(false)}
          >
            Cancel
          </button>

          <button
            className="bg-emerald-500 hover:bg-emerald-400 text-black font-medium px-4 py-2 rounded-md"
            onClick={handleAddExpense}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
