// Photos are hotlinked from Unsplash's CDN (free license, hotlinking is Unsplash's recommended usage).
export const unsplash = (id: string, w: number, h?: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=70`;

export const srcset = (id: string, widths: number[], ratio?: number) =>
  widths.map((w) => `${unsplash(id, w, ratio ? Math.round(w / ratio) : undefined)} ${w}w`).join(', ');

export const photoPage = (id: string) => `https://unsplash.com/photos/${id}`;
