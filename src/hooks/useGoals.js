import { useState } from "react";
import { DUMMY_GOALS } from "../data/constants";

const EMPTY_GOAL = { name: "", target: "", saved: "0", emoji: "🎯" };

export function useGoals() {
  const [goals,     setGoals]     = useState(DUMMY_GOALS);
  const [nextId,    setNextId]    = useState(DUMMY_GOALS.length + 1);
  const [modalOpen, setModalOpen] = useState(false);
  const [form,      setForm]      = useState(EMPTY_GOAL);

  const openModal  = () => { setForm(EMPTY_GOAL); setModalOpen(true); };
  const closeModal = () => setModalOpen(false);

  const submitGoal = () => {
    setGoals(p => [...p, {
      id:     nextId,
      name:   form.name,
      emoji:  form.emoji,
      target: parseFloat(form.target),
      saved:  parseFloat(form.saved) || 0,
    }]);
    setNextId(n => n + 1);
    closeModal();
  };

  const addFunds = (id) => {
    setGoals(p => p.map(g =>
      g.id === id ? { ...g, saved: Math.min(g.target, g.saved + Math.round(g.target * 0.05)) } : g
    ));
  };

  return { goals, modalOpen, openModal, closeModal, form, setForm, submitGoal, addFunds };
}
