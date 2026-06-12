import React, { useState } from "react";
import { Task } from "../types";

interface TaskInputFormProps {
  onTaskAdded: (task: Task) => void;
}

export const TaskInputForm: React.FC<TaskInputFormProps> = ({
  onTaskAdded,
}) => {
  const [title, setTitle] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIsLoading(true);
    setError(null);

    try {
      const apiUrl =
        import.meta.env.VITE_API_URL || "http://localhost:3000/api/tasks";
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      });

      const json = await response.json();

      if (!response.ok) {
        throw new Error(json.message || "Failed to create task");
      }

      // json.data contains the new task because of our generateResponse wrapper
      onTaskAdded(json.data);
      setTitle("");
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mx-auto mb-8 w-full max-w-xl">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] sm:flex-row"
      >
        <div className="grow">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What needs to be done?"
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-700 transition-all placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
            disabled={isLoading}
          />
        </div>
        <button
          type="submit"
          disabled={!title.trim() || isLoading}
          className="flex w-full items-center justify-center rounded-xl bg-blue-600 px-6 py-3 font-medium text-white shadow-sm transition-all hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <svg
                className="h-4 w-4 animate-spin text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Adding
            </span>
          ) : (
            "Add Task"
          )}
        </button>
      </form>
      {error && (
        <p className="mt-2 animate-in px-4 text-sm text-red-500 fade-in slide-in-from-top-2">
          {error}
        </p>
      )}
    </div>
  );
};
