import React, { useMemo } from 'react';
import { products } from '../data/products';
import { getRecommendedProducts } from '../utils/recommendProducts';
import ProductCard from './ProductCard';

const categoryMeta = [
  { id: 'lipstick', index: '01', name: '口红推荐', note: 'LIP COLOR' },
  { id: 'blush', index: '02', name: '腮红推荐', note: 'BLUSH' },
  { id: 'eyeshadow', index: '03', name: '眼影推荐', note: 'EYES' },
  { id: 'foundation', index: '04', name: '底妆推荐', note: 'BASE' },
];

export default function ProductRecommendations({ selection, seed }) {
  const recommendations = useMemo(
    () => getRecommendedProducts({ ...selection, seed }, products),
    [selection, seed],
  );

  return (
    <section className="product-recommendations" aria-labelledby="product-recommendations-title">
      <div className="product-section-heading">
        <div>
          <span className="section-kicker">LUCKY BEAUTY EDIT</span>
          <h2 id="product-recommendations-title" className="handwritten-title product-recommendations-title">你的本命彩妆小卡</h2>
          <p>根据你的肤色、风格和场景，精选更适合的彩妆组合。</p>
        </div>
        <span className="ai-match-chip">AI PICKED FOR YOU ✦</span>
      </div>
      <div className="product-category-list">
        {categoryMeta.map((category) => (
          <section className="product-category-group" key={category.id}>
            <div className="product-category-heading">
              <span>{category.index}</span>
              <div><h3>{category.name}</h3><small>{category.note}</small></div>
            </div>
            <div className="brand-product-grid">
              {recommendations[category.id].map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
