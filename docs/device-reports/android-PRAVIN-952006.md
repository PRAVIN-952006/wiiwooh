# Android Chrome Motion Sensor Report

## Device & Environment
- **Phone Model:** Samsung Galaxy A06 5G
- **Android Version:** Android 16
- **Chrome Version:** 159.0.8154.107
- **Test Page:** `/motion-test.html` over local LAN HTTPS (port `5173`)
- **Secure Context:** `true`
- **Status:** `orientation: granted, motion: granted`
- **Orientation Note:** Screen rotation lock was active (portrait lock); sensor values still updated smoothly across all axes (`orientEvents`: `4534` → `5733`, `motionEvents`: `6838` → `8278` over ~24 s).

## Readings by Movement

| Movement | `beta` (°) | `gamma` (°) | Notes |
| --- | ---: | ---: | --- |
| Neutral (flat / still) | `3.7` to `4.4` | `-4.1` to `-4.0` | `rotA`, `rotB`, `rotG` settled at `0` |
| Tilt back (pitch up) | `+26.8` → `+80.4` | `-6.6` to `+2.4` | `beta` increased smoothly toward `+80°` |
| Tilt forward (pitch down) | `-4.6` → `-76.4` | `+0.4` to `+10.0` | `beta` decreased smoothly toward `-76°` |
| Tilt left | `+5.7` to `+6.9` | `-49.2` → `-77.2` | `gamma` went negative smoothly |
| Tilt right | `+10.1` to `+10.4` | `+58.3` → `+82.9` | `gamma` went positive smoothly |

## Peak Rotation Rates (Swing / Fast Tilt)

| Axis | Peak Observed (`°/s`) |
| --- | ---: |
| `rotA` | `-60` / `+56` (`|max| = 60`) |
| `rotB` | `-59` / `+71` (`|max| = 71`) |
| `rotG` | `-13` / `+11` (`|max| = 13`) |

## Certificate & Permission Notes
1. Generated local HTTPS cert with `mkcert -install` and `mkcert -key-file certs/dev-key.pem -cert-file certs/dev.pem localhost 127.0.0.1 <LAN-IP>`.
2. **Android `.pem` → `.crt` requirement:** Android's **Install a certificate → CA certificate** picker hid `rootCA.pem` ("No files"). Copying/renaming `rootCA.pem` to `rootCA.crt` made it immediately selectable and installable under **Settings → Security & privacy → More security settings → Install a certificate → CA certificate**.
3. **Permission prompt:** After opening `/motion-test.html` over HTTPS in Android Chrome and tapping **Enable Motion**, no extra browser permission popup appeared; status immediately reported `orientation: granted, motion: granted` with `Secure context: true`.
