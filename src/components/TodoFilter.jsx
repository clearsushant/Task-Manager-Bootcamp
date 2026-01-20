export default function TodoFilter({ filter, setFilter, theme }) {
    const filters = ['all', 'active', 'completed']

    return (
        <div className="flex justify-center space-x-2 mb-6">
            {filters.map((f) => (
                <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 capitalize ${
                        filter === f
                            ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20'
                            : theme === 'dark'
                                ? 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
                                : 'bg-gray-200 text-gray-600 hover:text-gray-900 hover:bg-gray-300'
                    }`}
                >
                    {f}
                </button>
            ))}
        </div>
    )
}
