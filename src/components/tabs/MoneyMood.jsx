import { makeTheme } from "../../utils/theme";
import { MOOD_MESSAGES, MOOD_COLORS, MOOD_EMOJIS } from "../../data/constants";

const MOODS = ["amazing","good","okay","worried","stressed"];
const MOOD_BTN_EMOJIS = { amazing:"🤩", good:"😊", okay:"😐", worried:"😟", stressed:"😰" };

const WELLNESS_ITEMS = [
  { icon: "✅", text: "Savings rate above 30%"           },
  { icon: "✅", text: "Expenses decreasing trend"        },
  { icon: "⚠️", text: "Entertainment spending is high"  },
  { icon: "✅", text: "Income diversified (2 sources)"   },
];

export default function MoneyMood({ currentMood, moodHistory, onSelectMood, dark }) {
  const th = makeTheme(dark);

  // Wellness score ring (static 75/100)
  const score = 75;
  const r = 58, cx = 70, cy = 70;
  const circumference = 2 * Math.PI * r;
  const dashOffset    = circumference - (score / 100) * circumference;

  return (
    <div className="float-in" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 16 }}>

      {/* Mood selector */}
      <div className="card-hover float-d1" style={{ ...th.cardStyle }}>
        <h2 style={{ fontWeight: 800, color: th.textPrimary, marginBottom: 4 }}>😊 How's Your Money Mood Today?</h2>
        <p style={{ fontSize: 13, color: th.textMuted, fontWeight: 600, marginBottom: 20 }}>
          Track how you feel about your finances daily
        </p>

        <div style={{ display: "flex", justifyContent: "center", gap: 16, marginBottom: 20 }}>
          {MOODS.map(m => (
            <button
              key={m}
              onClick={() => onSelectMood(m)}
              className={`mood-btn${currentMood === m ? " selected" : ""}`}
              style={{ fontSize: 36, background: "none", border: "none" }}
              title={m}
            >
              {MOOD_BTN_EMOJIS[m]}
            </button>
          ))}
        </div>

        {currentMood && (
          <div style={{
            padding: 14, borderRadius: 14,
            background: MOOD_COLORS[currentMood]?.bg || (dark ? "#0f2847" : "#eff6ff"),
            color: MOOD_COLORS[currentMood]?.text || th.textPrimary,
            fontSize: 14, fontWeight: 700, textAlign: "center",
          }}>
            {MOOD_MESSAGES[currentMood]}
          </div>
        )}
      </div>

      {/* Mood History */}
      <div className="card-hover float-d2" style={{ ...th.cardStyle }}>
        <h2 style={{ fontWeight: 800, color: th.textPrimary, marginBottom: 16 }}>📅 Mood History (7 days)</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {moodHistory.map((m, i) => {
            const colors = m.mood ? MOOD_COLORS[m.mood] : { bg: dark ? "#0f2847" : "#eff6ff", text: th.textMuted };
            return (
              <div key={i} style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "10px 14px", borderRadius: 12,
                background: colors.bg, transition: "all .2s",
              }}>
                <span style={{ fontWeight: 700, fontSize: 14, color: colors.text }}>{m.day}</span>
                <span style={{ fontSize: 24 }}>{m.emoji}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Wellness Ring */}
      <div className="card-hover float-d3" style={{ ...th.cardStyle, gridColumn: "1 / -1" }}>
        <h2 style={{ fontWeight: 800, color: th.textPrimary, marginBottom: 16 }}>🧘 Financial Wellness Score</h2>
        <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 32, flexWrap: "wrap" }}>

          {/* Ring SVG */}
          <div style={{ position: "relative", width: 140, height: 140, flexShrink: 0 }}>
            <svg width="140" height="140" viewBox="0 0 140 140">
              <defs>
                <linearGradient id="wellGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%"   stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
              <circle cx={cx} cy={cy} r={r} fill="none" stroke={dark ? "#1e3a5f" : "#dbeafe"} strokeWidth="12" />
              <circle cx={cx} cy={cy} r={r} fill="none" stroke="url(#wellGrad)" strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                transform={`rotate(-90 ${cx} ${cy})`}
                style={{ transition: "stroke-dashoffset 1s ease" }}
              />
            </svg>
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ textAlign: "center" }}>
                <span style={{ fontSize: 28, fontWeight: 900, color: th.textPrimary }}>{score}</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: th.textMuted }}>/100</span>
              </div>
            </div>
          </div>

          {/* Items */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
            {WELLNESS_ITEMS.map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 18 }}>{item.icon}</span>
                <span style={{ fontSize: 14, fontWeight: 600, color: th.textPrimary }}>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
