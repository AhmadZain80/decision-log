import { Link } from 'react-router-dom'

function Landing() {
    return (
        <div className="landing">
            <nav className="nav">
                <div className="nav-inner">
                    <div className="logo">Decision Log</div>
                    <Link to="/demo" className="btn btn-primary">Try Demo</Link>
                </div>
            </nav>

            <section className="hero">
                <div className="container">
                    <h1>Stop re-litigating decisions that were already made.</h1>
                    <p className="hero-sub">
                        Decision Log gives every decision a home — what was decided,
                        why it matters, and whether it still stands. Never have the
                        same debate twice.
                    </p>
                    <div className="hero-actions">
                        <Link to="/demo" className="btn btn-primary btn-lg">
                            Try the Demo
                        </Link>
                    </div>
                </div>
            </section>

            <section className="problem">
                <div className="container">
                    <h2>The problem isn't making decisions. It's remembering them.</h2>
                    <div className="problem-grid">
                        <div className="problem-item">
                            <p>
                                Teams make great calls in meetings, then lose them
                                in Slack threads and forgotten documents.
                            </p>
                        </div>
                        <div className="problem-item">
                            <p>
                                Three months later, the same debate surfaces. Nobody
                                remembers why the original call was made.
                            </p>
                        </div>
                        <div className="problem-item">
                            <p>
                                Context vanishes. Confidence drops. Progress stalls
                                while everyone re-argues settled ground.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="features">
                <div className="container">
                    <h2>One place for every decision that matters.</h2>
                    <div className="feature-grid">
                        <div className="feature">
                            <span className="feature-number">01</span>
                            <h3>Capture the full picture</h3>
                            <p>
                                Record not just what was decided, but the reasoning behind
                                it. When someone asks "why?" six months from now, the
                                answer is already there.
                            </p>
                        </div>
                        <div className="feature">
                            <span className="feature-number">02</span>
                            <h3>Know what's current</h3>
                            <p>
                                Decisions evolve. Mark them as active or superseded so
                                your team always knows which ones still apply and which
                                have been replaced.
                            </p>
                        </div>
                        <div className="feature">
                            <span className="feature-number">03</span>
                            <h3>Find it in seconds</h3>
                            <p>
                                No more digging through Slack, Notion, and Google Docs.
                                One place, always current, always accessible to the
                                people who need it.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="cta">
                <div className="container">
                    <h2>See it in action.</h2>
                    <p>No sign-up required. Open the demo and start logging decisions.</p>
                    <Link to="/demo" className="btn btn-white btn-lg">
                        Open the Demo
                    </Link>
                </div>
            </section>

            <footer className="footer">
                <div className="container">
                    <div className="footer-inner">
                        <div className="logo">Decision Log</div>
                        <p className="footer-note">Built for teams that value clarity.</p>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default Landing