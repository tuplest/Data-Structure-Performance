import React, { useState } from 'react';
import './App.css';
import Sidebar from './components/sidebar/Sidebar';
import EditorView from './components/editor/EditorView';
import Result from './components/graphs/Result';

const NODE_SIZE = 60;
const MIN_DIST = NODE_SIZE;

const RADAR_ID = 0;
let nextNodeId = 1; // 1부터는 재머 노드

// RADAR 기본 파라미터
const defaultRadarParams = {
  frequencyHz: 9.5e9,
  transmitPowerW: 10000,
  antennaGaindB: 35,
  boltzmannConst: 1.38e-23,
  receiveTempK: 290,
  receiveBandwidthHz: 5e6,
  noiseCoeffdB: 3,
  systemLossdB: 5,
  targetRCSdBsm: 5,
  probFalseAlarm: 0.000001,
  rangeForSimM: 2000,
};

// SPJ 재머 기본 파라미터
const defaultJammerParams = {
  jammingPowerW: 30,
  jammingAntennaGaindB: 10,
  jammingBandwidthHz: 20e6,
  polarizationLoss: 0.5,
  jammerLossdB: 4,
  jsRequireddB: 6,
  rangeForSimM: 300,
};

// 노드들끼리 겹치면 서로 밀어내는 함수
const resolveCollisions = (movingId, candidatePos, prevNodes) => {
  const nodes = prevNodes.map((n) => ({ ...n }));
  const moving = nodes.find((n) => n.id === movingId);
  if (!moving) return prevNodes;

  moving.x = candidatePos.x;
  moving.y = candidatePos.y;

  let moved = true;
  let iter = 0;
  const maxIter = 10;

  while (moved && iter < maxIter) {
    moved = false;
    iter += 1;

    for (let i = 0; i < nodes.length; i += 1) {
      for (let j = i + 1; j < nodes.length; j += 1) {
        const a = nodes[i];
        const b = nodes[j];

        let dx = b.x - a.x;
        let dy = b.y - a.y;
        let dist = Math.hypot(dx, dy);

        if (dist === 0) {
          dx = 1;
          dy = 0;
          dist = 1;
        }

        if (dist < MIN_DIST) {
          const overlap = MIN_DIST - dist;
          const ux = dx / dist;
          const uy = dy / dist;

          a.x -= ux * (overlap / 2);
          a.y -= uy * (overlap / 2);
          b.x += ux * (overlap / 2);
          b.y += uy * (overlap / 2);

          moved = true;
        }
      }
    }
  }

  return nodes;
};

function App() {
  // 레이더 노드 1개는 항상 존재
  const [nodes, setNodes] = useState([
    {
      id: RADAR_ID,
      x: 350,
      y: 150,
      isRadar: true,
      radarParams: { ...defaultRadarParams },
    },
  ]);

  const [selectedNodeId, setSelectedNodeId] = useState(null);

  // 재머 노드 추가
  const handleAddNode = () => {
    setNodes((prev) => [
      ...prev,
      {
        id: nextNodeId++,
        x: 100,
        y: 100,
        isRadar: false,
        jammerParams: { ...defaultJammerParams },
      },
    ]);
  };

  // 노드(레이더/재머) 공통 업데이트
  const handleUpdateNode = (id, partial) => {
    setNodes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, ...partial } : n)),
    );
  };

  // 재머 노드 삭제 (레이더는 삭제 불가)
  const handleDeleteNode = (id) => {
    if (id === RADAR_ID) return;
    setNodes((prev) => prev.filter((n) => n.id !== id));
    setSelectedNodeId((prev) => (prev === id ? null : prev));
  };

  // 모든 노드(레이더 포함) 드래그 가능
  const handleNodeDrag = (id, pos) => {
    setNodes((prev) => resolveCollisions(id, pos, prev));
  };

  const radarNode = nodes.find((n) => n.isRadar);
  const selectedJammerNode = nodes.find(
    (n) => !n.isRadar && n.id === selectedNodeId,
  );

  return (
    <div className="App">
      <div style={{ display: 'flex' }}>
        <Sidebar
          width="20vw"
          nodes={nodes}
          selectedNodeId={selectedNodeId}
          onUpdateNode={handleUpdateNode}
          onDeleteNode={handleDeleteNode}
        />
        <div className="wrapper">
          <EditorView
            nodes={nodes}
            onNodeDrag={handleNodeDrag}
            onNodeClick={setSelectedNodeId}
            onAddNode={handleAddNode}
            radarId={RADAR_ID}
          />
          <Result radarNode={radarNode} jammerNode={selectedJammerNode} />
        </div>
      </div>
    </div>
  );
}

export default App;
