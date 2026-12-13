/**
 * Optical glass material presets for Light Arctic and Dark Obsidian modes.
 */

export const GLASS_MATERIALS = {
  crystal: {
    id: 'crystal',
    name: 'Crystal Glass',
    ior: 1.52,
    blur: 6,
    saturate: 135,
    specularIntensity: 0.9,
    tintDark:
      'linear-gradient(145deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.015) 60%, rgba(255,255,255,0.04) 100%)',
    tintLight:
      'linear-gradient(145deg, rgba(255,255,255,0.58) 0%, rgba(235,242,252,0.34) 60%, rgba(255,255,255,0.48) 100%)',
    shadowDark:
      '0 18px 42px rgba(0, 0, 0, 0.52), inset 0 1px 0 rgba(255, 255, 255, 0.42), inset 0 -1px 1px rgba(255, 255, 255, 0.08)',
    shadowLight:
      '0 16px 36px rgba(56, 62, 78, 0.10), inset 0 1.5px 0 rgba(255, 255, 255, 0.96), inset 0 -1px 1px rgba(56, 62, 78, 0.06)',
  },
  liquid: {
    id: 'liquid',
    name: 'Liquid Glass',
    ior: 1.48,
    blur: 10,
    saturate: 145,
    specularIntensity: 1.0,
    tintDark:
      'linear-gradient(138deg, rgba(255,255,255,0.095) 0%, rgba(255,255,255,0.022) 50%, rgba(255,255,255,0.06) 100%)',
    tintLight:
      'linear-gradient(138deg, rgba(255,255,255,0.72) 0%, rgba(226,234,246,0.44) 52%, rgba(255,255,255,0.60) 100%)',
    shadowDark:
      '0 22px 52px rgba(0, 0, 0, 0.62), inset 0 1.5px 0 rgba(255, 255, 255, 0.50), inset 0 -1px 2px rgba(255, 255, 255, 0.10)',
    shadowLight:
      '0 20px 44px rgba(56, 62, 78, 0.12), inset 0 1.5px 0 rgba(255, 255, 255, 1), inset 0 -1px 2px rgba(72, 78, 98, 0.08)',
  },
  frosted: {
    id: 'frosted',
    name: 'Frosted Glass',
    ior: 1.45,
    blur: 12,
    saturate: 135,
    specularIntensity: 0.65,
    tintDark:
      'linear-gradient(140deg, rgba(255,255,255,0.095) 0%, rgba(255,255,255,0.04) 100%)',
    tintLight:
      'linear-gradient(140deg, rgba(255,255,255,0.80) 0%, rgba(235,240,248,0.62) 100%)',
    shadowDark:
      '0 18px 44px rgba(0, 0, 0, 0.54), inset 0 1px 0 rgba(255, 255, 255, 0.28), inset 0 -1px 0 rgba(255, 255, 255, 0.06)',
    shadowLight:
      '0 16px 38px rgba(56, 62, 78, 0.09), inset 0 1.5px 0 rgba(255, 255, 255, 0.96), inset 0 -1px 0 rgba(56, 62, 78, 0.06)',
  },
  smoked: {
    id: 'smoked',
    name: 'Glacier Slate Glass',
    ior: 1.50,
    blur: 10,
    saturate: 125,
    specularIntensity: 0.78,
    tintDark:
      'linear-gradient(145deg, rgba(16,18,24,0.78) 0%, rgba(7,8,12,0.68) 55%, rgba(20,22,28,0.74) 100%)',
    tintLight:
      'linear-gradient(145deg, rgba(255,255,255,0.78) 0%, rgba(241,245,249,0.62) 55%, rgba(255,255,255,0.72) 100%)',
    shadowDark:
      '0 22px 50px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.24), inset 0 -1px 1px rgba(255, 255, 255, 0.05)',
    shadowLight:
      '0 18px 40px rgba(56, 62, 78, 0.13), inset 0 1.5px 0 rgba(255, 255, 255, 0.88), inset 0 -1px 1px rgba(56, 62, 78, 0.10)',
  },
  optical: {
    id: 'optical',
    name: 'Optical Glass',
    ior: 1.65,
    blur: 5,
    saturate: 150,
    specularIntensity: 1.0,
    tintDark:
      'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.015) 50%, rgba(255,255,255,0.05) 100%)',
    tintLight:
      'linear-gradient(135deg, rgba(255,255,255,0.64) 0%, rgba(220,230,245,0.34) 55%, rgba(255,255,255,0.54) 100%)',
    shadowDark:
      '0 20px 48px rgba(0, 0, 0, 0.58), inset 0 1.5px 0 rgba(255, 255, 255, 0.54), inset 0 -1px 1.5px rgba(255, 255, 255, 0.14)',
    shadowLight:
      '0 18px 40px rgba(56, 62, 78, 0.12), inset 0 1.5px 0 rgba(255, 255, 255, 1), inset 0 -1px 1.5px rgba(56, 62, 78, 0.08)',
  },
  satin: {
    id: 'satin',
    name: 'Satin Glass',
    ior: 1.47,
    blur: 10,
    saturate: 135,
    specularIntensity: 0.7,
    tintDark:
      'linear-gradient(155deg, rgba(255,255,255,0.085) 0%, rgba(212,212,216,0.03) 52%, rgba(255,255,255,0.05) 100%)',
    tintLight:
      'linear-gradient(155deg, rgba(255,255,255,0.76) 0%, rgba(226,232,242,0.54) 52%, rgba(246,249,255,0.68) 100%)',
    shadowDark:
      '0 18px 42px rgba(0, 0, 0, 0.54), inset 0 1px 0 rgba(255, 255, 255, 0.34), inset 0 -1px 0 rgba(255, 255, 255, 0.07)',
    shadowLight:
      '0 16px 36px rgba(56, 62, 78, 0.09), inset 0 1.5px 0 rgba(255, 255, 255, 0.94), inset 0 -1px 0 rgba(56, 62, 78, 0.06)',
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
