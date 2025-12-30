import React from "react";

const TodoItem = ({ todo, onEdit, onDelete, onToggle }) => {
    return (
        <div className="bg-white shadow-lg p-4 rounded-md w-[400px] flex flex-col gap-2">
            <div className="flex flex-row items-center gap-3">
                <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => onToggle(todo._id)}
                    className="cursor-pointer"
                />
                <span
                    className={`font-semibold text-lg flex-1 ${todo.completed ? "line-through text-gray-500" : ""
                        }`}
                >
                    {todo.title}
                </span>
                <div
                    className={`px-2 py-1 text-xs rounded-full ${todo.priority === "High"
                            ? "bg-red-100 text-red-800"
                            : todo.priority === "Medium"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-green-100 text-green-800"
                        }`}
                >
                    {todo.priority}
                </div>
            </div>

            {todo.description && (
                <p className="text-gray-600 text-sm ml-7">{todo.description}</p>
            )}

            <div className="flex items-center justify-between ml-7 mt-2 text-sm text-gray-500">
                <span>
                    Due: {todo.dueDate ? new Date(todo.dueDate).toLocaleDateString() : "No Date"}
                </span>
                <div className="flex gap-2">
                    <button
                        onClick={() => onEdit(todo)}
                        className="text-blue-600 hover:text-blue-800 cursor-pointer"
                    >
                        Edit
                    </button>
                    <button
                        onClick={() => onDelete(todo._id)}
                        className="text-red-600 hover:text-red-800 cursor-pointer"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TodoItem;
