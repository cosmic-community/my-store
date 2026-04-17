'use client'

import { useState } from 'react'

interface ImageType {
  url: string
  imgix_url: string
}

export default function ProductGallery({ 
  mainImage, 
  gallery,
  alt 
}: { 
  mainImage?: ImageType
  gallery?: ImageType[]
  alt: string
}) {
  const allImages: ImageType[] = []
  if (mainImage) allImages.push(mainImage)
  if (gallery && gallery.length > 0) allImages.push(...gallery)

  const [activeIndex, setActiveIndex] = useState(0)

  if (allImages.length === 0) {
    return (
      <div className="aspect-square bg-gray-100 rounded-xl flex items-center justify-center text-gray-400">
        No Image Available
      </div>
    )
  }

  const currentImage = allImages[activeIndex]

  return (
    <div>
      <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden mb-4">
        {currentImage && (
          <img
            src={`${currentImage.imgix_url}?w=1200&h=1200&fit=crop&auto=format,compress`}
            alt={alt}
            width={600}
            height={600}
            className="w-full h-full object-cover"
          />
        )}
      </div>
      {allImages.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {allImages.map((img, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                i === activeIndex ? 'border-brand-600' : 'border-transparent hover:border-gray-300'
              }`}
            >
              <img
                src={`${img.imgix_url}?w=200&h=200&fit=crop&auto=format,compress`}
                alt={`${alt} ${i + 1}`}
                width={100}
                height={100}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}