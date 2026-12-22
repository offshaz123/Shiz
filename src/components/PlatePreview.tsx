import { useId } from "react";
import { site } from "@/lib/site";
import { showFontOf } from "@/lib/show-fonts";
import { HEX_INSET, MARGIN, fontFor, hexPoints, legalLayout, plateLines, showFontSize } from "@/lib/plate-layout";
import { type FlagId, type PlateConfig, allStyles, badges, plateText, sizeOf, styles } from "@/lib/plates";

function Flag({ badge, w, h }: { badge: FlagId; w: number; h: number }) {
  if (badge === "uk")
    return (
      <g>
        <rect width={w} height={h} fill="#012169" />
        <path d={`M0 0 L${w} ${h} M${w} 0 L0 ${h}`} stroke="#fff" strokeWidth={h * 0.2} />
        <path d={`M0 0 L${w} ${h} M${w} 0 L0 ${h}`} stroke="#C8102E" strokeWidth={h * 0.07} />
        <path d={`M${w / 2} 0 V${h} M0 ${h / 2} H${w}`} stroke="#fff" strokeWidth={h * 0.32} />
        <path d={`M${w / 2} 0 V${h} M0 ${h / 2} H${w}`} stroke="#C8102E" strokeWidth={h * 0.18} />
      </g>
    );
  if (badge === "eng")
    return (
      <g>
        <rect width={w} height={h} fill="#fff" />
        <path d={`M${w / 2} 0 V${h} M0 ${h / 2} H${w}`} stroke="#CE1124" strokeWidth={h * 0.22} />
      </g>
    );
  if (badge === "sco")
    return (
      <g>
        <rect width={w} height={h} fill="#005EB8" />
        <path d={`M0 0 L${w} ${h} M${w} 0 L0 ${h}`} stroke="#fff" strokeWidth={h * 0.2} />
      </g>
    );
  if (badge === "cym")
    return (
      <g>
        <rect width={w} height={h / 2} fill="#fff" />
        <rect y={h / 2} width={w} height={h / 2} fill="#00B140" />
        <path
          d={`M${w * 0.2} ${h * 0.7} Q${w * 0.35} ${h * 0.25} ${w * 0.55} ${h * 0.4} L${w * 0.8} ${h * 0.22} L${w * 0.7} ${h * 0.5} Q${w * 0.6} ${h * 0.8} ${w * 0.3} ${h * 0.78} Z`}
          fill="#D30731"
        />
      </g>
    );
  return null;
}

export function PlatePreview({
  config,
  side,
  label,
  className = "",
  style: css,
}: {
  config: PlateConfig;
  side: "front" | "rear";
  // Show this text exactly as given instead of the formatted registration.
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const uid = useId().replace(/:/g, "");
  const reg = label ?? (plateText(config) || (config.type === "show" ? "YOUR TEXT" : "YOUR REG"));
  const style = allStyles.find((s) => s.id === config.style) ?? styles[0];
  // Drawn in millimetres: 520 × 111 for a standard plate, shorter for small hex plates.
  const size = sizeOf(config);
  const { width: w, height: h, hex } = size;
  // Hex and two-line plates have no room for a flag; hex plates no border either.
  const badge = size.badge ? (badges.find((b) => b.id === config.badge) ?? badges[0]) : badges[0];
  const border = size.border && config.border === "black";
  // One badge panel on the left, the same width whether it's the green
  // strip or a flag. Never more than one.
  const bandW = badge.id === "none" ? 0 : 50;
  const left = bandW;
  const cx = left + (w - left) / 2;
  const available = w - left - MARGIN * 2 - (hex ? HEX_INSET * 2 : 0);
  // Drawn 3mm in with a 6mm rounded edge, so the corners are softened but the
  // plate still fills its full size.
  const outline = hex ? hexPoints(w - 6, h - 6).map(([x, y]) => `${x + 3},${y + 3}`).join(" ") : "";
  // Road-legal plates use the real layout (79mm characters in 50mm spaces);
  // show plates keep the customer's spacing, shrunk if needed to fit.
  // Motorbike and 4x4 / import plates are on two lines.
  const legal = config.type !== "show";
  const dims = { charH: size.charH, charW: size.charW, gap: size.gap };
  const lines = plateLines(reg, size.lines);
  const layouts = legal ? lines.map((l) => legalLayout(l, dims)) : null;
  const scale = layouts ? Math.min(1, ...layouts.map((l) => available / l.width)) : 1;
  // Show plates can use another font (lib/show-fonts): wider fonts are drawn smaller to fit.
  const showFont = showFontOf(legal ? undefined : config.font);
  const fontSize = layouts
    ? fontFor(dims) * scale
    : Math.min(...lines.map((l) => showFontSize(l, available, 2, fontFor(dims) * showFont.width))) / showFont.width;
  const capH = fontSize * 0.7;
  // Two lines sit 2mm above centre, leaving room for the maker's mark (margins stay at least 11mm).
  const top = (h - (capH * 2 + size.lineGap)) / 2 - 2;
  const baselines = lines.length === 1 ? [h / 2 + fontSize * 0.35] : [top + capH, top + capH * 2 + size.lineGap];

  const gel = style.look === "gel";
  const textFill = gel ? `url(#gel-${uid})` : "#111";
  const d = style.depth;

  // The registration, drawn once for the letters and again (gel only) for their shine.
  const lettering = (fill: string, filter?: string) => (
    <g fill={fill} filter={filter}>
      {lines.map((line, li) => {
        const layout = layouts?.[li];
        if (!layout)
          return (
            <text
              key={li}
              x={cx}
              y={baselines[li]}
              textAnchor="middle"
              fontFamily={showFont.css}
              fontWeight={showFont.weight}
              fontSize={fontSize}
              letterSpacing="2"
              // Keep every space the customer typed (SVG collapses them otherwise).
              style={{ whiteSpace: "pre" }}
            >
              {line}
            </text>
          );
        const start = cx - (layout.width * scale) / 2;
        return layout.cells.map((cell, i) => (
          <text
            key={`${li}-${i}`}
            x={start + cell.centre * scale}
            y={baselines[li]}
            textAnchor="middle"
            fontFamily="var(--font-plate)"
            fontWeight="600"
            fontSize={fontSize}
            {...(cell.squeeze < 1 && { textLength: dims.charW * scale, lengthAdjust: "spacingAndGlyphs" })}
          >
            {cell.ch}
          </text>
        ));
      })}
    </g>
  );

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className={className}
      // Smaller plates (short hex, motorbike, square) are drawn to scale against a standard one.
      style={w < 520 ? { maxWidth: `${(w / 520) * 100}%`, marginInline: "auto", display: "block", ...css } : css}
      role="img"
      aria-label={`${side === "front" ? "Front" : "Rear"} plate preview: ${reg}`}
    >
      <defs>
        <linearGradient id={`gel-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b3b3b" />
          <stop offset="0.35" stopColor="#0a0a0a" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <linearGradient id={`sheen-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`gel-hi-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="0.42" stopColor="#fff" stopOpacity="0.1" />
          <stop offset="0.46" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        {gel && (
          // Resin gel is domed: light it like a rounded, glossy surface, then add the shadow.
          <filter id={`gloss-${uid}`} x="-5%" y="-10%" width="115%" height="140%" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceAlpha" stdDeviation={1.2 + d * 0.5} result="dome" />
            <feSpecularLighting
              in="dome"
              surfaceScale={3 + d * 1.5}
              specularConstant="1.5"
              specularExponent="16"
              lightingColor="#fff"
              result="spec"
            >
              <feDistantLight azimuth="255" elevation="50" />
            </feSpecularLighting>
            <feComposite in="spec" in2="SourceAlpha" operator="in" result="shine" />
            <feComposite in="SourceGraphic" in2="shine" operator="arithmetic" k2="1" k3="0.9" result="lit" />
            <feDropShadow in="lit" dx={d * 0.4} dy={d * 1.2} stdDeviation={0.6 + d * 0.5} floodOpacity="0.45" />
          </filter>
        )}
        {d > 0 && !gel && (
          <filter id={`raised-${uid}`} x="-5%" y="-5%" width="115%" height="140%">
            {style.look === "acrylic" && (
              <feDropShadow dx={d * 0.6} dy={d} stdDeviation="0" floodColor="#4a4a4a" floodOpacity="1" />
            )}
            <feDropShadow dx={d * 0.4} dy={d * 1.2} stdDeviation={0.6 + d * 0.5} floodOpacity="0.45" />
          </filter>
        )}
      </defs>

      {hex ? (
        <>
          <polygon points={outline} strokeLinejoin="round" strokeWidth="6" stroke={side === "front" ? "var(--plate-front)" : "var(--plate-rear)"} fill={side === "front" ? "var(--plate-front)" : "var(--plate-rear)"} />
          <polygon points={outline} fill={`url(#sheen-${uid})`} />
          {/* A faint edge so the pointed ends show against a white page. */}
          <polygon points={hexPoints(w - 1, h - 1).map(([x, y]) => `${x + 0.5},${y + 0.5}`).join(" ")} fill="none" stroke="rgba(0,0,0,0.18)" strokeWidth="1" strokeLinejoin="round" />
        </>
      ) : (
        <>
          <rect width={w} height={h} rx="7" fill={side === "front" ? "var(--plate-front)" : "var(--plate-rear)"} />
          <rect width={w} height={h} rx="7" fill={`url(#sheen-${uid})`} />
        </>
      )}

      {bandW > 0 && (
        <g>
          <rect x="3" y="3" width={bandW - 3} height={h - 6} rx="5" fill={badge.green ? "#00a651" : "#0b3c91"} />
          {badge.flag && (
            <g transform={`translate(${bandW / 2 - 15} ${h / 2 - 32})`}>
              <Flag badge={badge.flag} w={30} h={20} />
            </g>
          )}
          {badge.code && (
            <text
              x={bandW / 2 + 1.5}
              y={badge.flag ? h / 2 + 26 : h / 2 + 9}
              textAnchor="middle"
              fontFamily="var(--font-plate)"
              fontWeight="600"
              fontSize={badge.flag ? (badge.code.length > 2 ? 15 : 19) : 26}
              fill="#fff"
            >
              {badge.code}
            </text>
          )}
        </g>
      )}

      {border && (
        <rect x="5" y="5" width={w - 10} height={h - 10} rx="5" fill="none" stroke="#111" strokeWidth="3" />
      )}

      {lettering(textFill, d > 0 ? `url(#${gel ? "gloss" : "raised"}-${uid})` : undefined)}
      {/* The light catching the top of the domed gel. */}
      {gel && lettering(`url(#gel-hi-${uid})`)}

      <text
        x={cx}
        y={h - 5}
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="6"
        fill="#444"
      >
        {config.type === "show" ? "SHOW PLATE · NOT FOR ROAD USE" : `${site.name.toUpperCase()} ${site.postcode} · BS AU 145e`}
      </text>
    </svg>
  );
}
