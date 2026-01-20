export default function TodoItem({ todo, onToggle, onDelete, onUpdatePriority, theme }) {
    return (
        <div
            className={`group flex items-center p-4 mb-3 rounded-xl transition-all duration-300 hover:scale-[1.01] ${
                theme === 'dark'
                    ? `glass ${todo.completed ? 'bg-white/5 opacity-70' : 'bg-white/10'}`
                    : `shadow-md ${todo.completed ? 'bg-gray-200 opacity-70' : 'bg-white'}`
            }`}
        >
            <button
                onClick={() => onToggle(todo.id)}
                className={`flex-shrink-0 w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center transition-all duration-200 ${todo.completed
                        ? 'bg-purple-500 border-purple-500'
                        : theme === 'dark'
                            ? 'border-purple-300/50 hover:border-purple-400'
                            : 'border-purple-400/50 hover:border-purple-500'
                    }`}
            >
                {todo.completed && (
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 text-white"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                    >
                        <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                        />
                    </svg>
                )}
            </button>

            <div className="flex items-center mr-4">
                <select
                    value={todo.priority}
                    onChange={(e) => onUpdatePriority(todo.id, e.target.value)}
                    className={`px-2 py-1 rounded text-xs font-medium transition-all duration-200 ${
                        todo.priority === 'high'
                            ? 'bg-red-500 text-white'
                            : todo.priority === 'medium'
                            ? 'bg-yellow-500 text-white'
                            : 'bg-green-500 text-white'
                    }`}
                >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                </select>
            </div>

            <span
                className={`flex-1 text-lg font-light break-all transition-all duration-300 ${
                    todo.completed
                        ? 'line-through text-gray-400'
                        : theme === 'dark'
                            ? 'text-slate-100'
                            : 'text-gray-900'
                }`}
            >
                {todo.text}
            </span>

            <button
                onClick={() => onDelete(todo.id)}
                className={`ml-2 p-2 rounded-lg opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all duration-200 ${
                    theme === 'dark'
                        ? 'text-slate-400 hover:text-red-400 hover:bg-red-500/10'
                        : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
                }`}
                aria-label="Delete task"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                </svg>
            </button>
        </div>
    )
}
