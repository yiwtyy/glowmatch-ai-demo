import React, { useMemo, useState } from 'react';
import {
  buildRecommendation,
  guides,
  makeupStyles,
  scenarios,
  skinTones,
} from './data/recommendations';
import ProductRecommendations from './components/ProductRecommendations';

const STEPS = ['肤色', '风格', '场景', '方案'];

function Icon({ name, size = 22 }) {
  const paths = {
    sparkle: <><path d="M12 2l1.7 5.1L19 9l-5.3 1.9L12 16l-1.7-5.1L5 9l5.3-1.9L12 2Z"/><path d="M5 15l.9 2.6L9 19l-3.1 1.4L5 23l-.9-2.6L1 19l3.1-1.4L5 15Z"/></>,
    arrow: <><path d="M5 12h14"/><path d="m14 7 5 5-5 5"/></>,
    back: <><path d="m15 18-6-6 6-6"/></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.7-7.5a5.5 5.5 0 0 0 1.1-8.9Z"/>,
    book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/></>,
    refresh: <><path d="M20 12a8 8 0 1 1-2.3-5.7L20 8"/><path d="M20 3v5h-5"/></>,
    close: <><path d="m18 6-12 12"/><path d="m6 6 12 12"/></>,
    check: <path d="m20 6-11 11-5-5"/>,
    home: <><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></>,
    compass: <><circle cx="12" cy="12" r="10"/><path d="m16 8-2 6-6 2 2-6 6-2Z"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

function Brand({ onClick }) {
  return (
    <button className="brand" type="button" onClick={onClick} aria-label="返回首页">
      <span className="brand-mark"><Icon name="sparkle" size={17} /></span>
      <span>GlowMatch <b>AI</b><small>beauty locket</small></span>
    </button>
  );
}

function AppHeader({ page, navigate }) {
  return (
    <header className="app-header">
      <Brand onClick={() => navigate('home')} />
      <nav aria-label="主导航">
        <button className={page === 'home' ? 'active' : ''} onClick={() => navigate('home')}>首页</button>
        <button className={page === 'guide' ? 'active' : ''} onClick={() => navigate('guide')}>美妆指南</button>
        <button className={page === 'insights' ? 'active' : ''} onClick={() => navigate('insights')}>项目洞察</button>
        <button className="round-icon" aria-label="个人中心"><Icon name="user" size={19} /></button>
      </nav>
    </header>
  );
}

function BottomNav({ page, navigate }) {
  return (
    <nav className="bottom-nav" aria-label="移动端导航">
      <button className={page === 'home' ? 'active' : ''} onClick={() => navigate('home')}><Icon name="home" size={20}/><span>首页</span></button>
      <button className={page === 'guide' ? 'active' : ''} onClick={() => navigate('guide')}><Icon name="compass" size={20}/><span>指南</span></button>
      <button onClick={() => navigate('skin')}><Icon name="sparkle" size={20}/><span>AI 测试</span></button>
      <button className={page === 'insights' ? 'active' : ''} onClick={() => navigate('insights')}><Icon name="book" size={20}/><span>洞察</span></button>
    </nav>
  );
}

function Progress({ current }) {
  return (
    <div className="progress-wrap">
      <div className="progress-meta"><span>专属妆容测试</span><strong>{current + 1} / 4</strong></div>
      <div className="progress-track"><span style={{ width: `${((current + 1) / 4) * 100}%` }} /></div>
      <div className="progress-labels">
        {STEPS.map((step, index) => <span className={index <= current ? 'active' : ''} key={step}>{step}</span>)}
      </div>
    </div>
  );
}

function HomePage({ navigate }) {
  const features = [
    { icon: '◐', title: '精准肤色适配', text: '覆盖冷暖黄皮与橄榄皮' },
    { icon: '✦', title: '场景化推荐', text: '通勤、约会、拍照都适配' },
    { icon: '♡', title: '新手友好', text: '配色清晰，不容易出错' },
  ];
  const entries = [
    { tag: '热门', title: '黄皮友好推荐', text: '显白不显土的本命色', color: 'peach', art: 'lip' },
    { tag: '新手', title: '不出错妆容', text: '简单三步，轻松提升气色', color: 'cream', art: 'compact' },
    { tag: '通勤', title: '通勤妆容公式', text: '十分钟快速出门', color: 'mauve', art: 'brush' },
    { tag: '约会', title: '氛围感妆容', text: '温柔显气色，拍照出片', color: 'rose', art: 'palette' },
  ];
  const moveEntryGlow = (event) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--mouse-x', `${x}%`);
    card.style.setProperty('--mouse-y', `${y}%`);
    card.style.setProperty('--flow-x', `${(x - 50) * 0.08}px`);
    card.style.setProperty('--flow-y', `${(y - 50) * 0.06}px`);
  };
  const resetEntryGlow = (event) => {
    const card = event.currentTarget;
    card.style.setProperty('--mouse-x', '50%');
    card.style.setProperty('--mouse-y', '38%');
    card.style.setProperty('--flow-x', '0px');
    card.style.setProperty('--flow-y', '0px');
  };

  return (
    <div className="home-page page-enter">
      <section className="hero">
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <span>LUCKY BEAUTY NOTE</span>
            <i />
            <small>find your daily charm</small>
          </div>
          <div className="ai-pill"><Icon name="sparkle" size={15}/> 个性化智能配色</div>
          <h1 className="handwritten-title hero-title-handwritten">
            <span className="title-line">找到你的</span>
            <span className="title-line romance-line">Lucky Glow</span>
          </h1>
          <p>AI 根据你的肤色、妆容风格与使用场景，为你生成专属彩妆搭配。</p>
          <button className="primary-button" onClick={() => navigate('skin')}>
            <span>开始我的妆容测试</span> <Icon name="arrow" size={19}/>
          </button>
          <div className="micro-proof">
            <span className="avatar-stack"><i>🌸</i><i>✨</i><i>💗</i></span>
            <span><b>12,680+</b> 女生已经找到本命色</span>
          </div>
        </div>
        <div className="hero-visual" aria-label="AI 美妆配色预览">
          <div className="scrap-shadow scrap-shadow-one" />
          <div className="scrap-shadow scrap-shadow-two" />
          <div className="scrap-poster">
            <span className="poster-tape tape-one" />
            <span className="poster-tape tape-two" />
            <div className="poster-heading">
              <small>MY MAKEUP DIARY · 2026</small>
              <b>Lucky Glow</b>
              <em>beauty locket</em>
            </div>
            <div className="poster-photo">
              <div className="photo-sky" />
              <div className="photo-compact"><i/><b/></div>
              <div className="photo-lip"><i/><b/></div>
              <span className="photo-spark p-spark-one">✦</span>
              <span className="photo-spark p-spark-two">✧</span>
              <small>today's lucky color</small>
            </div>
            <div className="poster-note">
              <span>small enough to carry</span>
              <span>special enough to keep</span>
            </div>
            <span className="poster-number">No. 08</span>
            <span className="poster-heart">♡</span>
          </div>
          <div className="doodle-sticker doodle-rabbit" aria-hidden="true">
            <i/><b/><span>LUCKY!</span>
          </div>
          <div className="doodle-sticker doodle-flower">✿</div>
          <div className="doodle-sticker doodle-bow">୨୧</div>
          <div className="doodle-sticker doodle-fish"><i/><span>glow</span></div>
          <div className="poster-swatch"><i/><i/><i/><span>pick your charm</span></div>
          <div className="scrap-spark scrap-s1">✦</div>
          <div className="scrap-spark scrap-s2">♡</div>
          <div className="scrap-spark scrap-s3">✧</div>
        </div>
      </section>

      <section className="feature-strip">
        {features.map((item) => (
          <div key={item.title}><span>{item.icon}</span><p><b>{item.title}</b><small>{item.text}</small></p></div>
        ))}
      </section>

      <section className="discover-section">
        <div className="section-title"><div><span>灵感发现</span><h2>今天想尝试哪种妆容？</h2></div><button onClick={() => navigate('guide')}>查看全部 <Icon name="arrow" size={16}/></button></div>
        <div className="entry-grid">
          {entries.map((item) => (
            <button
              className={`entry-card inspiration-card ${item.color}`}
              key={item.title}
              onClick={() => navigate(item.title.includes('黄皮') ? 'skin' : 'guide')}
              onMouseMove={moveEntryGlow}
              onMouseLeave={resetEntryGlow}
            >
              <span className="entry-ripple" aria-hidden="true" />
              <span className="entry-tag">{item.tag}</span>
              <h3 className="inspiration-card-title">{item.title}</h3><p>{item.text}</p>
              <div className={`mini-art ${item.art}`}><i/><b/><em/></div>
              <span className="entry-arrow"><Icon name="arrow" size={17}/></span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

function OptionCard({ item, onClick, kind }) {
  if (kind === 'skin') {
    return (
      <button className="option-card skin-option" onClick={() => onClick(item.id)}>
        <span className="skin-swatch" style={{ background: item.color }}><i/></span>
        <span><b>{item.name}</b><small>{item.note}</small></span>
        <i className="select-dot"><Icon name="arrow" size={16}/></i>
      </button>
    );
  }
  return (
    <button className="option-card illustrated-option" onClick={() => onClick(item.id)}>
      <span className="option-emoji">{item.icon}</span>
      <span><b>{item.name}</b><small>{item.note}</small></span>
      <i className="select-dot"><Icon name="arrow" size={16}/></i>
    </button>
  );
}

function SelectionPage({ type, title, titleLines, subtitle, items, currentStep, onSelect, goBack }) {
  return (
    <div className="flow-page page-enter">
      <button className="back-button" onClick={goBack}><Icon name="back" size={19}/> 返回</button>
      <Progress current={currentStep} />
      <div className="flow-heading">
        <span className="step-kicker">STEP 0{currentStep + 1}</span>
        <h1 className="handwritten-title flow-title" aria-label={title}>
          {titleLines.map((line) => <span key={line}>{line}</span>)}
        </h1>
        <p>{subtitle}</p>
      </div>
      <div className={`options-grid ${type}`}>
        {items.map((item) => <OptionCard key={item.id} item={item} onClick={onSelect} kind={type} />)}
      </div>
      <p className="privacy-note">🔒 你的选择仅用于生成本次推荐，我们不会保存个人信息</p>
    </div>
  );
}

function RecommendationCard({ card }) {
  const art = {
    lip: <div className="product-icon lip-icon"><i/><b/></div>,
    blush: <div className="product-icon blush-icon"><i/></div>,
    eye: <div className="product-icon eye-icon"><i/><i/><i/><i/></div>,
    base: <div className="product-icon base-icon"><i/><b/></div>,
  }[card.icon];
  return (
    <article className="recommendation-card">
      <div className="product-art" style={{ '--accent': card.color }}>{art}</div>
      <div className="recommendation-copy"><span>{card.type}推荐</span><h3>{card.title}</h3><p>{card.text}</p></div>
      <span className="card-check"><Icon name="check" size={16}/></span>
    </article>
  );
}

function ResultPage({ selection, seed, regenerate, restart, navigate, showToast }) {
  const result = useMemo(() => buildRecommendation(selection, seed), [selection, seed]);
  return (
    <div className="result-page page-enter">
      <Progress current={3} />
      <section className="result-hero">
        <span className="result-editorial-kicker">YOUR LUCKY BEAUTY LOCKET</span>
        <h1 className="handwritten-title result-report-title">
          <span>你的 Lucky Glow</span>
          <span>妆容小卡</span>
        </h1>
        <h2>{result.title}</h2>
        <p>{result.profile}</p>
        <div className="selection-summary">
          <span><small>SKIN TONE</small>肤色 <b>{result.skinName}</b></span>
          <span><small>STYLE</small>风格 <b>{result.styleName}</b></span>
          <span><small>OCCASION</small>场景 <b>{result.scenarioName}</b></span>
          <span><small>KEYWORDS</small>色彩 <b>{result.colors.slice(0, 2).join(' · ')}</b></span>
        </div>
      </section>

      <div className="result-layout">
        <section className="result-main">
          <div className="palette-card">
            <div><span className="section-kicker">YOUR COLOR PALETTE</span><h2>你的专属推荐色系</h2><p>这些颜色与你的肤色和妆容偏好最契合</p></div>
            <div className="color-chips">{result.colors.map((color, index) => <span key={color}><i className={`color-${index}`}/><b>{color}</b></span>)}</div>
          </div>
          <div className="recommendations-heading"><div><span className="section-kicker">MAKEUP RECOMMENDATION</span><h2>完整妆容搭配</h2></div><small>AI 个性化生成</small></div>
          <div className="recommendation-list">
            {result.cards.map((card) => <RecommendationCard key={card.type} card={card}/>)}
          </div>
        </section>
        <aside className="result-aside">
          <div className="reason-card">
            <span className="aside-icon"><Icon name="sparkle" size={19}/></span>
            <h3>为什么适合你？</h3><p>{result.reason}</p>
          </div>
          <div className="avoid-card">
            <span>!</span><div><h3>小心避雷</h3><p>{result.avoid}</p></div>
          </div>
          <div className="action-stack">
            <button className="primary-button" onClick={() => showToast('已收藏你的妆容方案和品牌产品推荐')}><Icon name="heart" size={18}/> 收进我的妆容小盒</button>
            <button className="secondary-button" onClick={regenerate}><Icon name="refresh" size={18}/> 换一组推荐</button>
            <button className="text-button" onClick={restart}>重新测试</button>
          </div>
          <button className="guide-promo" onClick={() => navigate('guide')}>
            <span><Icon name="book" size={22}/></span><div><b>想了解更多搭配技巧？</b><small>查看相关美妆指南</small></div><Icon name="arrow" size={17}/>
          </button>
        </aside>
      </div>
      <ProductRecommendations selection={selection} seed={seed} />
    </div>
  );
}

function GuidePage({ openGuide }) {
  const [filter, setFilter] = useState('全部');
  const filters = ['全部', '黄皮友好', '新手入门', '场景妆容'];
  const visible = filter === '全部' ? guides : guides.filter((guide) => {
    if (filter === '黄皮友好') return guide.id === 1 || guide.id === 2;
    if (filter === '新手入门') return guide.id === 3 || guide.id === 4;
    return guide.id >= 4;
  });
  return (
    <div className="guide-page page-enter">
      <div className="guide-header">
        <span className="step-kicker">GLOW NOTES</span>
        <h1>变美这件事，<br/>可以更简单一点</h1>
        <p>从肤色判断到场景妆容，把复杂的彩妆知识变成容易上手的小技巧。</p>
      </div>
      <div className="guide-filters">{filters.map((item) => <button className={filter === item ? 'active' : ''} onClick={() => setFilter(item)} key={item}>{item}</button>)}</div>
      <div className="guide-grid">
        {visible.map((guide, index) => (
          <button className="guide-card" onClick={() => openGuide(guide)} key={guide.id}>
            <div className="guide-cover" style={{ '--guide-tone': guide.tone }}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div className="guide-product"><i/><b/><em/></div>
            </div>
            <div className="guide-body"><span>{guide.tag}</span><h2>{guide.title}</h2><p>{guide.summary}</p><small>{guide.read} 阅读 <Icon name="arrow" size={15}/></small></div>
          </button>
        ))}
      </div>
    </div>
  );
}

function InsightsPage() {
  const needs = [
    {
      index: '01',
      title: '肤色适配',
      english: 'SKIN TONE',
      problem: '不知道什么颜色适合自己，担心显黑、显土或显脏。',
      points: ['细分六类常见肤色', '匹配口红、腮红、眼影与底妆', '提供适合理由和避雷提醒'],
      tone: '#a9676d',
    },
    {
      index: '02',
      title: '妆容风格',
      english: 'MAKEUP STYLE',
      problem: '不只需要单品，更需要理解产品如何组合成完整妆容。',
      points: ['覆盖通勤、甜妹、韩系等风格', '按风格调整色系与妆面重点', '用标签解释推荐逻辑'],
      tone: '#c28d7c',
    },
    {
      index: '03',
      title: '使用场景',
      english: 'OCCASION',
      problem: '面试、约会和拍照需要不同的妆容浓淡与表达方式。',
      points: ['覆盖日常、通勤、面试等场景', '动态调整推荐语气与产品组合', '输出贴近真实情境的建议'],
      tone: '#8f6256',
    },
    {
      index: '04',
      title: '产品选择',
      english: 'PRODUCT EDIT',
      problem: '品牌与色号信息过多，需要清晰筛选而不是商品堆叠。',
      points: ['建立跨品牌推荐产品库', '按四类核心彩妆产品组织', '重点解释为什么适合用户'],
      tone: '#b58b78',
    },
  ];
  const competitors = [
    {
      type: '内容种草平台',
      name: '小红书类社区',
      strength: '用户语言真实、内容标签丰富，具体场景经验更容易建立信任。',
      gap: '信息密度高、筛选成本大，肤色与场景之间缺少系统匹配。',
      response: '将高频搜索词转化为推荐标签，用测试流程减少反复搜索。',
    },
    {
      type: '品牌视觉体验',
      name: '美妆品牌官网',
      strength: '统一的品牌调性、产品质感、大片视觉和充分留白。',
      gap: '以单品牌和产品系列为中心，跨品牌比较困难，对新手偏专业。',
      response: '沿用高端官网视觉，同时用用户语言完成跨品牌推荐。',
    },
    {
      type: '互动推荐工具',
      name: '肤色 / 色号测试',
      strength: '测试门槛低、互动性强，能够直接输出具体产品结果。',
      gap: '推荐维度单一、解释不足，内容体验和种草感相对薄弱。',
      response: '结合肤色、风格和场景，输出完整妆容报告与避雷建议。',
    },
  ];
  const positioning = [
    '从用户肤色与真实场景出发，而不是单纯展示商品',
    '把“黄皮友好”等自然语言转化为可计算的推荐逻辑',
    '通过跨品牌产品库提供完整彩妆组合',
    '用高端美妆官网式视觉提升内容质感',
    '强调推荐理由与避雷提醒，降低选择试错成本',
  ];

  return (
    <div className="insights-page page-enter">
      <section className="insights-hero">
        <span className="result-editorial-kicker">RESEARCH &amp; PRODUCT STRATEGY</span>
        <h1 className="handwritten-title">从真实困扰出发，<br/><span>重新整理美妆选择</span></h1>
        <p>围绕肤色适配、妆容风格、使用场景与产品选择，提炼 GlowMatch AI 的用户需求、竞品机会和产品定位。</p>
        <div className="insight-metrics">
          <span><b>4</b><small>核心需求维度</small></span>
          <span><b>3</b><small>竞品方向</small></span>
          <span><b>3×</b><small>推荐匹配维度</small></span>
          <span><b>1</b><small>AI 美妆编辑工具</small></span>
        </div>
      </section>

      <section className="insights-section">
        <div className="insights-heading">
          <span>01 / USER NEEDS</span>
          <div><h2>用户真正需要的，不只是一张产品清单</h2><p>先理解选择困难，再设计推荐路径。</p></div>
        </div>
        <div className="need-grid">
          {needs.map((need) => (
            <article className="need-card" style={{ '--need-tone': need.tone }} key={need.title}>
              <div className="need-card-top"><span>{need.index}</span><small>{need.english}</small></div>
              <i className="need-swatch"/><h3>{need.title}</h3><p>{need.problem}</p>
              <ul>{need.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section className="insights-section competitor-section">
        <div className="insights-heading">
          <span>02 / LANDSCAPE</span>
          <div><h2>竞品提供灵感，也留下新的空间</h2><p>从内容、视觉和工具体验中提炼可借鉴点。</p></div>
        </div>
        <div className="competitor-list">
          {competitors.map((item, index) => (
            <article className="competitor-row" key={item.name}>
              <div className="competitor-name"><span>0{index + 1}</span><small>{item.type}</small><h3>{item.name}</h3></div>
              <div><small>可借鉴点</small><p>{item.strength}</p></div>
              <div><small>不足与机会</small><p>{item.gap}</p></div>
              <div className="project-response"><small>GlowMatch 对应策略</small><p>{item.response}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="positioning-panel">
        <div className="positioning-copy">
          <span className="result-editorial-kicker">PRODUCT POSITIONING</span>
          <h2>AI 美妆编辑型<br/>推荐工具</h2>
          <p>核心不是做电商卖货，而是帮助用户理解自己适合什么妆容、什么色系，以及如何组合产品。</p>
        </div>
        <ol>{positioning.map((item, index) => <li key={item}><span>0{index + 1}</span>{item}</li>)}</ol>
      </section>

      <section className="project-summary">
        <span>PROJECT EXPERIENCE</span>
        <h2>项目经历总结</h2>
        <p>在项目前期，通过整理不同肤色用户在彩妆选择中的核心痛点，归纳“肤色适配、妆容风格、使用场景、产品选择”四类需求，并结合内容种草平台、美妆品牌官网及测评工具的竞品特点，提炼 AI 美妆推荐工具的产品定位与差异化方向。基于分析结果，进一步设计肤色测试流程、妆容风格标签、场景化推荐逻辑及品牌产品推荐模块，提升产品 Demo 的完整度与用户决策效率。</p>
      </section>
    </div>
  );
}

function GuideModal({ guide, onClose }) {
  if (!guide) return null;
  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <article className="guide-modal">
        <button className="modal-close" onClick={onClose} aria-label="关闭"><Icon name="close" size={19}/></button>
        <span className="step-kicker">{guide.tag}</span><h2>{guide.title}</h2>
        <div className="modal-rule"/><p>{guide.content}</p>
        <div className="modal-tip"><Icon name="sparkle" size={19}/><span><b>Glow 小提示</b>彩妆没有唯一标准，适合自己的颜色，就是最好的本命色。</span></div>
      </article>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState('home');
  const [selection, setSelection] = useState({ skin: null, style: null, scenario: null });
  const [seed, setSeed] = useState(0);
  const [toast, setToast] = useState('');
  const [activeGuide, setActiveGuide] = useState(null);

  const navigate = (next) => { setPage(next); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const selectAndNext = (key, value, next) => { setSelection((current) => ({ ...current, [key]: value })); navigate(next); };
  const notify = (message) => { setToast(message); window.setTimeout(() => setToast(''), 2600); };
  const restart = () => { setSelection({ skin: null, style: null, scenario: null }); setSeed(0); navigate('skin'); };

  return (
    <div className="app-shell">
      <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
      <AppHeader page={page} navigate={navigate}/>
      <main>
        {page === 'home' && <HomePage navigate={navigate}/>}
        {page === 'skin' && <SelectionPage type="skin" title="你的肤色更接近哪一种？" titleLines={['你的肤色', '更接近哪一种？']} subtitle="选择最接近的肤色，我们会为你匹配显白不显土的色彩。" items={skinTones} currentStep={0} onSelect={(value) => selectAndNext('skin', value, 'style')} goBack={() => navigate('home')}/>}
        {page === 'style' && <SelectionPage type="style" title="今天想尝试什么妆容风格？" titleLines={['今天想尝试', '什么妆容风格？']} subtitle="跟随你的心情选择，AI 会调整色彩、质感和妆面重点。" items={makeupStyles} currentStep={1} onSelect={(value) => selectAndNext('style', value, 'scenario')} goBack={() => navigate('skin')}/>}
        {page === 'scenario' && <SelectionPage type="scenario" title="这次化妆的主要场景是？" titleLines={['这次化妆的', '主要场景是？']} subtitle="同一套颜色，不同场景也有不同的浓淡和表达方式。" items={scenarios} currentStep={2} onSelect={(value) => selectAndNext('scenario', value, 'result')} goBack={() => navigate('style')}/>}
        {page === 'result' && selection.skin && selection.style && selection.scenario && <ResultPage selection={selection} seed={seed} regenerate={() => { setSeed((value) => value + 1); notify('已为你换了一组配色灵感 ✦'); }} restart={restart} navigate={navigate} showToast={notify}/>}
        {page === 'guide' && <GuidePage openGuide={setActiveGuide}/>}
        {page === 'insights' && <InsightsPage/>}
      </main>
      <BottomNav page={page} navigate={navigate}/>
      {toast && <div className="toast"><span><Icon name="check" size={16}/></span>{toast}</div>}
      <GuideModal guide={activeGuide} onClose={() => setActiveGuide(null)}/>
    </div>
  );
}
