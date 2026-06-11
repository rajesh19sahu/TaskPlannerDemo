import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  closestCenter,
} from '@dnd-kit/core';
import Column from './Column';
import TaskCard from './TaskCard';
import { STATUSES } from '../../data/mockData';
import { useTaskContext } from '../../context/TaskContext';

const ALL_COLUMNS = [STATUSES.TODO, STATUSES.IN_PROGRESS, STATUSES.REVIEW, STATUSES.DONE];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

export default function Board() {
  const { tasks, filters, changeStatus, getAllFilteredTasks } = useTaskContext();
  const [activeTask, setActiveTask] = useState(null);

  // When status filter is active, show only selected status columns; otherwise show all
  const visibleColumns = filters.statuses.length > 0
    ? ALL_COLUMNS.filter(s => filters.statuses.includes(s))
    : ALL_COLUMNS;

  // DnD sensors — 5px threshold prevents accidental drag on click
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor,   { activationConstraint: { delay: 150, tolerance: 5 } })
  );

  const handleDragStart = ({ active }) => {
    const task = tasks.find(t => t.id === active.id);
    if (task) setActiveTask(task);
  };

  const handleDragEnd = ({ active, over }) => {
    setActiveTask(null);
    if (!over) return;
    const targetStatus = over.id; // column droppable id = status string
    const task = tasks.find(t => t.id === active.id);
    if (task && task.status !== targetStatus && ALL_COLUMNS.includes(targetStatus)) {
      changeStatus(task.id, targetStatus);
    }
  };

  const handleDragCancel = () => setActiveTask(null);

  const filteredTasks = getAllFilteredTasks();
  const hasActiveFilters = filters.memberIds.length > 0 || filters.statuses.length > 0;

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: '20px 24px 0' }}>

      {/* Stats Bar */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.3 }}
        style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '18px', flexWrap: 'wrap' }}
      >
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>
          {hasActiveFilters
            ? <><span style={{ color: 'var(--accent-text)', fontWeight: 700 }}>{filteredTasks.length}</span> of {tasks.length} tasks</>
            : <><span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>{tasks.length}</span> total tasks</>
          }
        </span>
        {ALL_COLUMNS.map((status) => {
          const count = tasks.filter(t => t.status === status).length;
          return (
            <React.Fragment key={status}>
              <span style={{ color: 'var(--border-card)', fontSize: '0.75rem' }}>·</span>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>{count}</span> {status}
              </span>
            </React.Fragment>
          );
        })}
      </motion.div>

      {/* Kanban Board with DnD */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{
            display: 'flex', gap: '16px',
            overflowX: 'auto', overflowY: 'hidden',
            flex: 1, paddingBottom: '20px',
            alignItems: 'stretch',
          }}
        >
          <AnimatePresence mode="popLayout">
            {visibleColumns.map((status) => (
              <motion.div
                key={status}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.22 }}
                style={{ display: 'flex', flexShrink: 0 }}
              >
                <Column status={status} isDraggingOver={activeTask?.status !== status} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Floating drag ghost */}
        <DragOverlay dropAnimation={{ duration: 180, easing: 'cubic-bezier(0.18,0.67,0.6,1.22)' }}>
          {activeTask
            ? <div style={{ transform: 'rotate(2.5deg)', opacity: 0.92, pointerEvents: 'none', width: 300 }}>
                <TaskCard task={activeTask} isOverlay />
              </div>
            : null
          }
        </DragOverlay>
      </DndContext>
    </div>
  );
}
