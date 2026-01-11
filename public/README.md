# Public Assets Directory

This directory contains static assets that will be served directly by the application.

## Logo Image

Place your ContentSphere logo image in this directory with the filename `logo.png`.

The logo will be automatically used in:
- Sidebar header
- Header component (desktop view)
- Mobile menu button
- Browser favicon
- Apple touch icon

### Supported Formats
- PNG (recommended)
- SVG
- JPG/JPEG

### Recommended Sizes
- Main logo: 512x512px or larger (square)
- Favicon: 32x32px or 64x64px
- For best results, use a PNG with transparent background

### File Location
```
public/
  └── logo.png  (or logo.svg, logo.jpg)
```

The application will automatically reference the logo at `/logo.png` in the public directory.
