# Kelvin Olaiya – Old Personal Page

An archived static personal website for Kelvin Olaiya ("Computer Science & Music"). It is no longer maintained and is kept for reference.

## Structure

```
.
├── index.html        # Landing page (header, "Progetti" section, footer)
├── assets/
│   ├── style.css     # Styles
│   ├── app.js        # Page behaviour (jQuery)
│   └── img/          # Images
├── p5.js/            # p5.js sketches
│   ├── p5.min.js
│   ├── bouncing_ball/
│   ├── correlazione/
│   ├── rotating_cube/
│   └── solar_system/
└── contributions     # Unsplash photo credit badge (Johannes Plenio)
```

## Running locally

No build step is needed. Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

The page loads jQuery, Google Fonts and Material Icons from CDNs, so an internet connection is required for full styling.

## Credits

- Background photo by [Johannes Plenio](https://unsplash.com/@jplenio) on Unsplash (see `contributions`).
- Sketches use [p5.js](https://p5js.org/).

## License

© Kelvin Olaiya. All rights reserved.
