// Helpers
const toUrl = (svg: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

// Layers
// Fine speckle, like paper fibres
const GRAIN = toUrl(`
  <svg xmlns="http://www.w3.org/2000/svg" width="220" height="220">
    <filter id="g">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch"/>
      <feColorMatrix values="0 0 0 0 0.30  0 0 0 0 0.22  0 0 0 0 0.10  0 0 0 0.55 0"/>
    </filter>
    <rect width="100%" height="100%" filter="url(#g)"/>
  </svg>
`);

// Large, soft blotches, like uneven ageing
const MOTTLE = toUrl(`
  <svg xmlns="http://www.w3.org/2000/svg" width="700" height="700">
    <filter id="m">
      <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" stitchTiles="stitch"/>
      <feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.32  0 0 0 0 0.12  0 0 0 0.8 -0.2"/>
    </filter>
    <rect width="100%" height="100%" filter="url(#m)"/>
  </svg>
`);

export const PAPER_TEXTURE = {
  image: `${GRAIN}, ${MOTTLE}`,
  size: "220px 220px, 700px 700px",
};
