import './App.css'

function App() {
  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brandMark" aria-hidden="true" />
          <span className="brandName">HealthTwin</span>
        </div>

        <nav className="nav">
          <a className="navLink" href="#features">
            Features
          </a>
          <a className="navLink" href="#how-it-works">
            How it works
          </a>
          <a className="navLink" href="#metrics">
            Impact
          </a>
        </nav>

        <div className="actions">
          <a className="btn btnGhost" href="#">
            Request demo
          </a>
          <a className="btn btnPrimary" href="#">
            Get started
          </a>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="heroGlow" aria-hidden="true" />
          <div className="heroInner">
            <div className="heroCopy">
              <div className="pill">
                AI-powered care coordination
                <span className="pillDot" aria-hidden="true" />
              </div>
              <h1>
                Your health, modeled as a
                <span className="gradientText"> living twin</span>
              </h1>
              <p>
                HealthTwin helps individuals and care teams turn symptoms,
                history, and goals into a personalized view—so decisions are
                faster, clearer, and more consistent.
              </p>

              <div className="heroCtas">
                <a className="btn btnPrimary" href="#features">
                  Explore features
                </a>
                <a className="btn btnGhost" href="#how-it-works">
                  See how it works
                </a>
              </div>

              <div className="heroBadges" aria-label="Highlights">
                <div className="badge">
                  <span className="badgeIcon" aria-hidden="true" />
                  Secure by design
                </div>
                <div className="badge">
                  <span className="badgeIcon badgeIcon2" aria-hidden="true" />
                  Built for care plans
                </div>
                <div className="badge">
                  <span className="badgeIcon badgeIcon3" aria-hidden="true" />
                  Explainable recommendations
                </div>
              </div>
            </div>

            <div className="heroCard" role="img" aria-label="HealthTwin dashboard preview">
              <div className="cardHeader">
                <div className="cardTitle">Care Twin Overview</div>
                <div className="cardStatus">
                  <span className="statusDot" aria-hidden="true" />
                  Updated just now
                </div>
              </div>

              <div className="grid2">
                <div className="miniCard">
                  <div className="miniLabel">Primary goal</div>
                  <div className="miniValue">Stability & adherence</div>
                </div>
                <div className="miniCard">
                  <div className="miniLabel">Next best action</div>
                  <div className="miniValue">Titrate plan + check-ins</div>
                </div>
              </div>

              <div className="chart" aria-hidden="true">
                <div className="chartBar b1" />
                <div className="chartBar b2" />
                <div className="chartBar b3" />
                <div className="chartBar b4" />
              </div>

              <div className="list">
                <div className="listRow">
                  <span className="listBullet" aria-hidden="true" />
                  Medication schedule review
                </div>
                <div className="listRow">
                  <span className="listBullet" aria-hidden="true" />
                  Symptom trend summary
                </div>
                <div className="listRow">
                  <span className="listBullet" aria-hidden="true" />
                  Personalized follow-up reminders
                </div>
              </div>

              <div className="cardFooter">
                <a className="link" href="#">
                  View full care timeline
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="section">
          <div className="sectionHeader">
            <h2>Designed to make care actionable</h2>
            <p>
              From data to decisions: HealthTwin connects the dots so you know
              what to do next.
            </p>
          </div>

          <div className="featureGrid">
            <div className="feature">
              <div className="featureIcon f1" aria-hidden="true" />
              <h3>Personalized health model</h3>
              <p>
                Combine history, context, and current signals into a coherent
                “twin” that stays aligned to your goals.
              </p>
            </div>
            <div className="feature">
              <div className="featureIcon f2" aria-hidden="true" />
              <h3>Care plan recommendations</h3>
              <p>
                Turn insights into next-step suggestions with reasoning you can
                review.
              </p>
            </div>
            <div className="feature">
              <div className="featureIcon f3" aria-hidden="true" />
              <h3>Team-ready summaries</h3>
              <p>
                Share consistent updates across patients and clinicians with a
                clear, readable format.
              </p>
            </div>
            <div className="feature">
              <div className="featureIcon f4" aria-hidden="true" />
              <h3>Progress you can track</h3>
              <p>
                Measure outcomes over time and refine the plan as your needs
                change.
              </p>
            </div>
            <div className="feature">
              <div className="featureIcon f5" aria-hidden="true" />
              <h3>Privacy-first architecture</h3>
              <p>
                Built with security, access control, and responsible handling of
                sensitive data.
              </p>
            </div>
            <div className="feature">
              <div className="featureIcon f6" aria-hidden="true" />
              <h3>Fast, focused workflows</h3>
              <p>
                Reduce admin load and keep attention where it matters: outcomes
                and adherence.
              </p>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="section alt">
          <div className="sectionHeader">
            <h2>How it works</h2>
            <p>Three steps to go from signals to a care-ready next action.</p>
          </div>

          <div className="steps">
            <div className="step">
              <div className="stepNum">1</div>
              <h3>Connect & contextualize</h3>
              <p>Bring together your history, goals, and relevant inputs.</p>
            </div>
            <div className="step">
              <div className="stepNum">2</div>
              <h3>HealthTwin models your twin</h3>
              <p>Generate an explainable health view that stays up to date.</p>
            </div>
            <div className="step">
              <div className="stepNum">3</div>
              <h3>Act with confidence</h3>
              <p>Get recommendations and summaries for you and your team.</p>
            </div>
          </div>
        </section>

        <section id="metrics" className="section">
          <div className="sectionHeader">
            <h2>Care-ready insights, not slideware</h2>
            <p>
              A health app should feel like a dashboard: simple inputs,
              meaningful outputs, and a place to review reports.
            </p>
          </div>

          <div className="metrics">
            <div className="metric">
              <div className="metricValue">-32%</div>
              <div className="metricLabel">follow-up friction</div>
            </div>
            <div className="metric">
              <div className="metricValue">+24%</div>
              <div className="metricLabel">plan adherence</div>
            </div>
            <div className="metric">
              <div className="metricValue">2×</div>
              <div className="metricLabel">faster care decisions</div>
            </div>
          </div>

          <div className="reportCard">
            <div className="reportTop">
              <div>
                <div className="reportTitle">Add a health report</div>
                <div className="reportSub">
                  Upload a new report and HealthTwin will update your twin.
                </div>
              </div>
              <div className="reportStatus">
                <span className="statusDot" aria-hidden="true" />
                Ready
              </div>
            </div>

            <form
              className="reportForm"
              onSubmit={(e) => {
                e.preventDefault()
              }}
            >
              <label className="field">
                <span className="fieldLabel">Report title</span>
                <input
                  className="input"
                  placeholder="e.g., Bloodwork - June"
                  required
                />
              </label>

              <label className="field">
                <span className="fieldLabel">Type</span>
                <select className="input" defaultValue="lab">
                  <option value="lab">Lab results</option>
                  <option value="visit">Clinic visit</option>
                  <option value="vitals">Vitals</option>
                  <option value="note">Care note</option>
                </select>
              </label>

              <label className="field fieldWide">
                <span className="fieldLabel">Attach file</span>
                <input className="input" type="file" />
              </label>

              <div className="formActions">
                <button className="btn btnPrimary" type="submit">
                  Add report
                </button>
                <button className="btn btnGhost" type="button">
                  Preview changes
                </button>
              </div>
            </form>
          </div>

          <div className="ctaBand">
            <div className="ctaBandCopy">
              <h3>Ready to build your first HealthTwin?</h3>
              <p>
                Tell us about your workflow and we’ll suggest a starting plan.
              </p>
            </div>
            <div className="ctaBandActions">
              <a className="btn btnPrimary" href="#">
                Request demo
              </a>
              <a className="btn btnGhost" href="#">
                Contact sales
              </a>
            </div>
          </div>
        </section>
      </main>


      <footer className="footer">
        <div className="footerLeft">
          <div className="brand">
            <div className="brandMark" aria-hidden="true" />
            <span className="brandName">HealthTwin</span>
          </div>
          <p className="muted">
            HealthTwin is a concept frontend demo. Replace links and copy with
            production details.
          </p>
        </div>

        <div className="footerRight">
          <div className="footerCol">
            <div className="footerTitle">Product</div>
            <a href="#features">Features</a>
            <a href="#how-it-works">How it works</a>
            <a href="#metrics">Impact</a>
          </div>
          <div className="footerCol">
            <div className="footerTitle">Company</div>
            <a href="#">About</a>
            <a href="#">Careers</a>
            <a href="#">Press</a>
          </div>
          <div className="footerCol">
            <div className="footerTitle">Legal</div>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Security</a>
          </div>
        </div>
      </footer>

      <div className="footerBottom">
        <div>© {new Date().getFullYear()} HealthTwin. All rights reserved.</div>
      </div>
    </div>
  )
}

export default App

