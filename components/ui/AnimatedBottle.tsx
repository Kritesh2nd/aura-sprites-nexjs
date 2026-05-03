"use client";

interface AnimatedBottleProps {
  type: "vodka" | "whiski" | "soju";
  size?: "sm" | "md" | "lg" | "xl";
  animated?: boolean;
}

const bottleConfigs = {
  vodka: {
    bodyColor: "#1a4a7a",
    liquidColor: "#e0f4ff",
    liquidOpacity: 0.85,
    labelColor: "#0ea5e9",
    accent: "#7dd3fc",
    capColor: "#silver",
    glow: "#0ea5e9",
    liquidLevel: 70,
    shape: "slim",
  },
  whiski: {
    bodyColor: "#3d1f0a",
    liquidColor: "#c45a00",
    liquidOpacity: 0.9,
    labelColor: "#d97706",
    accent: "#fcd34d",
    capColor: "#gold",
    glow: "#d97706",
    liquidLevel: 65,
    shape: "wide",
  },
  soju: {
    bodyColor: "#0a2810",
    liquidColor: "#b0e8c0",
    liquidOpacity: 0.8,
    labelColor: "#059669",
    accent: "#6ee7b7",
    capColor: "#silver",
    glow: "#059669",
    liquidLevel: 75,
    shape: "medium",
  },
};

const sizeMap = {
  sm: { width: 120, height: 280 },
  md: { width: 160, height: 380 },
  lg: { width: 200, height: 480 },
  xl: { width: 260, height: 600 },
};

export default function AnimatedBottle({ type, size = "md", animated = true }: AnimatedBottleProps) {
  const config = bottleConfigs[type];
  const { width, height } = sizeMap[size];

  const bw = width;
  const bh = height;
  const cx = bw / 2;

  // Body dimensions
  const bodyW = type === "whiski" ? bw * 0.72 : type === "soju" ? bw * 0.65 : bw * 0.58;
  const bodyH = bh * 0.62;
  const bodyX = cx - bodyW / 2;
  const bodyY = bh * 0.28;

  // Neck dimensions
  const neckW = bodyW * 0.35;
  const neckH = bh * 0.18;
  const neckX = cx - neckW / 2;
  const neckY = bodyY - neckH;

  // Cap
  const capW = neckW * 1.1;
  const capH = bh * 0.07;
  const capX = cx - capW / 2;
  const capY = neckY - capH;

  // Liquid level
  const liquidH = bodyH * (config.liquidLevel / 100);
  const liquidY = bodyY + (bodyH - liquidH);

  const gradId = `grad-${type}`;
  const liquidGradId = `liquid-${type}`;
  const glowId = `glow-${type}`;
  const labelGradId = `label-${type}`;

  return (
    <div
      className={animated ? "animate-float" : ""}
      style={{ width: bw, height: bh, position: "relative" }}
    >
      {/* Ambient glow */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          width: bw * 1.5,
          height: bh * 0.8,
          background: `radial-gradient(ellipse, ${config.glow}33 0%, transparent 70%)`,
          pointerEvents: "none",
          animation: animated ? "pulse-glow 3s ease-in-out infinite" : undefined,
        }}
      />

      <svg
        width={bw}
        height={bh}
        viewBox={`0 0 ${bw} ${bh}`}
        xmlns="http://www.w3.org/2000/svg"
        style={{ filter: `drop-shadow(0 10px 40px ${config.glow}55)` }}
      >
        <defs>
          {/* Body gradient */}
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.05" />
            <stop offset="30%" stopColor={config.bodyColor} stopOpacity="1" />
            <stop offset="70%" stopColor={config.bodyColor} stopOpacity="0.9" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.4" />
          </linearGradient>

          {/* Liquid gradient */}
          <linearGradient id={liquidGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={config.accent} stopOpacity={config.liquidOpacity * 0.7} />
            <stop offset="50%" stopColor={config.liquidColor} stopOpacity={config.liquidOpacity} />
            <stop offset="100%" stopColor={config.bodyColor} stopOpacity="0.6" />
          </linearGradient>

          {/* Label gradient */}
          <linearGradient id={labelGradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={config.labelColor} stopOpacity="0.9" />
            <stop offset="100%" stopColor={config.bodyColor} stopOpacity="0.6" />
          </linearGradient>

          {/* Glow filter */}
          <filter id={glowId} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Clip paths */}
          <clipPath id={`body-clip-${type}`}>
            <rect x={bodyX} y={bodyY} width={bodyW} height={bodyH} rx={type === "soju" ? bodyW * 0.08 : bodyW * 0.05} />
          </clipPath>
        </defs>

        {/* Cap shadow */}
        <ellipse cx={cx} cy={capY + capH} rx={capW / 2} ry={3} fill="#000" opacity="0.3" />

        {/* Cap */}
        <rect
          x={capX}
          y={capY}
          width={capW}
          height={capH}
          rx={3}
          fill={type === "whiski" ? "#9a7820" : "#9ca3af"}
        />
        {/* Cap highlight */}
        <rect
          x={capX + 2}
          y={capY + 2}
          width={capW - 4}
          height={capH / 3}
          rx={2}
          fill="white"
          opacity="0.15"
        />

        {/* Neck */}
        <path
          d={`M ${neckX} ${neckY + neckH} 
              L ${neckX + (bodyW - neckW) / 2} ${bodyY}
              L ${neckX + neckW + (bodyW - neckW) / 2} ${bodyY}
              L ${neckX + neckW} ${neckY + neckH} Z`}
          fill={`url(#${gradId})`}
          stroke={config.accent}
          strokeWidth="0.5"
          strokeOpacity="0.3"
        />
        <rect
          x={neckX}
          y={neckY}
          width={neckW}
          height={neckH}
          rx={neckW * 0.1}
          fill={`url(#${gradId})`}
          stroke={config.accent}
          strokeWidth="0.5"
          strokeOpacity="0.3"
        />

        {/* Bottle body */}
        <rect
          x={bodyX}
          y={bodyY}
          width={bodyW}
          height={bodyH}
          rx={type === "soju" ? bodyW * 0.08 : bodyW * 0.05}
          fill={`url(#${gradId})`}
          stroke={config.accent}
          strokeWidth="0.8"
          strokeOpacity="0.25"
        />

        {/* Liquid inside */}
        <rect
          x={bodyX + 2}
          y={liquidY}
          width={bodyW - 4}
          height={liquidH - 2}
          rx={type === "soju" ? bodyW * 0.07 : bodyW * 0.04}
          fill={`url(#${liquidGradId})`}
          clipPath={`url(#body-clip-${type})`}
        />

        {/* Liquid surface shimmer */}
        <ellipse
          cx={cx}
          cy={liquidY + 4}
          rx={bodyW / 2 - 4}
          ry={4}
          fill={config.accent}
          opacity="0.5"
        />

        {/* Label area */}
        <rect
          x={bodyX + bodyW * 0.08}
          y={bodyY + bodyH * 0.1}
          width={bodyW * 0.84}
          height={bodyH * 0.42}
          rx={4}
          fill={`url(#${labelGradId})`}
          opacity="0.9"
        />

        {/* Label content - Brand name */}
        <text
          x={cx}
          y={bodyY + bodyH * 0.24}
          textAnchor="middle"
          fontFamily="Georgia, serif"
          fontWeight="700"
          fontSize={bodyW * 0.13}
          fill="white"
          opacity="0.95"
          letterSpacing="3"
        >
          AURA
        </text>

        {/* Spirit type */}
        <text
          x={cx}
          y={bodyY + bodyH * 0.34}
          textAnchor="middle"
          fontFamily="Georgia, serif"
          fontSize={bodyW * 0.09}
          fill={config.accent}
          letterSpacing="4"
        >
          {type.toUpperCase()}
        </text>

        {/* Decorative divider on label */}
        <line
          x1={bodyX + bodyW * 0.2}
          y1={bodyY + bodyH * 0.38}
          x2={bodyX + bodyW * 0.8}
          y2={bodyY + bodyH * 0.38}
          stroke={config.accent}
          strokeWidth="0.8"
          opacity="0.6"
        />

        {/* ABV text */}
        <text
          x={cx}
          y={bodyY + bodyH * 0.47}
          textAnchor="middle"
          fontFamily="sans-serif"
          fontSize={bodyW * 0.07}
          fill="white"
          opacity="0.6"
          letterSpacing="2"
        >
          {type === "vodka" ? "40% ABV" : type === "whiski" ? "46% ABV" : "25% ABV"}
        </text>

        {/* Glass highlight - left */}
        <rect
          x={bodyX + 4}
          y={bodyY + 8}
          width={8}
          height={bodyH * 0.6}
          rx={4}
          fill="white"
          opacity="0.08"
        />

        {/* Glass highlight - top right */}
        <ellipse
          cx={bodyX + bodyW * 0.75}
          cy={bodyY + bodyH * 0.08}
          rx={bodyW * 0.08}
          ry={bodyH * 0.03}
          fill="white"
          opacity="0.12"
        />

        {/* Bottom shadow */}
        <ellipse
          cx={cx}
          cy={bodyY + bodyH - 5}
          rx={bodyW / 2 - 5}
          ry={8}
          fill="#000"
          opacity="0.2"
        />

        {/* Punt (bottle bottom indentation for premium look) */}
        <ellipse
          cx={cx}
          cy={bodyY + bodyH - 8}
          rx={bodyW * 0.2}
          ry={6}
          fill="#000"
          opacity="0.3"
        />
      </svg>
    </div>
  );
}
