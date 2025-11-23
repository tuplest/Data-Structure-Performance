import React from 'react';
import styles from './Sidebar.module.css';

const Sidebar = ({
  width,
  nodes,
  selectedNodeId,
  onUpdateNode,
  onDeleteNode,
}) => {
  const selected = nodes.find((n) => n.id === selectedNodeId) || null;

  const updateRadarParam = (field, value) => {
    if (!selected || !selected.isRadar) return;
    const num = Number(value);
    const v = Number.isNaN(num) ? value : num;
    const next = {
      ...selected.radarParams,
      [field]: v,
    };
    onUpdateNode(selected.id, { radarParams: next });
  };

  const updateJammerParam = (field, value) => {
    if (!selected || selected.isRadar) return;
    const num = Number(value);
    const v = Number.isNaN(num) ? value : num;
    const next = {
      ...selected.jammerParams,
      [field]: v,
    };
    onUpdateNode(selected.id, { jammerParams: next });
  };

  return (
    <div className={styles.container} style={{ width }}>
      <h2 className={styles.title}>파라미터 편집</h2>

      {!selected && (
        <p className={styles.hint}>레이더 또는 재머 노드를 클릭하세요.</p>
      )}

      {selected && selected.isRadar && (
        <>
          <h3 className={styles.sectionTitle}>RADAR</h3>
          <div className={styles.section}>
            <div className={styles.field}>
              <label>Frequency (Hz)</label>
              <input
                type="number"
                value={selected.radarParams.frequencyHz}
                onChange={(e) =>
                  updateRadarParam('frequencyHz', e.target.value)
                }
              />
            </div>
            <div className={styles.field}>
              <label>Transmit Power (W)</label>
              <input
                type="number"
                value={selected.radarParams.transmitPowerW}
                onChange={(e) =>
                  updateRadarParam('transmitPowerW', e.target.value)
                }
              />
            </div>
            <div className={styles.field}>
              <label>Antenna Gain (dB)</label>
              <input
                type="number"
                value={selected.radarParams.antennaGaindB}
                onChange={(e) =>
                  updateRadarParam('antennaGaindB', e.target.value)
                }
              />
            </div>
            <div className={styles.field}>
              <label>Bpltzman Constant (J/K)</label>
              <input
                type="number"
                value={selected.radarParams.boltzmannConst}
                onChange={(e) =>
                  updateRadarParam('boltzmannConst', e.target.value)
                }
              />
            </div>
            <div className={styles.field}>
              <label>Receive Temperature (K)</label>
              <input
                type="number"
                value={selected.radarParams.receiveTempK}
                onChange={(e) =>
                  updateRadarParam('receiveTempK', e.target.value)
                }
              />
            </div>
            <div className={styles.field}>
              <label>Receive Bandwidth (Hz)</label>
              <input
                type="number"
                value={selected.radarParams.receiveBandwidthHz}
                onChange={(e) =>
                  updateRadarParam('receiveBandwidthHz', e.target.value)
                }
              />
            </div>
            <div className={styles.field}>
              <label>Noise Coefficient (dB)</label>
              <input
                type="number"
                value={selected.radarParams.noiseCoeffdB}
                onChange={(e) =>
                  updateRadarParam('noiseCoeffdB', e.target.value)
                }
              />
            </div>
            <div className={styles.field}>
              <label>System Loss (dB)</label>
              <input
                type="number"
                value={selected.radarParams.systemLossdB}
                onChange={(e) =>
                  updateRadarParam('systemLossdB', e.target.value)
                }
              />
            </div>
            <div className={styles.field}>
              <label>Target RCS (dBsm)</label>
              <input
                type="number"
                value={selected.radarParams.targetRCSdBsm}
                onChange={(e) =>
                  updateRadarParam('targetRCSdBsm', e.target.value)
                }
              />
            </div>
            <div className={styles.field}>
              <label>Probability of False Alarm</label>
              <input
                type="number"
                value={selected.radarParams.probFalseAlarm}
                onChange={(e) =>
                  updateRadarParam('probFalseAlarm', e.target.value)
                }
              />
            </div>
            <div className={styles.field}>
              <label>Range for Simulation (m)</label>
              <input
                type="number"
                value={selected.radarParams.rangeForSimM}
                onChange={(e) =>
                  updateRadarParam('rangeForSimM', e.target.value)
                }
              />
            </div>
          </div>
          <p className={styles.hint}>레이더 노드는 삭제할 수 없습니다.</p>
        </>
      )}

      {selected && !selected.isRadar && (
        <>
          <h3 className={styles.sectionTitle}>SELF PROTECTION JAMMER</h3>
          <div className={styles.section}>
            <div className={styles.field}>
              <label>Jamming Power (W)</label>
              <input
                type="number"
                value={selected.jammerParams.jammingPowerW}
                onChange={(e) =>
                  updateJammerParam('jammingPowerW', e.target.value)
                }
              />
            </div>
            <div className={styles.field}>
              <label>Jamming Antenna Gain (dB)</label>
              <input
                type="number"
                value={selected.jammerParams.jammingAntennaGaindB}
                onChange={(e) =>
                  updateJammerParam('jammingAntennaGaindB', e.target.value)
                }
              />
            </div>
            <div className={styles.field}>
              <label>Jamming Bandwidth (Hz)</label>
              <input
                type="number"
                value={selected.jammerParams.jammingBandwidthHz}
                onChange={(e) =>
                  updateJammerParam('jammingBandwidthHz', e.target.value)
                }
              />
            </div>
            <div className={styles.field}>
              <label>Polarization Loss</label>
              <input
                type="number"
                value={selected.jammerParams.polarizationLoss}
                onChange={(e) =>
                  updateJammerParam('polarizationLoss', e.target.value)
                }
              />
            </div>
            <div className={styles.field}>
              <label>Jammer Loss (dB)</label>
              <input
                type="number"
                value={selected.jammerParams.jammerLossdB}
                onChange={(e) =>
                  updateJammerParam('jammerLossdB', e.target.value)
                }
              />
            </div>
            <div className={styles.field}>
              <label>J/S Required (dB)</label>
              <input
                type="number"
                value={selected.jammerParams.jsRequireddB}
                onChange={(e) =>
                  updateJammerParam('jsRequireddB', e.target.value)
                }
              />
            </div>
            <div className={styles.field}>
              <label>Range for Simulation (m)</label>
              <input
                type="number"
                value={selected.jammerParams.rangeForSimM}
                onChange={(e) =>
                  updateJammerParam('rangeForSimM', e.target.value)
                }
              />
            </div>
          </div>

          <button
            type="button"
            className={styles.deleteButton}
            onClick={() => onDeleteNode(selected.id)}
          >
            노드 삭제
          </button>
        </>
      )}
    </div>
  );
};

export default Sidebar;
