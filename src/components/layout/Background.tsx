export default function Background() {
  return (
    <div
      aria-hidden="true"
      className="hj-background pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Base background */}

      <div className="absolute inset-0 bg-background" />

      {/* Grid pattern */}

      <div className="background-grid absolute inset-0" />

      {/* Cyan glow */}

      <div
        className="
          glow-cyan
          animate-glow
          absolute
          -top-40
          -left-40
          h-[650px]
          w-[650px]
          rounded-full
        "
      />

      {/* Violet glow */}

      <div
        className="
          glow-violet
          animate-float
          absolute
          -right-40
          -bottom-40
          h-[650px]
          w-[650px]
          rounded-full
        "
      />
    </div>
  );
}