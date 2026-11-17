import * as T from './vendor/three.module.min.js';

export function mineralFinish() {
  const material = new T.MeshPhysicalMaterial({
    vertexColors:true, roughness:.40, metalness:.08, clearcoat:.46,
    clearcoatRoughness:.25, envMapIntensity:.75,
  });
  material.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vSpecimenPosition;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvSpecimenPosition = position;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vSpecimenPosition;
        float specimenNoise(vec3 p) {
          return sin(p.x) * sin(p.y) * sin(p.z);
        }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 samplePosition = vSpecimenPosition;
        float growth = specimenNoise(samplePosition * vec3(11.0, 17.7, 19.2));
        float grains = specimenNoise(samplePosition * vec3(87.0, 107.0, 95.0));
        float layer = sin(samplePosition.y * 64.0 + growth * 1.4 + samplePosition.x * 11.0);
        float band = smoothstep(0.79, 0.99, layer);
        diffuseColor.rgb *= 1.0 + 0.17 * growth + 0.14 * grains - 0.10 * band;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.67, 0.72, 0.76), 0.075 * band);
      `)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor = clamp(roughnessFactor + 0.21 * growth + 0.12 * grains, 0.19, 0.78);
      `);
  };
  return material;
}

export function elementFinish() {
  return new T.MeshPhysicalMaterial({
    vertexColors:true, roughness:.35, metalness:.24, clearcoat:.32,
    clearcoatRoughness:.23, envMapIntensity:.65,
  });
}
