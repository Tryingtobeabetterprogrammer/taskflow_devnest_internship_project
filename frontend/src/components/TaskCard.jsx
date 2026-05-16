import API from '../services/api'
import { motion } from 'framer-motion'

function TaskCard({ task, refresh }) {
  const completeTask = async () => {
    try {
      await API.put(`/tasks/${task.id}`)
      refresh()
    } catch (err) {
      console.error('Error completing task:', err)
    }
  }

  const deleteTask = async () => {
    try {
      await API.delete(`/tasks/${task.id}`)
      refresh()
    } catch (err) {
      console.error('Error deleting task:', err)
    }
  }

  const priorityColors = {
    High: 'text-red-400 border-red-500/30 bg-red-500/5',
    Medium: 'text-yellow-400 border-yellow-500/30 bg-yellow-500/5',
    Low: 'text-blue-400 border-blue-500/30 bg-blue-500/5'
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, x: 50, filter: 'blur(10px)' }}
      whileHover={{ y: -5, borderColor: 'rgba(168, 85, 247, 0.5)' }}
      className="glass rounded-2xl p-6 relative group transition-all duration-300"
    >
      <div className="flex justify-between items-start mb-4">
        <div className={`px-3 py-1 rounded-full border text-[10px] font-black uppercase tracking-widest ${priorityColors[task.priority] || priorityColors.Medium}`}>
          {task.priority} Priority
        </div>
        <span className="text-[10px] font-mono text-slate-500">#{task.id.toString().padStart(4, '0')}</span>
      </div>

      <h2 className="text-xl font-bold mb-4 group-hover:text-purple-400 transition-colors">
        {task.title}
      </h2>

      <div className="flex flex-col gap-2 mb-6">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span className="opacity-50">🕒</span>
          <span>{new Date(task.created_at).toLocaleDateString()} at {new Date(task.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-purple-400/80 font-bold">
          <span>✨</span>
          <span>REWARD: {task.xp} XP</span>
        </div>
      </div>

      <div className="flex gap-3">
        {!task.completed && (
          <button
            onClick={completeTask}
            className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-bold py-3 rounded-xl shadow-lg shadow-green-900/20 transition-all active:scale-95"
          >
            CLAIM REWARD
          </button>
        )}

        <button
          onClick={deleteTask}
          className="px-4 py-3 bg-slate-800 hover:bg-red-900/40 text-slate-400 hover:text-red-400 rounded-xl transition-all active:scale-95 border border-white/5"
        >
          🗑️
        </button>
      </div>
    </motion.div>
  )
}

export default TaskCard