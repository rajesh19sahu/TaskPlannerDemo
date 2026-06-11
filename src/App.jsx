import React from 'react';
import { TaskProvider } from './context/TaskContext';
import { ThemeProvider } from './context/ThemeContext';
import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';
import Board from './components/board/Board';
import CreateTaskModal from './components/modals/CreateTaskModal';
import CreateUserModal from './components/modals/CreateUserModal';

function AppShell() {
  return (
    <div style={{ display: 'flex', width: '100vw', height: '100vh', overflow: 'hidden', background: 'var(--bg-base)', position: 'relative' }}>

      {/* Ambient glow orbs */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', top: '-20%', left: '15%',
          width: '45vw', height: '45vw', borderRadius: '50%',
          background: `radial-gradient(circle, var(--orb1) 0%, transparent 70%)`,
          filter: 'blur(40px)',
        }} />
        <div style={{
          position: 'absolute', bottom: '-15%', right: '10%',
          width: '35vw', height: '35vw', borderRadius: '50%',
          background: `radial-gradient(circle, var(--orb2) 0%, transparent 70%)`,
          filter: 'blur(40px)',
        }} />
        <div style={{
          position: 'absolute', top: '40%', right: '25%',
          width: '25vw', height: '25vw', borderRadius: '50%',
          background: `radial-gradient(circle, var(--orb3) 0%, transparent 70%)`,
          filter: 'blur(30px)',
        }} />
        {/* Grid overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `linear-gradient(var(--grid-color) 1px, transparent 1px), linear-gradient(90deg, var(--grid-color) 1px, transparent 1px)`,
          backgroundSize: '44px 44px',
        }} />
      </div>

      {/* Main layout */}
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', width: '100%', height: '100%' }}>
        <Sidebar />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
          <Topbar />
          <Board />
        </div>
      </div>

      {/* Modals */}
      <CreateTaskModal />
      <CreateUserModal />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <TaskProvider>
        <AppShell />
      </TaskProvider>
    </ThemeProvider>
  );
}
