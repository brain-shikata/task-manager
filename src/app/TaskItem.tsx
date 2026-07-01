"use client";

import { useTransition } from "react";
import { deleteTask, updateTaskStatus } from "./actions";
import {
  PRIORITY_LABELS,
  STATUS_LABELS,
  type Task,
  type TaskStatus,
} from "@/lib/types";

const priorityStyles: Record<string, string> = {
  low: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400",
  medium: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
  high: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300",
};

const statusOrder: TaskStatus[] = ["todo", "in_progress", "done"];

export default function TaskItem({ task }: { task: Task }) {
  const [isPending, startTransition] = useTransition();
  const done = task.status === "done";

  const overdue =
    task.due_date &&
    !done &&
    new Date(task.due_date) < new Date(new Date().toDateString());

  return (
    <li
      className={`flex flex-col gap-2 rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition dark:border-gray-800 dark:bg-gray-900 ${
        isPending ? "opacity-50" : ""
      }`}
    >
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={done}
          onChange={(e) =>
            startTransition(() =>
              updateTaskStatus(task.id, e.target.checked ? "done" : "todo"),
            )
          }
          className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-gray-900 dark:accent-gray-50"
        />
        <div className="min-w-0 flex-1">
          <p
            className={`font-medium text-gray-900 dark:text-gray-100 ${
              done ? "line-through opacity-60" : ""
            }`}
          >
            {task.title}
          </p>
          {task.description && (
            <p className="mt-0.5 whitespace-pre-wrap text-sm text-gray-500 dark:text-gray-400">
              {task.description}
            </p>
          )}
          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
            <span
              className={`rounded-full px-2 py-0.5 font-medium ${priorityStyles[task.priority]}`}
            >
              優先度: {PRIORITY_LABELS[task.priority]}
            </span>
            {task.due_date && (
              <span
                className={`rounded-full px-2 py-0.5 font-medium ${
                  overdue
                    ? "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300"
                    : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                }`}
              >
                期限: {task.due_date}
                {overdue ? " (超過)" : ""}
              </span>
            )}
          </div>
        </div>
        <button
          onClick={() => startTransition(() => deleteTask(task.id))}
          className="shrink-0 rounded-lg px-2 py-1 text-sm text-gray-400 transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950"
          aria-label="削除"
        >
          削除
        </button>
      </div>

      <div className="flex gap-1 pl-8">
        {statusOrder.map((s) => (
          <button
            key={s}
            onClick={() => startTransition(() => updateTaskStatus(task.id, s))}
            className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
              task.status === s
                ? "bg-gray-900 text-white dark:bg-gray-50 dark:text-gray-900"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700"
            }`}
          >
            {STATUS_LABELS[s]}
          </button>
        ))}
      </div>
    </li>
  );
}
