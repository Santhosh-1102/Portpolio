import { useEffect, useState } from 'react'
import { buildRefractionMapAsync } from './refractionMap'

/**
 * Checks whether the current browser supports SVG filter references inside CSS backdrop-filter
 * (supported in Chromium/Blink engines; safely falls back to optical CSS glass in Safari/Firefox).
 */
export function supportsSvgBackdropFilter() {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return false
  const ua = navigator.userAgent
  const isChromium = /Chrome|Chromium|Edg/i.test(ua) && !/OPR/i.test(ua)
  return isChromium && typeof CSS !== 'undefined' && CSS.supports('backdrop-filter', 'blur(1px)')
}

/**
 * Mounts invisible SVG optical refraction & chromatic dispersion <filter> definitions
 * powered by offscreen SDF surface normal displacement maps.
 */
export default function LiquidGlassFilters() {
  const [maps, setMaps] = useState({ crystal: '', liquid: '', optical: '' })

  useEffect(() => {
    let active = true
    Promise.all([
      buildRefractionMapAsync(0.16, 256),
      buildRefractionMapAsync(0.24, 256),
      buildRefractionMapAsync(0.28, 256),
    ]).then(([crystal, liquid, optical]) => {
      if (active) setMaps({ crystal, liquid, optical })
    })
    return () => {
      active = false
    }
  }, [])

  if (!maps.liquid) return null

  return (
    <svg
      width="0"
      height="0"
      aria-hidden="true"
      className="pointer-events-none fixed opacity-0"
      style={{ position: 'fixed', width: 0, height: 0, overflow: 'hidden' }}
    >
      <defs>
        {/* Crystal Glass: crisp thin curved-bevel refraction */}
        {maps.crystal && (
          <filter
            id="lg-crystal"
            x="-5%"
            y="-5%"
            width="110%"
            height="110%"
            colorInterpolationFilters="sRGB"
          >
            <feImage
              href={maps.crystal}
              preserveAspectRatio="none"
              result="dispMap"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="dispMap"
              scale="18"
              xChannelSelector="R"
              yChannelSelector="G"
              result="displaced"
            />
          </filter>
        )}

        {/* Liquid Glass: multi-channel RGB chromatic dispersion + curved meniscus displacement */}
        <filter
          id="lg-liquid"
          x="-6%"
          y="-6%"
          width="112%"
          height="112%"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            href={maps.liquid}
            preserveAspectRatio="none"
            result="dispMap"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="dispMap"
            scale="26"
            xChannelSelector="R"
            yChannelSelector="G"
            result="dispR"
          />
          <feColorMatrix
            in="dispR"
            type="matrix"
            values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
            result="redCh"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="dispMap"
            scale="30"
            xChannelSelector="R"
            yChannelSelector="G"
            result="dispG"
          />
          <feColorMatrix
            in="dispG"
            type="matrix"
            values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
            result="greenCh"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="dispMap"
            scale="35"
            xChannelSelector="R"
            yChannelSelector="G"
            result="dispB"
          />
          <feColorMatrix
            in="dispB"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
            result="blueCh"
          />
          <feBlend in="redCh" in2="greenCh" mode="screen" result="rg" />
          <feBlend in="rg" in2="blueCh" mode="screen" result="rgb" />
        </filter>

        {/* Optical Glass: high-index crown glass stronger chromatic prism separation */}
        {maps.optical && (
          <filter
            id="lg-optical"
            x="-8%"
            y="-8%"
            width="116%"
            height="116%"
            colorInterpolationFilters="sRGB"
          >
            <feImage
              href={maps.optical}
              preserveAspectRatio="none"
              result="dispMap"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="dispMap"
              scale="32"
              xChannelSelector="R"
              yChannelSelector="G"
              result="dispR"
            />
            <feColorMatrix
              in="dispR"
              type="matrix"
              values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
              result="redCh"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="dispMap"
              scale="38"
              xChannelSelector="R"
              yChannelSelector="G"
              result="dispG"
            />
            <feColorMatrix
              in="dispG"
              type="matrix"
              values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
              result="greenCh"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="dispMap"
              scale="45"
              xChannelSelector="R"
              yChannelSelector="G"
              result="dispB"
            />
            <feColorMatrix
              in="dispB"
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
              result="blueCh"
            />
            <feBlend in="redCh" in2="greenCh" mode="screen" result="rg" />
            <feBlend in="rg" in2="blueCh" mode="screen" result="rgb" />
          </filter>
        )}
      </defs>
    </svg>
  )
}
