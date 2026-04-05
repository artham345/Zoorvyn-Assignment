import { useState } from "react";
import { DUMMY_TRANSACTIONS } from "../data/constants";
import { applyFilters, todayStr } from "../utils/helpers";

const EMPTY_FORM = {
  desc: "", amount: "", type: "expense",
  category: "Food", date: todayStr(),
};

export function useTransactions() {
  const [transactions, setTransactions] = useState(DUMMY_TRANSACTIONS);
  const [nextId,       setNextId]       = useState(DUMMY_TRANSACTIONS.length + 1);

  // filters
  const [search,   setSearch]   = useState("");
  const [category, setCategory] = useState("all");
  const [type,     setType]     = useState("all");
  const [sort,     setSort]     = useState("date-desc");

  // modal / edit state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form,      setForm]      = useState(EMPTY_FORM);

  // delete confirm
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  // ── Filtered list ──
  const filtered = applyFilters(transactions, { search, category, type, sort });

  // ── CRUD ──
  const openAdd = () => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, date: todayStr() });
    setModalOpen(true);
  };

  const openEdit = (id) => {
    const tx = transactions.find(t => t.id === id);
    if (!tx) return;
    setEditingId(id);
    setForm({ desc: tx.desc, amount: tx.amount, type: tx.type, category: tx.category, date: tx.date });
    setModalOpen(true);
  };

  const closeModal = () => { setModalOpen(false); setEditingId(null); };

  const submitForm = () => {
    const data = { ...form, amount: parseFloat(form.amount) };
    if (editingId !== null) {
      setTransactions(p => p.map(t => t.id === editingId ? { ...t, ...data } : t));
    } else {
      setTransactions(p => [...p, { id: nextId, ...data }]);
      setNextId(n => n + 1);
    }
    closeModal();
  };

  const deleteTransaction = (id) => {
    setTransactions(p => p.filter(t => t.id !== id));
    setDeleteConfirmId(null);
  };

  return {
    transactions, filtered,
    search, setSearch, category, setCategory, type, setType, sort, setSort,
    modalOpen, openAdd, openEdit, closeModal, form, setForm, editingId, submitForm,
    deleteConfirmId, setDeleteConfirmId, deleteTransaction,
  };
}
