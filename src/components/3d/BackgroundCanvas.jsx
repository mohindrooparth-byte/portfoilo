import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme } from '../../context/ThemeContext';

export default function BackgroundCanvas() {
  const canvasRef = useRef(null);
  const { 
    enableParticles, 
    enableBgAnimation, 
    enable3D, 
    enableMouseInteraction, 
    reducedMotion, 
    animationIntensity, 
    themeConfig,
    mode 
  } = useTheme();

  useEffect(() => {
    // If background animations or particles are disabled or in performance/minimal mode without 3D, don't run Three.js canvas
    if (!enableBgAnimation && !enableParticles) return;
    if (mode === 'performance' || mode === 'minimal') return;
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const width = window.innerWidth;
    const height = window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 1, 1000);
    camera.position.z = 400;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: 'low-power'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

    // Particle Starfield & Synapse Network
    const particleCount = animationIntensity === 'high' ? 450 : animationIntensity === 'low' ? 150 : 280;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 1200;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 1200;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 800;
      scales[i] = Math.random() * 2 + 1;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particleMaterial = new THREE.PointsMaterial({
      color: new THREE.Color(themeConfig.accent),
      size: 2.5,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending
    });

    const particles = new THREE.Points(geometry, particleMaterial);
    scene.add(particles);

    // Floating Geometric Shapes drifting at depth
    const shapesGroup = new THREE.Group();
    scene.add(shapesGroup);

    const wireframeMat1 = new THREE.MeshBasicMaterial({
      color: new THREE.Color(themeConfig.secondary),
      wireframe: true,
      transparent: true,
      opacity: 0.2
    });
    const wireframeMat2 = new THREE.MeshBasicMaterial({
      color: new THREE.Color(themeConfig.accent),
      wireframe: true,
      transparent: true,
      opacity: 0.18
    });

    // 1. Icosahedron
    const ico = new THREE.Mesh(new THREE.IcosahedronGeometry(45, 0), wireframeMat1);
    ico.position.set(-300, 180, -200);
    shapesGroup.add(ico);

    // 2. Octahedron
    const octa = new THREE.Mesh(new THREE.OctahedronGeometry(40, 0), wireframeMat2);
    octa.position.set(320, -150, -150);
    shapesGroup.add(octa);

    // 3. Torus
    const torus = new THREE.Mesh(new THREE.TorusGeometry(35, 12, 8, 24), wireframeMat1);
    torus.position.set(280, 200, -250);
    shapesGroup.add(torus);

    // Mouse Parallax
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const onMouseMove = (e) => {
      if (!enableMouseInteraction) return;
      mouseX = (e.clientX - window.innerWidth / 2) * 0.08;
      mouseY = (e.clientY - window.innerHeight / 2) * 0.08;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Animation loop
    let animId;
    const speed = reducedMotion ? 0.05 : animationIntensity === 'high' ? 1.4 : 0.8;

    const animate = () => {
      if (document.hidden) {
        animId = requestAnimationFrame(animate);
        return;
      }

      particles.rotation.y += 0.0006 * speed;
      particles.rotation.x += 0.0003 * speed;

      ico.rotation.x += 0.004 * speed;
      ico.rotation.y += 0.005 * speed;

      octa.rotation.y += 0.006 * speed;
      octa.rotation.z += 0.003 * speed;

      torus.rotation.x += 0.005 * speed;
      torus.rotation.z += 0.004 * speed;

      // Parallax smooth lerp
      if (enableMouseInteraction) {
        targetX += (mouseX - targetX) * 0.03;
        targetY += (mouseY - targetY) * 0.03;
        camera.position.x = targetX;
        camera.position.y = -targetY;
        camera.lookAt(scene.position);
      }

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(animId);
      geometry.dispose();
      particleMaterial.dispose();
      ico.geometry.dispose();
      octa.geometry.dispose();
      torus.geometry.dispose();
      wireframeMat1.dispose();
      wireframeMat2.dispose();
      renderer.dispose();
    };
  }, [enableParticles, enableBgAnimation, enable3D, enableMouseInteraction, reducedMotion, animationIntensity, themeConfig, mode]);

  if (!enableBgAnimation && !enableParticles) return null;
  if (mode === 'performance' || mode === 'minimal') return null;

  return (
    <canvas 
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-1000"
      style={{ opacity: 0.7 }}
      aria-hidden="true"
    />
  );
}
