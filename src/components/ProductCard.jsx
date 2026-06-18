import React, { useState } from 'react';

const categoryNames = {
  lipstick: '口红',
  blush: '腮红',
  eyeshadow: '眼影',
  foundation: '底妆',
};

const categoryEnglish = {
  lipstick: 'LIP CHARM',
  blush: 'BLUSH CHARM',
  eyeshadow: 'EYE CHARM',
  foundation: 'BASE CHARM',
};

const productPalettes = {
  'mac-ruby-woo': ['#8f3038', '#b74d55', '#d8b8a8'],
  'mac-velvet-teddy': ['#9b6658', '#c08b78', '#e2c7b7'],
  'mac-devoted-to-chili': ['#a54f43', '#c4745e', '#d8af98'],
  'nars-orgasm': ['#d98c83', '#e8aa9c', '#f0c9b8'],
  'nars-dolce-vita': ['#aa6c70', '#c98e8f', '#e5c4bd'],
  'rare-beauty-hope': ['#bd7e82', '#dda9a6', '#efd0c7'],
  'fenty-pro-filtr': ['#9d715b', '#c69a7f', '#e3c3ad'],
  'maybelline-fit-me': ['#a87e65', '#cfaa8e', '#ead0b9'],
  'armani-luminous-silk': ['#b78f75', '#d8b79c', '#f0dac5'],
  'maybelline-blushed-nudes': ['#9b6b6c', '#c58c89', '#dfb6ad'],
  'urban-decay-naked-heat': ['#85483a', '#b56f52', '#d19a72'],
  '3ce-overtake': ['#8c6158', '#b47d72', '#d4a89a'],
};

function ProductStillLife({ product }) {
  const [primary, secondary, neutral] = productPalettes[product.id] || ['#8b5f58', '#bd887d', '#dfc0b0'];
  const style = {
    '--product-primary': primary,
    '--product-secondary': secondary,
    '--product-neutral': neutral,
  };

  if (product.category === 'lipstick') {
    return (
      <span className="product-still-life lipstick-still" style={style} aria-hidden="true">
        <span className="still-shadow" />
        <span className="lipstick-object"><i /><b /><em /></span>
        <span className="still-swatch swatch-primary" />
        <span className="still-swatch swatch-secondary" />
        <span className="still-caption">COLOR STUDY</span>
      </span>
    );
  }

  if (product.category === 'blush') {
    return (
      <span className="product-still-life blush-still" style={style} aria-hidden="true">
        <span className="still-shadow" />
        <span className="blush-compact"><i /><b /><em /></span>
        <span className="still-swatch swatch-primary" />
        <span className="still-swatch swatch-secondary" />
        <span className="still-caption">SOFT FLUSH</span>
      </span>
    );
  }

  if (product.category === 'eyeshadow') {
    return (
      <span className="product-still-life eyeshadow-still" style={style} aria-hidden="true">
        <span className="still-shadow" />
        <span className="eyeshadow-palette">
          <i /><i /><i /><i /><i /><i />
        </span>
        <span className="palette-lid" />
        <span className="still-caption">TONE PALETTE</span>
      </span>
    );
  }

  return (
    <span className="product-still-life foundation-still" style={style} aria-hidden="true">
      <span className="still-shadow" />
      <span className="foundation-bottle"><i /><b /><em /></span>
      <span className="undertone-swatches"><i /><i /><i /></span>
      <span className="still-caption">SKIN TONES</span>
    </span>
  );
}

export default function ProductCard({ product }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <button
      className={`brand-product-card ${expanded ? 'expanded' : ''}`}
      type="button"
      aria-expanded={expanded}
      onClick={() => setExpanded((value) => !value)}
    >
      <span className="brand-product-content">
        <span className="brand-product-topline">
          <span className="product-editorial-label">{categoryEnglish[product.category]}</span>
          <span className="category-pill">{categoryNames[product.category]}</span>
        </span>
        <span className="product-card-body">
          <span className="product-copy">
            <span className="product-title-row">
              <span><span className="brand-name">{product.brand}</span><strong>{product.name}</strong></span>
            </span>
            <span className="product-finish">{product.colorFamily} · {product.finish}</span>
            <span className="product-tags">
              {product.tags.slice(0, 4).map((tag) => <i key={tag}>{tag}</i>)}
            </span>
          </span>
          <ProductStillLife product={product} />
        </span>
        <span className="product-expand-label">
          {expanded ? '收起推荐解析' : '查看为什么适合你'}
          <i aria-hidden="true">⌄</i>
        </span>
        {expanded && (
          <span className="product-details">
            <span><b>为什么适合你</b>{product.reason}</span>
            <span className="product-avoid"><b>避雷提醒</b>{product.avoidTips}</span>
          </span>
        )}
      </span>
    </button>
  );
}
