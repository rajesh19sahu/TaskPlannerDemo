import React, { createContext, useContext, useReducer, useEffect, useState } from 'react';
import { INITIAL_TASKS, INITIAL_USERS } from '../data/mockData';
import { ACTIONS } from './actions';

// ─── Initial State ────────────────────────────────────────────────────────────
const getInitialState = () => {
  try {
    const saved = localStorage.getItem('taskflow_state');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.tasks && parsed.users) return parsed;
    }
  } catch { /* fall through */ }
  return { tasks: INITIAL_TASKS, users: INITIAL_USERS, modal: null };
};

// ─── Reducer ──────────────────────────────────────────────────────────────────
function taskReducer(state, action) {
  switch (action.type) {
    case ACTIONS.ADD_TASK:
      return { ...state, tasks: [action.payload, ...state.tasks] };
    case ACTIONS.UPDATE_TASK:
      return { ...state, tasks: state.tasks.map((t) => t.id === action.payload.id ? { ...t, ...action.payload.updates } : t) };
    case ACTIONS.DELETE_TASK:
      return { ...state, tasks: state.tasks.filter((t) => t.id !== action.payload) };
    case ACTIONS.CHANGE_STATUS:
      return { ...state, tasks: state.tasks.map((t) => t.id === action.payload.taskId ? { ...t, status: action.payload.status } : t) };
    case ACTIONS.REASSIGN_TASK:
      return { ...state, tasks: state.tasks.map((t) => t.id === action.payload.taskId ? { ...t, assigneeId: action.payload.userId } : t) };
    case ACTIONS.ADD_USER:
      return { ...state, users: [...state.users, action.payload] };
    case ACTIONS.SET_MODAL:
      return { ...state, modal: action.payload };
    default:
      return state;
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────
const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  const [state, dispatch] = useReducer(taskReducer, undefined, getInitialState);

  // UI-only filter state — not persisted
  const [filters, setFilters] = useState({ memberIds: [], statuses: [] });

  // Persist tasks + users to localStorage
  useEffect(() => {
    const { modal, ...persistable } = state;
    try { localStorage.setItem('taskflow_state', JSON.stringify(persistable)); } catch { /* ignore */ }
  }, [state.tasks, state.users]);

  // ── Action Creators ──────────────────────────────────────────────────────────
  const addTask      = (task)           => dispatch({ type: ACTIONS.ADD_TASK,      payload: task });
  const updateTask   = (id, updates)    => dispatch({ type: ACTIONS.UPDATE_TASK,   payload: { id, updates } });
  const deleteTask   = (id)             => dispatch({ type: ACTIONS.DELETE_TASK,   payload: id });
  const changeStatus = (taskId, status) => dispatch({ type: ACTIONS.CHANGE_STATUS, payload: { taskId, status } });
  const reassignTask = (taskId, userId) => dispatch({ type: ACTIONS.REASSIGN_TASK, payload: { taskId, userId } });
  const addUser      = (user)           => dispatch({ type: ACTIONS.ADD_USER,      payload: user });
  const openModal    = (type)           => dispatch({ type: ACTIONS.SET_MODAL,     payload: type });
  const closeModal   = ()               => dispatch({ type: ACTIONS.SET_MODAL,     payload: null });

  // ── Filter Actions ───────────────────────────────────────────────────────────
  const toggleFilterMember = (memberId) =>
    setFilters(f => ({
      ...f,
      memberIds: f.memberIds.includes(memberId)
        ? f.memberIds.filter(id => id !== memberId)
        : [...f.memberIds, memberId],
    }));

  const toggleFilterStatus = (status) =>
    setFilters(f => ({
      ...f,
      statuses: f.statuses.includes(status)
        ? f.statuses.filter(s => s !== status)
        : [...f.statuses, status],
    }));

  const clearFilters = () => setFilters({ memberIds: [], statuses: [] });

  const hasActiveFilters   = filters.memberIds.length > 0 || filters.statuses.length > 0;
  const activeFilterCount  = filters.memberIds.length + filters.statuses.length;

  // ── Derived Helpers ──────────────────────────────────────────────────────────
  const getUserById = (id) => state.users.find((u) => u.id === id) || null;

  const getTasksByStatus = (status) =>
    state.tasks.filter((task) => {
      if (task.status !== status) return false;
      if (filters.memberIds.length > 0 && !filters.memberIds.includes(task.assigneeId)) return false;
      return true;
    });

  const getAllFilteredTasks = () =>
    state.tasks.filter((task) => {
      if (filters.memberIds.length > 0 && !filters.memberIds.includes(task.assigneeId)) return false;
      if (filters.statuses.length > 0 && !filters.statuses.includes(task.status))       return false;
      return true;
    });

  return (
    <TaskContext.Provider value={{
      tasks: state.tasks,
      users: state.users,
      modal: state.modal,
      filters,
      hasActiveFilters,
      activeFilterCount,
      addTask, updateTask, deleteTask, changeStatus, reassignTask, addUser,
      openModal, closeModal,
      toggleFilterMember, toggleFilterStatus, clearFilters,
      getUserById, getTasksByStatus, getAllFilteredTasks,
    }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTaskContext() {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTaskContext must be used within TaskProvider');
  return ctx;
}
