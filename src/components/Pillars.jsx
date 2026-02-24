const pillars = [
  {
    title: 'Thought',
    titleCn: '思想',
    descCn: '思想并非轻飘之物，它可以成为锚。',
    descEn: 'Thought is not weightless — it can be an anchor.'
  },
  {
    title: 'Imagination',
    titleCn: '想象',
    descCn: '想象力是有限生命触碰无限的方式。',
    descEn: 'Imagination is the way finite lives touch the infinite.'
  },
  {
    title: 'Creation',
    titleCn: '创造',
    descCn: '创意会在他人的世界里继续生长。',
    descEn: 'Creation keeps growing in the worlds of others.'
  },
  {
    title: 'Love',
    titleCn: '爱',
    descCn: '爱也并非柔弱之物，它同样可以成为锚。',
    descEn: 'Love is not fragile — it, too, can be an anchor.'
  }
]

function Pillars() {
  return (
    <section id="pillars" className="section pillars">
      <div className="container">
        <header className="section-header">
          <span className="section-label">03 / 锚定</span>
          <h2 className="section-title">What We Anchor</h2>
          <p className="section-subtitle">我们锚定什么</p>
        </header>
        
        <div className="pillars-grid">
          {pillars.map((pillar) => (
            <article key={pillar.title} className="pillar-card">
              <div className="pillar-graphic">
                <div className="pillar-node"></div>
                <div className="pillar-echo"></div>
              </div>
              <h3 className="pillar-title">{pillar.title}</h3>
              <p className="pillar-title-cn">{pillar.titleCn}</p>
              <p className="pillar-desc-cn">{pillar.descCn}</p>
              <p className="pillar-desc-en">{pillar.descEn}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Pillars
