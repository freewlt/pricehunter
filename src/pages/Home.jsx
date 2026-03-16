import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import * as api from '../api'
import SearchResult from '../components/SearchResult'
import TaskMonitor from '../components/TaskMonitor'
import { useToast } from '../components/Toast'

function HomePage() {
  const showToast = useToast()
  const { state } = useLocation()
  const [activeTab, setActiveTab] = useState('search')
  const [keyword, setKeyword] = useState(state?.keyword ?? '')
  const [maxPrice, setMaxPrice] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [brand, setBrand] = useState('')
  const [minRating, setMinRating] = useState('')
  const [loading, setLoading] = useState(false)
  const [tasks, setTasks] = useState([])
  const [stats, setStats] = useState(null)
  const [analysis, setAnalysis] = useState(null)

  useEffect(() => {
    loadTasks()
    loadStats()
    if (state?.keyword) {
      fetchAnalysis(state.keyword)
    }
  }, [])

  const loadTasks = async () => {
    try {
      const res = await api.listTasks(10)
      setTasks(res.data.tasks)
    } catch (err) {
      console.error('Failed to load tasks:', err)
    }
  }

  const loadStats = async () => {
    try {
      const res = await api.getStatistics()
      setStats(res.data)
    } catch (err) {
      console.error('Failed to load stats:', err)
    }
  }

  const fetchAnalysis = async (kw) => {
    setLoading(true)
    setAnalysis(null)
    try {
      const res = await api.getLatestAnalysis(kw)
      setAnalysis(res.data)
    } catch (err) {
      showToast('暂无分析结果，请先运行爬取和分析任务', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = () => {
    if (!keyword.trim()) {
      showToast('请输入搜索关键词', 'warning')
      return
    }
    fetchAnalysis(keyword.trim())
  }

  const handleTriggerScrape = async () => {
    if (!keyword.trim()) {
      showToast('请输入搜索关键词', 'warning')
      return
    }
    setLoading(true)
    try {
      const res = await api.triggerScrape(keyword.trim())
      showToast(`爬取任务已启动，任务ID: ${res.data.task_id}`, 'success')
      loadTasks()
      setActiveTab('tasks')
    } catch (err) {
      showToast('启动爬取任务失败', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleTriggerAnalysis = async () => {
    if (!keyword.trim()) {
      showToast('请输入搜索关键词', 'warning')
      return
    }
    setLoading(true)
    try {
      const res = await api.triggerAnalysis(keyword.trim())
      showToast(`分析任务已启动，任务ID: ${res.data.task_id}`, 'success')
      loadTasks()
      setActiveTab('tasks')
    } catch (err) {
      showToast('启动分析任务失败', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      {/* 搜索区 */}
      <div className="card">
        <div className="search-box">
          <input
            type="text"
            className="input"
            placeholder="输入要搜索的商品名称，例如：iPhone 15"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button className="btn btn-primary" onClick={handleSearch} disabled={loading}>
            {loading ? '查询中...' : '查询'}
          </button>
        </div>

        <div className="filter-row">
          <div className="filter-group">
            <label>最高价格</label>
            <input type="number" className="input" placeholder="例如：8000" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
          </div>
          <div className="filter-group">
            <label>最低价格</label>
            <input type="number" className="input" placeholder="例如：4000" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} />
          </div>
          <div className="filter-group">
            <label>品牌</label>
            <input type="text" className="input" placeholder="例如：Apple" value={brand} onChange={(e) => setBrand(e.target.value)} />
          </div>
          <div className="filter-group">
            <label>最低评分</label>
            <input type="number" step="0.1" min="0" max="5" className="input" placeholder="例如：4.0" value={minRating} onChange={(e) => setMinRating(e.target.value)} />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
          <button className="btn btn-secondary" onClick={handleTriggerScrape} disabled={loading}>
            🕷️ 重新爬取数据
          </button>
          <button className="btn btn-secondary" onClick={handleTriggerAnalysis} disabled={loading}>
            📊 重新分析
          </button>
        </div>
      </div>

      {/* Tab 切换 */}
      <div className="tab-bar">
        <button
          className={`tab-btn${activeTab === 'search' ? ' tab-btn-active' : ''}`}
          onClick={() => setActiveTab('search')}
        >
          🔍 搜索结果
        </button>
        <button
          className={`tab-btn${activeTab === 'tasks' ? ' tab-btn-active' : ''}`}
          onClick={() => setActiveTab('tasks')}
        >
          📊 任务监控
        </button>
      </div>

      {activeTab === 'search' && (
        <SearchResult loading={loading} analysis={analysis} keyword={keyword} />
      )}

      {activeTab === 'tasks' && (
        <TaskMonitor stats={stats} tasks={tasks} />
      )}
    </div>
  )
}

export default HomePage
