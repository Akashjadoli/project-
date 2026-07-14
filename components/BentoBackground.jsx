// Purely decorative — a mosaic of soft, varied tiles that forms a bento-grid
// texture behind the ask bar. No text, no icons, just calm shapes and color.
// aria-hidden + pointer-events-none because it's not interactive content.

const TILES = [
  { area: "1 / 1 / 3 / 3", tone: "bg-[#EFEAE3]" },
  { area: "1 / 3 / 2 / 5", tone: "bg-[#E7ECE7]" },
  { area: "1 / 5 / 3 / 6", tone: "bg-[#EDE7E1]" },
  { area: "2 / 3 / 4 / 4", tone: "bg-[#E3E6EC]" },
  { area: "1 / 6 / 2 / 8", tone: "bg-[#ECE9E4]" },
  { area: "2 / 4 / 3 / 5", tone: "bg-[#E9E4EC]" },
  { area: "2 / 6 / 4 / 7", tone: "bg-[#E4EAE9]" },
  { area: "2 / 7 / 3 / 8", tone: "bg-[#EFEAE3]" },
  { area: "3 / 1 / 5 / 2", tone: "bg-[#E7ECE7]" },
  { area: "3 / 2 / 4 / 4", tone: "bg-[#EDE9E4]" },
  { area: "3 / 7 / 5 / 8", tone: "bg-[#E3E6EC]" },
  { area: "4 / 2 / 5 / 3", tone: "bg-[#E9E4EC]" },
  { area: "4 / 4 / 6 / 6", tone: "bg-[#ECE9E4]" },
  { area: "4 / 6 / 5 / 7", tone: "bg-[#E4EAE9]" },
  { area: "5 / 1 / 6 / 2", tone: "bg-[#EFEAE3]" },
  { area: "5 / 6 / 6 / 8", tone: "bg-[#E7ECE7]" },
  { area: "5 / 2 / 6 / 4", tone: "bg-[#EDE9E4]" },
];

export default function BentoBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#F7F6F3]"
    >
      <div
        className="grid w-full h-full gap-3 p-3 opacity-70"
        style={{
          gridTemplateColumns: "repeat(7, 1fr)",
          gridTemplateRows: "repeat(5, 1fr)",
        }}
      >
        {TILES.map((tile, i) => (
          <div
            key={i}
            className={`rounded-3xl border border-black/[0.04] ${tile.tone}`}
            style={{ gridArea: tile.area }}
          />
        ))}
      </div>

      {/* Soft vignette so the center — where the ask bar sits — stays clean */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#F7F6F3_15%,transparent_60%)]" />
    </div>
  );
}
