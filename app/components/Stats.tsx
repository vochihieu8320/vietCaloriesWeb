import { Icon } from "./Icons";
import AnimatedCounter from "./AnimatedCounter";

const stats = [
  {
    icon: "ic-target",
    color: "var(--primary)",
    num: <AnimatedCounter target={7} />,
    suffix: "weeks",
    label: "Average time to build a logging habit",
    delay: "d1",
  },
  {
    icon: "ic-chart",
    color: "var(--accent-ai)",
    num: <AnimatedCounter target={93} />,
    suffix: "%",
    label: "Goal adherence among active users",
    delay: "d2",
  },
  {
    icon: "ic-stats",
    color: "var(--ring-cal)",
    num: "2.4",
    suffix: "kg",
    label: "Average monthly weight change for goal users",
    delay: "d3",
  },
  {
    icon: "ic-bolt",
    color: "var(--secondary)",
    num: "48",
    suffix: "sec",
    label: "Average time to log a full meal with Photo AI",
    delay: "d4",
  },
];

export default function Stats() {
  return (
    <section className="stats-section section-py" id="stats">
      <div className="stats-bg" />
      <div className="container-x" style={{ position: "relative", zIndex: 1 }}>
        <div className="section-header-center reveal">
          <div className="section-label">Progress Tracking</div>
          <h2 className="section-title">
            See your progress,
            <br />
            stay on track
          </h2>
          <p className="section-sub">
            Weekly and monthly analytics give you a clear picture of your nutrition habits
            over time.
          </p>
        </div>
        <div className="stats-grid">
          {stats.map((s, i) => (
            <div key={i} className={`stat-card reveal ${s.delay}`}>
              <div className="stat-card-icon">
                <Icon name={s.icon} size={28} color={s.color} />
              </div>
              <div className="stat-card-num">
                {s.num} <sub>{s.suffix}</sub>
              </div>
              <div className="stat-card-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
