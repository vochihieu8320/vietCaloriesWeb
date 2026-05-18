import { Icon } from "./Icons";

const features = [
  {
    icon: "ic-target",
    iconColor: "var(--primary)",
    wrapClass: "fi-terra",
    title: "Smart Calorie Tracking",
    desc: "Log meals by breakfast, lunch, dinner, and snacks. Visual progress ring shows calories remaining at a glance with full macro breakdown.",
    tag: "Core tracking",
    delay: "d1",
  },
  {
    icon: "ic-search",
    iconColor: "var(--secondary-dark)",
    wrapClass: "fi-gold",
    title: "Smart Food Search",
    desc: "Bilingual database in English and Vietnamese. Instant portion size adjustment with live macro preview — find any food in seconds.",
    tag: "Bilingual",
    delay: "d2",
  },
  {
    icon: "ic-ai",
    iconColor: "var(--accent-ai)",
    wrapClass: "fi-teal",
    title: "AI Nutrition Coach",
    desc: "A personal coach that analyzes your patterns and delivers actionable weekly insights — not generic advice, but insight specific to you.",
    tag: "AI-powered",
    delay: "d3",
  },
  {
    icon: "ic-water",
    iconColor: "#3B9EFF",
    wrapClass: "fi-blue",
    title: "Water Tracking",
    desc: "Stay hydrated with a simple one-tap water log. Visual progress bar and smart reminders based on your activity level and goals.",
    tag: "Wellness",
    delay: "d1",
  },
  {
    icon: "ic-trophy",
    iconColor: "#15803D",
    wrapClass: "fi-green",
    title: "Streaks & Badges",
    desc: "Build consistency with daily streaks. Earn badges for milestones — first week, perfect macros, hydration goals, and more.",
    tag: "Gamified",
    delay: "d2",
  },
  {
    icon: "ic-chart",
    iconColor: "#9333EA",
    wrapClass: "fi-purple",
    title: "Progress Analytics",
    desc: "Weekly and monthly charts for weight, calories, and macros. See trends and patterns to make smarter, data-driven decisions.",
    tag: "Insights",
    delay: "d3",
  },
];

export default function Features() {
  return (
    <section id="features" className="section-py">
      <div className="container-x">
        <div className="section-header-center reveal">
          <div className="section-label">Features</div>
          <h2 className="section-title">
            Everything you need
            <br />
            to reach your goals
          </h2>
          <p className="section-sub">
            A complete nutrition toolkit designed around real habits — not just another
            calorie counter.
          </p>
        </div>

        <div className="features-grid">
          {features.map((f) => (
            <div key={f.title} className={`feature-card reveal ${f.delay}`}>
              <div className={`feature-icon-wrap ${f.wrapClass}`}>
                <Icon name={f.icon} size={24} color={f.iconColor} />
              </div>
              <div className="feature-title">{f.title}</div>
              <p className="feature-desc">{f.desc}</p>
              <div className="feature-tag">{f.tag}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
