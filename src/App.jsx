import { useState, useEffect, useContext } from 'react'
import TodoInput from './components/TodoInput'
import TodoItem from './components/TodoItem'
import TodoFilter from './components/TodoFilter'
import { ThemeContext } from './context/ThemeContext'

function App() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks')
    return saved ? JSON.parse(saved) : []
  })
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  const addTask = (text, priority = 'medium') => {
    const newTask = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      priority,
      createdAt: Date.now(),
    }
    setTasks([newTask, ...tasks])
  }

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  const updatePriority = (id, priority) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, priority } : task
      )
    )
  }

  const filteredTasks = tasks
    .filter((task) => {
      if (filter === 'active') return !task.completed
      if (filter === 'completed') return task.completed
      return true
    })
    .sort((a, b) => {
      // Sort by priority first (high > medium > low)
      const priorityOrder = { high: 3, medium: 2, low: 1 }
      const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority]
      if (priorityDiff !== 0) return priorityDiff
      
      // Then sort by creation date (newest first)
      return b.createdAt - a.createdAt
    })

  const activeCount = tasks.filter((t) => !t.completed).length

  return (
    <div className={`min-h-screen py-10 px-4 sm:px-6 lg:px-8 flex justify-center items-start ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-black'}`}>
      <div className="w-full max-w-2xl">
        <header className="mb-10 text-center relative">
          <button
            onClick={toggleTheme}
            className={`absolute right-0 top-0 p-3 rounded-full text-xl z-10 ${theme === 'dark' ? 'bg-gray-700 text-yellow-400 hover:bg-gray-600' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'} hover:opacity-90 transition-all duration-200 shadow-lg`}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <h1 className={`text-5xl font-bold mb-2 drop-shadow-sm ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
            Task Manager
          </h1>
          <p className={`font-light text-lg ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            Organize, prioritize, and get things done.
          </p>
        </header>

        <TodoInput onAdd={addTask} theme={theme} />

        <TodoFilter filter={filter} setFilter={setFilter} theme={theme} />

        <div className="space-y-1 min-h-[50vh]">
          {filteredTasks.length > 0 ? (
            filteredTasks.map((task) => (
              <TodoItem
                key={task.id}
                todo={task}
                onToggle={toggleTask}
                onDelete={deleteTask}
                onUpdatePriority={updatePriority}
                theme={theme}
              />
            ))
          ) : (
            <div className="text-center py-20 opacity-50">
              <p className={`text-xl font-light ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>
                {filter === 'completed'
                  ? 'No completed tasks yet.'
                  : filter === 'active'
                    ? 'No active tasks. You are all caught up!'
                    : 'Start by adding a task above.'}
              </p>
            </div>
          )}
        </div>

        <div className={`mt-8 text-center text-sm font-light ${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'}`}>
          {activeCount} task{activeCount !== 1 ? 's' : ''} remaining
        </div>
      </div>
    </div>
  )
}

export default App
