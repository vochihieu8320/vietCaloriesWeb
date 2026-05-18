import { Icon } from "./Icons";
import AnimatedCounter from "./AnimatedCounter";
import HeroBlobsParallax from "./HeroBlobsParallax";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <HeroBlobsParallax />
      <div className="hero-bg">
        <div className="hero-blob1" />
        <div className="hero-blob2" />
        <div className="hero-blob3" />
      </div>
      <div className="container-x">
        <div className="hero-grid">
          <div>
            <div className="hero-badge hero-badge-anim">
              <span className="badge-dot" />
              Now with Photo AI — snap, detect, log
            </div>
            <h1 className="hero-h1-anim">
              Eat Smart,
              <br />
              Live <span className="highlight">Better</span>
            </h1>
            <p className="hero-sub hero-sub-anim">
              MyCalo turns nutrition tracking into a habit you&apos;ll actually keep —
              beautiful calorie counter, AI-powered food detection, and a personal coach that
              adapts to your goals.
            </p>
            <div className="hero-cta hero-cta-anim">
              <a href="#download" className="btn btn-lg btn-primary">
                <Icon name="ic-bolt" size={18} color="white" />
                Get Started Free
              </a>
              <a href="#features" className="btn btn-lg btn-ghost">
                See Features
              </a>
            </div>
            <div className="hero-stats hero-stats-anim">
              <div>
                <div className="hero-stat-num">
                  <AnimatedCounter target={500} suffix="K+" />
                </div>
                <div className="hero-stat-label">Active users</div>
              </div>
              <div>
                <div className="hero-stat-num">
                  <AnimatedCounter target={2} suffix="M+" />
                </div>
                <div className="hero-stat-label">Foods logged daily</div>
              </div>
              <div>
                <div className="hero-stat-num">
                  4.9
                  <span style={{ fontSize: "1.1rem", color: "var(--secondary)" }}>★</span>
                </div>
                <div className="hero-stat-label">App Store rating</div>
              </div>
            </div>
          </div>

          <div className="phone-wrap phone-wrap-anim">
            <div className="phone-glow" />
            <div className="phone">
              <div className="phone-notch" />
              <div className="phone-screen">
                <div className="phone-status">
                  <span>9:41</span>
                  <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
                    <svg width={14} height={10} viewBox="0 0 14 10" fill="none">
                      <rect x={0} y={4} width={2.5} height={6} rx={0.8} fill="currentColor" />
                      <rect x={3.5} y={2.5} width={2.5} height={7.5} rx={0.8} fill="currentColor" />
                      <rect x={7} y={1} width={2.5} height={9} rx={0.8} fill="currentColor" />
                      <rect x={10.5} y={0} width={2.5} height={10} rx={0.8} fill="currentColor" opacity={0.3} />
                    </svg>
                    <svg width={15} height={10} viewBox="0 0 15 10" fill="none">
                      <rect x={0} y={1} width={13} height={8} rx={2} stroke="currentColor" strokeWidth={1} fill="none" />
                      <rect x={13} y={3} width={2} height={4} rx={1} fill="currentColor" opacity={0.4} />
                      <rect x={1} y={2} width={9} height={6} rx={1} fill="currentColor" />
                    </svg>
                  </div>
                </div>
                <div className="phone-content">
                  <div className="ps-header">
                    <div>
                      <div className="ps-greeting">Good morning, Linh</div>
                      <div className="ps-date">Saturday, May 17</div>
                    </div>
                    <div className="ps-bell">
                      <Icon name="ic-bell" size={14} color="var(--primary)" />
                    </div>
                  </div>
                  <div className="ps-ring-wrap">
                    <div className="ps-ring-outer">
                      <svg width={120} height={120} viewBox="0 0 120 120">
                        <circle cx={60} cy={60} r={50} fill="none" stroke="var(--n-200)" strokeWidth={9} />
                        <circle
                          className="ring-arc"
                          cx={60}
                          cy={60}
                          r={50}
                          fill="none"
                          stroke="var(--primary)"
                          strokeWidth={9}
                          strokeDasharray={314}
                          strokeDashoffset={102}
                          strokeLinecap="round"
                          transform="rotate(-90 60 60)"
                        />
                      </svg>
                      <div className="ps-ring-center">
                        <div className="ps-ring-num">1,450</div>
                        <div className="ps-ring-label">kcal left</div>
                      </div>
                    </div>
                  </div>
                  <div className="ps-macros">
                    <div className="ps-macro">
                      <div className="ps-macro-num" style={{ color: "#3B9EFF" }}>
                        84g
                      </div>
                      <div className="ps-macro-bar" style={{ background: "#3B9EFF" }} />
                      <div className="ps-macro-label">Protein</div>
                    </div>
                    <div className="ps-macro">
                      <div className="ps-macro-num" style={{ color: "#F59E0B" }}>
                        142g
                      </div>
                      <div className="ps-macro-bar" style={{ background: "#F59E0B" }} />
                      <div className="ps-macro-label">Carbs</div>
                    </div>
                    <div className="ps-macro">
                      <div className="ps-macro-num" style={{ color: "#A855F7" }}>
                        38g
                      </div>
                      <div className="ps-macro-bar" style={{ background: "#A855F7" }} />
                      <div className="ps-macro-label">Fat</div>
                    </div>
                  </div>
                  <div className="ps-meal-list">
                    <div className="ps-meal">
                      <div>
                        <div
                          className="ps-meal-name"
                          style={{ display: "flex", alignItems: "center", gap: 5 }}
                        >
                          <svg width={11} height={11} viewBox="0 0 20 20" fill="none">
                            <circle cx={10} cy={10} r={7} fill="var(--secondary-light)" opacity={0.5} />
                            <path
                              d="M10 6v8M6 10h8"
                              stroke="var(--secondary)"
                              strokeWidth={1.8}
                              strokeLinecap="round"
                            />
                          </svg>
                          Breakfast
                        </div>
                        <div className="ps-meal-sub">Oatmeal + banana</div>
                      </div>
                      <div className="ps-meal-kcal">380 kcal</div>
                    </div>
                    <div className="ps-meal">
                      <div>
                        <div
                          className="ps-meal-name"
                          style={{ display: "flex", alignItems: "center", gap: 5 }}
                        >
                          <svg width={11} height={11} viewBox="0 0 20 20" fill="none">
                            <circle cx={10} cy={10} r={7} fill="#FDE68A" opacity={0.7} />
                            <path
                              d="M10 5v10M5 10h10"
                              stroke="#D97706"
                              strokeWidth={1.8}
                              strokeLinecap="round"
                            />
                          </svg>
                          Lunch
                        </div>
                        <div className="ps-meal-sub">Chicken rice bowl</div>
                      </div>
                      <div className="ps-meal-kcal">520 kcal</div>
                    </div>
                    <div
                      className="ps-meal"
                      style={{ borderStyle: "dashed", background: "transparent" }}
                    >
                      <div>
                        <div
                          className="ps-meal-name"
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 5,
                            color: "var(--text-muted)",
                          }}
                        >
                          <svg width={11} height={11} viewBox="0 0 20 20" fill="none">
                            <circle cx={10} cy={10} r={7} fill="var(--n-200)" opacity={0.6} />
                            <path
                              d="M10 7v6M7 10h6"
                              stroke="var(--n-400)"
                              strokeWidth={1.8}
                              strokeLinecap="round"
                            />
                          </svg>
                          Dinner
                        </div>
                        <div className="ps-meal-sub">Tap to add</div>
                      </div>
                      <div className="ps-add-btn">
                        <svg width={10} height={10} viewBox="0 0 10 10" fill="none">
                          <path
                            d="M5 2v6M2 5h6"
                            stroke="white"
                            strokeWidth={1.6}
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="ps-bottom-nav">
                  <div className="ps-nav-item active">
                    <Icon name="ic-home" size={18} color="var(--primary)" />
                    <span>Home</span>
                  </div>
                  <div className="ps-nav-item">
                    <Icon name="ic-diary" size={18} color="var(--text-muted)" />
                    <span>Diary</span>
                  </div>
                  <div className="ps-nav-item">
                    <Icon name="ic-plus" size={22} color="var(--primary)" />
                  </div>
                  <div className="ps-nav-item">
                    <Icon name="ic-stats" size={18} color="var(--text-muted)" />
                    <span>Stats</span>
                  </div>
                  <div className="ps-nav-item">
                    <Icon name="ic-profile" size={18} color="var(--text-muted)" />
                    <span>Me</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
