// ======================================================
// COMPONENT: TaskCard
// PURPOSE: Displays one task inside the list. This
// component receives task information from TaskList and
// sends user actions back to TaskBoard using callback
// functions. It does not modify the task itself.
// TYPE: Client Component
// PROPS:
// id - unique identifier
// title - task text
// done - completion status
// onToggle - callback for toggling completion
// onDelete - callback for deleting a task
// ======================================================

"use client";

export default function TaskCard({

  id,
  title,
  done,
  onToggle,
  onDelete,

}) {

  return (

    <div className="flex items-center justify-between rounded-xl bg-slate-700 p-4">

      {/* The text style changes depending on whether
          the task has been completed. This visual cue
          helps users quickly distinguish finished work. */}
      <span
        className={
          done
            ? "line-through text-slate-400"
            : "text-white"
        }
      >
        {title}
      </span>

      <div className="flex gap-3">

        <button
          onClick={() => onToggle(id)}
          className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold hover:bg-emerald-600 transition"
        >
          Toggle
        </button>

        <button
          onClick={() => onDelete(id)}
          className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold hover:bg-red-600 transition"
        >
          Delete
        </button>

      </div>

    </div>

  );

}