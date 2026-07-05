// ======================================================
// COMPONENT: TaskStats
// PURPOSE: Displays live statistics about the current
// task list and allows completed tasks to be removed in
// one action.
// TYPE: Client Component
// ======================================================

"use client";

export default function TaskStats({

  total,
  active,
  completed,
  onClearCompleted,

}) {

  return (

    <div className="mt-8 space-y-4">

      <div className="rounded-xl bg-slate-700 p-4">

        <h3 className="font-semibold mb-3">
          Task Summary
        </h3>

        <p>Total: {total}</p>
        <p>Active: {active}</p>
        <p>Completed: {completed}</p>

      </div>

      <button
        onClick={onClearCompleted}
        className="w-full rounded-xl bg-red-500 py-3 font-semibold hover:bg-red-600 transition"
      >
        Clear Completed
      </button>

    </div>

  );

}