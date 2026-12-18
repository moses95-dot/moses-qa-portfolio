const projects = [
  {
    number: '01',
    name: 'AccraPay QA Portfolio',
    type: 'PAYMENT APPLICATION · QA',
    description: 'A quality assurance project focused on validating payment-flow behaviour, documenting test scenarios and recording defects.',
    tags: ['Test planning', 'Test cases', 'Bug reporting'],
    repo: 'AccraPay-QA-Portfolio',
    accent: 'violet',
  },
  {
    number: '02',
    name: 'Ecommerce E2E QA Portfolio',
    type: 'E-COMMERCE · END-TO-END',
    description: 'An end-to-end QA project focused on checking key customer journeys and documenting test results.',
    tags: ['E2E testing', 'Test scenarios', 'Quality checks'],
    repo: 'Ecommerce-e2e-QA-Portfolio',
    accent: 'cyan',
  },
  {
    number: '03',
    name: 'Ghana Logistics API QA',
    type: 'LOGISTICS · API TESTING',
    description: 'API quality assurance work covering endpoint behaviour, request and response validation, and negative test scenarios.',
    tags: ['Postman', 'Playwright', 'API testing', 'Negative testing'],
    repo: 'Ghana-Logistics-api-QA',
    accent: 'orange',
  },
  {
    number: '04',
    name: 'Ecommerce E2E QA',
    type: 'E-COMMERCE · QA TESTING',
    description: 'A separate e-commerce testing repository. Project details and supporting evidence will be added as the portfolio is refined.',
    tags: ['E-commerce', 'Test execution', 'Documentation'],
    repo: 'Ecommerce-e2e-QA',
    accent: 'green',
  },
  {
  title: "GhanaTel *555# USSD Telecom & MoMo QA Simulator",
  role: "QA Automation & Security Engineer",
  summary:
    "Interactive mobile telecom & Mobile Money USSD testing sandbox featuring a dual-mode toggle (Buggy v1.0 vs. Fixed v1.1) to expose, document, and automate regression tests for fintech vulnerabilities.",
  metrics: [
    "5 Critical/High fintech defects uncovered (Negative currency & double-spend race conditions)",
    "100% automated regression coverage with Playwright & GitHub Actions CI",
    "Dual-build sandbox enabling live bug reproduction and patch verification",
  ],
  techStack: ["Playwright", "JavaScript (ES6+)", "HTML5/CSS3", "GitHub Actions", "Exploratory Testing"],
  liveUrl: "https://github.io",
  githubUrl: "https://github.com/moses95-dot/USSD-Telecom-Simulator",
  highlights: [
    {
      id: "BUG-01",
      title: "Negative Currency Exploit",
      detail: "Bypassed amount validation to credit MoMo wallet with negative airtime top-ups; patched with strict > 0 boundary checks.",
    },
    {
      id: "BUG-02",
      title: "Double-Spend Race Condition",
      detail: "Triggered concurrent async data purchases on a single balance via rapid clicks; resolved with an atomic transaction lock.",
    },
    {
      id: "BUG-03 & 04",
      title: "PIN Brute-Force & Session Leakage",
      detail: "Enforced 3-attempt account lockout and automatic state reset on 25-second USSD inactivity timeouts.",
    },
  ],
}
  {
    number: '05',
    name: 'GhanaTel *555# USSD Simulator',
    type: 'TELECOM & MOMO � QA AUTOMATION',
    description: 'Interactive USSD & Mobile Money testing sandbox (Buggy v1.0 vs. Fixed v1.1) uncovering negative-currency exploits, double-spend race conditions, and PIN lockouts with Playwright CI.',
    tags: ['Playwright', 'Security QA', 'GitHub Actions'],
    repo: 'USSD-Telecom-Simulator',
    accent: 'violet',
  },
];

const skills = [
  { group: 'Testing', items: ['Manual testing', 'Functional testing', 'Regression testing', 'Exploratory testing', 'End-to-end testing'] },
  { group: 'API & automation', items: ['Postman', 'REST API testing', 'Selenium', 'Java', 'TestNG'] },
  { group: 'QA workflow', items: ['Test cases', 'Bug reporting', 'Test plans', 'Jira', 'Agile / Scrum'] },
];

export default function Home() {
  return (
    <main>
      <div className="site-shell">
        <header className="topbar">
          <a className="brand" href="#home" aria-label="Moses Nyamekeh home"><span className="brand-mark">M</span><span>moses<span className="brand-dot">.</span>qa</span></a>
          <nav className="nav-links" aria-label="Main navigation">
            <a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#contact">Contact</a>
          </nav>
          <a className="nav-cta" href="https://github.com/moses95-dot" target="_blank" rel="noreferrer">GitHub <span>↗</span></a>
        </header>

        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> SOFTWARE QUALITY ASSURANCE</div>
            <h1>Making software<br />work <span className="gradient-text">better.</span></h1>
            <p className="hero-lede">I’m Moses Nyamekeh, a QA tester focused on finding issues early, validating real user journeys and helping teams deliver reliable software.</p>
            <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <span>↓</span></a><a className="text-link" href="https://www.linkedin.com/in/moses-nyamekeh-824985142" target="_blank" rel="noreferrer">Connect on LinkedIn ↗</a></div>
            <div className="hero-meta"><span>BASED IN GHANA</span><i /> <span>MANUAL · API · E2E TESTING</span></div>
          </div>
          <div className="hero-visual" aria-label="Quality assurance test summary illustration">
            <div className="visual-glow" />
            <div className="terminal-card">
              <div className="terminal-top"><div className="window-dots"><b /><b /><b /></div><span>qa_test_run.spec</span><span className="terminal-menu">•••</span></div>
              <div className="terminal-body">
                <div className="code-line"><span className="line-no">01</span><span className="code-purple">describe</span><span>(</span><span className="code-green">'checkout flow'</span><span>, () =&gt; {'{'}</span></div>
                <div className="code-line indent"><span className="line-no">02</span><span className="code-purple">it</span><span>(</span><span className="code-green">'validates order'</span><span>, </span><span className="code-blue">async</span><span> () =&gt; {'{'}</span></div>
                <div className="code-line indent-2"><span className="line-no">03</span><span className="code-muted">// verify expected result</span></div>
                <div className="code-line indent-2"><span className="line-no">04</span><span className="code-purple">expect</span><span>(response.status).</span><span className="code-yellow">toBe</span><span>(200);</span></div>
                <div className="code-line indent"><span className="line-no">05</span><span>{'}'});</span></div>
                <div className="code-line"><span className="line-no">06</span><span>{'}'});</span></div>
              </div>
              <div className="test-result"><div className="result-icon">✓</div><div><strong>Test run completed</strong><small>Assertions checked · Results documented</small></div><span className="result-label">QA</span></div>
            </div>
            <div className="float-chip chip-top"><span className="chip-icon purple">⌕</span><span><b>Find defects</b><small>Test with purpose</small></span></div>
            <div className="float-chip chip-bottom"><span className="chip-icon teal">✓</span><span><b>Quality first</b><small>Reliable user journeys</small></span></div>
            <div className="visual-caption">THINK · TEST · IMPROVE</div>
          </div>
          <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="intro-strip" id="about">
          <div className="section-kicker">01 / ABOUT ME</div>
          <div className="intro-content"><h2>Curious by nature.<br /><span className="muted-heading">Thorough by practice.</span></h2><div><p>I bring a practical, detail-oriented approach to software quality. My work combines structured test planning with hands-on exploration to check that applications behave as expected and provide a smooth user experience.</p><p>I’m continuing to grow my skills across manual testing, API testing and test automation, while building a portfolio of practical QA projects.</p><a className="inline-link" href="https://github.com/moses95-dot" target="_blank" rel="noreferrer">View my GitHub profile <span>↗</span></a></div></div>
        </section>

        <section className="skills-section" id="skills">
          <div className="section-heading"><div><div className="section-kicker">02 / CAPABILITIES</div><h2>Tools of the trade<span className="accent">.</span></h2></div><p>A growing toolkit for testing applications, checking APIs and communicating quality issues clearly.</p></div>
          <div className="skill-grid">{skills.map((skill) => <article className="skill-card" key={skill.group}><div className="skill-card-top"><span className="skill-symbol">{skill.group === 'Testing' ? '◎' : skill.group === 'API & automation' ? '{ }' : '↗'}</span><span className="skill-index">SKILL SET</span></div><h3>{skill.group}</h3><div className="tag-list">{skill.items.map((item) => <span className="tag" key={item}>{item}</span>)}</div></article>)}</div>
        </section>

        <section className="projects-section" id="projects">
          <div className="section-heading"><div><div className="section-kicker">03 / SELECTED WORK</div><h2>Projects in practice<span className="accent">.</span></h2></div><p>Hands-on projects where I apply testing concepts to practical software scenarios.</p></div>
          <div className="project-grid">{projects.map((project) => <article className={`project-card ${project.accent}`} key={project.repo}><div className="project-card-head"><span className="project-number">{project.number} / 05</span><span className="project-arrow">↗</span></div><div className="project-art"><div className="art-window"><div className="art-window-bar"><i /><i /><i /><span>{project.accent === 'orange' ? 'API response' : project.accent === 'cyan' ? 'journey.spec' : 'test-suite'}</span></div><div className="art-content"><div className="art-line wide" /><div className="art-line medium" /><div className="art-checks"><span>✓</span><span>✓</span><span className="check-muted">○</span></div><div className="art-line short" /></div></div><div className="art-orb" /></div><div className="project-info"><div className="project-type">{project.type}</div><h3>{project.name}</h3><p>{project.description}</p><div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="project-footer"><span className="repo-name">{project.repo}</span><a href={`https://github.com/moses95-dot/${project.repo}`} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} repository`}>View repository ↗</a></div></div></article>)}</div>
          <div className="projects-note"><span className="note-icon">i</span><p>Project details will be refined with verified test evidence, screenshots and repository documentation as we develop the portfolio.</p></div>
        </section>

        <section className="approach-section">
          <div className="section-kicker">04 / HOW I WORK</div><div className="approach-layout"><h2>Quality is not<br />an afterthought<span className="accent">.</span></h2><div className="approach-steps"><div><span>01</span><section><h3>Understand</h3><p>Review requirements and identify what success should look like.</p></section></div><div><span>02</span><section><h3>Test</h3><p>Explore expected and unexpected user paths with clear test scenarios.</p></section></div><div><span>03</span><section><h3>Report</h3><p>Document reproducible defects and communicate findings clearly.</p></section></div><div><span>04</span><section><h3>Improve</h3><p>Retest fixes and help strengthen the overall user experience.</p></section></div></div></div>
        </section>

        <section className="contact-section" id="contact"><div className="contact-glow" /><div className="section-kicker">05 / GET IN TOUCH</div><h2>Let’s make better<br />software <span className="gradient-text">together.</span></h2><p>I’m open to QA opportunities, collaboration and conversations with people building useful products.</p><div className="contact-actions"><a className="button button-primary" href="https://www.linkedin.com/in/moses-nyamekeh-824985142" target="_blank" rel="noreferrer">Connect on LinkedIn ↗</a><a className="button button-secondary" href="https://github.com/moses95-dot" target="_blank" rel="noreferrer">Explore GitHub ↗</a></div></section>

        <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">M</span><span>moses<span className="brand-dot">.</span>qa</span></a><span>Built with curiosity and a commitment to quality.</span><a href="#home">BACK TO TOP ↑</a></footer>
      </div>
    </main>
  );
}
