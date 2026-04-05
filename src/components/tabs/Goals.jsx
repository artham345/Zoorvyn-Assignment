import GoalModal  from "../modals/GoalModal";
import ProgressBar from "../ui/ProgressBar";
import { makeTheme } from "../../utils/theme";

const CHALLENGE_WEEK    = 23;
const CHALLENGE_SAVED   = 276;
const CHALLENGE_TOTAL   = 1378;

export default function Goals({ goalsHook, isAdmin, dark, showToast }) {
  const th = makeTheme(dark);
  const { goals, modalOpen, openModal, closeModal, form, setForm, submitGoal, addFunds } = goalsHook;

  const handleSubmit = () => { submitGoal(); showToast("Goal created 🎯"); };

  return (
    <div className="float-in" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 16 }}>

      {/* Goals List */}
      <div className="card-hover float-d1" style={{ ...th.cardStyle }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <h2 style={{ fontWeight: 800, color: th.textPrimary }}>🎯 Savings Goals</h2>
          {isAdmin && (
            <button onClick={openModal} style={{
              ...th.btnPrimary, padding: "6px 14px", fontSize: 13,
              display: "flex", alignItems: "center", gap: 4,
            }}>
              ＋ New Goal
            </button>
          )}
        </div>

        {goals.length === 0
          ? <div style={{ textAlign: "center", padding: 32 }}>
              <div style={{ fontSize: 40, marginBottom: 8 }}>🎯</div>
              <p style={{ fontSize: 14, fontWeight: 700, color: th.textMuted }}>No goals yet. Create one!</p>
            </div>
          : <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {goals.map(g => {
                const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
                const done = pct >= 100;
                return (
                  <div key={g.id} style={{
                    padding: 16, borderRadius: 14,
                    background: dark ? "#0f2847" : "#eff6ff",
                    border: `1px solid ${dark ? "#1d4ed8" : "#dbeafe"}`,
                  }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span style={{ fontSize: 24 }}>{g.emoji}</span>
                        <div>
                          <p style={{ fontWeight: 800, fontSize: 14, color: th.textPrimary }}>{g.name}</p>
                          <p style={{ fontSize: 12, fontWeight: 600, color: th.textMuted }}>
                            ${g.saved.toLocaleString()} / ${g.target.toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <span style={{
                        fontSize: 14, fontWeight: 900,
                        color: done ? "#10b981" : "#3b82f6",
                      }}>{pct}%{done ? " 🎉" : ""}</span>
                    </div>

                    <ProgressBar
                      pct={pct}
                      color={done ? "linear-gradient(90deg,#34d399,#10b981)" : "linear-gradient(90deg,#60a5fa,#2563eb)"}
                      h={10}
                      bg={dark ? "#1e3a5f" : "#bfdbfe"}
                    />

                    {isAdmin && (
                      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
                        <button onClick={() => addFunds(g.id)} style={{
                          ...th.btnSecondary, padding: "4px 10px", fontSize: 12,
                        }}>
                          + Add Funds
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
        }
      </div>

      {/* 52-Week Challenge */}
      <div className="card-hover float-d2" style={{ ...th.cardStyle }}>
        <h2 style={{ fontWeight: 800, color: th.textPrimary, marginBottom: 16 }}>🎮 Savings Challenge</h2>

        {/* Banner */}
        <div style={{
          background: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
          borderRadius: 16, padding: 20, color: "#fff", marginBottom: 16,
        }}>
          <p style={{ fontWeight: 800, fontSize: 18, marginBottom: 4 }}>52-Week Challenge</p>
          <p style={{ fontSize: 13, opacity: 0.8, fontWeight: 600, marginBottom: 12 }}>Save $1 more each week!</p>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 26, fontWeight: 900 }}>Week {CHALLENGE_WEEK}</span>
            <span style={{ fontSize: 16, fontWeight: 700, opacity: 0.8 }}>→ Save ${CHALLENGE_WEEK} this week</span>
          </div>
          <div style={{ marginTop: 12 }}>
            <ProgressBar
              pct={(CHALLENGE_SAVED / CHALLENGE_TOTAL) * 100}
              color="#ffffff"
              h={10}
              bg="rgba(255,255,255,0.25)"
            />
          </div>
          <p style={{ fontSize: 12, fontWeight: 600, opacity: 0.7, marginTop: 6 }}>
            ${CHALLENGE_SAVED} saved of ${CHALLENGE_TOTAL.toLocaleString()} total
          </p>
        </div>

        {/* Week grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 4 }}>
          {Array.from({ length: 52 }, (_, i) => {
            const week = i + 1;
            const done = week <= CHALLENGE_WEEK - 1;
            const curr = week === CHALLENGE_WEEK;
            return (
              <div key={week} title={`Week ${week}: $${week}`} style={{
                aspectRatio: "1",
                borderRadius: 4,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 8, fontWeight: 700,
                background: done ? "#3b82f6" : curr ? "#93c5fd" : (dark ? "#1e3a5f" : "#dbeafe"),
                color: done || curr ? "#fff" : th.textMuted,
              }}>
                {week}
              </div>
            );
          })}
        </div>
      </div>

      {/* Goal Modal */}
      <GoalModal
        open={modalOpen} onClose={closeModal}
        form={form} setForm={setForm}
        onSubmit={handleSubmit}
        dark={dark}
      />
    </div>
  );
}
