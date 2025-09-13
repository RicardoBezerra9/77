export default function Banner({ src, alt, className }: { src: string; alt?: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden surface ring-white/5 ${className ?? ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt ?? "Banner"} className="h-auto w-full rounded-3xl" />
    </div>
  );
}
