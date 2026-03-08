import { useMemo, useState } from "react";

const GRID_W = 8;
const GRID_L = 18;
const CELL = 34;

const T = {
  red: "#D01012",
  redDark: "#8b0000",
  yellow: "#F5C518",
  bg: "#0f0f0f",
  bg1: "#131313",
  bg2: "#181818",
  bg3: "#1f1f1f",
  border: "#2a2a2a",
  text: "#f5f5f5",
  textSoft: "#e6e6e6",
  muted: "#a3a3a3",
  dim: "#707070",
  green: "#4ade80",
  blue: "#60a5fa",
  blueBg: "#111c2e",
  amber: "#f59e0b",
  amberBg: "#241700",
  white: "#f4f4ef",
  darkGray: "#5b6470",
  lightGray: "#cbd5e1",
  black: "#171717",
  transBlack: "rgba(28,36,48,0.8)",
  transRed: "#d64545",
  transOrange: "#ff9f1c",
  transYellow: "#ffd84d",
  transClear: "#dbeafe",
};

const S = {
  card: {
    background: T.bg2,
    border: `1px solid ${T.border}`,
    borderRadius: 10,
  },
  label: {
    fontSize: 10,
    letterSpacing: "2px",
    textTransform: "uppercase",
    color: T.dim,
    marginBottom: 8,
    display: "block",
    fontWeight: 700,
  },
  btn: {
    fontFamily:
      'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    cursor: "pointer",
    borderRadius: 8,
    border: "none",
    fontSize: 12,
    letterSpacing: "0.3px",
    fontWeight: 700,
  },
  badge: {
    display: "inline-block",
    padding: "4px 10px",
    borderRadius: 999,
    background: T.red,
    color: "white",
    fontWeight: 900,
    fontSize: 12,
  },
};

const partColors = {
  White: T.white,
  Black: T.black,
  "Dark Bluish Gray": T.darkGray,
  "Light Bluish Gray": T.lightGray,
  "Trans-Black": T.transBlack,
  "Trans-Red": T.transRed,
  "Trans-Orange": T.transOrange,
  "Trans-Yellow": T.transYellow,
  "Trans-Clear": T.transClear,
};

const stepData = [
  {
    id: 1,
    name: "Chassis Footprint",
    studs: "8W × 18L",
    summary:
      "Set the full sedan footprint first. This creates the exact floor plan you will build everything else on in Studio.",
    note:
      "The Speed Champions base is molded, so this view treats it as a centered footprint block.",
    parts: [
      { id: "65634", name: "Vehicle Base", color: "Dark Bluish Gray", qty: 1 },
      { id: "3034", name: "Plate 2 x 8", color: "Dark Bluish Gray", qty: 2 },
      { id: "3023", name: "Plate 1 x 2", color: "Dark Bluish Gray", qty: 4 },
    ],
    instructions: [
      "Center 65634 on the grid so it occupies the middle body area from about W2–W7 / L3–L14.",
      "Attach one 3034 across the full front width at W1–W8 / L1–L2.",
      "Attach one 3034 across the full rear width at W1–W8 / L17–L18.",
      "Use the four 3023 plates as filler transitions at W1 / L3–L4, W8 / L3–L4, W1 / L15–L16, and W8 / L15–L16.",
    ],
    placements: [
      { key: "base", x: 2, y: 3, w: 6, h: 12, color: "Dark Bluish Gray", label: "65634", shape: "rect" },
      { key: "frontExt", x: 1, y: 1, w: 8, h: 2, color: "Dark Bluish Gray", label: "3034", shape: "rect" },
      { key: "rearExt", x: 1, y: 17, w: 8, h: 2, color: "Dark Bluish Gray", label: "3034", shape: "rect" },
      { key: "fillFL", x: 1, y: 3, w: 1, h: 2, color: "Dark Bluish Gray", label: "3023", shape: "rect" },
      { key: "fillFR", x: 8, y: 3, w: 1, h: 2, color: "Dark Bluish Gray", label: "3023", shape: "rect" },
      { key: "fillRL", x: 1, y: 15, w: 1, h: 2, color: "Dark Bluish Gray", label: "3023", shape: "rect" },
      { key: "fillRR", x: 8, y: 15, w: 1, h: 2, color: "Dark Bluish Gray", label: "3023", shape: "rect" },
    ],
  },
  {
    id: 2,
    name: "Wheels & Arches",
    studs: "Axle + arch layout",
    summary:
      "Lock in the stance. This step defines the wheelbase and where the arches sit relative to the body.",
    note:
      "The circles are wheel centers; the rounded rectangles are arch footprints in top view.",
    parts: [
      { id: "18974", name: "Wheel Arch 2 x 4", color: "White", qty: 4 },
      { id: "56145", name: "Wheel", color: "Light Bluish Gray", qty: 4 },
      { id: "44294", name: "Axle 7 Stud", color: "Light Bluish Gray", qty: 2 },
      { id: "32062", name: "Tire 30.4 x 14", color: "Black", qty: 4 },
    ],
    instructions: [
      "Place one arch at each corner: front-left W1–W2 / L3–L6, front-right W7–W8 / L3–L6, rear-left W1–W2 / L12–L15, rear-right W7–W8 / L12–L15.",
      "Install the front axle so the wheel center sits around L5.",
      "Install the rear axle so the wheel center sits around L14.",
      "Center each wheel inside its arch before building the body side panels.",
    ],
    placements: [
      { key: "archFL", x: 1, y: 3, w: 2, h: 4, color: "White", label: "18974", shape: "arch" },
      { key: "archFR", x: 7, y: 3, w: 2, h: 4, color: "White", label: "18974", shape: "arch" },
      { key: "archRL", x: 1, y: 12, w: 2, h: 4, color: "White", label: "18974", shape: "arch" },
      { key: "archRR", x: 7, y: 12, w: 2, h: 4, color: "White", label: "18974", shape: "arch" },
      { key: "axleFront", x: 2, y: 5, w: 5, h: 1, color: "Light Bluish Gray", label: "44294", shape: "line" },
      { key: "axleRear", x: 2, y: 14, w: 5, h: 1, color: "Light Bluish Gray", label: "44294", shape: "line" },
      { key: "wheelFL", x: 2, y: 5, w: 1, h: 1, color: "Black", label: "Wheel", shape: "circle" },
      { key: "wheelFR", x: 7, y: 5, w: 1, h: 1, color: "Black", label: "Wheel", shape: "circle" },
      { key: "wheelRL", x: 2, y: 14, w: 1, h: 1, color: "Black", label: "Wheel", shape: "circle" },
      { key: "wheelRR", x: 7, y: 14, w: 1, h: 1, color: "Black", label: "Wheel", shape: "circle" },
    ],
  },
  {
    id: 3,
    name: "Lower Body",
    studs: "Door sill + lower body",
    summary:
      "Build the side body shells between the arches. This is the main lower door shape.",
    note:
      "This is a top-down footprint map for the side walls, not a vertical stack diagram.",
    parts: [
      { id: "3710", name: "Plate 1 x 4", color: "White", qty: 10 },
      { id: "3666", name: "Plate 1 x 6", color: "White", qty: 8 },
      { id: "3023", name: "Plate 1 x 2", color: "White", qty: 8 },
      { id: "2431", name: "Tile 1 x 4", color: "White", qty: 6 },
      { id: "6636", name: "Tile 1 x 6", color: "White", qty: 2 },
      { id: "3069", name: "Tile 1 x 2", color: "White", qty: 4 },
    ],
    instructions: [
      "Build the left lower body from W1 / L6–L12, staying between the arches.",
      "Build the right lower body from W8 / L6–L12, mirrored exactly.",
      "Add front door-corner filler at W1–W2 / L7–L8 and W7–W8 / L7–L8.",
      "Add rear door-corner filler at W1–W2 / L10–L11 and W7–W8 / L10–L11.",
      "Leave the cabin opening clear in the middle at about W3–W6 / L6–L13.",
    ],
    placements: [
      { key: "sideLeft", x: 1, y: 6, w: 1, h: 7, color: "White", label: "Body", shape: "rect" },
      { key: "sideRight", x: 8, y: 6, w: 1, h: 7, color: "White", label: "Body", shape: "rect" },
      { key: "frontDoorL", x: 2, y: 7, w: 1, h: 2, color: "White", label: "Tile/Plate", shape: "rect" },
      { key: "frontDoorR", x: 7, y: 7, w: 1, h: 2, color: "White", label: "Tile/Plate", shape: "rect" },
      { key: "rearDoorL", x: 2, y: 10, w: 1, h: 2, color: "White", label: "Tile/Plate", shape: "rect" },
      { key: "rearDoorR", x: 7, y: 10, w: 1, h: 2, color: "White", label: "Tile/Plate", shape: "rect" },
    ],
  },
  {
    id: 4,
    name: "Beltline Trim",
    studs: "Chrome line",
    summary:
      "Add the signature Camry side trim using a thin raised line across the doors.",
    note:
      "Blue dots mark the trim positions in top view. In Studio, align them as one straight band.",
    parts: [
      { id: "3794b", name: "Plate 1 x 2 Jumper", color: "White", qty: 8 },
      { id: "4073", name: "Plate 1 x 1 Round", color: "Light Bluish Gray", qty: 14 },
    ],
    instructions: [
      "Place the left trim line centered along the left door side from about W2 / L6–L12.",
      "Place the right trim line centered along the right door side from about W7 / L6–L12.",
      "Keep both trim lines level and parallel to the body side.",
      "Do not extend the trim into the arch openings.",
    ],
    placements: [
      { key: "trimL1", x: 2, y: 6, w: 1, h: 1, color: "Light Bluish Gray", label: "4073", shape: "dot" },
      { key: "trimL2", x: 2, y: 7, w: 1, h: 1, color: "Light Bluish Gray", label: "4073", shape: "dot" },
      { key: "trimL3", x: 2, y: 8, w: 1, h: 1, color: "Light Bluish Gray", label: "4073", shape: "dot" },
      { key: "trimL4", x: 2, y: 9, w: 1, h: 1, color: "Light Bluish Gray", label: "4073", shape: "dot" },
      { key: "trimL5", x: 2, y: 10, w: 1, h: 1, color: "Light Bluish Gray", label: "4073", shape: "dot" },
      { key: "trimL6", x: 2, y: 11, w: 1, h: 1, color: "Light Bluish Gray", label: "4073", shape: "dot" },
      { key: "trimL7", x: 2, y: 12, w: 1, h: 1, color: "Light Bluish Gray", label: "4073", shape: "dot" },
      { key: "trimR1", x: 7, y: 6, w: 1, h: 1, color: "Light Bluish Gray", label: "4073", shape: "dot" },
      { key: "trimR2", x: 7, y: 7, w: 1, h: 1, color: "Light Bluish Gray", label: "4073", shape: "dot" },
      { key: "trimR3", x: 7, y: 8, w: 1, h: 1, color: "Light Bluish Gray", label: "4073", shape: "dot" },
      { key: "trimR4", x: 7, y: 9, w: 1, h: 1, color: "Light Bluish Gray", label: "4073", shape: "dot" },
      { key: "trimR5", x: 7, y: 10, w: 1, h: 1, color: "Light Bluish Gray", label: "4073", shape: "dot" },
      { key: "trimR6", x: 7, y: 11, w: 1, h: 1, color: "Light Bluish Gray", label: "4073", shape: "dot" },
      { key: "trimR7", x: 7, y: 12, w: 1, h: 1, color: "Light Bluish Gray", label: "4073", shape: "dot" },
    ],
  },
  {
    id: 5,
    name: "Hood",
    studs: "Front 8W × 5L",
    summary:
      "Shape the front hood and its rounded corners. This defines the Camry’s softer sedan nose.",
    note:
      "Rectangles show the approximate footprint of the hood pieces in top view.",
    parts: [
      { id: "3037", name: "Slope 45 2 x 4", color: "White", qty: 2 },
      { id: "15068", name: "Slope Curved 2 x 2", color: "White", qty: 2 },
      { id: "3710", name: "Plate 1 x 4", color: "White", qty: 2 },
      { id: "3023", name: "Plate 1 x 2", color: "White", qty: 4 },
    ],
    instructions: [
      "Build the main hood centered from W2–W7 / L1–L5.",
      "Place the two main hood slopes side by side in the center front area.",
      "Place one curved slope at the front-left outer corner and one at the front-right outer corner.",
      "Use the remaining white plates to close the rear hood edge toward the windscreen base.",
    ],
    placements: [
      { key: "hoodMainL", x: 3, y: 1, w: 2, h: 4, color: "White", label: "3037", shape: "rect" },
      { key: "hoodMainR", x: 5, y: 1, w: 2, h: 4, color: "White", label: "3037", shape: "rect" },
      { key: "hoodCornerL", x: 1, y: 2, w: 2, h: 2, color: "White", label: "15068", shape: "rect" },
      { key: "hoodCornerR", x: 7, y: 2, w: 2, h: 2, color: "White", label: "15068", shape: "rect" },
      { key: "hoodFillL", x: 3, y: 5, w: 2, h: 1, color: "White", label: "3710", shape: "rect" },
      { key: "hoodFillR", x: 5, y: 5, w: 2, h: 1, color: "White", label: "3710", shape: "rect" },
    ],
  },
  {
    id: 6,
    name: "Front Fascia & Lights",
    studs: "Front face detail",
    summary:
      "Add the grille, badge, headlights, and fog lights on the front face.",
    note:
      "This step is shown as a top-down front-edge layout. The front-most row is the bumper line.",
    parts: [
      { id: "3010", name: "Brick 1 x 4", color: "Black", qty: 2 },
      { id: "6636", name: "Tile 1 x 6", color: "Light Bluish Gray", qty: 1 },
      { id: "2412b", name: "Tile 1 x 2 Grille", color: "Light Bluish Gray", qty: 2 },
      { id: "3070", name: "Tile 1 x 1", color: "White", qty: 1 },
      { id: "54200", name: "Slope 30 1 x 1 Cheese", color: "Trans-Clear", qty: 2 },
      { id: "3024", name: "Plate 1 x 1", color: "Trans-Yellow", qty: 2 },
      { id: "4073", name: "Plate 1 x 1 Round", color: "Trans-Orange", qty: 2 },
    ],
    instructions: [
      "Place the central grille bar at W3–W6 / L1.",
      "Place the white badge tile at the center of the grille.",
      "Place one headlight cluster at the left front corner around W1–W2 / L1–L2.",
      "Place the mirrored headlight cluster at the right front corner around W7–W8 / L1–L2.",
      "Place one fog light directly below each headlight cluster.",
    ],
    placements: [
      { key: "fasciaL", x: 1, y: 1, w: 2, h: 1, color: "Black", label: "3010", shape: "rect" },
      { key: "fasciaR", x: 7, y: 1, w: 2, h: 1, color: "Black", label: "3010", shape: "rect" },
      { key: "grille", x: 3, y: 1, w: 4, h: 1, color: "Light Bluish Gray", label: "6636", shape: "rect" },
      { key: "badge", x: 4, y: 1, w: 1, h: 1, color: "White", label: "3070", shape: "rect" },
      { key: "headL", x: 1, y: 2, w: 1, h: 1, color: "Trans-Clear", label: "54200", shape: "rect" },
      { key: "headR", x: 8, y: 2, w: 1, h: 1, color: "Trans-Clear", label: "54200", shape: "rect" },
      { key: "fogL", x: 1, y: 3, w: 1, h: 1, color: "Trans-Orange", label: "4073", shape: "dot" },
      { key: "fogR", x: 8, y: 3, w: 1, h: 1, color: "Trans-Orange", label: "4073", shape: "dot" },
    ],
  },
  {
    id: 7,
    name: "Windshield & Cabin",
    studs: "Greenhouse",
    summary:
      "Install the windscreen, side window line, and roof block over the cabin opening.",
    note:
      "The cabin is intentionally narrower than the full body width to match Speed Champions proportions.",
    parts: [
      { id: "65632", name: "Windscreen", color: "Trans-Black", qty: 1 },
      { id: "11477", name: "Slope Curved 2 x 1", color: "Black", qty: 4 },
      { id: "2431", name: "Tile 1 x 4", color: "Black", qty: 4 },
      { id: "87079", name: "Tile 2 x 4", color: "Black", qty: 2 },
      { id: "3022", name: "Plate 2 x 2", color: "Black", qty: 2 },
    ],
    instructions: [
      "Center the windscreen footprint at W2–W7 / L6–L8 directly behind the hood.",
      "Build the roof centered at W3–W6 / L9–L12.",
      "Place the A-pillars at the lower left and right corners of the windscreen.",
      "Place the rear cabin corners at the left and right rear corners of the roof block.",
      "Use the black side tiles to create a straight window line down both sides of the cabin.",
    ],
    placements: [
      { key: "windscreen", x: 2, y: 6, w: 6, h: 3, color: "Trans-Black", label: "65632", shape: "windscreen" },
      { key: "roof", x: 3, y: 9, w: 4, h: 4, color: "Black", label: "Roof", shape: "rect" },
      { key: "pillarAL", x: 2, y: 8, w: 1, h: 1, color: "Black", label: "11477", shape: "rect" },
      { key: "pillarAR", x: 7, y: 8, w: 1, h: 1, color: "Black", label: "11477", shape: "rect" },
      { key: "pillarCL", x: 3, y: 13, w: 1, h: 1, color: "Black", label: "11477", shape: "rect" },
      { key: "pillarCR", x: 6, y: 13, w: 1, h: 1, color: "Black", label: "11477", shape: "rect" },
      { key: "windowLineL", x: 2, y: 9, w: 1, h: 4, color: "Black", label: "2431", shape: "rect" },
      { key: "windowLineR", x: 7, y: 9, w: 1, h: 4, color: "Black", label: "2431", shape: "rect" },
    ],
  },
  {
    id: 8,
    name: "Trunk & Rear",
    studs: "Rear deck",
    summary:
      "Complete the trunk lid, rear transition, license recess, and taillights.",
    note:
      "This finishes the rear deck from the back of the cabin to the rear bumper.",
    parts: [
      { id: "3460", name: "Plate 1 x 8", color: "White", qty: 2 },
      { id: "60477", name: "Slope 18 4 x 1", color: "White", qty: 2 },
      { id: "54200", name: "Slope 30 1 x 1 Cheese", color: "Trans-Red", qty: 4 },
      { id: "6636", name: "Tile 1 x 6", color: "Black", qty: 1 },
      { id: "3023", name: "Plate 1 x 2", color: "White", qty: 4 },
    ],
    instructions: [
      "Build the trunk deck centered from W2–W7 / L14–L18.",
      "Place the rear roof-to-trunk transition at about L14.",
      "Center the black license recess on the rear face.",
      "Build the left taillight at W1 / L15–L16 and the right taillight at W8 / L15–L16.",
      "Fill the remaining rear support gaps symmetrically.",
    ],
    placements: [
      { key: "trunk", x: 2, y: 14, w: 6, h: 5, color: "White", label: "3460", shape: "rect" },
      { key: "trunkSlope", x: 3, y: 14, w: 4, h: 1, color: "White", label: "60477", shape: "rect" },
      { key: "license", x: 3, y: 18, w: 4, h: 1, color: "Black", label: "6636", shape: "rect" },
      { key: "tailL1", x: 1, y: 15, w: 1, h: 1, color: "Trans-Red", label: "54200", shape: "rect" },
      { key: "tailL2", x: 1, y: 16, w: 1, h: 1, color: "Trans-Red", label: "54200", shape: "rect" },
      { key: "tailR1", x: 8, y: 15, w: 1, h: 1, color: "Trans-Red", label: "54200", shape: "rect" },
      { key: "tailR2", x: 8, y: 16, w: 1, h: 1, color: "Trans-Red", label: "54200", shape: "rect" },
    ],
  },
];

function allPlacementsThroughStep(stepIndex) {
  return stepData.slice(0, stepIndex + 1).flatMap((step) =>
    step.placements.map((p) => ({ ...p, stepId: step.id }))
  );
}

function allParts() {
  const map = {};
  for (const step of stepData) {
    for (const part of step.parts) {
      const key = `${part.id}-${part.color}`;
      if (!map[key]) map[key] = { ...part };
      else map[key].qty += part.qty;
    }
  }
  return Object.values(map);
}

function budgetByCategory() {
  const order = ["Chassis", "Wheels", "Body", "Cabin", "Details"];
  return order.map((cat) => ({
    section: cat,
    count: stepData
      .filter((s) => s.category === cat)
      .flatMap((s) => s.parts)
      .reduce((sum, p) => sum + p.qty, 0),
  }));
}

function StepCanvas({ stepIndex }) {
  const current = stepData[stepIndex];
  const all = allPlacementsThroughStep(stepIndex);
  const currentKeys = new Set(current.placements.map((p) => p.key));
  const width = GRID_W * CELL;
  const height = GRID_L * CELL;

  const drawPlacement = (p, highlight) => {
    const x = (p.x - 1) * CELL;
    const y = (p.y - 1) * CELL;
    const w = p.w * CELL;
    const h = p.h * CELL;
    const fill = partColors[p.color] ?? "#999";
    const stroke = highlight ? T.yellow : "#00000055";
    const opacity = highlight ? 1 : 0.45;

    if (p.shape === "circle") {
      return (
        <g key={p.key} opacity={opacity}>
          <circle
            cx={x + CELL / 2}
            cy={y + CELL / 2}
            r={CELL * 0.45}
            fill={fill}
            stroke={stroke}
            strokeWidth={highlight ? 3 : 1.5}
          />
          {highlight && (
            <text
              x={x + CELL / 2}
              y={y + CELL / 2 + 4}
              textAnchor="middle"
              fontSize="10"
              fontWeight="800"
              fill="#111"
            >
              W
            </text>
          )}
        </g>
      );
    }

    if (p.shape === "dot") {
      return (
        <g key={p.key} opacity={opacity}>
          <circle
            cx={x + CELL / 2}
            cy={y + CELL / 2}
            r={CELL * 0.2}
            fill={fill}
            stroke={stroke}
            strokeWidth={highlight ? 2 : 1}
          />
        </g>
      );
    }

    if (p.shape === "line") {
      return (
        <g key={p.key} opacity={opacity}>
          <rect
            x={x}
            y={y + CELL * 0.35}
            width={w}
            height={CELL * 0.3}
            rx="6"
            fill={fill}
            stroke={stroke}
            strokeWidth={highlight ? 2 : 1}
          />
        </g>
      );
    }

    if (p.shape === "arch") {
      return (
        <g key={p.key} opacity={opacity}>
          <rect
            x={x}
            y={y}
            width={w}
            height={h}
            rx="18"
            fill={fill}
            stroke={stroke}
            strokeWidth={highlight ? 3 : 1.5}
          />
          <rect
            x={x + CELL * 0.3}
            y={y + CELL * 1.1}
            width={w - CELL * 0.6}
            height={h - CELL * 1.4}
            rx="12"
            fill={T.bg}
            opacity="0.8"
          />
        </g>
      );
    }

    if (p.shape === "windscreen") {
      return (
        <g key={p.key} opacity={opacity}>
          <rect
            x={x}
            y={y}
            width={w}
            height={h}
            rx="12"
            fill={fill}
            stroke={stroke}
            strokeWidth={highlight ? 3 : 1.5}
          />
          <line
            x1={x + CELL}
            y1={y}
            x2={x + CELL}
            y2={y + h}
            stroke="#ffffff33"
            strokeWidth="2"
          />
          <line
            x1={x + w - CELL}
            y1={y}
            x2={x + w - CELL}
            y2={y + h}
            stroke="#ffffff33"
            strokeWidth="2"
          />
        </g>
      );
    }

    return (
      <g key={p.key} opacity={opacity}>
        <rect
          x={x}
          y={y}
          width={w}
          height={h}
          rx="8"
          fill={fill}
          stroke={stroke}
          strokeWidth={highlight ? 3 : 1.5}
        />
        {highlight && w >= 30 && h >= 20 && (
          <text
            x={x + w / 2}
            y={y + h / 2 + 4}
            textAnchor="middle"
            fontSize="10"
            fontWeight="800"
            fill={p.color === "White" ? "#111" : "#fff"}
          >
            {p.label}
          </text>
        )}
      </g>
    );
  };

  return (
    <div style={{ ...S.card, padding: 16 }}>
      <div style={{ marginBottom: 10, display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
        <span style={{ ...S.badge, background: T.blue }}>Top View Step Image</span>
        <span style={{ color: T.muted, fontSize: 12, fontWeight: 700 }}>
          Current step highlighted in yellow
        </span>
      </div>

      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{
          width: "100%",
          maxWidth: 520,
          height: "auto",
          background: "#0a0a0a",
          border: `1px solid ${T.border}`,
          borderRadius: 10,
        }}
      >
        {Array.from({ length: GRID_W }).map((_, i) => (
          <line
            key={`v-${i}`}
            x1={i * CELL}
            y1={0}
            x2={i * CELL}
            y2={height}
            stroke="#ffffff12"
          />
        ))}
        {Array.from({ length: GRID_L }).map((_, i) => (
          <line
            key={`h-${i}`}
            x1={0}
            y1={i * CELL}
            x2={width}
            y2={i * CELL}
            stroke="#ffffff12"
          />
        ))}

        {all.map((p) => drawPlacement(p, currentKeys.has(p.key)))}

        {Array.from({ length: GRID_W }).map((_, i) => (
          <text
            key={`w-${i + 1}`}
            x={i * CELL + CELL / 2}
            y={14}
            textAnchor="middle"
            fontSize="10"
            fontWeight="800"
            fill={T.muted}
          >
            W{i + 1}
          </text>
        ))}

        {Array.from({ length: GRID_L }).map((_, i) => (
          <text
            key={`l-${i + 1}`}
            x={6}
            y={i * CELL + CELL / 2 + 3}
            fontSize="9"
            fontWeight="800"
            fill={T.muted}
          >
            L{i + 1}
          </text>
        ))}
      </svg>
    </div>
  );
}

function Header({ totalPieces }) {
  return (
    <header
      style={{
        background: T.red,
        padding: "20px 24px",
        display: "flex",
        alignItems: "center",
        gap: 16,
        borderBottom: `4px solid ${T.yellow}`,
      }}
    >
      <div
        aria-hidden="true"
        style={{
          background: T.yellow,
          borderRadius: "50%",
          width: 44,
          height: 44,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 22,
          fontWeight: 900,
          color: T.red,
          boxShadow: "0 3px 0 #b8a000",
        }}
      >
        ⬡
      </div>
      <div>
        <div
          style={{
            fontSize: 10,
            letterSpacing: "3px",
            color: T.yellow,
            textTransform: "uppercase",
            fontWeight: 800,
          }}
        >
          Studio Step Planner
        </div>
        <h1
          style={{
            margin: 0,
            fontSize: 22,
            fontWeight: 900,
            letterSpacing: "-0.3px",
            color: "white",
          }}
        >
          2012 Toyota Camry SE
        </h1>
      </div>
      <div style={{ marginLeft: "auto", textAlign: "right" }}>
        <div
          style={{
            fontSize: 10,
            color: "rgba(255,255,255,0.72)",
            letterSpacing: "2px",
            fontWeight: 700,
          }}
        >
          TOTAL
        </div>
        <div style={{ fontSize: 16, fontWeight: 900, color: T.yellow }}>
          {totalPieces} PCS
        </div>
      </div>
    </header>
  );
}

function SpecsBar({ totalPieces, uniqueParts }) {
  const specs = [
    ["FOOTPRINT", "8 × 18 studs"],
    ["TOTAL PIECES", `${totalPieces}`],
    ["UNIQUE PARTS", `${uniqueParts} lots`],
    ["LAYERS", "8 build stages"],
    ["GRID", "W1–W8 / L1–L18"],
    ["VIEW", "Top-down step images"],
  ];

  return (
    <div
      style={{
        background: T.bg1,
        borderBottom: `1px solid ${T.border}`,
        display: "flex",
        padding: "10px 24px",
        gap: 24,
        fontSize: 12,
        letterSpacing: "0.2px",
        color: T.muted,
        overflowX: "auto",
        whiteSpace: "nowrap",
        fontWeight: 700,
      }}
    >
      {specs.map(([label, val]) => (
        <div key={label}>
          <span style={{ color: T.yellow }}>{label}</span>
          <span style={{ color: T.text, marginLeft: 8 }}>{val}</span>
        </div>
      ))}
    </div>
  );
}

function Tabs({ active, onChange }) {
  return (
    <div
      role="tablist"
      aria-label="Guide sections"
      style={{
        display: "flex",
        borderBottom: `2px solid ${T.border}`,
        padding: "0 24px",
      }}
    >
      {[
        ["steps", "▶ Step Images"],
        ["parts", "◈ Parts List"],
      ].map(([id, label]) => (
        <button
          key={id}
          id={`tab-${id}`}
          role="tab"
          aria-selected={active === id}
          aria-controls={`panel-${id}`}
          onClick={() => onChange(id)}
          style={{
            ...S.btn,
            background: "none",
            borderBottom: active === id ? `3px solid ${T.yellow}` : "3px solid transparent",
            color: active === id ? T.yellow : T.dim,
            padding: "14px 20px",
            textTransform: "uppercase",
            marginBottom: -2,
          }}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function StepSidebar({ activeStep, onChange }) {
  return (
    <nav
      aria-label="Build steps"
      style={{
        width: 240,
        background: T.bg1,
        borderRight: `1px solid ${T.border}`,
        padding: "12px 0",
        flexShrink: 0,
        overflowY: "auto",
      }}
    >
      {stepData.map((s) => (
        <button
          key={s.id}
          aria-current={activeStep === s.id ? "step" : undefined}
          onClick={() => onChange(s.id)}
          style={{
            ...S.btn,
            display: "block",
            width: "100%",
            background: activeStep === s.id ? T.bg2 : "none",
            borderLeft: activeStep === s.id ? `3px solid ${T.yellow}` : "3px solid transparent",
            color: activeStep === s.id ? T.text : T.muted,
            padding: "12px 16px",
            textAlign: "left",
          }}
        >
          <div
            style={{
              color: activeStep === s.id ? T.yellow : "#3a3a3a",
              fontSize: 10,
              marginBottom: 4,
              fontWeight: 800,
            }}
          >
            STEP {s.id}
          </div>
          <div style={{ fontWeight: activeStep === s.id ? 800 : 700, fontSize: 13 }}>
            {s.name}
          </div>
        </button>
      ))}
    </nav>
  );
}

function StepDetail({ step, stepIndex, onPrev, onNext }) {
  const isFirst = step.id === 1;
  const isLast = step.id === stepData.length;

  return (
    <div
      id="panel-steps"
      role="tabpanel"
      aria-labelledby="tab-steps"
      style={{ flex: 1, padding: "24px", overflowY: "auto" }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          marginBottom: 10,
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            background: T.red,
            borderRadius: 8,
            width: 38,
            height: 38,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 16,
            fontWeight: 900,
            color: "white",
            boxShadow: `0 3px 0 ${T.redDark}`,
            flexShrink: 0,
          }}
        >
          {step.id}
        </div>
        <div>
          <span style={S.label}>Build Step</span>
          <h2 style={{ margin: 0, fontSize: 22, fontWeight: 900, color: T.text }}>
            {step.name}
          </h2>
        </div>
        <div
          style={{
            ...S.card,
            marginLeft: "auto",
            alignSelf: "flex-start",
            padding: "7px 12px",
            fontSize: 12,
            color: T.muted,
            fontWeight: 800,
          }}
        >
          {step.studs}
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 22 }}>
        <div style={{ flex: 1, height: 5, background: T.border, borderRadius: 999 }}>
          <div
            style={{
              height: "100%",
              borderRadius: 999,
              background: T.yellow,
              width: `${(step.id / stepData.length) * 100}%`,
              transition: "width 0.3s",
            }}
          />
        </div>
        <span style={{ fontSize: 11, color: T.muted, whiteSpace: "nowrap", fontWeight: 800 }}>
          Step {step.id} of {stepData.length}
        </span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "minmax(320px, 560px) 1fr", gap: 18, alignItems: "start" }}>
        <StepCanvas stepIndex={stepIndex} />

        <div style={{ display: "grid", gap: 14 }}>
          <div style={{ ...S.card, padding: 16 }}>
            <div style={{ ...S.label, marginBottom: 10 }}>Build Summary</div>
            <div style={{ color: T.textSoft, lineHeight: 1.7, fontSize: 14, fontWeight: 600 }}>
              {step.summary}
            </div>
          </div>

          <div style={{ ...S.card, padding: 16 }}>
            <div style={{ ...S.label, marginBottom: 10 }}>Placement Instructions</div>
            <ol style={{ margin: 0, paddingLeft: 18, color: T.textSoft, fontSize: 14, lineHeight: 1.8, fontWeight: 600 }}>
              {step.instructions.map((line, i) => (
                <li key={i} style={{ marginBottom: 8 }}>
                  {line}
                </li>
              ))}
            </ol>
          </div>

          <div style={{ ...S.card, padding: 16 }}>
            <div style={{ ...S.label, marginBottom: 10 }}>Placement Note</div>
            <div style={{ color: T.muted, lineHeight: 1.7, fontSize: 13, fontWeight: 700 }}>
              {step.note}
            </div>
          </div>

          <div
            style={{
              background: T.blueBg,
              borderLeft: `3px solid ${T.blue}`,
              borderRadius: "0 8px 8px 0",
              padding: "10px 12px",
            }}
          >
            <div style={{ color: T.blue, fontSize: 11, fontWeight: 800, marginBottom: 4 }}>
              STUDIO TIP
            </div>
            <div style={{ color: T.textSoft, fontSize: 13, lineHeight: 1.7, fontWeight: 600 }}>
              Build the highlighted step using the grid image first, then fine-tune piece geometry in Studio using snap points and side view.
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 18 }}>
        <span style={S.label}>Parts Required — This Step</span>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))",
            gap: 10,
            marginBottom: 24,
          }}
        >
          {step.parts.map((part, i) => (
            <div
              key={`${part.id}-${part.color}-${i}`}
              style={{
                ...S.card,
                padding: "12px 14px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <div style={{ fontSize: 10, color: T.dim, letterSpacing: "1px", fontWeight: 800 }}>
                  #{part.id}
                </div>
                <div style={{ fontSize: 14, color: T.text, fontWeight: 800 }}>{part.name}</div>
                <div style={{ fontSize: 11, color: T.muted, fontWeight: 700 }}>{part.color}</div>
              </div>
              <div style={S.badge}>×{part.qty}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
        <button
          onClick={onPrev}
          disabled={isFirst}
          aria-label={isFirst ? "Already at first step" : `Go to step ${step.id - 1}`}
          style={{
            ...S.btn,
            background: isFirst ? T.bg3 : T.bg2,
            border: `1px solid ${T.border}`,
            color: isFirst ? T.dim : T.text,
            padding: "10px 18px",
            cursor: isFirst ? "default" : "pointer",
          }}
        >
          ← Previous
        </button>
        <button
          onClick={onNext}
          disabled={isLast}
          aria-label={isLast ? "Already at last step" : `Go to step ${step.id + 1}`}
          style={{
            ...S.btn,
            background: isLast ? T.bg3 : T.red,
            color: isLast ? T.dim : "white",
            padding: "10px 18px",
            cursor: isLast ? "default" : "pointer",
            boxShadow: isLast ? "none" : `0 3px 0 ${T.redDark}`,
          }}
        >
          Next Step →
        </button>
      </div>
    </div>
  );
}

function PartsTable({ parts }) {
  const total = parts.reduce((a, p) => a + p.qty, 0);

  return (
    <div id="panel-parts" role="tabpanel" aria-labelledby="tab-parts" style={{ padding: 24 }}>
      <div style={{ overflowX: "auto", WebkitOverflowScrolling: "touch" }}>
        <div
          style={{
            background: "#0a0a0a",
            border: `1px solid ${T.border}`,
            borderRadius: 10,
            overflow: "hidden",
            minWidth: 560,
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "100px 1fr 180px 70px",
              background: T.bg1,
              borderBottom: `1px solid ${T.border}`,
              padding: "10px 18px",
              fontSize: 10,
              letterSpacing: "2px",
              color: T.dim,
              textTransform: "uppercase",
              fontWeight: 900,
            }}
          >
            <div>Part #</div>
            <div>Name</div>
            <div>Color</div>
            <div style={{ textAlign: "center" }}>Qty</div>
          </div>

          {parts.map((part, i) => (
            <div
              key={`${part.id}-${part.color}`}
              style={{
                display: "grid",
                gridTemplateColumns: "100px 1fr 180px 70px",
                padding: "12px 18px",
                background: i % 2 === 0 ? "#0d0d0d" : "#0a0a0a",
                borderBottom: "1px solid #151515",
                alignItems: "center",
                fontSize: 13,
              }}
            >
              <div style={{ color: T.yellow, fontWeight: 900, fontSize: 11 }}>{part.id}</div>
              <div style={{ color: T.text, fontWeight: 800 }}>{part.name}</div>
              <div style={{ color: T.muted, fontSize: 12, fontWeight: 700 }}>{part.color}</div>
              <div style={{ textAlign: "center" }}>
                <span style={S.badge}>{part.qty}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          marginTop: 14,
          padding: "12px 18px",
          background: T.bg1,
          border: `1px solid ${T.border}`,
          borderRadius: 10,
          fontSize: 12,
          color: T.muted,
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 8,
          fontWeight: 700,
        }}
      >
        <span>{parts.length} unique part/color lots</span>
        <span style={{ color: T.yellow }}>
          Total pieces: <strong style={{ color: T.text }}>{total}</strong>
        </span>
      </div>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("steps");
  const [activeStep, setActiveStep] = useState(1);

  const parts = useMemo(() => allParts(), []);
  const totalPieces = useMemo(() => parts.reduce((a, p) => a + p.qty, 0), [parts]);
  const uniqueParts = parts.length;
  const computedBudget = useMemo(() => budgetByCategory(), []);
  const step = stepData.find((s) => s.id === activeStep) ?? stepData[0];
  const stepIndex = stepData.findIndex((s) => s.id === activeStep);

  return (
    <div
      style={{
        fontFamily:
          'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        background: T.bg,
        minHeight: "100vh",
        color: T.text,
      }}
    >
      <Header totalPieces={totalPieces} />
      <SpecsBar totalPieces={totalPieces} uniqueParts={uniqueParts} />

      <div
        style={{
          margin: "20px 24px 0",
          ...S.card,
          padding: "18px 20px",
          display: "grid",
          gap: 10,
        }}
      >
        <div style={{ ...S.label, marginBottom: 0 }}>How to use this in Studio</div>
        <div style={{ color: T.textSoft, fontSize: 14, lineHeight: 1.7, fontWeight: 600 }}>
          Use each step image as a top-down placement map. Build the highlighted parts first, then adjust exact geometry in side and perspective view in BrickLink Studio. The grid is fixed at W1–W8 across and L1–L18 front to rear.
        </div>
        <div style={{ display: "flex", gap: 18, flexWrap: "wrap", color: T.muted, fontSize: 12, fontWeight: 700 }}>
          {computedBudget.map((b) => (
            <span key={b.section}>
              {b.section}: <span style={{ color: T.text }}>{b.count}</span>
            </span>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 20 }}>
        <Tabs active={tab} onChange={setTab} />

        {tab === "steps" && (
          <div style={{ display: "flex", minHeight: "calc(100vh - 220px)" }}>
            <StepSidebar activeStep={activeStep} onChange={setActiveStep} />
            <StepDetail
              step={step}
              stepIndex={stepIndex}
              onPrev={() => setActiveStep((s) => Math.max(1, s - 1))}
              onNext={() => setActiveStep((s) => Math.min(stepData.length, s + 1))}
            />
          </div>
        )}

        {tab === "parts" && <PartsTable parts={parts} />}
      </div>
    </div>
  );
}