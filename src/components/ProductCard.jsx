import React from 'react'

function ProductCard({ analysis, isBest, bestType }) {
  const { product, score, price_score, rating_score, value_score, pros, cons, recommendation } = analysis
  
  const platformNames = {
    taobao: '淘宝',
    jd: '京东',
    pinduoduo: '拼多多',
    amazon: '亚马逊'
  }
  
  return (
    <div className="product-card">
      <div className="product-header">
        <h3 className="product-name">{product.name}</h3>
        <div className="product-price">¥{product.price.toFixed(2)}</div>
      </div>
      
      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <span className="product-platform">{platformNames[product.platform] || product.platform}</span>
        {product.brand && <span className="product-platform">{product.brand}</span>}
        {isBest && (
          <span className={`badge badge-${bestType}`}>
            {bestType === 'best' ? '🏆 综合最佳' : 
             bestType === 'cheapest' ? '💰 最低价' :
             bestType === 'highest_rated' ? '⭐ 最高评分' :
             bestType === 'best_value' ? '💎 性价比' : ''}
          </span>
        )}
      </div>
      
      <div className="product-meta">
        {product.rating && <span>⭐ {product.rating}/5</span>}
        {product.review_count && <span>💬 {product.review_count} 评价</span>}
      </div>
      
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#64748b' }}>
          <span>综合评分</span>
          <span>{score}/100</span>
        </div>
        <div className="score-bar">
          <div className="score-fill" style={{ width: `${score}%` }} />
        </div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#64748b' }}>
            <span>价格评分</span>
            <span>{price_score}/100</span>
          </div>
          <div className="score-bar">
            <div className="score-fill" style={{ width: `${price_score}%`, background: 'linear-gradient(90deg, #f59e0b, #fbbf24)' }} />
          </div>
        </div>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#64748b' }}>
            <span>评分评分</span>
            <span>{rating_score}/100</span>
          </div>
          <div className="score-bar">
            <div className="score-fill" style={{ width: `${rating_score}%`, background: 'linear-gradient(90deg, #3b82f6, #60a5fa)' }} />
          </div>
        </div>
      </div>
      
      {(pros.length > 0 || cons.length > 0) && (
        <div className="pros-cons">
          {pros.length > 0 && (
            <div className="pros-list">
              <h4>✅ 优点</h4>
              <ul>
                {pros.map((pro, idx) => (
                  <li key={idx}>{pro}</li>
                ))}
              </ul>
            </div>
          )}
          {cons.length > 0 && (
            <div className="cons-list">
              <h4>❌ 缺点</h4>
              <ul>
                {cons.map((con, idx) => (
                  <li key={idx}>{con}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
      
      {recommendation && (
        <div style={{ marginTop: '1rem', padding: '0.75rem', backgroundColor: '#f8fafc', borderRadius: '8px' }}>
          <strong>推荐：</strong> {recommendation}
        </div>
      )}
      
      {product.product_url && (
        <div style={{ marginTop: '1rem' }}>
          <a 
            href={product.product_url} 
            target="_blank" 
            rel="noopener noreferrer"
            style={{
              display: 'inline-block',
              padding: '0.5rem 1rem',
              backgroundColor: '#2563eb',
              color: 'white',
              borderRadius: '6px',
              textDecoration: 'none',
              fontSize: '0.9rem'
            }}
          >
            查看商品 →
          </a>
        </div>
      )}
    </div>
  )
}

export default ProductCard
