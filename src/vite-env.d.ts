/// <reference types="vite/client" />

/** Output of vite-imagetools `as=picture`, produced by the presets in vite.config.ts. */
interface ResponsiveImage {
  /** Format (avif, webp) → srcset string */
  sources: Record<string, string>;
  img: { src: string; w: number; h: number };
}

declare module '*?cover' {
  const picture: ResponsiveImage;
  export default picture;
}

declare module '*?portrait' {
  const picture: ResponsiveImage;
  export default picture;
}
