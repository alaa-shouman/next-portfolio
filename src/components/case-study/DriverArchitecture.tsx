const boxes = [
  { x: 20, y: 40, w: 190, h: 74, title: "Driver app", sub: "React Native · Expo" },
  { x: 290, y: 40, w: 220, h: 74, title: "Driver API", sub: "Django · WebSockets" },
  { x: 590, y: 40, w: 190, h: 74, title: "PostgreSQL", sub: "managed, same region" },
  { x: 290, y: 186, w: 220, h: 74, title: "Status pipeline", sub: "ordering guard · one writer" },
  { x: 590, y: 186, w: 190, h: 74, title: "Webhook outbox", sub: "signed · retries · dead letter" },
  { x: 20, y: 186, w: 190, h: 74, title: "Dispatch", sub: "groups orders into trips" },
  { x: 590, y: 316, w: 190, h: 64, title: "Customer systems", sub: "business integrations" },
  { x: 290, y: 316, w: 220, h: 64, title: "Jobs + audit", sub: "flags bad orders" },
  { x: 20, y: 316, w: 190, h: 64, title: "Accounting", sub: "invoices + driver bills" },
];

const arrows = [
  { d: "M210 70 H286", label: "offers, GPS", lx: 250, ly: 62 },
  { d: "M290 88 H214", label: "", lx: 0, ly: 0 },
  { d: "M510 77 H586", label: "", lx: 0, ly: 0 },
  { d: "M400 114 V182", label: "status events", lx: 410, ly: 155 },
  { d: "M510 223 H586", label: "", lx: 0, ly: 0 },
  { d: "M685 260 V312", label: "", lx: 0, ly: 0 },
  { d: "M210 196 L288 108", label: "trips", lx: 232, ly: 140 },
  { d: "M290 348 H214", label: "push", lx: 250, ly: 340 },
];

const DriverArchitecture = ({ accent }: { accent: string }) => (
  <figure className="mt-6 -mx-6 overflow-x-auto px-6 md:mx-0 md:px-0">
    <svg
      viewBox="0 0 800 400"
      role="img"
      aria-labelledby="arch-title arch-desc"
      className="h-auto w-full min-w-[640px] rounded-2xl border border-border bg-secondary-background"
    >
      <title id="arch-title">WEEL Driver architecture</title>
      <desc id="arch-desc">
        The driver app talks to the Driver API over WebSockets. The API runs in the same region as PostgreSQL. Status
        events go through one pipeline with an ordering guard into a signed webhook outbox that delivers to customer systems.
        Dispatch builds and offers trips. Jobs audit orders and push invoices and driver bills to the accounting system.
      </desc>
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="rgba(255,255,255,0.5)" />
        </marker>
      </defs>
      {arrows.map((a, i) => (
        <g key={i}>
          <path d={a.d} stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" fill="none" markerEnd="url(#arrow)" />
          {a.label && (
            <text x={a.lx} y={a.ly} fill="rgba(255,255,255,0.5)" fontSize="11" textAnchor={a.lx > 400 ? "start" : "middle"}>
              {a.label}
            </text>
          )}
        </g>
      ))}
      {boxes.map((b) => (
        <g key={b.title}>
          <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="12" fill="#0b0b0b" stroke={accent} strokeOpacity="0.55" />
          <text x={b.x + 16} y={b.y + 30} fill="#fff" fontSize="15" fontWeight="600">
            {b.title}
          </text>
          <text x={b.x + 16} y={b.y + 52} fill="rgba(255,255,255,0.55)" fontSize="12">
            {b.sub}
          </text>
        </g>
      ))}
    </svg>
  </figure>
);

export default DriverArchitecture;
