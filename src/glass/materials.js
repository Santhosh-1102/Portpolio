/**
 * Physical & Optical Glass Material System (Igloo Glacial Crystal & Apple Liquid Glass)
 * Tuned for high-luminance Arctic Light Mode first, with clean Dark Mode parity.
 */

export const GLASS_MATERIALS = {
  crystal: {
    id: 'crystal',
    name: 'Crystal Glass',
    shortDesc: 'Ultra-clear glacial plate glass with crisp white Fresnel bevel highlights.',
    ior: 1.52,
    blur: 5,
    saturate: 155,
    contrast: 106,
    refractionScale: 24,
    dispersion: 1.8,
    bevelRatio: 0.16,
    specularIntensity: 0.95,
    fresnelOpacity: 0.72,
    tintDark:
      'linear-gradient(145deg, rgba(255,255,255,0.065) 0%, rgba(255,255,255,0.015) 55%, rgba(255,255,255,0.04) 100%)',
    tintLight:
      'linear-gradient(145deg, rgba(255,255,255,0.56) 0%, rgba(235,242,252,0.28) 55%, rgba(255,255,255,0.46) 100%)',
    shadowDark:
      '0 22px 48px rgba(0, 0, 0, 0.55), inset 0 1px 0.5px rgba(255, 255, 255, 0.46), inset 0 -1px 1px rgba(255, 255, 255, 0.09)',
    shadowLight:
      '0 18px 42px rgba(56, 62, 78, 0.11), inset 0 1.5px 0 rgba(255, 255, 255, 0.98), inset 0 -1px 1px rgba(56, 62, 78, 0.07)',
  },
  liquid: {
    id: 'liquid',
    name: 'Liquid Glass',
    shortDesc: 'Fluid icy meniscus optical highlights, subtle dispersion rim, and specular sweep.',
    ior: 1.48,
    blur: 10,
    saturate: 165,
    contrast: 107,
    refractionScale: 42,
    dispersion: 3.4,
    bevelRatio: 0.24,
    specularIntensity: 1.0,
    fresnelOpacity: 0.82,
    tintDark:
      'linear-gradient(138deg, rgba(255,255,255,0.095) 0%, rgba(255,255,255,0.022) 48%, rgba(255,255,255,0.06) 100%)',
    tintLight:
      'linear-gradient(138deg, rgba(255,255,255,0.68) 0%, rgba(226,234,246,0.38) 52%, rgba(255,255,255,0.58) 100%)',
    shadowDark:
      '0 28px 64px rgba(0, 0, 0, 0.66), inset 0 1.5px 0 rgba(255, 255, 255, 0.52), inset 0 -1.5px 2px rgba(255, 255, 255, 0.12)',
    shadowLight:
      '0 24px 54px rgba(56, 62, 78, 0.13), inset 0 1.5px 0 rgba(255, 255, 255, 1), inset 0 -1.5px 2px rgba(72, 78, 98, 0.09)',
  },
  frosted: {
    id: 'frosted',
    name: 'Frosted Glass',
    shortDesc: 'Compressed arctic frost diffusion with velvety blur and snow-white catchlights.',
    ior: 1.45,
    blur: 14,
    saturate: 145,
    contrast: 105,
    refractionScale: 12,
    dispersion: 1.1,
    bevelRatio: 0.18,
    specularIntensity: 0.62,
    fresnelOpacity: 0.58,
    tintDark:
      'linear-gradient(140deg, rgba(255,255,255,0.095) 0%, rgba(255,255,255,0.042) 100%)',
    tintLight:
      'linear-gradient(140deg, rgba(255,255,255,0.76) 0%, rgba(235,240,248,0.58) 100%)',
    shadowDark:
      '0 22px 52px rgba(0, 0, 0, 0.58), inset 0 1px 0 rgba(255, 255, 255, 0.30), inset 0 -1px 0 rgba(255, 255, 255, 0.07)',
    shadowLight:
      '0 18px 42px rgba(56, 62, 78, 0.10), inset 0 1.5px 0 rgba(255, 255, 255, 0.96), inset 0 -1px 0 rgba(56, 62, 78, 0.06)',
  },
  smoked: {
    id: 'smoked',
    name: 'Glacier Slate Glass',
    shortDesc: 'Architectural cool blue-gray tinted glass echoing deep glacial ice caves.',
    ior: 1.50,
    blur: 11,
    saturate: 135,
    contrast: 106,
    refractionScale: 20,
    dispersion: 1.5,
    bevelRatio: 0.18,
    specularIntensity: 0.80,
    fresnelOpacity: 0.62,
    tintDark:
      'linear-gradient(145deg, rgba(16,18,24,0.78) 0%, rgba(7,8,12,0.68) 55%, rgba(20,22,28,0.74) 100%)',
    tintLight:
      'linear-gradient(145deg, rgba(196,204,218,0.58) 0%, rgba(168,176,194,0.44) 55%, rgba(212,218,230,0.54) 100%)',
    shadowDark:
      '0 28px 60px rgba(0, 0, 0, 0.76), inset 0 1px 0 rgba(255, 255, 255, 0.26), inset 0 -1px 1px rgba(255, 255, 255, 0.06)',
    shadowLight:
      '0 20px 46px rgba(56, 62, 78, 0.14), inset 0 1.5px 0 rgba(255, 255, 255, 0.88), inset 0 -1px 1px rgba(56, 62, 78, 0.12)',
  },
  optical: {
    id: 'optical',
    name: 'Optical Glass',
    shortDesc: 'High-index crown glass engineered for prismatic edge dispersion and razor clarity.',
    ior: 1.65,
    blur: 4,
    saturate: 175,
    contrast: 108,
    refractionScale: 52,
    dispersion: 5.8,
    bevelRatio: 0.28,
    specularIntensity: 1.0,
    fresnelOpacity: 0.85,
    tintDark:
      'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.014) 50%, rgba(255,255,255,0.05) 100%)',
    tintLight:
      'linear-gradient(135deg, rgba(255,255,255,0.62) 0%, rgba(218,228,244,0.30) 55%, rgba(255,255,255,0.52) 100%)',
    shadowDark:
      '0 26px 58px rgba(0, 0, 0, 0.62), inset 0 1.5px 0 rgba(255, 255, 255, 0.58), inset 0 -1px 1.5px rgba(255, 255, 255, 0.16)',
    shadowLight:
      '0 22px 48px rgba(56, 62, 78, 0.13), inset 0 1.5px 0 rgba(255, 255, 255, 1), inset 0 -1px 1.5px rgba(56, 62, 78, 0.09)',
  },
  satin: {
    id: 'satin',
    name: 'Satin Glass',
    shortDesc: 'Micro-etched silver ice finish with broad anisotropic studio reflections.',
    ior: 1.47,
    blur: 12,
    saturate: 148,
    contrast: 105,
    refractionScale: 16,
    dispersion: 1.2,
    bevelRatio: 0.16,
    specularIntensity: 0.70,
    fresnelOpacity: 0.60,
    tintDark:
      'linear-gradient(155deg, rgba(255,255,255,0.085) 0%, rgba(212,212,216,0.03) 52%, rgba(255,255,255,0.05) 100%)',
    tintLight:
      'linear-gradient(155deg, rgba(255,255,255,0.74) 0%, rgba(224,230,240,0.52) 52%, rgba(246,249,255,0.66) 100%)',
    shadowDark:
      '0 20px 48px rgba(0, 0, 0, 0.56), inset 0 1px 0 rgba(255, 255, 255, 0.36), inset 0 -1px 0 rgba(255, 255, 255, 0.08)',
    shadowLight:
      '0 18px 40px rgba(56, 62, 78, 0.10), inset 0 1.5px 0 rgba(255, 255, 255, 0.95), inset 0 -1px 0 rgba(56, 62, 78, 0.07)',
  },
}

export const MATERIAL_LIST = Object.values(GLASS_MATERIALS)

export function resolveGlassMaterial(material = 'frosted', overrides = {}) {
  const base = GLASS_MATERIALS[material] || GLASS_MATERIALS.frosted
  return {
    ...base,
    ...overrides,
  }
}
