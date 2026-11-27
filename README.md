# Information Science Portfolio

A React and Vite portfolio for an Information Science student in Nairobi, Kenya.

## Run locally

```powershell
npm install
npm run dev
```

The available checks are:

```powershell
npm run lint
npm run build
```

## Assets and deployment

- The logo in the navigation and browser tab is `public/favicon.png`.
- The Hero and Contact/Footer backgrounds reuse the same local, optimized
  10-second video and poster image, so background playback does not require an
  external video request.
- The interactive lanyard loads the pinned Three.js 0.187.0 module from
  [unpkg](https://unpkg.com/three@0.187.0/build/three.module.js) at runtime,
  so the 3D version requires a network connection.
  A lightweight badge remains visible if WebGL or the module is unavailable.
- The supplied portrait is stored at `public/portrait.jpg` and appears in the
  front of the interactive badge.
- The Contact/Footer background uses a local, optimized 10-second video:
  `public/contact-footer-background.mp4`. Its poster image is
  `public/contact-footer-background-poster.jpg`. The clip is by Nicola Narracci
  from [Pexels video 27980029](https://www.pexels.com/video/abstract-background-with-blue-lines-and-dots-27980029/),
  used under the [Pexels License](https://www.pexels.com/license/). The video
  pauses when reduced motion is enabled; its poster remains visible.

For a static deployment on Vercel, use `npm run build` as the build command and
`dist` as the output directory. This site uses in-page hash navigation and does
not require a client-side routing rewrite.
