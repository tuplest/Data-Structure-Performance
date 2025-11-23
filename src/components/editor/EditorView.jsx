import React from 'react';
import styles from './EditorView.module.css';
import Node from './Node';
import Edge from './Edge';

const EditorView = ({ nodes, onNodeDrag, onNodeClick, onAddNode, radarId }) => {
  const radar = nodes.find((n) => n.id === radarId);
  const jammerNodes = nodes.filter((n) => !n.isRadar);

  return (
    <div className={styles.container}>
      <button
        type="button"
        className={styles.addButton}
        onClick={onAddNode}
      >
        노드 추가
      </button>

      {radar &&
        jammerNodes.map((node) => {
          const range = node.jammerParams?.rangeForSimM;
          return (
            <Edge
              key={node.id}
              from={radar}
              to={node}
              weight={range}
            />
          );
        })}

      {nodes.map((node) => (
        <Node
          key={node.id}
          id={node.id}
          position={{ x: node.x, y: node.y }}
          onDrag={onNodeDrag}
          onClick={onNodeClick}
          isRadar={node.isRadar}
        >
          {node.isRadar ? 'RADAR' : `SPJ ${node.id}`}
        </Node>
      ))}
    </div>
  );
};

export default EditorView;
