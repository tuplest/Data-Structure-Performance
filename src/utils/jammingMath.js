const dbToLin = (db) => 10 ** (db / 10);
const linToDb = (lin) => 10 * Math.log10(lin);

// Burn-through Range용 수신 전력 곡선 (Target vs Jammer)
export function computeBurnThroughData(radar, jammer, numPoints = 200) {
  if (!radar || !jammer) return [];

  const c = 3e8;
  const f = radar.radarParams.frequencyHz;
  const lambda = c / f;

  const Pt = radar.radarParams.transmitPowerW;
  const Gt = dbToLin(radar.radarParams.antennaGaindB);
  const sigma = 10 ** (radar.radarParams.targetRCSdBsm / 10);

  const Lsys = dbToLin(radar.radarParams.systemLossdB);

  const Pj = jammer.jammerParams.jammingPowerW;
  const Gj = dbToLin(jammer.jammerParams.jammingAntennaGaindB);
  const Ljam = dbToLin(
    jammer.jammerParams.jammerLossdB + jammer.jammerParams.polarizationLoss,
  );

  const maxRange =
    jammer.jammerParams.rangeForSimM || radar.radarParams.rangeForSimM || 1000;
  const step = maxRange / numPoints;

  const data = [];

  for (let i = 1; i <= numPoints; i += 1) {
    const R = i * step;

    // 아주 단순화한 레이더/재머 전력 모델 (상대적인 추세만 보려는 용도)
    const Slin =
      (Pt * Gt * Gt * lambda * lambda * sigma) /
      (Lsys * (4 * Math.PI) ** 3 * R ** 4);
    const Jlin =
      (Pj * Gj * Gt * lambda * lambda) /
      (Ljam * (4 * Math.PI) ** 2 * R ** 2);

    const S_dB = linToDb(Slin);
    const J_dB = linToDb(Jlin);

    data.push({
      range: R,
      target: S_dB,
      jammer: J_dB,
    });
  }

  return data;
}

// SNR(dB)를 탐지 확률(0~1)로 매핑하는 간단한 로지스틱 함수
function snrToProb(snrDb) {
  const k = 0.25; // 기울기
  const threshold = 10; // ~10dB 근처에서 0.5
  const p = 1 / (1 + Math.exp(-k * (snrDb - threshold)));
  // 0~1 범위 클램프
  return Math.min(1, Math.max(0, p));
}

// 레이더 탐지 확률 곡선 (재밍 없음 vs 재밍 있음)
export function computeDetectionData(radar, jammer, numPoints = 200) {
  if (!radar || !jammer) return [];

  const burnData = computeBurnThroughData(radar, jammer, numPoints);
  const jsReq = jammer.jammerParams.jsRequireddB;

  // 그냥 상수 잡음 레벨 (상대적 형태만 중요)
  const noiseFloorDb = -100;

  return burnData.map((pt) => {
    const snrNoJam = pt.target - noiseFloorDb;

    // 재밍 있을 때는 J가 JSRequired보다 얼마나 큰지/작은지에 따라 SNR 깎기
    const excessJamming = pt.jammer - jsReq; // dB
    const snrWithJam = snrNoJam - Math.max(0, excessJamming);

    return {
      range: pt.range,
      noJam: snrToProb(snrNoJam),
      withJam: snrToProb(snrWithJam),
    };
  });
}
