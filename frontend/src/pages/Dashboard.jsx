import React, { useState, useEffect } from 'react'
import Stage from '../components/Stage'
import QuestPanel from '../components/QuestPanel'
import TaskLog from '../components/TaskLog'
import GlowingDivider from '../components/GlowingDivider'
import API from '../services/api'

const Dashboard = () => {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchTasks = async () => {
    try {
      const res = await API.get('/tasks')
      setTasks(res.data)
    } catch (err) {
      console.error('Failed to fetch tasks:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchTasks() }, [])

  const totalXP = tasks.filter(t => t.completed).reduce((sum, t) => sum + (t.xp || 0), 0)

  return (
    <div style={{
      display: 'flex',
      width: '100vw',
      minHeight: '100vh',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      padding: '40px',
      boxSizing: 'border-box',
      background: '#0a0a0f',
    }}>
      {/* Left: Quest Column */}
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '20px',
        width: '600px'
      }}>
        <TaskLog tasks={tasks} refresh={fetchTasks} />
        
        <GlowingDivider />

        <QuestPanel tasks={tasks} loading={loading} refresh={fetchTasks} />
      </div>

      {/* Right: Goku Stage */}
      <div style={{ 
        position: 'sticky', 
        top: '40px',
        display: 'flex', 
        alignItems: 'flex-end', 
        height: 'calc(100vh - 80px)' 
      }}>
        <Stage totalXP={totalXP} />
      </div>
    </div>
  )
}

export default Dashboard