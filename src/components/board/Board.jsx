import React from 'react';
import { motion } from 'framer-motion';
import Column from './Column';
import { STATUSES } from '../../data/mockData';
import { useTaskContext } from '../../context/TaskContext';

const COLUMN_ORDER = [STATUSES.TODO, STATUSES.IN_PROGRESS, STATUSES.REVIEW, STATUSES.DONE];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

export default function Board() {
  const { tasks } = useTaskContext();

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        padding: '24px',
        gap: '0',
      }}
    >
      {/* Board Stats Bar */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.4 }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '20px',
          flexWrap: 'wrap',
        }}
      >
        <span style={{ fontSize: '0.8rem', color: '#475569', fontWeight: 500 }}>
          {tasks.length} total tasks
        </span>
        {COLUMN_ORDER.map((status) => {
          const count = tasks.filter((t) => t.status === status).length;
          return (
            <React.Fragment key={status}>
              <span style={{ color: '#1e293b', fontSize: '0.75rem' }}>·</span>
              <span style={{ fontSize: '0.78rem', color: '#64748b' }}>
                <span style={{ fontWeight: 600, color: '#94a3b8' }}>{count}</span> {status}
              </span>
            </React.Fragment>
          );
        })}
      </motion.div>

      {/* Columns */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{
          display: 'flex',
          gap: '16px',
          overflowX: 'auto',
          overflowY: 'hidden',
          flex: 1,
          paddingBottom: '12px',
          alignItems: 'stretch',
        }}
      >
        {COLUMN_ORDER.map((status, index) => (
          <Column key={status} status={status} index={index} />
        ))}
      </motion.div>
    </div>
  );
}
