const projects = [
  {
    coordinate: 'NODE-01',
    status: 'ACTIVE',
    title: '爱弥斯',
    titleAlt: 'Aemeath',
    desc: '一位可以聊天、唱歌、陪你专注的小小伙伴，让日常时刻更柔软、更有回应。',
    tags: ['Companion', 'Daily Warmth']
  },
  {
    coordinate: 'ORBIT-02',
    status: 'IN ORBIT',
    title: 'Alive',
    titleAlt: 'Alive',
    desc: '把照片整理成可回望的生活事件，支持补写记录与定期重温，帮你留住更完整的记忆情绪。',
    tags: ['Memory', 'Life Story']
  },
  {
    coordinate: 'ECHO-03',
    status: 'TRANSMITTING',
    title: 'takecopter',
    titleAlt: 'takecopter',
    desc: '面向复杂叙事的创作空间，支持多线并行、交汇推进与灵感辅助，让故事结构更清晰、更可持续生长。',
    tags: ['Storytelling', 'Narrative Design']
  }
]

function Work() {
  return (
    <section id="work" className="section work">
      <div className="container">
        <header className="section-header">
          <span className="section-label">05 / 作品</span>
          <h2 className="section-title">Work & Practice</h2>
          <p className="section-subtitle">坐标与轨迹</p>
        </header>
        
        <div className="work-grid">
          {projects.map((project, index) => (
            <article key={project.coordinate} className="work-card" style={{ '--card-index': index }}>
              <div className="work-card-header">
                <span className="work-coordinate">{project.coordinate}</span>
                <span className="work-status">{project.status}</span>
              </div>
              <h3 className="work-title">{project.title}</h3>
              <p className="work-title-alt">{project.titleAlt}</p>
              <p className="work-desc">{project.desc}</p>
              <div className="work-tags">
                {project.tags.map((tag) => (
                  <span key={`${project.coordinate}-${tag}`} className="work-tag">{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Work
