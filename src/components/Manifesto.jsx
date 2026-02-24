import { useState } from 'react'

function Manifesto() {
  const [language, setLanguage] = useState('zh')

  return (
    <section id="manifesto" className="section manifesto">
      <div className="container container-narrow">
        <header className="section-header">
          <span className="section-label">04 / 宣言</span>
          <h2 className="sr-only">Manifesto</h2>
          <div className="manifesto-lang-switch" role="tablist" aria-label="Manifesto language switch">
            <button
              type="button"
              role="tab"
              aria-selected={language === 'zh'}
              className={`manifesto-lang-btn${language === 'zh' ? ' active' : ''}`}
              onClick={() => setLanguage('zh')}
            >
              中文
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={language === 'en'}
              className={`manifesto-lang-btn${language === 'en' ? ' active' : ''}`}
              onClick={() => setLanguage('en')}
            >
              English
            </button>
          </div>
        </header>
        
        <div className="manifesto-stage">
          <div className="manifesto-content" key={language}>
            {language === 'zh' ? (
              <div className="manifesto-block manifesto-cn" lang="zh-CN" role="tabpanel">
                <p>我们生于有限之中。</p>
                <p>个体渺小，生命短暂，宇宙辽阔得近乎沉默。</p>
                <p className="manifesto-indent">但人类从未因此停止想象。</p>
                <p className="manifesto-indent">我们思考，我们去爱，我们创造。</p>
                <p className="manifesto-indent">我们把无法握住的东西写下、画出、建造出来，</p>
                <p className="manifesto-indent">让它们穿越时间，抵达尚未相遇的人。</p>
                <p className="manifesto-pause">我们相信，想象力并非逃离现实，</p>
                <p>而是有限生命触碰无限的方式。</p>
                <p>思想并非轻飘之物，它可以成为锚。</p>
                <p>爱也并非柔弱之物，它同样可以成为锚。</p>
              </div>
            ) : (
              <div className="manifesto-block manifesto-en" lang="en" role="tabpanel">
                <p>We are born into finitude.</p>
                <p>The self is small, life is brief, and the universe is vast enough to feel almost silent.</p>
                <p className="manifesto-indent">Yet humanity has never stopped imagining.</p>
                <p className="manifesto-indent">We think, we love, we create.</p>
                <p className="manifesto-indent">We write, draw, and build what cannot be held,</p>
                <p className="manifesto-indent">so it may travel through time and reach those we have not yet met.</p>
                <p className="manifesto-pause">We believe imagination is not an escape from reality,</p>
                <p>but the way finite lives touch the infinite.</p>
                <p>Thought is not weightless — it can be an anchor.</p>
                <p>Love is not fragile — it, too, can be an anchor.</p>
              </div>
            )}
          </div>

          <div className="manifesto-core">
            <p className="manifesto-core-text">
              <span className="manifesto-core-cn">空想锚因此而存在：以思想、想象、创意与爱为锚，锚定意义、创造与连接。</span>
            </p>
            <p className="manifesto-core-slogan">Anchor what outlives us.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Manifesto
