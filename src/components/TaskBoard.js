// ======================================================
// COMPONENT: TaskBoard
// PURPOSE:
// Acts as the central controller ("brain") of the Task
// Manager application. This component owns the shared task
// data, passes information down to child components as
// props, and receives user interactions back through
// callback functions. Keeping the shared state here
// ensures every part of the interface stays synchronized.
// TYPE: Client Component
// PROPS: None
// ======================================================

"use client";

import { useState, useEffect } from "react";

import AddTaskForm from "./AddTaskForm";
import TaskList from "./TaskList";
import FilterBar from "./FilterBar";
import TaskStats from "./TaskStats";

export default function TaskBoard() {

  // ======================================================
  // STATE
  // ======================================================

  // The task list is stored here because several child
  // components need access to the same data. Keeping one
  // source of truth prevents different parts of the UI
  // from becoming inconsistent.
  const [tasks, setTasks] = useState([]);

  // The selected filter changes independently from the
  // task list. Giving it its own state allows the user
  // to switch between All, Active, and Completed without
  // modifying the underlying task data.
  const [filter, setFilter] = useState("all");

  // ======================================================
  // EFFECTS
  // ======================================================

  // This effect runs once after the component mounts.
  // localStorage only exists in the browser, so loading
  // saved tasks here avoids hydration problems that can
  // occur when Next.js renders on the server first.
  useEffect(() => {

    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }

  }, []);

  // This effect keeps the browser's localStorage
  // synchronized with the current React state. The
  // dependency array contains only "tasks" because
  // saving is only necessary when the task list changes.
  useEffect(() => {

    localStorage.setItem("tasks", JSON.stringify(tasks));

  }, [tasks]);

  // ======================================================
  // EVENT HANDLERS
  // ======================================================

  function handleAddTask(title) {

    // Ignore blank submissions so empty tasks cannot
    // be added to the list.
    if (!title.trim()) return;

    // The spread operator creates a brand-new array
    // instead of modifying the existing state. React
    // relies on immutable updates to detect changes
    // and trigger a re-render.
    setTasks([
      ...tasks,
      {
        id: crypto.randomUUID(),
        title: title.trim(),
        done: false,
      },
    ]);

  }

  function handleToggleTask(id) {

    // map() returns a new array where only the selected
    // task is updated. Creating a new array instead of
    // mutating the old one allows React to correctly
    // detect the state change.
    setTasks(

      tasks.map((task) =>
        task.id === id
          ? { ...task, done: !task.done }
          : task
      )

    );

  }

  function handleDeleteTask(id) {

    // filter() creates a new array that excludes the
    // deleted task. This follows React's immutable
    // update pattern and avoids directly changing state.
    setTasks(

      tasks.filter((task) => task.id !== id)

    );

  }

  function handleClearCompleted() {

    // Only tasks that are not completed are kept in
    // the new array, allowing every completed task to
    // be removed with one action.
    setTasks(

      tasks.filter((task) => !task.done)

    );

  }

  // ======================================================
  // DERIVED VALUES
  // ======================================================

  // These values are intentionally derived instead of
  // stored in state. Because they can always be calculated
  // from the task array, storing them separately would
  // duplicate data and increase the risk of inconsistent
  // values.

  const completed = tasks.filter((task) => task.done).length;

  const active = tasks.filter((task) => !task.done).length;

  // The visible task list depends on the currently
  // selected filter. Only the appropriate tasks are
  // passed to TaskList, allowing that component to stay
  // focused on displaying data rather than deciding
  // which tasks belong in the current view.
  const visibleTasks =
    filter === "all"
      ? tasks
      : filter === "active"
      ? tasks.filter((task) => !task.done)
      : tasks.filter((task) => task.done);

  // ======================================================
  // RENDER
  // ======================================================

  return (
    <main className="min-h-screen bg-slate-900 text-white p-8">

      <header className="text-center mb-10">

        <h1 className="text-5xl font-bold text-emerald-400">
          My Task Manager
        </h1>

        <p className="text-slate-400 mt-3">
          Organize your work efficiently.
        </p>

      </header>

      <div className="grid grid-cols-4 gap-6">

        <aside className="bg-slate-800 rounded-2xl p-6">

          <h2 className="text-2xl font-bold mb-6">
            Filters
          </h2>

          {/* TaskBoard owns the filter state, so it passes
              both the current value and the updater
              function down to FilterBar. */}
          <FilterBar
            filter={filter}
            setFilter={setFilter}
          />

          {/* TaskStats receives values that are calculated
              in TaskBoard. It displays information but
              does not own or modify the task data. */}
          <TaskStats
            total={tasks.length}
            active={active}
            completed={completed}
            onClearCompleted={handleClearCompleted}
          />

        </aside>

        <section className="col-span-3">

          <div className="bg-slate-800 rounded-2xl p-6 mb-6">

            <h2 className="text-xl font-semibold mb-4">
              Add New Task
            </h2>

            {/* AddTaskForm manages only the text input.
                When the user submits the form, it sends
                the new task title back to TaskBoard using
                the callback below. */}
            <AddTaskForm onAdd={handleAddTask} />

          </div>

          <div className="bg-slate-800 rounded-2xl p-6">

            <div className="flex justify-between mb-4">

              <h2 className="text-xl font-semibold">
                Tasks
              </h2>

              <span className="rounded-full bg-emerald-500 px-3 py-1">
                {tasks.length} Total
              </span>

            </div>

            {/* TaskBoard decides which tasks should be
                visible and passes only those tasks to
                TaskList. User actions flow back up through
                callback props, following React's one-way
                data flow pattern. */}
            <TaskList
              tasks={visibleTasks}
              onToggle={handleToggleTask}
              onDelete={handleDeleteTask}
            />

          </div>

        </section>

      </div>

    </main>
  );

}