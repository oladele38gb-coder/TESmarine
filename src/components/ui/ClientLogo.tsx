import Image from "next/image";
import type { Client } from "@/content/clients";

type Props = {
  client: Client;
  /** Target visual area in px². Each logo is scaled to roughly this area so wide and square marks look equally weighted. */
  area?: number;
  maxWidth?: number;
  maxHeight?: number;
  className?: string;
  /** Use "eager" where logos move into view (the marquee) so they never pop in late. */
  loading?: "lazy" | "eager";
};

/** Equal-area sizing, clamped to the slot, so wide and square marks carry the same visual weight. */
export function fitArea(width: number, height: number, area: number, maxWidth: number, maxHeight: number) {
  const ratio = width / height;
  let w = Math.sqrt(area * ratio);
  let h = w / ratio;
  if (w > maxWidth) [w, h] = [maxWidth, maxWidth / ratio];
  if (h > maxHeight) [w, h] = [maxHeight * ratio, maxHeight];
  return { w: Math.round(w), h: Math.round(h) };
}

/**
 * A client's logo, or its name when no logo is on file. Logos are dark artwork
 * on transparent/white grounds, so callers place this on a white surface.
 */
export function ClientLogo({ client, area = 9000, maxWidth = 220, maxHeight = 64, className = "", loading }: Props) {
  if (!client.logo) {
    return <span className={`font-display text-lg leading-tight font-medium text-ink ${className}`}>{client.name}</span>;
  }

  const { w, h } = fitArea(client.logo.width, client.logo.height, area, maxWidth, maxHeight);

  return (
    <Image
      src={client.logo.src}
      width={client.logo.width}
      height={client.logo.height}
      alt={client.name}
      loading={loading}
      style={{ width: w, height: h }}
      className={`max-w-full object-contain ${className}`}
    />
  );
}
