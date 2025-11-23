import React, { useMemo } from 'react';
import styles from './Result.module.css';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import {
  computeBurnThroughData,
  computeDetectionData,
} from '../../utils/jammingMath';

const Result = ({ radarNode, jammerNode }) => {
  const burnData = useMemo(
    () => computeBurnThroughData(radarNode, jammerNode),
    [radarNode, jammerNode],
  );

  const detectionData = useMemo(
    () => computeDetectionData(radarNode, jammerNode),
    [radarNode, jammerNode],
  );

  const hasSelection = !!(radarNode && jammerNode);

  return (
    <div className={styles.container}>
      {!hasSelection && (
        <div className={styles.placeholder}>
          재머 노드를 하나 선택하면<br />
          아래에 Burn-Through Range 그래프와<br />
          Radar Detection Probability 그래프가 표시됩니다.
        </div>
      )}

      {hasSelection && (
        <div className={styles.chartsRow}>
          <div className={styles.chartWrapper}>
            <div className={styles.chartTitle}>RADAR RECEIVING POWER</div>
            <div className={styles.chartSubtitle}>Burn-Through Range</div>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={burnData} margin={{ top: 10, right: 20, bottom: 10, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="range"
                  label={{ value: 'Range from radar to jammer (m)', position: 'insideBottom', offset: -5 }}
                />
                <YAxis
                  label={{
                    value: 'Power at radar receiver (dB)',
                    angle: -90,
                    position: 'insideLeft',
                  }}
                />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="target"
                  name="Target"
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="jammer"
                  name="Jammer"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Radar Detection Probability */}
          <div className={styles.chartWrapper}>
            <div className={styles.chartTitle}>RADAR DETECTION PROBABILITY</div>
            <div className={styles.chartSubtitle}>
              Radar detection probability with/without Jammer
            </div>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={detectionData}
                margin={{ top: 10, right: 20, bottom: 10, left: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="range"
                  label={{
                    value: 'Range from radar to jammer (m)',
                    position: 'insideBottom',
                    offset: -5,
                  }}
                />
                <YAxis
                  domain={[0, 1]}
                  tickFormatter={(v) => v.toFixed(1)}
                  label={{
                    value: 'Radar detection probability',
                    angle: -90,
                    position: 'insideLeft',
                  }}
                />
                <Tooltip
                  formatter={(value) => value.toFixed(3)}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="noJam"
                  name="No Jammer"
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="withJam"
                  name="With Jammer"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
};

export default Result;
