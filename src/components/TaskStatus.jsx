import React from 'react'

function TaskStatus({ status }) {
  const getClass = () => {
    switch (status) {
      case 'pending': return 'status-pending'
      case 'running': return 'status-running'
      case 'completed': return 'status-completed'
      case 'failed': return 'status-failed'
      default: return 'status-pending'
    }
  }
  
  const getText = () => {
    switch (status) {
      case 'pending': return '等待中'
      case 'running': return '运行中'
      case 'completed': return '已完成'
      case 'failed': return '失败'
      default: return status
    }
  }
  
  const getSpinner = () => {
    if (status === 'running') {
      return <div className="spinner"></div>
    }
    return null
  }
  
  return (
    <span className={`task-status ${getClass()}`}>
      {getSpinner()}
      {getText()}
    </span>
  )
}

export default TaskStatus
