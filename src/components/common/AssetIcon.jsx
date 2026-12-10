import React from 'react';
import { BRAND_ICONS } from '@/data/assets';

/**
 * AssetIcon Component
 * Renders centralized custom image/SVG icons from src/assets/images/icons/
 * with consistent sizing and crisp rendering.
 */
export function AssetIcon({ name, size = 22, alt = '', className = '' }) {
  const src = BRAND_ICONS[name] || BRAND_ICONS['shield-trust'];

  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      className={`brand-asset-icon ${className}`.trim()}
      aria-hidden={alt === '' ? 'true' : undefined}
      loading="lazy"
    />
  );
}

export default AssetIcon;
