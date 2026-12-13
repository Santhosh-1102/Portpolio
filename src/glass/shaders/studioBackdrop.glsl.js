/**
 * GLSL ES 3.0 Restrained Editorial Atmospheric Studio Backdrop
 * Dark Mode: Deep charcoal (#08090D) with subtle icy radial studio depth & faint architectural texture.
 * Light Mode: Soft gallery slate-white atmospheric field when toggled.
 */

export const STUDIO_VERTEX_SHADER = `#version 300 es
precision highp float;

const vec2 POSITIONS[3] = vec2[3](
  vec2(-1.0, -1.0),
  vec2( 3.0, -1.0),
  vec2(-1.0,  3.0)
);

out vec2 vUv;

void main() {
  vec2 pos = POSITIONS[gl_VertexID];
  vUv = pos * 0.5 + 0.5;
  gl_Position = vec4(pos, 0.0, 1.0);
}
`

export const STUDIO_FRAGMENT_SHADER = `#version 300 es
precision mediump float;

in vec2 vUv;
out vec4 fragColor;

uniform vec2 uResolution;
uniform float uTime;
uniform float uScroll;
uniform vec2 uMouse;
uniform float uLightMode;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
  vec2 m = (uMouse - 0.5) * vec2(aspect, 1.0);

  // Subtle slow architectural gradient waves — restrained contrast so text stays dominant
  float wave = sin(p.x * 1.9 + p.y * 1.3 - uScroll * 1.8) * 0.5 + 0.5;
  float ribbon = exp(-pow(p.y - p.x * 0.35 + 0.15 - sin(uScroll * 1.4) * 0.18, 2.0) * 3.8);

  // Subtle top studio ambient light + faint mouse falloff
  float topGlow = exp(-length(p - vec2(-0.15, 0.55)) * 1.45);
  float mouseSpot = exp(-dot(p - m, p - m) * 2.1) * 0.32;

  // Dark Editorial (#08090D base, #11131A raised atmospheric tone, restrained cool ice #63D8E8 hint)
  vec3 darkBase = vec3(0.031, 0.035, 0.051);
  vec3 darkSurface = vec3(0.067, 0.075, 0.102);
  vec3 iceHint = vec3(0.388, 0.847, 0.910);

  vec3 darkCol = mix(darkBase, darkSurface, clamp(topGlow * 0.65 + ribbon * 0.35 + wave * 0.15, 0.0, 1.0));
  darkCol += iceHint * (mouseSpot * 0.045 + topGlow * 0.028);

  // Light Mode fallback atmosphere
  vec3 lightBase = vec3(0.925, 0.937, 0.961);
  vec3 lightSlate = vec3(0.835, 0.862, 0.910);
  vec3 lightCol = mix(lightBase, lightSlate, clamp(ribbon * 0.45 + wave * 0.25, 0.0, 1.0));
  lightCol += vec3(1.0) * (mouseSpot * 0.25 + topGlow * 0.15);

  vec3 col = mix(darkCol, lightCol, uLightMode);
  float dither = (hash12(gl_FragCoord.xy) - 0.5) / 255.0;
  fragColor = vec4(clamp(col + dither, 0.0, 1.0), 1.0);
}
`
