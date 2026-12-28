const GLYPH_ROWS = [
  '11000011',
  '01100110',
  '00111100',
  '00011000',
  '00011000',
  '00011000',
  '00011000',
  '00011000',
]

export function PixelMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 8 8"
      aria-hidden="true"
      focusable="false"
      shapeRendering="crispEdges"
      className={className}
    >
      {GLYPH_ROWS.flatMap((row, y) =>
        Array.from(row).map((cell, x) =>
          cell === '1' ? (
            <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="currentColor" />
          ) : null,
        ),
      )}
    </svg>
  )
}
