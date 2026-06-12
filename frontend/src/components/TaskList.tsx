import React from "react";
import { Task } from "../types";
import { CheckCircle2, Circle } from "lucide-react";

interface TaskListProps {
  tasks: Task[];
  isLoading: boolean;
}

export const TaskList: React.FC<TaskListProps> = ({ tasks, isLoading }) => {
  if (isLoading) {
    return (
      <div className="w-full max-w-xl mx-auto space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-16 bg-white/50 animate-pulse rounded-2xl border border-gray-100 shadow-sm" />
        ))}
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="w-full max-w-xl mx-auto text-center py-12 px-4 bg-white rounded-2xl border border-gray-100 border-dashed">
        <div className="mx-auto w-12 h-12 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mb-4">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-1">No tasks yet</h3>
        <p className="text-gray-500">Add your first task above to get started.</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-xl mx-auto space-y-3">
      {tasks.map((task) => (
        <div
          key={task.id}
          className="group flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-gray-100 transition-all hover:shadow-md hover:border-blue-100 animate-in fade-in slide-in-from-bottom-2"
        >
          <button 
            className="shrink-0 text-gray-300 hover:text-blue-500 transition-colors cursor-default"
            aria-label="Task status"
          >
            {task.isCompleted ? (
              <CheckCircle2 className="w-6 h-6 text-green-500" />
            ) : (
              <Circle className="w-6 h-6" />
            )}
          </button>
          
          <div className="grow min-w-0">
            <p className={`text-base font-medium truncate transition-all ${task.isCompleted ? 'text-gray-400 line-through' : 'text-gray-700'}`}>
              {task.title}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};
