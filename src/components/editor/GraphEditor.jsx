import { useCallback } from "react";
import ReactFlow from "reactflow";
import "reactflow/dist/style.css";

import styles from "./GraphEditor.module.css";
import useGraphStore from "../store/useGraphStore";

export default function GraphEditor() {
  const { nodes, edges, setNodes, setEdges, selectNode, deleteNode } = useGraphStore();

  const onNodeClick = useCallback((_, node) => {
    selectNode(node.id);
  }, [selectNode]);

  const onNodeDoubleClick = useCallback((_, node) => {
    deleteNode(node.id);
  }, [deleteNode]);

  return (
    <div className={styles.wrapper}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={setNodes}
        onEdgesChange={setEdges}
        onNodeClick={onNodeClick}
        onNodeDoubleClick={onNodeDoubleClick}
        fitView
      />
    </div>
  );
}
