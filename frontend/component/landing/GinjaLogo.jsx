import React from 'react';
import GinjaSpaceMascot from './GinjaSpaceMascot';

const SIZES = { sm: 34, md: 42, lg: 56, xl: 80 };

/** Ginja's logo mark: the blinking mascot (replaces the old G flame). */
export default function GinjaLogo({ size = 'md', className = '' }) {
  return (
    <span role="img" aria-label="Ginja logo" className={`inline-flex items-center justify-center ${className}`}>
      <GinjaSpaceMascot size={SIZES[size] || SIZES.md} />
    </span>
  );
}
