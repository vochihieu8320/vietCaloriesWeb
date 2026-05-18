import { Icon } from "./Icons";

const testimonials = [
  {
    text: "The Photo AI is insane — I pointed it at my bun bo hue and it got it right on the first try. Finally an app that actually knows Vietnamese food!",
    avatar: "L",
    avatarBg: "var(--primary)",
    name: "Linh Nguyen",
    handle: "Ho Chi Minh City · 3-month user",
    delay: "d1",
  },
  {
    text: "The AI Coach pointed out I was eating too late on weekdays. Once I fixed that, my sleep improved AND I hit my calorie goal more consistently. Genuinely useful.",
    avatar: "M",
    avatarBg: "var(--accent-ai)",
    name: "Minh Tran",
    handle: "Hanoi · 6-month user",
    delay: "d2",
  },
  {
    text: "I've tried 5 calorie apps. MyCalo is the only one I've used for more than 2 weeks. The streak mechanic is simple but it genuinely keeps me coming back every day.",
    avatar: "A",
    avatarBg: "var(--secondary)",
    name: "An Pham",
    handle: "Da Nang · 8-month user",
    delay: "d3",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-py">
      <div className="container-x">
        <div className="section-header-center reveal">
          <div className="section-label">User Reviews</div>
          <h2 className="section-title">People love MyCalo</h2>
          <p className="section-sub">Over 500,000 users tracking smarter every day.</p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <div key={t.name} className={`testimonial-card reveal ${t.delay}`}>
              <div className="testimonial-stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Icon key={i} name="ic-star" size={14} />
                ))}
              </div>
              <p className="testimonial-text">&ldquo;{t.text}&rdquo;</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar" style={{ background: t.avatarBg }}>
                  {t.avatar}
                </div>
                <div>
                  <div className="testimonial-name">{t.name}</div>
                  <div className="testimonial-handle">{t.handle}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
