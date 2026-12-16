# RiverWatch Cambodia website

A student-led exploration of affordable LoRa water monitoring for communities in Cambodia.

## Structure

```text
RiverWatch-Exploration-Cambodia/
├── index.html
├── style.css
├── script.js
├── dashboard.html   (live sensor dashboard)
├── live.js          (shows dashboard.html in the "Live sensors" section)
├── final-video.mp4
├── README.md
├── README.txt
└── assets/
    ├── fonts/
    └── images/
```

## Preview

Open `index.html` in Chrome, Edge, Firefox or Safari. Keep `index.html`, `style.css`, `script.js`, `final-video.mp4` and the `assets` folder together in the same directory. For a local development server, open this folder in VS Code and use the Live Server extension.

The page works offline using the saved MRC river-data snapshot. An internet connection is needed for Google Fonts, live Open-Meteo weather, and external links to the MRC and other resources.

## Live sensors

The "Live sensors" section shows `dashboard.html`. Three ESP32 sensors send their readings to `water_server.py` on the team's PC, which sends them to a Firebase Realtime Database (folder `riverwatch`). `dashboard.html` only reads from that database, so it works on GitHub Pages. When the PC is off, the page says "Offline" and still shows the saved readings.

To use another database, change `CLOUD` in `dashboard.html` and `CLOUD_URL` in `water_server.py`.
