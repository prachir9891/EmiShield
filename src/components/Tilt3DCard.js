import { useRef, useState } from "react";

export default function Tilt3DCard({
  children,
  className = "",
  maxTilt = 9,
  glare = true,
  accent = null, // "cobalt" | "amber" | "gradient" | null
  energyWave = false,
  quantumOrbit = false,
}) {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState(
    "perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)"
  );
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e) => {
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
      return;
    }
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - py) * (maxTilt * 2);

    setTransform(
      `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.018, 1.018, 1.018)`
    );
    if (glare) {
      setGlarePos({ x: px * 100, y: py * 100, opacity: 0.16 });
    }
  };

  const handleMouseLeave = () => {
    setTransform(
      "perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"
    );
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
  };

  const accentBarClass =
    accent === "cobalt"
      ? "bg-gradient-to-r from-[#061A40] via-[#0077E6] to-[#1E9BFF]"
      : accent === "amber"
      ? "bg-gradient-to-r from-[#FF8C00] via-[#FFA726] to-[#E67300]"
      : accent === "gradient"
      ? "bg-gradient-to-r from-[#061A40] via-[#0077E6] to-[#FF8C00]"
      : "";

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transformStyle: "preserve-3d",
        transition: "transform 240ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`group/tilt relative overflow-hidden will-change-transform card-premium ${className}`}
    >
      {accentBarClass && (
        <div
          aria-hidden="true"
          className={`absolute top-0 inset-x-0 h-1 z-20 ${accentBarClass}`}
        />
      )}
      {quantumOrbit && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] z-0"
        >
          {/* Quantum Orbital Core & Multi-Axis Rings */}
          <div className="absolute -right-10 -bottom-10 w-44 h-44 flex items-center justify-center perspective-1200 opacity-55 group-hover/tilt:opacity-95 group-hover/tilt:scale-110 transition-all duration-500">
            {/* Core Glow */}
            <div
              className="w-8 h-8 rounded-full blur-md"
              style={{
                background:
                  accent === "amber"
                    ? "radial-gradient(circle, rgba(255,140,0,0.65), transparent 70%)"
                    : "radial-gradient(circle, rgba(0,119,230,0.65), transparent 70%)",
              }}
            />
            <span className="absolute w-2.5 h-2.5 rounded-full bg-gradient-to-br from-[#0077E6] to-[#FF8C00] shadow-[0_0_12px_rgba(0,119,230,0.75)]" />

            {/* Orbit Ring A (Cobalt) */}
            <div className="absolute w-36 h-36 rounded-full border-[1.5px] border-[#0077E6]/50 animate-quantum-a">
              <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#0077E6] shadow-[0_0_10px_#0077E6]" />
            </div>

            {/* Orbit Ring B (Amber) */}
            <div className="absolute w-36 h-36 rounded-full border-[1.5px] border-[#FF8C00]/55 animate-quantum-b">
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#FF8C00] shadow-[0_0_10px_#FF8C00]" />
            </div>

            {/* Orbit Ring C (Sky/Navy) */}
            <div className="absolute w-28 h-28 rounded-full border border-[#1E9BFF]/45 animate-quantum-c">
              <span className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 rounded-full bg-[#1E9BFF] shadow-[0_0_8px_#1E9BFF]" />
            </div>
          </div>
        </div>
      )}
      {energyWave && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] z-0"
        >
          {/* Diagonal Luminous Energy Sweep */}
          <div
            className="absolute inset-y-0 -left-1/2 w-1/2 opacity-30 group-hover/tilt:opacity-75 transition-opacity duration-300 animate-energy-beam"
            style={{
              background:
                accent === "amber"
                  ? "linear-gradient(90deg, transparent, rgba(255,140,0,0.22), rgba(0,119,230,0.14), transparent)"
                  : "linear-gradient(90deg, transparent, rgba(0,119,230,0.20), rgba(255,140,0,0.16), transparent)",
            }}
          />

          {/* Ambient Top-Right Energy Glow */}
          <div
            className="absolute -top-14 -right-14 w-36 h-36 rounded-full blur-2xl opacity-35 group-hover/tilt:opacity-70 transition-opacity duration-500"
            style={{
              background:
                accent === "amber"
                  ? "radial-gradient(circle, rgba(255,140,0,0.32), transparent 70%)"
                  : "radial-gradient(circle, rgba(0,119,230,0.30), transparent 70%)",
            }}
          />

          {/* Dual Flowing Sine Energy Waves at Card Base */}
          <div className="absolute bottom-0 inset-x-0 h-14 opacity-55 group-hover/tilt:opacity-95 transition-opacity duration-300 overflow-hidden">
            <svg
              viewBox="0 0 1200 60"
              preserveAspectRatio="none"
              className="w-[200%] h-full animate-energy-wave"
            >
              <path
                d="M0,32 C150,8 300,56 450,32 C600,8 750,56 900,32 C1050,8 1150,48 1200,32 L1200,60 L0,60 Z"
                fill="rgba(0, 119, 230, 0.12)"
              />
              <path
                d="M0,32 C150,8 300,56 450,32 C600,8 750,56 900,32 C1050,8 1150,48 1200,32"
                fill="none"
                stroke="rgba(0, 119, 230, 0.45)"
                strokeWidth="1.5"
              />
            </svg>
          </div>
          <div className="absolute bottom-0 inset-x-0 h-12 opacity-45 group-hover/tilt:opacity-85 transition-opacity duration-300 overflow-hidden">
            <svg
              viewBox="0 0 1200 60"
              preserveAspectRatio="none"
              className="w-[200%] h-full animate-energy-wave-reverse"
            >
              <path
                d="M0,36 C150,56 300,12 450,36 C600,56 750,12 900,36 C1050,56 1150,16 1200,36 L1200,60 L0,60 Z"
                fill="rgba(255, 140, 0, 0.10)"
              />
              <path
                d="M0,36 C150,56 300,12 450,36 C600,56 750,12 900,36 C1050,56 1150,16 1200,36"
                fill="none"
                stroke="rgba(255, 140, 0, 0.45)"
                strokeWidth="1.5"
              />
            </svg>
          </div>
        </div>
      )}
      {glare && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-10"
          style={{
            opacity: glarePos.opacity,
            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.85), rgba(0,119,230,0.16) 42%, transparent 72%)`,
          }}
        />
      )}
      {children}
    </div>
  );
}
