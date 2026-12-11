'use client'

import { useState } from 'react'
import Image from 'next/image'

interface BottleProps {
  name: string
  image: string
  /** Agotado: aplica estilo atenuado. */
  out?: boolean
  /** Versión grande (modal de detalles). */
  large?: boolean
}

/** Foto del perfume con fallback "Fotografía en preparación" si la imagen falla. */
export function Bottle({ name, image, out = false, large = false }: BottleProps) {
  const [unavailableImage, setUnavailableImage] = useState<string | null>(null)
  const imageUnavailable = unavailableImage === image

  return (
    <div className={`bottle-scene${large ? ' bottle-large' : ''}${out ? ' bottle-out' : ''}`}>
      {imageUnavailable ? (
        <span className="image-unavailable" role="status">Fotografía en preparación</span>
      ) : (
        <>
          <Image
            src={image}
            alt={`Fotografía de ${name}`}
            fill
            sizes={large ? '(max-width: 720px) 80vw, 42vw' : '(max-width: 640px) 44vw, 24vw'}
            className="product-image"
            /* La versión grande (página del perfume y modal) es la imagen principal: se carga de inmediato. */
            loading={large ? 'eager' : undefined}
            onError={() => setUnavailableImage(image)}
          />
          <span className="scene-caption" aria-hidden="true">ASTA AROMA · PERFUMERÍA</span>
        </>
      )}
    </div>
  )
}
