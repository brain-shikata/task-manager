import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "./actions";
import TaskForm from "./TaskForm";
import TaskItem from "./TaskItem";
import { STATUS_LABELS, type Task, type TaskStatus } from "@/lib/types";

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: tasks } = await supabase
    .from("tasks")
    .select("*")
    .order("created_at", { ascending: false });

  const list = (tasks ?? []) as Task[];
  const groups: TaskStatus[] = ["todo", "in_progress", "done"];
  const doneCount = list.filter((t) => t.status === "done").length;

  return (
    <main className="mx-auto min-h-screen max-w-2xl px-4 py-10">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-50">
            タスク管理
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {list.length} 件中 {doneCount} 件完了 · {user.email}
          </p>
        </div>
        <form action={signOut}>
          <button className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-700 transition hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800">
            ログアウト
          </button>
        </form>
      </header>

      <div className="mb-8">
        <TaskForm />
      </div>

      {list.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-gray-300 py-12 text-center text-gray-400 dark:border-gray-700">
          まだタスクがありません。上のフォームから追加してください。
        </p>
      ) : (
        <div className="flex flex-col gap-8">
          {groups.map((status) => {
            const items = list.filter((t) => t.status === status);
            if (items.length === 0) return null;
            return (
              <section key={status}>
                <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                  {STATUS_LABELS[status]} ({items.length})
                </h2>
                <ul className="flex flex-col gap-3">
                  {items.map((task) => (
                    <TaskItem key={task.id} task={task} />
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      )}
    </main>
  );
}
