import { Icon } from "./Icons";

const items = [
  { icon: "ic-trophy", color: "var(--secondary)", label: "#1 Nutrition App of 2025" },
  { icon: "ic-shield", color: "var(--accent-ai)", label: "Privacy-first · No data selling" },
  { icon: "ic-globe", color: "var(--primary)", label: "English & Vietnamese" },
  { icon: "ic-bolt", color: "var(--secondary)", label: "Offline-ready" },
  { icon: "ic-gift", color: "var(--ring-cal)", label: "Free to start" },
];

export default function TrustBar() {
  return (
    <div className="trust-bar">
      <div className="container-x">
        <div className="trust-inner">
          {items.map((item, i) => (
            <span key={item.label} style={{ display: "contents" }}>
              <div className={`trust-item reveal d${i + 1}`}>
                <Icon name={item.icon} size={18} color={item.color} />
                {item.label}
              </div>
              {i < items.length - 1 && <div className="trust-sep" />}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
