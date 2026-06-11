import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { INITIAL_TASKS, INITIAL_USERS } from '../data/mockData';

// ─── Action Types ────────────────────────────────────────────────────────────
export const ACTIONS = {
  ADD_TASK: 'ADD_TASK',
  UPDATE_TASK: 'UPDATE_TASK',
  DELETE_TASK: 'DELETE_TASK',
  CHANGE_STATUS: 'CHANGE_STATUS',
  REASSIGN_TASK: 'REASSIGN_TASK',
  ADD_USER: 'ADD_USER',
  SET_MODAL: 'SET_MODAL',
};

// ─── Initial State ───────────────────────────────────────────────────────────
const getInitialState = () => {
  try {
    const saved = localStorage.getItem('taskflow_state');
    if (saved) {
      const parsed = JSON.parse(saved);
      // Guard against corrupted data
      if (parsed.tasks && parsed.users) return parsed;
    }
  } catch {
    // Fall through to defaults
  }
  return {
    tasks: INITIAL_TASKS,
    users: INITIAL_USERS,
    modal: null, // 'create_task' | 'create_user' | null
  };
};

// ─── Reducer ─────────────────────────────────────────────────────────────────
function taskReducer(state, action) {
  switch (action.type) {
    case ACTIONS.ADD_TASK:
      return { ...state, tasks: [action.payload, ...state.tasks] };

    case ACTIONS.UPDATE_TASK:
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id ? { ...t, ...action.payload.updates } : t
        ),
      };

    case ACTIONS.DELETE_TASK:
      return { ...state, tasks: state.tasks.filter((t) => t.id !== action.payload) };

    case ACTIONS.CHANGE_STATUS:
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.taskId ? { ...t, status: action.payload.status } : t
        ),
      };

    case ACTIONS.REASSIGN_TASK:
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.taskId ? { ...t, assigneeId: action.payload.userId } : t
        ),
      };

    case ACTIONS.ADD_USER:
      return { ...state, users: [...state.users, action.payload] };

    case ACTIONS.SET_MODAL:
      return { ...state, modal: action.payload };

    default:
      return state;
  }
}

// ─── Context ─────────────────────────────────────────────────────────────────
const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  const [state, dispatch] = useReducer(taskReducer, undefined, getInitialState);

  // Persist to localStorage on every state change (excluding modal)
  useEffect(() => {
    const { modal, ...persistable } = state;
    try {
      localStorage.setItem('taskflow_state', JSON.stringify(persistable));
    } catch (e) {
      console.warn('localStorage write failed:', e);
    }
  }, [state.tasks, state.users]);

  // ── Convenience Action Creators ──────────────────────────────────────────
  const addTask = (task) => dispatch({ type: ACTIONS.ADD_TASK, payload: task });

  const updateTask = (id, updates) =>
    dispatch({ type: ACTIONS.UPDATE_TASK, payload: { id, updates } });

  const deleteTask = (id) => dispatch({ type: ACTIONS.DELETE_TASK, payload: id });

  const changeStatus = (taskId, status) =>
    dispatch({ type: ACTIONS.CHANGE_STATUS, payload: { taskId, status } });

  const reassignTask = (taskId, userId) =>
    dispatch({ type: ACTIONS.REASSIGN_TASK, payload: { taskId, userId } });

  const addUser = (user) => dispatch({ type: ACTIONS.ADD_USER, payload: user });

  const openModal = (type) => dispatch({ type: ACTIONS.SET_MODAL, payload: type });
  const closeModal = () => dispatch({ type: ACTIONS.SET_MODAL, payload: null });

  const getUserById = (id) => state.users.find((u) => u.id === id) || null;

  const getTasksByStatus = (status) => state.tasks.filter((t) => t.status === status);

  return (
    <TaskContext.Provider
      value={{
        tasks: state.tasks,
        users: state.users,
        modal: state.modal,
        addTask,
        updateTask,
        deleteTask,
        changeStatus,
        reassignTask,
        addUser,
        openModal,
        closeModal,
        getUserById,
        getTasksByStatus,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTaskContext() {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTaskContext must be used within TaskProvider');
  return ctx;
}
