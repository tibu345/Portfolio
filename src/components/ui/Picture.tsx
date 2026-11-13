import type { ComponentProps } from 'react';

interface PictureProps extends Omit<ComponentProps<'img'>, 'src' | 'srcSet' | 'width' | 'height'> {
  picture: ResponsiveImage;
  /** Layout width hint so the browser can pick the smallest adequate source. */
  sizes: string;
}

/** Responsive AVIF/WebP image built from a `?cover` / `?portrait` import. */
export default function Picture({ picture, sizes, alt = '', loading = 'lazy', ...props }: PictureProps) {
  return (
    <picture className="contents">
      {Object.entries(picture.sources).map(([format, srcSet]) => (
        <source key={format} type={`image/${format}`} srcSet={srcSet} sizes={sizes} />
      ))}
      <img src={picture.img.src} width={picture.img.w} height={picture.img.h} alt={alt} loading={loading} decoding="async" {...props} />
    </picture>
  );
}
