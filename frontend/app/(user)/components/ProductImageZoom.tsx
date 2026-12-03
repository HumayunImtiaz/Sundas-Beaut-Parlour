'use client';

import Image from 'next/image';
import { useState } from 'react';

type ProductImageZoomProps = {
  imageUrl: string;
  productName: string;
};

export function ProductImageZoom({ imageUrl, productName }: ProductImageZoomProps) {
  const [zoomPosition, setZoomPosition] = useState<{ x: number; y: number } | null>(null);

  function updateZoomPosition(event: React.MouseEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    setZoomPosition({
      x: ((event.clientX - bounds.left) / bounds.width) * 100,
      y: ((event.clientY - bounds.top) / bounds.height) * 100
    });
  }

  return (
    <div
      className="product-detail-image reveal"
      onMouseMove={updateZoomPosition}
      onMouseLeave={() => setZoomPosition(null)}
    >
      <div className="product-detail-image-frame">
        <Image src={imageUrl} alt={productName} fill priority sizes="(max-width: 800px) 100vw, 55vw" />
      </div>
      {zoomPosition && (
        <div
          className="product-detail-image-zoom"
          style={{
            backgroundImage: `url("${imageUrl.replace(/"/g, '\\"')}")`,
            backgroundPosition: `${zoomPosition.x}% ${zoomPosition.y}%`
          }}
          aria-hidden="true"
        />
      )}
    </div>
  );
}
