import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import API from '../services/api'
import './QuestPanel.css'

const TABS = ['Today', 'Completed', 'Failed']

const TabIcon = ({ tab }) => {
  const icons = { Today: '❗', Completed: '✅', Failed: '🚫' }
  return <span className="tab-icon">{icons[tab]}</span>
}

const PriorityBadge = ({ priority }) => {
  const map = {
    High: { color: '#f87171', bg: 'rgba(248,113,113,0.12)', label: 'High' },
    Medium: { color: '#facc15', bg: 'rgba(250,204,21,0.12)', label: 'Medium' },
    Low: { color: '#60a5fa', bg: 'rgba(96,165,250,0.12)', label: 'Low' },
  }
  const style = map[priority] || map.Medium
  return (
    <span className="priority-badge" style={{ color: style.color, background: style.bg, border: `1px solid ${style.color}30` }}>
      {style.label}
    </span>
  )
}

const QuestItem = ({ task, onComplete, onDelete }) => (
  <motion.div
    className="quest-item"
    layout
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, x: -30, filter: 'blur(4px)' }}
    whileHover={{ borderColor: 'rgba(139,92,246,0.5)', background: 'rgba(139,92,246,0.06)' }}
  >
    <div className="quest-item-left">
      <div className="quest-item-info">
        <p className={`quest-title ${task.completed ? 'completed-text' : ''}`}>{task.title}</p>
        <div className="quest-meta">
          <PriorityBadge priority={task.priority} />
          <span className="quest-xp">⚡ {task.xp} XP</span>
        </div>
      </div>
    </div>
    
    <div className="quest-item-right">
      {!task.completed && (
        <button 
          className="complete-quest-btn" 
          onClick={() => onComplete(task.id)}
        >
          COMPLETE
        </button>
      )}
      {task.completed && <span className="completed-badge">✓ CLAIMED</span>}
      <button className="quest-delete" onClick={() => onDelete(task.id)} title="Delete quest">✕</button>
    </div>
  </motion.div>
)

const QuestPanel = ({ tasks, loading, refresh }) => {
  const [activeTab, setActiveTab] = useState('Today')

  const handleComplete = async (id) => {
    try {
      await API.put(`/tasks/${id}`)
      refresh()
    } catch (err) { console.error(err) }
  }

  const handleDelete = async (id) => {
    try {
      await API.delete(`/tasks/${id}`)
      refresh()
    } catch (err) { console.error(err) }
  }

  const filtered = tasks.filter(t => {
    if (activeTab === 'Today') return !t.completed && !t.failed
    if (activeTab === 'Completed') return t.completed
    if (activeTab === 'Failed') return t.failed
    return true
  })

  return (
    <div className="quest-panel">
      {/* Header */}
      <div className="quest-panel-header">
        <div className="quest-panel-title">
          <span className="quest-panel-icon">☯</span>
          <span>Quests</span>
        </div>
        <div className="quest-panel-actions">
          <button className="icon-btn" title="Sort">↕</button>
          <button className="icon-btn" title="Filter">⚡</button>
          <button className="icon-btn" title="Search">⌕</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="quest-tabs">
        {TABS.map(tab => (
          <button
            key={tab}
            className={`quest-tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            <TabIcon tab={tab} />
            {tab}
            <span className="tab-count">
              {tab === 'Today' && tasks.filter(t => !t.completed && !t.failed).length}
              {tab === 'Completed' && tasks.filter(t => t.completed).length}
              {tab === 'Failed' && tasks.filter(t => t.failed).length}
            </span>
          </button>
        ))}
      </div>

      <div className="quest-divider" />

      {/* Quest List */}
      <div className="quest-list">
        {loading ? (
          <div className="quest-empty">
            <div className="quest-spinner" />
            <p>Loading quests...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="quest-empty">
            <span className="quest-empty-icon">
              {activeTab === 'Today' ? '🎯' : activeTab === 'Completed' ? '🏆' : '💀'}
            </span>
            <p>No {activeTab.toLowerCase()} quests</p>
          </div>
        ) : (
          <AnimatePresence>
            {filtered.map(task => (
              <QuestItem
                key={task.id}
                task={task}
                onComplete={handleComplete}
                onDelete={handleDelete}
              />
            ))}
          </AnimatePresence>
        )}
      </div>

      {/* Footer */}
      <div className="quest-panel-footer">
        <span>{filtered.length} quest{filtered.length !== 1 ? 's' : ''}</span>
        <span className="footer-xp">
          Total XP: {filtered.reduce((sum, t) => sum + (t.xp || 0), 0)}
        </span>
      </div>
    </div>
  )
}

export default QuestPanel
