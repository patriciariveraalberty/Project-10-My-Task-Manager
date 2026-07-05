// ======================================================
// COMPONENT: AddTaskForm
// PURPOSE: Displays the form where users enter a new task.
// This component manages only the text box while typing.
// When the form is submitted, it sends the new task back
// to TaskBoard through the onAdd callback.
// TYPE: Client Component
// PROPS:
// onAdd - callback function supplied by TaskBoard.
// ======================================================

"use client";

import { useState } from "react";

export default function AddTaskForm({ onAdd }) {

  // The text being typed belongs here because only this
  // component needs it until the user submits the form.
  const [title, setTitle] = useState("");

  function handleSubmit(event) {

    // Prevent the browser from refreshing.
    event.preventDefault();

    // Reject blank submissions.
    if (!title.trim()) return;

    // Send the task back to TaskBoard.
    onAdd(title);

    // Clear the text box so the user can immediately
    // type another task.
    setTitle("");
  }

  return (

    <form
      onSubmit={handleSubmit}
      className="flex gap-4 mt-5"
    >

      <input
        type="text"
        placeholder="Enter a new task..."
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        className="flex-1 rounded-xl bg-slate-700 p-3 outline-none focus:ring-2 focus:ring-emerald-400"
      />

      <button
        type="submit"
        className="rounded-xl bg-emerald-500 px-6 py-3 font-semibold hover:bg-emerald-600 transition"
      >
        Add Task
      </button>

    </form>

  );

}