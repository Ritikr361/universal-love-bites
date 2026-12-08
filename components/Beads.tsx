/** Cream ke motiyon jaisa kinaara: agle section ke rang ka, pichhle section ke upar. */
export function Beads({ color }: { color: string }) {
  return <div className="beads" style={{ "--bead": color } as React.CSSProperties} aria-hidden />;
}
