import React, { useState, useRef, useEffect, useCallback } from 'react';
import styles from './Node.module.css';

const Node = ({ id, position, onDrag, onClick, children, isRadar = false }) => {
  const nodeRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const offsetRef = useRef({ x: 0, y: 0 });
  const boundsRef = useRef({
    containerLeft: 0,
    containerTop: 0,
    containerWidth: 0,
    containerHeight: 0,
    nodeWidth: 0,
    nodeHeight: 0,
  });

  const handleMouseDown = (e) => {
    e.preventDefault();

    if (onClick) onClick(id);
    if (!nodeRef.current) return;

    const nodeRect = nodeRef.current.getBoundingClientRect();
    const container = nodeRef.current.offsetParent;
    const containerRect = container.getBoundingClientRect();

    offsetRef.current = {
      x: e.clientX - nodeRect.left,
      y: e.clientY - nodeRect.top,
    };

    boundsRef.current = {
      containerLeft: containerRect.left,
      containerTop: containerRect.top,
      containerWidth: containerRect.width,
      containerHeight: containerRect.height,
      nodeWidth: nodeRect.width,
      nodeHeight: nodeRect.height,
    };

    setIsDragging(true);
  };

  const handleMouseMove = useCallback(
    (e) => {
      const {
        containerLeft,
        containerTop,
        containerWidth,
        containerHeight,
        nodeWidth,
        nodeHeight,
      } = boundsRef.current;

      let x = e.clientX - offsetRef.current.x - containerLeft;
      let y = e.clientY - offsetRef.current.y - containerTop;

      const maxX = containerWidth - nodeWidth;
      const maxY = containerHeight - nodeHeight;

      if (x < 0) x = 0;
      if (y < 0) y = 0;
      if (x > maxX) x = maxX;
      if (y > maxY) y = maxY;

      onDrag(id, { x, y });
    },
    [id, onDrag],
  );

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    } else {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp]);

  return (
    <span
      ref={nodeRef}
      className={`${styles.node} ${
        isDragging ? styles.dragging : ''
      } ${isRadar ? styles.radar : ''}`}
      onMouseDown={handleMouseDown}
      style={{
        left: position.x,
        top: position.y,
      }}
    >
      {children ?? id}
    </span>
  );
};

export default Node;
