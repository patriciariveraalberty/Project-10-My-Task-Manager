// ======================================================
// COMPONENT: TaskList
// PURPOSE: Displays every task in the current list.
// Rendering is separated from TaskBoard so each component
// has a single responsibility.
// TYPE: Client Component
// PROPS:
// tasks
// onToggle
// onDelete
// ======================================================

"use client";

import TaskCard from "./TaskCard";

export default function TaskList({

  tasks,
  onToggle,
  onDelete,

}) {

  if (tasks.length === 0) {

    return (

      <p className="text-slate-400">
        No tasks yet. Add your first task above.
      </p>

    );

  }

  return (

    <div className="space-y-3">

      {tasks.map((task) => (

        <TaskCard
          key={task.id}
          id={task.id}
          title={task.title}
          done={task.done}
          onToggle={onToggle}
          onDelete={onDelete}
        />

      ))}

    </div>

  );

}