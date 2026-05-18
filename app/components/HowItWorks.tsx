import { Icon } from "./Icons";

const steps = [
  {
    n: "s1",
    icon: "ic-profile",
    title: "Set your profile",
    desc: "Tell us your age, height, weight, activity level, and goal. Takes 90 seconds. MyCalo calculates your personal calorie and macro targets.",
    delay: "d1",
  },
  {
    n: "s2",
    icon: "ic-camera",
    title: "Log your meals",
    desc: "Search foods, scan barcodes, or snap a photo. Each meal added updates your ring and macro bars in real time.",
    delay: "d2",
  },
  {
    n: "s3",
    icon: "ic-ai",
    title: "Get smarter over time",
    desc: "Your AI Coach reviews your week and surfaces personalized insights — where calories are coming from, what's working, what to adjust.",
    delay: "d3",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-py">
      <div className="container-x">
        <div className="section-header-center reveal">
          <div className="section-label">How It Works</div>
          <h2 className="section-title">
            Up and running
            <br />
            in minutes
          </h2>
          <p className="section-sub">
            MyCalo sets you up with a personalized plan — no spreadsheets, no guesswork.
          </p>
        </div>
        <div className="hiw-grid">
          {steps.map((s) => (
            <div key={s.title} className={`hiw-step reveal ${s.delay}`}>
              <div className={`hiw-num ${s.n}`}>
                <Icon name={s.icon} size={28} color="white" />
              </div>
              <div className="hiw-title">{s.title}</div>
              <p className="hiw-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
