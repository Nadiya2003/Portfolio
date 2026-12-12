'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function AtmosphericScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      mount.classList.add('webgl-fallback');
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lowPower = window.matchMedia('(max-width: 768px)').matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, lowPower ? 1.25 : 1.75));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050505, 0.025);
    const camera = new THREE.PerspectiveCamera(38, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 9);

    const geometry = new THREE.IcosahedronGeometry(2.15, lowPower ? 2 : 4);
    const material = new THREE.MeshStandardMaterial({
      color: 0x080808,
      metalness: 0.82,
      roughness: 0.24,
      emissive: 0x690909,
      emissiveIntensity: 0.16,
    });
    const orb = new THREE.Mesh(geometry, material);
    orb.position.set(lowPower ? 1.8 : 3.2, 0.2, -1);
    orb.scale.set(1, 1.25, 0.72);
    scene.add(orb);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(3.05, 0.018, 8, lowPower ? 80 : 140),
      new THREE.MeshBasicMaterial({ color: 0xe10600, transparent: true, opacity: 0.42 })
    );
    ring.position.copy(orb.position);
    ring.rotation.x = 1.18;
    ring.rotation.z = -0.28;
    scene.add(ring);

    const particleCount = lowPower ? 180 : 520;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 11;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMaterial = new THREE.PointsMaterial({
      color: 0xff2525,
      size: lowPower ? 0.018 : 0.025,
      transparent: true,
      opacity: 0.58,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    scene.add(new THREE.AmbientLight(0xffffff, 0.22));
    const redLight = new THREE.PointLight(0xff2525, 18, 18);
    redLight.position.set(4, 2, 4);
    scene.add(redLight);

    let pointerX = 0;
    let pointerY = 0;
    const handlePointer = (event: PointerEvent) => {
      pointerX = (event.clientX / window.innerWidth - 0.5) * 0.4;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 0.25;
    };
    window.addEventListener('pointermove', handlePointer, { passive: true });

    let frame = 0;
    let visible = true;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    observer.observe(mount);

    const animate = () => {
      frame = requestAnimationFrame(animate);
      if (!visible || document.hidden) return;
      const time = performance.now() * 0.00018;
      if (!reducedMotion) {
        orb.rotation.y = time * 0.9;
        orb.rotation.x = time * 0.32;
        ring.rotation.z = -0.28 + time * 0.14;
        particles.rotation.y = time * 0.12;
      }
      camera.position.x += (pointerX - camera.position.x) * 0.025;
      camera.position.y += (-pointerY - camera.position.y) * 0.025;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };

    const handleResize = () => {
      if (!mount) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener('resize', handleResize);
    animate();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointer);
      geometry.dispose();
      material.dispose();
      ring.geometry.dispose();
      (ring.material as THREE.Material).dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0" aria-hidden="true" />;
}
