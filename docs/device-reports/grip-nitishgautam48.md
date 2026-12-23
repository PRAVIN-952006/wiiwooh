# Grip angle report - nitishgautam48

## Device
- Phone: Samsung Galaxy A56
- OS: Android 17 (One UI 9.0)
- Browser: Samsung Internet 31.0.0.81, plus one set in Chrome 159.0.8154.112
- Camera side in landscape: left

## Limits of this data
- The page was displayed in landscape, but in the 45 degree and upright sets the phone was physically tilted along its portrait axis. That is why beta changes and gamma stays small.
- Positions were not labelled as left, right, up or down while recording, so the readings are listed by time.
- In the flat and 45 degree sets the phone was mostly turned, not tilted.
- The phone was held and tilted by hand, so changes in gamma (such as -14.9 to 29.9 near upright) may just be hand movement.

## Samsung Internet, page in landscape

### Flat (screen facing up)
| Time | alpha | beta | gamma |
|---|---|---|---|
| 12:28:24 | 210.8 | -1.2 | -2.2 |
| 12:29:10 | 207.3 | -1.1 | -2.1 |
| about 12:55 | 177.7 | -0.5 | -0.6 |
| 12:55:03 | 268.6 | -1.0 | -2.1 |
| 12:55:11 | 90.9 | -0.4 | -1.8 |
| 12:55:51 | 357.4 | 1.1 | -8.4 |
| 12:56:07 | 356.7 | 0.5 | -0.9 |

### About 45 degrees
| Time | alpha | beta | gamma |
|---|---|---|---|
| 12:28:48 | 210.0 | 45.0 | -0.3 |
| 12:56:20 | 359.8 | 44.7 | -5.3 |
| 12:56:34 | 267.0 | 45.8 | 0.9 |
| 12:56:47 | 352.1 | 46.2 | 1.7 |
| 12:56:51 | 351.8 | 45.5 | 2.2 |
| 12:57:05 | 263.1 | 45.4 | 2.4 |
| 12:57:14 | 271.1 | 44.9 | -1.6 |

### Near upright
| Time | alpha | beta | gamma |
|---|---|---|---|
| 12:57:23 | 261.8 | 77.4 | 2.9 |
| 12:57:27 | 256.6 | 82.0 | 7.0 |
| 12:57:36 | 277.3 | 85.2 | -12.9 |
| 12:57:42 | 274.6 | 80.6 | -14.9 |
| 12:57:56 | 231.2 | 79.5 | 29.9 |

## Chrome, page in portrait
| Time | alpha | beta | gamma |
|---|---|---|---|
| 12:42:12 | 95.2 | -0.5 | -2.0 |
| 12:42:19 | 182.3 | -1.0 | -1.7 |
| 12:42:29 | 2.8 | 0.1 | -0.9 |
| 12:42:36 | 274.3 | -0.8 | -1.7 |
| 12:42:49 | 174.3 | 45.2 | -3.0 |
| 12:43:04 | 91.6 | 45.4 | 1.4 |
| 12:43:11 | 359.6 | 46.6 | -0.3 |
| 12:43:23 | 97.7 | -46.2 | -1.0 |
| 12:43:32 | 91.7 | 74.2 | 3.7 |
| 12:43:36 | 106.6 | 79.4 | -14.2 |
| 12:43:40 | 84.6 | 80.0 | 14.3 |
| 12:44:07 | 87.6 | 79.4 | 8.0 |

## Jumps, sign flips, missing values
- alpha wraps at 360: there are readings on both sides of it (359.6 and 2.8 in the Chrome set).
- beta was about +45 in most tilted shots, and -46.2 in one Chrome shot tilted the opposite way.
- No missing values. gamma did not jump between +90 and -90 in these readings.

## Certificate and permission steps
- Samsung Internet: the page showed "no permission needed".
- Chrome: `https` was crossed out in the address bar, but motion showed "granted" and readings still came through.
