// ── Category meta ────────────────────────────────────────────────────────────
export const CATEGORY_EMOJIS = {
  Food:          "🍕",
  Transport:     "🚗",
  Shopping:      "🛍️",
  Entertainment: "🎮",
  Bills:         "📄",
  Salary:        "💼",
  Freelance:     "🎨",
};

export const CATEGORY_COLORS = {
  Food:          "#f97316",
  Transport:     "#3b82f6",
  Shopping:      "#a855f7",
  Entertainment: "#ec4899",
  Bills:         "#6b7280",
  Salary:        "#10b981",
  Freelance:     "#06b6d4",
};

export const CATEGORIES = Object.keys(CATEGORY_EMOJIS);

// ── Tabs ─────────────────────────────────────────────────────────────────────
export const TABS = [
  { id: "overview",     label: "📊 Overview"     },
  { id: "transactions", label: "💳 Transactions"  },
  { id: "insights",     label: "💡 Insights"      },
  { id: "mood",         label: "😊 Money Mood"    },
  { id: "goals",        label: "🎯 Goals"         },
];

// ── Mood ──────────────────────────────────────────────────────────────────────
export const MOOD_EMOJIS = {
  amazing:  "🤩",
  good:     "😊",
  okay:     "😐",
  worried:  "😟",
  stressed: "😰",
};

export const MOOD_MESSAGES = {
  amazing:  "You're feeling fantastic about your finances! 🎉 Keep up the great work!",
  good:     "You're in a good place financially. 😊 Small wins add up!",
  okay:     "Things are steady. Consider reviewing your budget for optimizations. 📋",
  worried:  "Take a deep breath. Let's look at where you can cut back. 💪",
  stressed: "It's okay to feel this way. Focus on one expense to reduce today. 🧘",
};

export const MOOD_COLORS = {
  amazing:  { bg: "#d1fae5", text: "#065f46" },
  good:     { bg: "#dbeafe", text: "#1e40af" },
  okay:     { bg: "#fef3c7", text: "#92400e" },
  worried:  { bg: "#ffedd5", text: "#9a3412" },
  stressed: { bg: "#fee2e2", text: "#991b1b" },
};

// ── Goal emojis ───────────────────────────────────────────────────────────────
export const GOAL_EMOJIS = ["🏖️","💻","🚗","🏠","✈️","🎓","💍","📱"];

// ── Dummy Transactions ───────────────────────────────────────────────────────
export const DUMMY_TRANSACTIONS = [
  { id:  1, desc: "Monthly Salary",    amount: 5000, type: "income",  category: "Salary",        date: "2025-01-15" },
  { id:  2, desc: "Freelance Project", amount: 1200, type: "income",  category: "Freelance",     date: "2025-01-18" },
  { id:  3, desc: "Grocery Shopping",  amount:  156, type: "expense", category: "Food",          date: "2025-01-20" },
  { id:  4, desc: "Uber Rides",        amount:   45, type: "expense", category: "Transport",     date: "2025-01-21" },
  { id:  5, desc: "Netflix & Spotify", amount:   25, type: "expense", category: "Entertainment", date: "2025-01-22" },
  { id:  6, desc: "New Sneakers",      amount:  189, type: "expense", category: "Shopping",      date: "2025-01-23" },
  { id:  7, desc: "Electric Bill",     amount:   92, type: "expense", category: "Bills",         date: "2025-01-24" },
  { id:  8, desc: "Restaurant Dinner", amount:   67, type: "expense", category: "Food",          date: "2025-01-25" },
  { id:  9, desc: "Freelance Design",  amount:  800, type: "income",  category: "Freelance",     date: "2025-01-26" },
  { id: 10, desc: "Groceries",         amount:   98, type: "expense", category: "Food",          date: "2025-01-27" },
  { id: 11, desc: "Gas Station",       amount:   55, type: "expense", category: "Transport",     date: "2025-01-28" },
  { id: 12, desc: "Steam Games",       amount:   42, type: "expense", category: "Entertainment", date: "2025-01-28" },
  { id: 13, desc: "Coffee & Snacks",   amount:   18, type: "expense", category: "Food",          date: "2025-01-29" },
  { id: 14, desc: "Phone Bill",        amount:   65, type: "expense", category: "Bills",         date: "2025-01-30" },
  { id: 15, desc: "Monthly Salary",    amount: 5000, type: "income",  category: "Salary",        date: "2025-02-15" },
  { id: 16, desc: "Amazon Purchase",   amount:  234, type: "expense", category: "Shopping",      date: "2025-02-16" },
];

// ── Dummy Goals ───────────────────────────────────────────────────────────────
export const DUMMY_GOALS = [
  { id: 1, name: "Vacation Fund",   emoji: "🏖️", target: 3000,  saved: 1850 },
  { id: 2, name: "New Laptop",      emoji: "💻", target: 2000,  saved:  800 },
  { id: 3, name: "Emergency Fund",  emoji: "🛡️", target: 10000, saved: 6500 },
];

// ── Dummy mood history ────────────────────────────────────────────────────────
export const DEFAULT_MOOD_HISTORY = [
  { day: "Mon", mood: "good",    emoji: "😊" },
  { day: "Tue", mood: "amazing", emoji: "🤩" },
  { day: "Wed", mood: "okay",    emoji: "😐" },
  { day: "Thu", mood: "good",    emoji: "😊" },
  { day: "Fri", mood: "worried", emoji: "😟" },
  { day: "Sat", mood: "amazing", emoji: "🤩" },
  { day: "Sun", mood: null,      emoji: "❓" },
];

// ── Achievements ─────────────────────────────────────────────────────────────
export const ACHIEVEMENTS = [
  { emoji: "🏅", name: "First Save",    desc: "Made your first savings deposit",  unlocked: true  },
  { emoji: "🔥", name: "7-Day Streak",  desc: "Logged in 7 days in a row",        unlocked: true  },
  { emoji: "💎", name: "Big Saver",     desc: "Saved over $1,000 in a month",     unlocked: true  },
  { emoji: "📊", name: "Budget Boss",   desc: "Stayed under budget 3 months",     unlocked: true  },
  { emoji: "🎯", name: "Goal Getter",   desc: "Completed a savings goal",         unlocked: false },
  { emoji: "🌟", name: "Diversified",   desc: "3+ income sources",               unlocked: false },
];

// ── Static insights data ──────────────────────────────────────────────────────
export const MONTHLY_CHART_DATA = [
  { name: "Oct", income: 4800, expense: 3200 },
  { name: "Nov", income: 5200, expense: 3800 },
  { name: "Dec", income: 6000, expense: 4100 },
  { name: "Jan", income: 7000, expense: 3900 },
];

export const SMART_TIPS = [
  { emoji: "🍕", text: "Food is your #1 expense. Try meal prepping to save ~$200/month!" },
  { emoji: "📈", text: "Your income grew 12% last quarter. Consider investing the surplus." },
  { emoji: "🎮", text: "Entertainment spending spiked this month. Set a $50 cap?" },
  { emoji: "🏆", text: "You're saving 38% of income — that's above the recommended 20%!" },
];

export const INCOME_SOURCES = [
  { name: "Salary",   emoji: "💼", amount: 5000, pct: 71 },
  { name: "Freelance",emoji: "🎨", amount: 2000, pct: 29 },
];

// ── Line chart static data ────────────────────────────────────────────────────
export const LINE_CHART_MONTHS = ["Aug","Sep","Oct","Nov","Dec","Jan"];
export const LINE_CHART_VALUES = [18200, 19800, 17500, 21300, 22100, 24580];
