# Grip Angle Sensor Report

- **Phone Model:** Samsung Galaxy A30
- **OS Version:** Android 11 (One UI 3.1)
- **Browser Version:** Chrome (Mobile)
- **Landscape Orientation:** Camera on the left (Auto-rotate ON)
- **Certificate / Permission Steps:** Accessed via HTTPS tunnel (`Secure context: true`). No motion permission prompt was needed (`Status: no permission needed`).

---

## Grip 1: Screen Flat (Facing Up)

| Position | alpha | beta | gamma | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Neutral** | 196.57 | 0.35 | -10.32 | Baseline flat orientation |
| **Left** | 150.04 | 3.65 | -71.93 | `gamma` drops sharply negative |
| **Right** | 323.13 | 2.44 | 68.62 | `gamma` flips positive; `alpha` jumps toward 360° |
| **Up** | 29.26 | -31.42 | 7.89 | `alpha` wraps past 360°/0°; `beta` becomes negative |
| **Down** | 261.07 | 177.84 | 19.28 | Sudden jump in `beta` near 180° when tilted steeply down |

---

## Grip 2: Tilted ~45°

| Position | alpha | beta | gamma | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Neutral** | 28.21 | 22.75 | -0.80 | Smooth baseline at ~45° |
| **Left** | 34.10 | -1.33 | -38.32 | `gamma` shifts negative |
| **Right** | 23.46 | -1.52 | 40.81 | `gamma` flips positive |
| **Up** | 21.84 | -20.61 | -1.63 | `beta` flips negative |
| **Down** | 26.42 | 33.79 | -4.13 | `beta` increases positively |

---

## Grip 3: Upright (Facing You)

| Position | alpha | beta | gamma | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Neutral** | 43.47 | 79.29 | 2.71 | `beta` sits near ~80° when upright |
| **Left** | 4.13 | 82.40 | -21.56 | `alpha` drops near 0°; `gamma` flips negative |
| **Right** | 39.86 | 78.00 | 50.82 | `gamma` increases positively |
| **Up** | 42.45 | 54.61 | -0.94 | `beta` decreases toward 55° |
| **Down** | 30.57 | 170.50 | 3.32 | `beta` jumps sharply past 90° up to ~170.5° |

---

## Key Observations
- **Sign Flips:** `gamma` consistently flips sign between Left (negative) and Right (positive) tilts across all three grips.
- **Sudden Jumps / Gimbal Lock:** Tilting **Down** steeply in both Flat (`beta: 177.84`) and Upright (`beta: 170.50`) grips causes `beta` to jump sharply toward 180°.
- **Alpha Wrapping:** `alpha` wraps across the `0° / 360°` boundary during Flat Right/Up tilts and Upright Left tilts.