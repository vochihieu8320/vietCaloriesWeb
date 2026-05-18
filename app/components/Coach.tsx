import { Icon } from "./Icons";

const chips = [
  { icon: "ic-chart", label: "Weekly patterns" },
  { icon: "ic-target", label: "Goal pacing" },
  { icon: "ic-ai", label: "Macro insights" },
  { icon: "ic-diary", label: "Weekly plan" },
];

export default function Coach() {
  return (
    <section className="coach-section section-py" id="coach">
      <div className="container-x">
        <div className="coach-inner">
          <div className="reveal-left">
            <div className="section-label section-label-ai">
              <Icon name="ic-ai" size={13} color="var(--accent-ai)" />
              AI Coach
            </div>
            <h2 className="section-title">
              Your personal
              <br />
              nutrition expert
            </h2>
            <p className="section-sub">
              Powered by advanced AI, your coach learns your habits, identifies patterns, and
              delivers weekly insights that actually make a difference.
            </p>
            <div className="coach-insight-chips">
              {chips.map((c) => (
                <div key={c.label} className="coach-chip">
                  <Icon
                    name={c.icon}
                    size={12}
                    style={{ display: "inline", verticalAlign: "middle", marginRight: 3 }}
                  />
                  {c.label}
                </div>
              ))}
            </div>
          </div>

          <div className="coach-chat reveal-right">
            <div className="coach-chat-header">
              <div className="coach-avatar">
                <Icon name="ic-robot" size={22} color="rgba(255,255,255,.9)" />
              </div>
              <div>
                <div className="coach-name">MyCalo Coach</div>
                <div className="coach-status">Online · Analyzing your week</div>
              </div>
            </div>
            <div className="coach-messages">
              <div>
                <div className="coach-msg ai">
                  Hi Linh! I&apos;ve reviewed your past 7 days. You&apos;re hitting your
                  calorie target 5 out of 7 days — that&apos;s great consistency!
                </div>
                <div className="coach-msg-meta">AI Coach · 2 min ago</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                <div className="coach-msg user">What should I focus on this week?</div>
              </div>
              <div>
                <div className="coach-msg ai">
                  Your <strong>Tuesday dinners</strong> tend to run 300+ kcal over target. Try
                  logging before eating — it gives you time to adjust portions. Also, protein
                  is at 65% of goal — let&apos;s bump that up.
                </div>
                <div className="coach-msg-meta">AI Coach · just now</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
