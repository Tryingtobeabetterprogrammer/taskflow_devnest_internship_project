import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import API from '../services/api'
import './TaskLog.css'

const TaskLog = ({ tasks, refresh }) => {
  const [newTitle, setNewTitle] = useState('')
  const [newPriority, setNewPriority] = useState('Medium')
  const [newXP, setNewXP] = useState(100)
  const [isAdding, setIsAdding] = useState(false)

  const handleAddTask = async (e) => {
    e.preventDefault()
    if (!newTitle.trim()) return

    setIsAdding(true)
    try {
      await API.post('/tasks', {
        title: newTitle,
        priority: newPriority,
        xp: parseInt(newXP) || 10,
        deadline: null
      })
      setNewTitle('')
      refresh()
    } catch (err) {
      console.error('Failed to add task:', err)
    } finally {
      setIsAdding(false)
    }
  }

  const completedTasks = tasks.filter(t => t.completed).sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))

  return (
    <div className="task-log-panel">
      <div className="task-log-header">
        <div className="task-log-title">
          <span className="task-log-icon">📜</span>
          <span>Quest Creator & Log</span>
        </div>
      </div>

      {/* New Task Form */}
      <form className="add-task-form" onSubmit={handleAddTask}>
        <input 
          type="text" 
          placeholder="Enter new quest title..." 
          className="add-task-input"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <div className="add-task-row">
          <select 
            className="add-task-select"
            value={newPriority}
            onChange={(e) => setNewPriority(e.target.value)}
          >
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
          <div className="xp-input-wrapper">
            <span>⚡</span>
            <input 
              type="number" 
              className="add-task-xp-input"
              value={newXP}
              onChange={(e) => setNewXP(e.target.value)}
              placeholder="XP"
            />
          </div>
          <button className="add-task-btn" disabled={isAdding}>
            {isAdding ? '...' : 'CONFIRM'}
          </button>
        </div>
      </form>

      <div className="quest-divider" style={{ margin: '0' }} />

      <div className="task-log-list">
        {completedTasks.length === 0 ? (
          <div className="task-log-empty">
            <p>No recent activity</p>
          </div>
        ) : (
          <AnimatePresence>
            {completedTasks.slice(0, 3).map(task => (
              <motion.div
                key={task.id}
                className="log-item"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="log-status">DONE</div>
                <div className="log-details">
                  <span className="log-title">{task.title}</span>
                  <span className="log-xp">+{task.xp} XP</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>

      <div className="task-log-footer">
        <span>Activity recorded in real-time</span>
      </div>
    </div>
  )
}

export default TaskLog
