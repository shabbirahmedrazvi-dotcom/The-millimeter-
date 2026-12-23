import React from 'react';

interface ImageDimensions {
  width: number;
  height: number;
}

const IMAGE_DIMENSIONS: Record<string, ImageDimensions> = {
  cnc_modular_factory_1797566557566: { width: 1376, height: 768 },
  hero_modular_kitchen_1797566557472: { width: 1376, height: 768 },
  living_tv_console_1797566557790: { width: 1200, height: 896 },
  project_crockery_foyer_sample_1797573544021: { width: 1200, height: 896 },
  project_glass_wardrobe_sample_1797573543404: { width: 1200, height: 896 },
  project_hsr_kitchen_sample_1797573543367: { width: 1376, height: 768 },
  project_kalaburagi_villa_living_1797573543207: { width: 1376, height: 768 },
  vanity_fluted_bath_1797566558374: { width: 1200, height: 896 },
  wardrobe_walkin_system_1797566558834: { width: 1200, height: 896 },
};

export function getResponsiveImageInfo(src: string): {
  webpSrcSet?: string;
  width?: number;
  height?: number;
} {
  const match = src.match(/\/src\/assets\/images\/([a-z0-9_]+)\.jpg$/i);
  if (!match) return {};
  const base = match[1];
  const dims = IMAGE_DIMENSIONS[base];
  if (!dims) return {};
  return {
    webpSrcSet: `/images/${base}-480w.webp 480w, /images/${base}-800w.webp 800w, /images/${base}-1200w.webp 1200w`,
    width: dims.width,
    height: dims.height,
  };
}

interface ResponsiveImageProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src' | 'width' | 'height'> {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  width?: number;
  height?: number;
  pictureClassName?: string;
}

export const ResponsiveImage: React.FC<ResponsiveImageProps> = ({
  src,
  alt,
  sizes = '100vw',
  priority = false,
  width,
  height,
  className,
  pictureClassName,
  ...rest
}) => {
  const info = getResponsiveImageInfo(src);
  const resolvedWidth = width ?? info.width;
  const resolvedHeight = height ?? info.height;

  const imgEl = (
    <img
      src={src}
      alt={alt}
      width={resolvedWidth}
      height={resolvedHeight}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      className={className}
      {...rest}
    />
  );

  if (!info.webpSrcSet) {
    return imgEl;
  }

  return (
    <picture className={pictureClassName || 'contents'}>
      <source type="image/webp" srcSet={info.webpSrcSet} sizes={sizes} />
      {imgEl}
    </picture>
  );
};
