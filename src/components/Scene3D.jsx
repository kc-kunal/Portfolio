import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Scene3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 80);
    camera.position.set(0, 0, 9);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xb8d4ff, 0.7));

    const keyLight = new THREE.DirectionalLight(0x7dd3fc, 1.4);
    keyLight.position.set(4, 6, 8);
    scene.add(keyLight);

    const fillLight = new THREE.PointLight(0x818cf8, 28, 40);
    fillLight.position.set(-6, -2, 6);
    scene.add(fillLight);

    const objects = new THREE.Group();
    objects.position.set(2.6, 0.15, 0);
    scene.add(objects);

    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      metalness: 0.55,
      roughness: 0.22,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.18
    });

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xe0f2fe,
      wireframe: true,
      transparent: true,
      opacity: 0.35
    });

    const accentMat = new THREE.MeshStandardMaterial({
      color: 0x6366f1,
      metalness: 0.65,
      roughness: 0.28,
      emissive: 0x312e81,
      emissiveIntensity: 0.4
    });

    const crystal = new THREE.Mesh(new THREE.IcosahedronGeometry(1.15, 0), crystalMat);
    objects.add(crystal);

    const crystalWire = new THREE.Mesh(new THREE.IcosahedronGeometry(1.22, 0), wireMat);
    objects.add(crystalWire);

    const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(0.42, 0.12, 100, 14), accentMat);
    knot.position.set(-3.8, 1.35, -1.2);
    objects.add(knot);

    const octa = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.38),
      new THREE.MeshStandardMaterial({
        color: 0x22d3ee,
        metalness: 0.5,
        roughness: 0.3,
        emissive: 0x0891b2,
        emissiveIntensity: 0.2
      })
    );
    octa.position.set(1.55, -1.35, -0.6);
    objects.add(octa);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.75, 0.012, 8, 80),
      new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.4 })
    );
    ring.rotation.x = Math.PI / 2.4;
    objects.add(ring);

    const particleCount = 380;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 22;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(
      particleGeo,
      new THREE.PointsMaterial({
        size: 0.03,
        color: 0xbae6fd,
        transparent: true,
        opacity: 0.55,
        depthWrite: false
      })
    );
    scene.add(particles);

    let mouseX = 0;
    let mouseY = 0;
    const onPointerMove = (event) => {
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const setSize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    setSize();
    const resizeObserver = new ResizeObserver(setSize);
    resizeObserver.observe(container);

    let frameId = 0;
    let time = 0;
    let running = document.visibilityState === 'visible';
    const onVisibility = () => {
      running = document.visibilityState === 'visible';
    };
    document.addEventListener('visibilitychange', onVisibility);

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (!running) return;

      time += 0.01;
      crystal.rotation.x += 0.004;
      crystal.rotation.y += 0.006;
      crystalWire.rotation.copy(crystal.rotation);
      knot.rotation.x += 0.01;
      knot.rotation.y += 0.008;
      octa.rotation.y += 0.016;
      ring.rotation.z += 0.003;

      crystal.position.y = Math.sin(time) * 0.18;
      crystalWire.position.y = crystal.position.y;
      ring.position.y = crystal.position.y;
      knot.position.y = 1.35 + Math.cos(time * 1.1) * 0.16;
      octa.position.y = -1.35 + Math.sin(time * 1.35) * 0.14;

      particles.rotation.y += 0.0005;

      objects.rotation.y += (mouseX * 0.22 - objects.rotation.y) * 0.04;
      objects.rotation.x += (mouseY * 0.1 - objects.rotation.x) * 0.04;
      camera.position.x += (mouseX * 0.35 - camera.position.x) * 0.03;
      camera.lookAt(1.2, 0, 0);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibility);
      resizeObserver.disconnect();
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="scene-3d-canvas" aria-hidden="true" />;
}
