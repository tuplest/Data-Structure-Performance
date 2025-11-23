import React from 'react';
import styles from './Edge.module.css';

const Edge = ({ from, to, weight }) => {
  if (!from || !to) return null;

  const x1 = from.x + 30;
  const y1 = from.y + 30;
  const x2 = to.x + 30;
  const y2 = to.y + 30;

  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2;

  return (
    <svg className={styles.edgeSvg}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      {weight !== undefined && weight !== null && (
        <text x={midX} y={midY} className={styles.weight}>
          {typeof weight === 'number' ? weight.toFixed(1) : weight}
        </text>
      )}
    </svg>
  );
};

export default Edge;
