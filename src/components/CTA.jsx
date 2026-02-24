function CTA({ onNavigate }) {
  return (
    <section id="contact" className="section cta">
      <div className="container container-narrow">
        <div className="cta-content">
          <div className="cta-graphic">
            <div className="cta-star"></div>
            <div className="cta-echo cta-echo-1"></div>
            <div className="cta-echo cta-echo-2"></div>
          </div>
          
          <h2 className="cta-title">
            <span className="cta-title-cn">开始锚定</span>
          </h2>
          
          <p className="cta-text">
            以思想、想象、创意与爱为锚，<br />
            锚定那些超越我们的东西。
          </p>
          
          <p className="cta-text-en">
            Using thought, imagination, creation, and love as anchors<br />
            to hold what outlives us.
          </p>
          
          <div className="cta-actions">
            <a href="mailto:codingmaster186@gmail.com" className="btn btn-primary btn-large">
              联系我们 / Contact
            </a>
            <button 
              type="button"
              onClick={() => onNavigate('hero')} 
              className="btn btn-ghost"
            >
              返回顶部 / Back to Top
            </button>
          </div>
          
          <div className="cta-signature">
            <p className="signature-cn">空想锚</p>
            <p className="signature-en">Neoetic Anchor</p>
            <p className="signature-slogan">Anchor what outlives us.</p>
            <p className="signature-slogan-cn">锚定那些超越我们的东西。</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTA
