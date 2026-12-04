import { heroOg, HEROES, ogSize, ogContentType } from "@/lib/og";

// Share image: this page's hero (see lib/og.tsx)
export const alt = "AI gaat snel. Niemand heeft je mensen bijgepraat. Dat ligt niet aan hen.";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return heroOg(HEROES.inHetKort);
}
