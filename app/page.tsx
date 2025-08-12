
'use client'

import { useEffect, useRef, useState } from 'react'

export default function HomePage(){
  const lines = [
    'Personalized playbooks for <strong>$500</strong>',
    'Custom route plans for <strong>$500</strong>',
    'Personnel reports for <strong>$500</strong>',
    'Custom territory plans for <strong>$500</strong>',
    'Referral data analytics for <strong>$500</strong>',
  ]

  // Robust interval typing
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const [index, setIndex] = useState(0)
  const [hover, setHover] = useState(false)

  useEffect(() => {
    if (!hover) {
      timerRef.current = setInterval(() => {
        setIndex((i) => (i + 1) % lines.length)
      }, 5000)
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }
    }
  }, [hover])

  return (
    <main>
      {/* Hero */}
      <section className="container hero">
        <div className="hero-wrap">
          <div>
            <h1>Grow referrals in one month.</h1>
            <p className="lead">Healthcare sales training and GTM execution for hospice &amp; home health teams.</p>
            <div className="hero-cta">
              <a className="ds-btn ds-btn-primary" href="https://calendly.com/montgomery-ostrander-sandler" target="_blank" rel="noopener">Book a meeting</a>
              <a className="ds-link" href="/contact">Or contact us</a>
            </div>
          </div>

          <div>
            <div
              className="ds-hero-offer"
              onMouseEnter={() => setHover(true)}
              onMouseLeave={() => setHover(false)}
              onClick={(e) => {
                const target = e.target as HTMLElement
                const anchor = target.closest('a')
                if (!anchor) window.open('https://calendly.com/montgomery-ostrander-sandler','_blank','noopener')
              }}
              aria-live="polite"
            >
              {!hover && (
                <div className="ds-hero-rotating">
                  <span className="ds-hero-line" dangerouslySetInnerHTML={{__html: lines[index]}} />
                </div>
              )}
              {hover && (
                <div className="ds-hero-hover">
                  <p className="ds-hover-title">IGNITE Session — $500</p>
                  <p className="ds-hover-sub">60-minute Zoom meeting</p>
                  <ul className="ds-hero-options">
                    <li>Performance gap analysis</li>
                    <li>Referral map</li>
                    <li>Preliminary playbook</li>
                  </ul>
                  <div className="ds-hero-links" style={{marginTop: '10px'}}>
                    <a className="ds-btn ds-btn-primary" href="https://calendly.com/montgomery-ostrander-sandler" target="_blank" rel="noopener">
                      Book IGNITE
                    </a>
                    <a className="ds-link" href="/contact">Contact</a>
                  </div>
                  <div className="ds-hero-options">
                    Options after IGNITE: Playbooks, Route Plans, Personnel Reports, Territory Plans, Referral Analytics — each $500.
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Offerings */}
      <section id="offerings" className="container section">
        <h2>Offerings</h2>
        <p className="sub">Start with <strong>IGNITE</strong> for a focused assessment, scale with training, or bring us in for high-impact consulting.</p>

        <div className="ds-grid">
          {/* 1) IGNITE */}
          <article className="ds-card">
            <h3>IGNITE — 60-Minute Zoom</h3>
            <p><strong>What you get:</strong> performance gap analysis, a referral map, and a preliminary playbook tailored to your team and territory. Solid outcome in one hour.</p>
            <div className="options">
              <h4>Options available after IGNITE:</h4>
              <ul>
                <li>Personalized Playbook — <strong>$500</strong></li>
                <li>Custom Route Plan — <strong>$500</strong></li>
                <li>Personnel Report — <strong>$500</strong></li>
                <li>Custom Territory Plan — <strong>$500</strong></li>
                <li>Referral Data Analytics — <strong>$500</strong></li>
              </ul>
            </div>
            <div className="ds-price">$500</div>
            <div className="cta-row">
              <a className="ds-btn ds-btn-primary" href="https://calendly.com/montgomery-ostrander-sandler" target="_blank" rel="noopener">Book IGNITE</a>
              <a className="ds-link" href="/contact">Questions?</a>
            </div>
          </article>

          {/* 2) Group Training */}
          <article className="ds-card">
            <h3>Group Training (Monthly)</h3>
            <p>Customized for your agency, team, and territory. One weekly Zoom session for as many team members as can attend, focused on execution and measurable lift in referrals.</p>
            <div className="options">
              <h4>Optional add-ons:</h4>
              <ul>
                <li>Personnel Report (per individual) — <strong>$500</strong> — supports hire/fire and coaching decisions.</li>
                <li>3rd-Party Performance Gap Analysis — <strong>$5,000</strong> — external, objective assessment.</li>
              </ul>
            </div>
            <div className="ds-price">$5,000 / month</div>
            <div className="cta-row">
              <a className="ds-btn ds-btn-primary" href="https://calendly.com/montgomery-ostrander-sandler" target="_blank" rel="noopener">Book a meeting</a>
              <a className="ds-link" href="/contact">Talk to us</a>
            </div>
          </article>

          {/* 3) Custom Consulting */}
          <article className="ds-card">
            <h3>Custom Consulting</h3>
            <p>Hands-on help where you need it most: strategic planning, sales motion design, data analytics/BI, management &amp; leadership training, NASW ethics, compliance, and more.</p>
            <div className="options">
              <h4>Flagship: Sales Kickoff (IGNITE Live)</h4>
              <ul>
                <li>In-person, 2 days of training — <strong>$10,000</strong></li>
              </ul>
            </div>
            <p className="ds-small">Engagements can include: strategic business planning, sales team &amp; motion structure, referral funnel diagnostics, dashboards, territory design, leadership development, and ethics/compliance training.</p>
            <div className="cta-row">
              <a className="ds-btn ds-btn-primary" href="https://calendly.com/montgomery-ostrander-sandler" target="_blank" rel="noopener">Book a meeting</a>
              <a className="ds-link" href="/contact">Request a scope</a>
            </div>
          </article>
        </div>
      </section>

      {/* Pricing summary cards for the 5 x $500 deliverables */}
      <section id="pricing" className="container section">
        <h2>Simple. Transparent. Fair.</h2>
        <p className="sub">The core deliverables are each <strong>$500</strong>. Bundle as needed—same price, fast turnaround.</p>

        <div className="ds-grid">
          <article className="ds-card">
            <h3>Personalized Playbooks</h3>
            <p>Role-specific messaging, objection handling, and follow-up cadences tailored to your markets.</p>
            <div className="ds-price">$500</div>
          </article>

          <article className="ds-card">
            <h3>Custom Route Plans</h3>
            <p>Optimized weekly visit rhythms by tiered accounts to raise touches without burning time.</p>
            <div className="ds-price">$500</div>
          </article>

          <article className="ds-card">
            <h3>Personnel Reports</h3>
            <p>Strengths, gaps, and coaching priorities per liaison—grounded in activity→admission metrics.</p>
            <div className="ds-price">$500</div>
          </article>

          <article className="ds-card">
            <h3>Custom Territory Plans</h3>
            <p>Target maps, coverage model, and pipeline math to align activity with admissions targets.</p>
            <div className="ds-price">$500</div>
          </article>

          <article className="ds-card">
            <h3>Referral Data Analytics</h3>
            <p>Referrer mix, conversion ratios, and follow-up discipline visualized for quick wins in 30 days.</p>
            <div className="ds-price">$500</div>
          </article>
        </div>

        <div className="cta-row">
          <a className="ds-btn ds-btn-primary" href="https://calendly.com/montgomery-ostrander-sandler" target="_blank" rel="noopener">Book IGNITE</a>
          <a className="ds-link" href="/contact">Or contact us</a>
        </div>
      </section>
    </main>
  )
}
