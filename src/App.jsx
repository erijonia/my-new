import { useEffect } from 'react'
import './App.css'
import content from './content.js'
import Waitlist from './components/Waitlist.jsx'

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M4.167 10h11.666M10 4.167 15.833 10 10 15.833" />
    </svg>
  )
}

function App() {
  useEffect(() => {
    document.title = content.pageTitle
  }, [])

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top" aria-label={content.brand}>
          <span className="brand-mark" aria-hidden="true">M</span>
          <span>{content.brand}</span>
          <span className="theme-indicator" aria-hidden="true">
            <svg className="theme-icon theme-icon-light" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
            </svg>
            <svg className="theme-icon theme-icon-dark" viewBox="0 0 24 24" fill="none">
              <path d="M20.2 15.2A8.5 8.5 0 0 1 8.8 3.8 8.5 8.5 0 1 0 20.2 15.2Z" />
            </svg>
          </span>
        </a>
        <nav className="main-nav" aria-label={content.navigationLabel}>
          {content.navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header-cta" href="#waitlist">
          {content.hero.action}
          <ArrowIcon />
        </a>
      </header>

      <main>
        <section className="hero-section" id="top">
          <div className="hero-copy">
            <p className="eyebrow"><span />{content.hero.eyebrow}</p>
            <h1>{content.hero.title}</h1>
            <p className="section-description">{content.hero.description}</p>
            <a className="button button-primary" href="#waitlist">
              {content.hero.action}
              <ArrowIcon />
            </a>
            <p className="hero-note">{content.hero.note}</p>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="sun-shape" />
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="hero-star star-one">✳</div>
            <div className="hero-star star-two">✦</div>
            <div className="reminder-card">
              <div className="reminder-topline">
                <span className="reminder-icon">✓</span>
                <span>{content.hero.reminder}</span>
                <span className="reminder-dot" />
              </div>
              <strong>{content.hero.workout}</strong>
              <span className="reminder-time">{content.hero.reminderTime}</span>
              <div className="reminder-progress"><span /></div>
            </div>
            <div className="movement-mark movement-mark-one" />
            <div className="movement-mark movement-mark-two" />
          </div>
        </section>

        <section className="about-section section-pad" id="about">
          <div className="about-art" aria-hidden="true">
            <span className="about-spark spark-a">✳</span>
            <span className="about-spark spark-b">✦</span>
            <div className="thought-card">
              <span className="thought-icon">☁</span>
              <span className="thought-line thought-line-long" />
              <span className="thought-line thought-line-short" />
              <span className="thought-face">: )</span>
            </div>
            <div className="thought-shadow" />
          </div>
          <div className="about-copy">
            <p className="eyebrow"><span />{content.about.eyebrow}</p>
            <h2>{content.about.title}</h2>
            <p className="section-description">{content.about.description}</p>
            <blockquote>{content.about.empathy}</blockquote>
            <p className="reassurance">{content.about.reassurance}</p>
          </div>
        </section>

        <section className="steps-section section-pad" id="how-it-works">
          <div className="section-heading">
            <p className="eyebrow"><span />{content.howItWorks.eyebrow}</p>
            <h2>{content.howItWorks.title}</h2>
            <p className="section-description">{content.howItWorks.description}</p>
          </div>
          <div className="steps-grid">
            {content.howItWorks.steps.map((step) => (
              <article className="step-card" key={step.number}>
                <div className="step-card-top">
                  <span className="step-number">{step.number}</span>
                  <span className="step-icon" aria-hidden="true">{step.icon}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="faq-section section-pad" id="faq">
          <div className="section-heading">
            <p className="eyebrow"><span />{content.faq.eyebrow}</p>
            <h2>{content.faq.title}</h2>
          </div>
          <div className="faq-list">
            {content.faq.items.map((item) => (
              <details className="faq-item" key={item.question}>
                <summary>
                  <span>{item.question}</span>
                  <span className="faq-toggle" aria-hidden="true" />
                </summary>
                <p className="faq-answer">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="rewards-section section-pad" id="rewards">
          <div className="rewards-copy">
            <p className="eyebrow"><span />{content.rewards.eyebrow}</p>
            <h2>{content.rewards.title}</h2>
            <p className="section-description">{content.rewards.description}</p>
            <div className="reward-highlight">
              <span className="reward-check">✓</span>
              <span>{content.rewards.highlight}</span>
            </div>
            <p className="reward-detail">{content.rewards.detail}</p>
          </div>
          <div className="reward-art" aria-hidden="true">
            <div className="reward-glow" />
            <div className="reward-confetti confetti-one">✦</div>
            <div className="reward-confetti confetti-two">✳</div>
            <div className="points-card">
              <span className="points-icon">✦</span>
              <span className="points-label">{content.rewards.pointsLabel}</span>
              <strong>{content.rewards.pointsValue}</strong>
              <span className="points-caption">{content.rewards.pointsCaption}</span>
            </div>
            <div className="reward-orbit" />
          </div>
        </section>

        <Waitlist />
      </main>

      <footer className="site-footer">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true">M</span>
          <span>{content.brand}</span>
        </a>
        <p>{content.footer}</p>
      </footer>
    </>
  )
}

export default App
