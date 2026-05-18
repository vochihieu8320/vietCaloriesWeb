import { Icon } from "./Icons";

const steps = [
  {
    n: 1,
    title: "Snap your meal",
    desc: "Open the camera in-app and take a photo. Works indoors, outdoors, any angle.",
  },
  {
    n: 2,
    title: "AI identifies everything",
    desc: "Multiple food items detected simultaneously — the bowl, the toppings, the sides.",
  },
  {
    n: 3,
    title: "Confirm and log",
    desc: "Review detected items, adjust portions if needed, save to diary in one tap.",
  },
];

export default function PhotoAI() {
  return (
    <section className="photo-section section-py" id="photo-ai">
      <div className="container-x">
        <div className="photo-inner">
          <div className="reveal-scale">
            <div className="photo-phone">
              <div className="photo-phone-screen">
                <div className="camera-view">
                  <div className="camera-corner tl" />
                  <div className="camera-corner tr" />
                  <div className="camera-corner bl" />
                  <div className="camera-corner br" />
                  <div className="scan-ring" />
                  <div className="scan-ring scan-ring-2" />
                  <div className="camera-scan-bar" />
                  <div className="camera-food-icon">
                    <Icon name="ic-bowl" size={72} />
                  </div>
                  <div className="camera-dots">
                    <div className="camera-dot" />
                    <div className="camera-dot" />
                    <div className="camera-dot" />
                  </div>
                </div>
                <div className="camera-label">
                  <Icon name="ic-scan" size={11} color="#F5A593" />
                  Scanning food...
                </div>
                <div className="camera-result">
                  <div>
                    <div className="camera-result-food">Pho Bo — Beef Noodle Soup</div>
                    <div
                      style={{
                        fontSize: "9.5px",
                        color: "rgba(255,255,255,.4)",
                        marginTop: 2,
                      }}
                    >
                      High confidence · 3 items
                    </div>
                  </div>
                  <div className="camera-result-kcal">485 kcal</div>
                </div>
              </div>
            </div>
          </div>

          <div className="reveal-right">
            <div className="section-label">Photo AI</div>
            <h2 className="section-title">
              Point, snap,
              <br />
              and you&apos;re done
            </h2>
            <p className="section-sub">
              Our AI recognizes hundreds of dishes — including Vietnamese cuisine — in under
              two seconds. No barcode, no typing, no friction.
            </p>
            <div className="photo-steps">
              {steps.map((s) => (
                <div key={s.n} className="photo-step">
                  <div className="photo-step-num">{s.n}</div>
                  <div>
                    <div className="photo-step-title">{s.title}</div>
                    <div className="photo-step-desc">{s.desc}</div>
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
