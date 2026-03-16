import React from 'react'
import TaskStatus from './TaskStatus'

function TaskMonitor({ stats, tasks }) {
  const formatTime = (dateStr) => {
    if (!dateStr) return '-'
    return new Date(dateStr).toLocaleString()
  }

  return (
    <>
      {stats && (
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">{stats.product_count}</div>
            <div className="stat-label">商品总数</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.analysis_count}</div>
            <div className="stat-label">分析次数</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.task_count}</div>
            <div className="stat-label">任务总数</div>
          </div>
        </div>
      )}

      {tasks.length > 0 ? (
        <div className="card">
          <h3 style={{ marginBottom: '1rem' }}>最近任务</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'left', padding: '0.5rem', borderBottom: '1px solid #e2e8f0' }}>类型</th>
                <th style={{ textAlign: 'left', padding: '0.5rem', borderBottom: '1px solid #e2e8f0' }}>关键词</th>
                <th style={{ textAlign: 'left', padding: '0.5rem', borderBottom: '1px solid #e2e8f0' }}>状态</th>
                <th style={{ textAlign: 'left', padding: '0.5rem', borderBottom: '1px solid #e2e8f0' }}>创建时间</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task.task_id}>
                  <td style={{ padding: '0.5rem', borderBottom: '1px solid #e2e8f0' }}>
                    {task.task_type === 'scrape' ? '🕷️ 爬取' : '📊 分析'}
                  </td>
                  <td style={{ padding: '0.5rem', borderBottom: '1px solid #e2e8f0' }}>
                    {task.keyword || '-'}
                  </td>
                  <td style={{ padding: '0.5rem', borderBottom: '1px solid #e2e8f0' }}>
                    <TaskStatus status={task.status} />
                  </td>
                  <td style={{ padding: '0.5rem', borderBottom: '1px solid #e2e8f0', fontSize: '0.9rem', color: '#64748b' }}>
                    {formatTime(task.created_at)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="card" style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '3rem' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>📭</div>
          <p>暂无任务记录</p>
        </div>
      )}
    </>
  )
}

export default TaskMonitor
