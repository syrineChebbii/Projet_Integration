# Public

This folder contains **static assets** served directly at the root URL.

## Purpose

Files placed in `public/` are accessible via the base URL of the application. Next.js serves them as-is without processing.

## Current Files

| File | Description |
| --- | --- |
| `file.svg` | Default file icon |
| `globe.svg` | Default globe icon |
| `next.svg` | Next.js logo |
| `vercel.svg` | Vercel logo |
| `window.svg` | Default window icon |

## Expected Additions

| File/Folder | Description |
| --- | --- |
| `images/` | Application images (logos, banners, illustrations) |
| `fonts/` | Custom font files (if not using next/font) |
| `icons/` | Favicon variants and app icons |
| `og-image.png` | Open Graph image for social media sharing |
| `robots.txt` | Search engine crawler instructions |
| `sitemap.xml` | Site map for SEO |

## Usage

Reference files from the root path:

```tsx
<Image src="/images/logo.png" alt="Logo" width={120} height={40} />
```

## Conventions

- Organize assets in sub-folders (`images/`, `icons/`, `fonts/`)
- Use descriptive file names (avoid `img1.png`, prefer `hero-banner.png`)
- Optimize images before adding them (use WebP/AVIF when possible)
- Do not place sensitive files here — everything is publicly accessible
