// ======================================================
// COMPONENT: FilterBar
// PURPOSE: Displays the filter controls used to decide
// which tasks should be visible. The filter state belongs
// to TaskBoard because multiple components depend on it.
// TYPE: Client Component
// PROPS:
// filter
// setFilter
// ======================================================

"use client";

export default function FilterBar({ filter, setFilter }) {

  const buttonStyle =
    "w-full rounded-xl px-4 py-3 text-left transition";

  return (

    <div className="space-y-3">

      <button
        onClick={() => setFilter("all")}
        className={`${buttonStyle} ${
          filter === "all"
            ? "bg-emerald-500 text-white"
            : "bg-slate-700 hover:bg-slate-600"
        }`}
      >
        📋 All Tasks
      </button>

      <button
        onClick={() => setFilter("active")}
        className={`${buttonStyle} ${
          filter === "active"
            ? "bg-emerald-500 text-white"
            : "bg-slate-700 hover:bg-slate-600"
        }`}
      >
        ⏳ Active
      </button>

      <button
        onClick={() => setFilter("done")}
        className={`${buttonStyle} ${
          filter === "done"
            ? "bg-emerald-500 text-white"
            : "bg-slate-700 hover:bg-slate-600"
        }`}
      >
        ✅ Completed
      </button>

    </div>

  );

}