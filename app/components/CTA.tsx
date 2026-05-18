import { Icon } from "./Icons";

export default function CTA() {
  return (
    <section className="cta-section" id="download">
      <div className="container-x">
        <div className="cta-inner reveal">
          <div className="section-label">Get Started</div>
          <h2
            className="section-title"
            style={{ maxWidth: 600, margin: "0 auto 14px" }}
          >
            Start your journey today.
            <br />
            It&apos;s completely free.
          </h2>
          <p className="section-sub">
            No subscription required to start. Log meals, track macros, build streaks — free
            forever.
          </p>
          <div className="cta-buttons">
            <button className="btn-cta-p">
              <Icon name="ic-bolt" size={18} color="white" />
              Download Free
            </button>
            <button className="btn-cta-g">
              <Icon name="ic-camera" size={18} color="rgba(255,255,255,.8)" />
              Watch Demo
            </button>
          </div>
          <div className="cta-platforms">
            <div className="cta-platform">
              <Icon name="ic-apple" size={18} color="rgba(255,255,255,.8)" />
              iOS App Store
            </div>
            <div className="cta-platform">
              <Icon name="ic-android" size={18} color="rgba(255,255,255,.8)" />
              Google Play
            </div>
          </div>
          <div className="cta-note">
            No credit card required · Cancel anytime · English &amp; Vietnamese
          </div>
        </div>
      </div>
    </section>
  );
}
