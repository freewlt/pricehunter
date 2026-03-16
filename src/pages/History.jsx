import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import * as api from '../api'

function HistoryPage() {
  const navigate = useNavigate()
  const [analyses, setAnalyses] = useState([])
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    loadHistory()
  }, [])
  
  const loadHistory = async () => {
    setLoading(true)
    try {
      const res = await api.getAnalysisHistory(20)
      setAnalyses(res.data.analyses)
    } catch (err) {
      console.error('Failed to load history:', err)
    } finally {
      setLoading(false)
    }
  }
  
  const formatTime = (dateStr) => {
    return new Date(dateStr).toLocaleString()
  }
  
  if (loading) {
    return (
      <div className="card loading">
        <div className="spinner"></div>
        <span>加载中...</span>
      </div>
    )
  }
  
  return (
    <div className="card">
      <h2 style={{ marginBottom: '1rem' }}>📜 分析历史</h2>
      
      {analyses.length === 0 ? (
        <p>暂无分析历史</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left', padding: '0.5rem', borderBottom: '1px solid #e2e8f0' }}>关键词</th>
              <th style={{ textAlign: 'left', padding: '0.5rem', borderBottom: '1px solid #e2e8f0' }}>分析时间</th>
              <th style={{ textAlign: 'left', padding: '0.5rem', borderBottom: '1px solid #e2e8f0' }}>操作</th>
            </tr>
          </thead>
          <tbody>
            {analyses.map((analysis) => (
              <tr key={analysis.id}>
                <td style={{ padding: '0.5rem', borderBottom: '1px solid #e2e8f0', fontWeight: 500 }}>
                  {analysis.keyword}
                </td>
                <td style={{ padding: '0.5rem', borderBottom: '1px solid #e2e8f0', fontSize: '0.9rem', color: '#64748b' }}>
                  {formatTime(analysis.created_at)}
                </td>
                <td style={{ padding: '0.5rem', borderBottom: '1px solid #e2e8f0' }}>
                  <button
                    className="btn btn-primary"
                    style={{ padding: '0.25rem 0.75rem', fontSize: '0.9rem' }}
                    onClick={() => navigate('/', { state: { keyword: analysis.keyword } })}
                  >
                    查看
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default HistoryPage
