export default function Logo({ showPhone = false }) {
  return (
    <span className="flex flex-col leading-none">
      <span className="font-display font-bold text-fog text-lg sm:text-xl tracking-tight whitespace-nowrap">
        AK Tile <span className="text-ochre">&amp;</span> Stone
      </span>
      {showPhone && (
        <span className="text-[10px] uppercase tracking-[0.2em] text-fog/55 mt-1.5">
          720-839-3156
        </span>
      )}
    </span>
  );
}