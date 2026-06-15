"use client";

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Base bg */}
      <div className="absolute inset-0 bg-background" />

      {/* Orb 1 — pink, top-left */}
      <div
        className="orb-1 absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full opacity-20"
        style={{
          background:
            "radial-gradient(circle at center, var(--pink) 0%, transparent 70%)",
        }}
      />

      {/* Orb 2 — purple, top-right */}
      <div
        className="orb-2 absolute -top-20 -right-40 w-[500px] h-[500px] rounded-full opacity-15"
        style={{
          background:
            "radial-gradient(circle at center, var(--purple) 0%, transparent 70%)",
        }}
      />

      {/* Orb 3 — pink, bottom-right */}
      <div
        className="orb-3 absolute -bottom-60 right-1/4 w-[700px] h-[700px] rounded-full opacity-10"
        style={{
          background:
            "radial-gradient(circle at center, var(--pink) 0%, transparent 70%)",
        }}
      />

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(var(--foreground) 1px, transparent 1px),
            linear-gradient(90deg, var(--foreground) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />
    </div>
  );
}
