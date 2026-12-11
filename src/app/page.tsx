import Image from "next/image";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function Home() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header" id="top">
        <a className="wordmark" href="#top">milo<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#achievements">Achievements</a>
          <a href="#contact">Contact <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <main id="main">
        <section className="intro" aria-labelledby="intro-heading">
          <div className="intro-copy">
            <h1 id="intro-heading">Hi, I’m Hoang <span>(Milo).</span></h1>
            <p><strong>90% of my body is ideas.</strong> Lately I’ve been building tools to analyze my running and explore quantitative trading.</p>
            <p>I double-majored in computer science and business at KAIST in South Korea. I’m now a software engineer.</p>
          </div>
          <div className="portrait">
            <Image src={`${basePath}/images/hoang.jpg`} alt="Hoang smiling at the camera" width={1000} height={667} preload />
          </div>
        </section>

        <section className="achievements" id="achievements" aria-labelledby="achievements-heading">
          <h2 id="achievements-heading">Achievements</h2>
          <div className="achievement-grid">
            <article className="achievement app">
              <header className="achievement-header">
                <Image src={`${basePath}/images/luveri.png`} alt="" width={42} height={42} />
                <h3>Luveri</h3>
              </header>
              <p className="metric">500,000</p>
              <p className="metric-label">Downloads across iOS and Android</p>
              <p className="achievement-description">I helped build Luveri, an app for long-distance couples. We shut it down in 2023.</p>
            </article>
            <article className="achievement running">
              <header className="achievement-header">
                <span className="track-mark" aria-hidden="true">↗</span>
                <h3>Running</h3>
              </header>
              <p className="metric">1:52</p>
              <p className="metric-label">Half marathon finish</p>
              <p className="achievement-description">I’m training for a sub-4-hour full marathon at SCMC 2027.</p>
            </article>
          </div>
        </section>

        <footer className="contact" id="contact">
          <h2>Let’s connect.</h2>
          <a href="https://www.linkedin.com/in/dangminhhoangdz/">
            Find me on LinkedIn <span aria-hidden="true">↗</span>
          </a>
        </footer>
      </main>
    </div>
  );
}
