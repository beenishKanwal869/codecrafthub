// Builds a small plant-in-a-pot illustration as an SVG data URI,
// so the app works without any external image files.
export default function plantImage(leaf = "#2f9e5b", pot = "#b5651d") {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 240">
    <rect width="300" height="240" fill="#eef7f1"/>
    <g fill="${leaf}">
      <ellipse cx="150" cy="95" rx="22" ry="62"/>
      <ellipse cx="108" cy="115" rx="20" ry="52" transform="rotate(-35 108 115)"/>
      <ellipse cx="192" cy="115" rx="20" ry="52" transform="rotate(35 192 115)"/>
      <ellipse cx="82" cy="150" rx="16" ry="38" transform="rotate(-62 82 150)" fill-opacity="0.85"/>
      <ellipse cx="218" cy="150" rx="16" ry="38" transform="rotate(62 218 150)" fill-opacity="0.85"/>
    </g>
    <path d="M100 160 H200 L188 224 H112 Z" fill="${pot}"/>
    <rect x="94" y="152" width="112" height="16" rx="4" fill="${pot}"/>
  </svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}
