import { useState, useEffect } from 'react'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Mentions from './pages/Mentions'
import Competition from './pages/Competition'
import Settings from './pages/Settings'
import axios from 'axios'

const API_BASE = 'http://localhost:3001/api'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [stats, setStats] = useState<any>(null)

  const fetchStats = async () => {
    try {
      const res = await axios.get(`${API_BASE}/stats`, {
        headers: { 'x-tenant-id': 'tenant-1' }
      })
      setStats(res.data)
    } catch (err) {
      console.error('Error fetching stats:', err)
    }
  }

  useEffect(() => {
    fetchStats()
    const interval = setInterval(fetchStats, 10000) // Poll every 10s
    return () => clearInterval(interval)
  }, [])

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard stats={stats} />
      case 'mentions':
        return <Mentions />
      case 'competition':
        return <Competition />
      case 'settings':
        return <Settings />
      default:
        return <Dashboard stats={stats} />
    }
  }

  return (
    <Layout
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      hasAlert={stats?.negativeThresholdExceeded}
    >
      {renderContent()}
    </Layout>
  )
}

export default App
