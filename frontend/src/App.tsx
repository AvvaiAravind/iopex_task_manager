import { useEffect, useState } from "react";
import { TaskInputForm } from "./components/TaskInputForm";
import { TaskList } from "./components/TaskList";
import { Task } from "./types";

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setIsLoading(true);
      const apiUrl =
        import.meta.env.VITE_API_URL || "http://localhost:3000/api/tasks";
      const response = await fetch(apiUrl);
      const json = await response.json();

      if (!response.ok) {
        throw new Error(json.message || "Failed to fetch tasks");
      }

      // json.data contains the array because of generateResponse wrapper
      setTasks(json.data || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTaskAdded = (newTask: Task) => {
    // Dynamically update the UI instantly without a manual page refresh!
    setTasks((prev) => [...prev, newTask]);
  };

  return (
    <div className="flex min-h-screen grow flex-col bg-gray-50/50 font-sans">
      <header className="sticky top-0 z-10 border-b border-gray-100 bg-white">
        <div className="mx-auto max-w-xl px-4 py-6">
          <div className="flex items-center justify-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-600/20">
              <svg
                className="h-6 w-6 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">
              Tasks
            </h1>
          </div>
        </div>
      </header>

      <main className="grow px-4 py-6 sm:p-6 md:p-8">
        {error && (
          <div className="mx-auto mb-6 w-full max-w-xl rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        <TaskInputForm onTaskAdded={handleTaskAdded} />
        <TaskList tasks={tasks} isLoading={isLoading} />
      </main>
    </div>
  );
}

export default App;
