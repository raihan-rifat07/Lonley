"use client";

import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

const vertexShader = `
  varying vec2 vUv;

  void main() {
    vUv = uv;

    gl_Position = projectionMatrix
      * modelViewMatrix
      * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform sampler2D uTexture;
  uniform vec2 uMouse;
  uniform vec2 uResolution;
  uniform float uTime;
  uniform float uHover;

  varying vec2 vUv;

  float random(vec2 p) {
    return fract(
      sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123
    );
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);

    f = f * f * (3.0 - 2.0 * f);

    float a = random(i);
    float b = random(i + vec2(1.0, 0.0));
    float c = random(i + vec2(0.0, 1.0));
    float d = random(i + vec2(1.0, 1.0));

    return mix(
      mix(a, b, f.x),
      mix(c, d, f.x),
      f.y
    );
  }

  void main() {
    vec2 uv = vUv;

    vec2 aspect = vec2(
      uResolution.x / max(uResolution.y, 1.0),
      1.0
    );

    vec2 delta = (uv - uMouse) * aspect;
    float dist = length(delta);

    float wave = sin(dist * 38.0 - uTime * 4.0);
    float ripple = wave * exp(-dist * 9.0);

    float strength = 1.0 - smoothstep(0.0, 0.65, dist);
    float distortion = ripple * strength * 0.025;

    float n = noise(uv * 7.0 + uTime * 0.15);

    vec2 displacement = vec2(
      distortion,
      distortion * 0.7
    );

    displacement += vec2(n * 0.002) * strength;

    uv += displacement * uHover;

    vec4 color = texture2D(
      uTexture,
      clamp(uv, 0.001, 0.999)
    );

    float shine = exp(-dist * 7.0) * uHover * 0.12;
    color.rgb += shine;

    gl_FragColor = color;
  }
`;

function LiquidImage({ src }) {
  const meshRef = useRef(null);
  const mouseRef = useRef(new THREE.Vector2(-2, -2));

  const texture = useTexture(src);

  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = true;

  const uniforms = useRef({
    uTexture: { value: texture },
    uMouse: { value: new THREE.Vector2(-2, -2) },
    uResolution: { value: new THREE.Vector2(1, 1) },
    uTime: { value: 0 },
    uHover: { value: 0 },
  });

  // Keep the shader texture in sync if the source changes.
  uniforms.current.uTexture.value = texture;

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    const material = meshRef.current.material;

    material.uniforms.uTime.value += delta;

    material.uniforms.uMouse.value.lerp(
      mouseRef.current,
      Math.min(delta * 10, 1)
    );

    const target = mouseRef.current.x < -1 ? 0 : 1;

    material.uniforms.uHover.value = THREE.MathUtils.damp(
      material.uniforms.uHover.value,
      target,
      5,
      delta
    );

    material.uniforms.uResolution.value.set(
      state.size.width,
      state.size.height
    );
  });

  return (
    <mesh
      ref={meshRef}
      onPointerMove={(event) => {
        if (event.uv) {
          mouseRef.current.set(event.uv.x, event.uv.y);
        }
      }}
      onPointerLeave={() => {
        mouseRef.current.set(-2, -2);
      }}
    >
      <planeGeometry args={[2, 2, 1, 1]} />

      <shaderMaterial
        uniforms={uniforms.current}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent={false}
      />
    </mesh>
  );
}

export default function ShaderReveal({
  src,
  fallbackSrc,
  className = "",
  style = {},
}) {
  if (!src) return null;

  const imageFallback = fallbackSrc || src;

  return (
    <div
      className={className}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        minHeight: 1,
        aspectRatio: "1 / 1",
        overflow: "hidden",
        borderRadius: "inherit",
        ...style,
      }}
    >
      {/* Reliable image layer: remains visible if WebGL fails. */}
      <img
        src={src}
        alt=""
        aria-hidden="true"
        draggable={false}
        onError={(event) => {
          const image = event.currentTarget;

          if (
            imageFallback &&
            image.src !== imageFallback &&
            !image.dataset.fallbackUsed
          ) {
            image.dataset.fallbackUsed = "true";
            image.src = imageFallback;
          }
        }}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          display: "block",
          objectFit: "cover",
          objectPosition: "center",
        }}
      />

      {/* Shader layer: enhancement only, not the only image source. */}
      <Canvas
        orthographic
        camera={{
          position: [0, 0, 5],
          zoom: 1,
        }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "low-power",
        }}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          background: "transparent",
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <Suspense fallback={null}>
          <LiquidImage src={src} />
        </Suspense>
      </Canvas>
    </div>
  );
}
