import { Link } from "react-router-dom";
import Navbar from "../Componenets/Navbar";

const features = [
    {
        number: "01",
        title: "Quick daily check-in",
        description:
            "Mark your attendance in just a few clicks, from wherever you are on campus.",
        icon: "✓",
    },
    {
        number: "02",
        title: "Your history, in one place",
        description:
            "See previous attendance records without searching through paper registers.",
        icon: "↗",
    },
    {
        number: "03",
        title: "A clear view of your progress",
        description:
            "Keep track of your attendance so you always know where you stand.",
        icon: "%",
    },
];

function Home() {
    return (
        <div className="home-page">
            <Navbar />

            <main>
                <section className="home-hero">
                    <div className="hero-copy">
                        <span className="hero-eyebrow">
                            <span className="eyebrow-dot" />
                            SMART ATTENDANCE, SIMPLIFIED
                        </span>

                        <h1>
                            Show up.
                            <br />
                            <span>Stay on track.</span>
                        </h1>

                        <p className="hero-description">
                            A simpler way to manage student attendance. Check in,
                            keep your records close, and focus on what matters:
                            learning.
                        </p>

                        <div className="hero-actions">
                            <Link to="/register" className="home-primary-btn">
                                Get started <span aria-hidden="true">→</span>
                            </Link>
                            <Link to="/login" className="home-text-btn">
                                Student login
                            </Link>
                        </div>

                        <div className="hero-footnote">
                            <span className="footnote-check" aria-hidden="true">
                                ✓
                            </span>
                            <span>Simple, secure, and made for campus life</span>
                        </div>
                    </div>

                    <div
                        className="hero-visual"
                        role="img"
                        aria-label="Illustrative student attendance dashboard preview"
                    >
                        <div className="visual-glow" />
                        <div className="floating-note">
                            <span className="floating-note-icon">✓</span>
                            <span>
                                <strong>You&apos;re checked in</strong>
                                <small>Have a great day!</small>
                            </span>
                        </div>

                        <div className="attendance-preview">
                            <div className="preview-topline">
                                <div className="preview-brand">
                                    <span className="preview-brand-icon">S</span>
                                    <span>Student space</span>
                                </div>
                                <span className="preview-menu" aria-hidden="true">
                                    •••
                                </span>
                            </div>

                            <div className="preview-heading">
                                <div>
                                    <span className="preview-label">OVERVIEW</span>
                                    <h2>Your attendance</h2>
                                </div>
                                <span className="preview-period">This term</span>
                            </div>

                            <div className="preview-rate-card">
                                <div>
                                    <span className="preview-label">
                                        ATTENDANCE RATE
                                    </span>
                                    <div className="preview-rate">
                                        92<span>%</span>
                                    </div>
                                    <span className="preview-positive">
                                        Looking good this term
                                    </span>
                                </div>
                                <div className="rate-ring">
                                    <span>92%</span>
                                </div>
                            </div>

                            <div className="preview-chart">
                                <div className="chart-heading">
                                    <strong>Weekly activity</strong>
                                    <span>Last 7 days</span>
                                </div>
                                <div className="chart-bars" aria-hidden="true">
                                    <span className="chart-bar bar-one" />
                                    <span className="chart-bar bar-two" />
                                    <span className="chart-bar bar-three" />
                                    <span className="chart-bar bar-four" />
                                    <span className="chart-bar bar-five" />
                                    <span className="chart-bar bar-six" />
                                    <span className="chart-bar bar-seven" />
                                </div>
                                <div className="chart-days" aria-hidden="true">
                                    <span>M</span>
                                    <span>T</span>
                                    <span>W</span>
                                    <span>T</span>
                                    <span>F</span>
                                    <span>S</span>
                                    <span>S</span>
                                </div>
                            </div>

                            <div className="preview-reminder">
                                <span className="reminder-icon" aria-hidden="true">
                                    ✓
                                </span>
                                <span>
                                    <strong>Daily check-in</strong>
                                    <small>Stay consistent, one day at a time</small>
                                </span>
                                <span className="reminder-arrow" aria-hidden="true">
                                    →
                                </span>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="home-features" aria-labelledby="features-title">
                    <div className="features-heading">
                        <span className="section-eyebrow">MADE TO KEEP IT SIMPLE</span>
                        <h2 id="features-title">
                            Everything you need,
                            <br />
                            <span>nothing you don&apos;t.</span>
                        </h2>
                        <p>
                            Your attendance routine, organised in one easy-to-use
                            space.
                        </p>
                    </div>

                    <div className="home-feature-grid">
                        {features.map((feature) => (
                            <article className="home-feature-card" key={feature.number}>
                                <div className="feature-card-top">
                                    <span className="feature-icon" aria-hidden="true">
                                        {feature.icon}
                                    </span>
                                    <span className="feature-number">
                                        {feature.number}
                                    </span>
                                </div>
                                <h3>{feature.title}</h3>
                                <p>{feature.description}</p>
                                <span className="feature-line" />
                            </article>
                        ))}
                    </div>
                </section>

                <section className="home-cta">
                    <div>
                        <span className="section-eyebrow">READY WHEN YOU ARE</span>
                        <h2>Make today count.</h2>
                        <p>Create your student account and get started.</p>
                    </div>
                    <Link to="/register" className="home-primary-btn">
                        Create an account <span aria-hidden="true">→</span>
                    </Link>
                </section>
            </main>

            <footer className="home-footer">
                <span className="footer-brand">Student Attendance</span>
                <span>Less paperwork. More progress.</span>
            </footer>
        </div>
    );
}

export default Home;
