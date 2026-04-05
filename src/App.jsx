import { useState } from "react";

// Layout
import TopNav from "./components/layout/TopNav";
import TabNav from "./components/layout/TabNav";

// UI
import ToastContainer from "./components/ui/ToastContainer";

// Tabs
import Overview     from "./components/tabs/Overview";
import Transactions from "./components/tabs/Transactions";
import Insights     from "./components/tabs/Insights";
import MoneyMood    from "./components/tabs/MoneyMood";
import Goals        from "./components/tabs/Goals";

// Hooks
import { useToasts }       from "./hooks/useToasts";
import { useTransactions } from "./hooks/useTransactions";
import { useGoals }        from "./hooks/useGoals";
import { useMood }         from "./hooks/useMood";

export default function App() {
  const [tab,  setTab]  = useState("overview");
  const [role, setRole] = useState("admin");
  const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");

  const { toasts, show: showToast } = useToasts();
  const txHook    = useTransactions();
  const goalsHook = useGoals();
  const moodHook  = useMood();

  const isAdmin = role === "admin";

  const handleSetDark = (val) => {
    const next = typeof val === "function" ? val(dark) : val;
    setDark(next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  const renderTab = () => {
    switch (tab) {
      case "overview":     return <Overview     transactions={txHook.transactions} dark={dark} />;
      case "transactions": return <Transactions txHook={txHook} isAdmin={isAdmin} dark={dark} showToast={showToast} />;
      case "insights":     return <Insights     transactions={txHook.transactions} dark={dark} />;
      case "mood":         return <MoneyMood    currentMood={moodHook.currentMood} moodHistory={moodHook.moodHistory} onSelectMood={moodHook.selectMood} dark={dark} />;
      case "goals":        return <Goals        goalsHook={goalsHook} isAdmin={isAdmin} dark={dark} showToast={showToast} />;
      default:             return <Overview     transactions={txHook.transactions} dark={dark} />;
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: dark ? "#0f172a" : "#eff6ff",
      transition: "background 0.3s ease",
    }}>
      <TopNav dark={dark} setDark={handleSetDark} role={role} setRole={setRole} />
      <TabNav activeTab={tab} onSwitch={setTab} dark={dark} />

      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "24px 24px" }}>
        {renderTab()}
      </main>

      <ToastContainer toasts={toasts} />
    </div>
  );
}
