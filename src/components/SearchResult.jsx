import React from 'react'
import ProductCard from './ProductCard'

function SearchResult({ loading, analysis, keyword }) {
  if (loading) {
    return (
      <div className="card loading">
        <div className="spinner"></div>
        <span>加载中...</span>
      </div>
    )
  }

  if (!analysis) {
    return (
      <div className="card" style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '3rem' }}>
        <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🔍</div>
        <p>输入商品名称后点击查询，结果将显示在这里</p>
      </div>
    )
  }

  const { result, summary } = analysis
  const { products, best_overall, best_value, cheapest, highest_rated } = result

  return (
    <>
      <div className="card">
        <h2 style={{ marginBottom: '1rem' }}>🔍 {keyword}</h2>
        <div className="summary-box" dangerouslySetInnerHTML={{ __html: summary.replace(/\n/g, '<br>') }} />
      </div>

      {best_overall && (
        <div className="card">
          <h3 style={{ marginBottom: '1rem' }}>🏆 推荐首选</h3>
          <ProductCard analysis={best_overall} isBest={true} bestType="best" />
        </div>
      )}

      <div className="card">
        <h3 style={{ marginBottom: '1rem' }}>📋 全部产品对比 ({products.length} 个)</h3>
        {products.map((productAnalysis, idx) => (
          <ProductCard
            key={idx}
            analysis={productAnalysis}
            isBest={
              (best_overall && productAnalysis.product.product_id === best_overall.product.product_id) ||
              (cheapest && productAnalysis.product.product_id === cheapest.product.product_id) ||
              (highest_rated && productAnalysis.product.product_id === highest_rated.product.product_id) ||
              (best_value && productAnalysis.product.product_id === best_value.product.product_id)
            }
            bestType={
              best_overall && productAnalysis.product.product_id === best_overall.product.product_id ? 'best' :
              cheapest && productAnalysis.product.product_id === cheapest.product.product_id ? 'cheapest' :
              highest_rated && productAnalysis.product.product_id === highest_rated.product.product_id ? 'highest_rated' :
              best_value && productAnalysis.product.product_id === best_value.product.product_id ? 'best_value' : null
            }
          />
        ))}
      </div>
    </>
  )
}

export default SearchResult
