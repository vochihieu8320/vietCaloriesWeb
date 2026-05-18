import { Icon } from "./Icons";

const days = [
  { label: "M", state: "done" },
  { label: "T", state: "done" },
  { label: "W", state: "done" },
  { label: "T", state: "done" },
  { label: "F", state: "done" },
  { label: "S", state: "today" },
  { label: "S", state: "miss" },
];

const badges = [
  { icon: "ic-flame", color: "var(--primary)", name: "On Fire", earned: "21-day streak" },
  { icon: "ic-camera", color: "var(--accent-ai)", name: "Snap Pro", earned: "10 photos logged" },
  { icon: "ic-water", color: "#38BDF8", name: "Hydrated", earned: "7-day water goal" },
];

const features = [
  {
    icon: "ic-flame",
    iconColor: "var(--primary)",
    bg: "var(--primary-10)",
    title: "Daily streaks",
    desc: "Log even one meal a day to keep your streak alive. Build a habit without pressure.",
  },
  {
    icon: "ic-medal",
    iconColor: "var(--secondary-dark)",
    bg: "var(--secondary-10)",
    title: "Achievement badges",
    desc: "20+ badges to earn — from first log to 100-day streak, hydration to macro mastery.",
  },
  {
    icon: "ic-share",
    iconColor: "#6366F1",
    bg: "rgba(99,102,241,.1)",
    title: "Shareable cards",
    desc: "Generate beautiful cards for streak milestones, daily summaries, and meal photos.",
  },
];

export default function Gamification() {
  return (
    <section className="gamification-section section-py">
      <div className="container-x">
        <div className="gamification-inner">
          <div className="streak-visual reveal-left">
            <div className="streak-header-card">
              <div className="streak-flame-icon">
                <Icon name="ic-flame" size={52} color="var(--primary)" />
              </div>
              <div className="streak-num">21 days</div>
              <div className="streak-label">streak · Keep it going!</div>
              <div className="streak-days">
                {days.map((d, i) => (
                  <div className="streak-day" key={i}>
                    <span className="streak-day-label">{d.label}</span>
                    {d.state === "done" && (
                      <div className="streak-day-dot sdd-done">
                        <Icon name="ic-check" size={12} color="white" />
                      </div>
                    )}
                    {d.state === "today" && (
                      <div
                        className="streak-day-dot sdd-today"
                        style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
                      >
                        <div
                          style={{
                            width: 7,
                            height: 7,
                            borderRadius: "50%",
                            background: "var(--primary)",
                          }}
                        />
                      </div>
                    )}
                    {d.state === "miss" && (
                      <div
                        className="streak-day-dot sdd-miss"
                        style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
                      >
                        <div
                          style={{
                            width: 5,
                            height: 1.5,
                            background: "var(--n-300)",
                            borderRadius: 2,
                          }}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="badges-row">
              {badges.map((b) => (
                <div key={b.name} className="badge-card">
                  <div className="badge-icon">
                    <Icon name={b.icon} size={28} color={b.color} />
                  </div>
                  <div className="badge-name">{b.name}</div>
                  <div className="badge-earned">{b.earned}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal-right">
            <div className="section-label">Streaks &amp; Badges</div>
            <h2 className="section-title">
              Stay motivated
              <br />
              every day
            </h2>
            <p className="section-sub">
              Nutrition tracking is a long game. MyCalo turns consistency into something to
              celebrate — with streaks, badges, and shareable milestones.
            </p>
            <div className="gamification-features">
              {features.map((f) => (
                <div key={f.title} className="gamification-feature">
                  <div className="gamification-icon" style={{ background: f.bg }}>
                    <Icon name={f.icon} size={22} color={f.iconColor} />
                  </div>
                  <div>
                    <div className="gf-title">{f.title}</div>
                    <div className="gf-desc">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
