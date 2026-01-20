import { useState } from 'react'

export default function TodoInput({ onAdd, theme }) {
    const [text, setText] = useState('')
    const [priority, setPriority] = useState('medium')

    const handleSubmit = (e) => {
        e.preventDefault()
        if (text.trim()) {
            onAdd(text.trim(), priority)
            setText('')
            setPriority('medium')
        }
    }

    return (
        <form onSubmit={handleSubmit} className="mb-6 relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className={`h-6 w-6 transition-colors ${
                        theme === 'dark'
                            ? 'text-purple-300 group-focus-within:text-purple-400'
                            : 'text-purple-500 group-focus-within:text-purple-600'
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 4v16m8-8H4"
                    />
                </svg>
            </div>
            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="What task needs to be done?"
                className={`w-full pl-12 pr-4 py-4 rounded-2xl text-lg font-light tracking-wide shadow-lg transition-all duration-300 ${
                    theme === 'dark'
                        ? 'glass-input group-hover:shadow-purple-500/10 text-white placeholder-gray-400'
                        : 'bg-white border border-gray-300 focus:border-purple-500 text-gray-900 placeholder-gray-500 group-hover:shadow-purple-200/20'
                }`}
            />
            <div className="absolute right-20 top-2 bottom-2 flex items-center">
                <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition-all duration-200 ${
                        theme === 'dark'
                            ? 'bg-gray-700 text-white border border-gray-600 focus:border-purple-400'
                            : 'bg-gray-100 text-gray-800 border border-gray-300 focus:border-purple-500'
                    }`}
                >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                </select>
            </div>
            <button
                type="submit"
                disabled={!text.trim()}
                className="absolute right-2 top-2 bottom-2 px-4 rounded-xl bg-purple-600/80 hover:bg-purple-500 text-white font-medium disabled:opacity-0 disabled:scale-95 transition-all duration-200"
            >
                Add
            </button>
        </form>
    )
}
