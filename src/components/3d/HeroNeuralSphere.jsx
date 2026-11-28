import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import confetti from 'canvas-confetti';
import { useTheme } from '../../context/ThemeContext';
import { Sparkles, Zap, RefreshCw } from 'lucide-react';

export default function HeroNeuralSphere() {
  const containerRef = useRef(null);
  const { 
    enable3D, 
    enableMouseInteraction, 
    reducedMotion, 
    animationIntensity, 
    themeConfig,
    playExplosion,
    playClick
  } = useTheme();

  const [interactiveCount, setInteractiveCount] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!enable3D || !containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth || 400;
    const height = container.clientHeight || 400;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 7.5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 2. Color configuration from current theme
    const primaryColor = new THREE.Color(themeConfig.accent);
    const secondaryColor = new THREE.Color(themeConfig.secondary);

    // 3. Neural Nodes (Fibonacci Sphere Distribution)
    const nodeCount = animationIntensity === 'high' ? 90 : animationIntensity === 'low' ? 45 : 70;
    const sphereRadius = 2.4;
    const nodes = [];
    const basePositions = [];
    const nodeGeometry = new THREE.SphereGeometry(0.045, 12, 12);

    const neuralGroup = new THREE.Group();
    scene.add(neuralGroup);

    const phi = Math.PI * (3 - Math.sqrt(5)); // Golden angle

    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2; // y goes from 1 to -1
      const radiusAtY = Math.sqrt(1 - y * y); // radius at y
      const theta = phi * i; // golden angle increment

      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;

      const pos = new THREE.Vector3(x * sphereRadius, y * sphereRadius, z * sphereRadius);
      basePositions.push(pos.clone());

      const nodeMat = new THREE.MeshBasicMaterial({
        color: i % 3 === 0 ? secondaryColor : primaryColor,
        transparent: true,
        opacity: 0.85
      });
      const nodeMesh = new THREE.Mesh(nodeGeometry, nodeMat);
      nodeMesh.position.copy(pos);
      neuralGroup.add(nodeMesh);
      nodes.push({ mesh: nodeMesh, basePos: pos, phase: Math.random() * Math.PI * 2 });
    }

    // 4. Interconnecting Synaptic Lines
    const lineIndices = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const dist = basePositions[i].distanceTo(basePositions[j]);
        if (dist < 1.1) {
          lineIndices.push(i, j);
        }
      }
    }

    const linePositions = new Float32Array(lineIndices.length * 3);
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));

    const lineMaterial = new THREE.LineBasicMaterial({
      color: primaryColor,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending
    });
    const lineSegments = new THREE.LineSegments(lineGeometry, lineMaterial);
    neuralGroup.add(lineSegments);

    // 5. Holographic Orbit Rings
    const ringGroup = new THREE.Group();
    neuralGroup.add(ringGroup);

    const ringMat1 = new THREE.MeshBasicMaterial({
      color: secondaryColor,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.45,
      wireframe: true
    });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(3.1, 0.02, 8, 80), ringMat1);
    ring1.rotation.x = Math.PI / 3;
    ring1.rotation.y = Math.PI / 6;
    ringGroup.add(ring1);

    const ringMat2 = new THREE.MeshBasicMaterial({
      color: primaryColor,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.35,
      wireframe: true
    });
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.015, 6, 80), ringMat2);
    ring2.rotation.x = -Math.PI / 4;
    ring2.rotation.z = Math.PI / 5;
    ringGroup.add(ring2);

    // 6. Glowing Inner Core
    const coreGeo = new THREE.SphereGeometry(0.8, 16, 16);
    const coreMat = new THREE.MeshBasicMaterial({
      color: primaryColor,
      wireframe: true,
      transparent: true,
      opacity: 0.2
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    neuralGroup.add(coreMesh);

    // 7. Ambient Lighting
    const pointLight = new THREE.PointLight(themeConfig.accent, 2, 20);
    pointLight.position.set(0, 0, 0);
    scene.add(pointLight);

    // 8. Mouse interaction variables
    let mouseX = 0;
    let mouseY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;

    const handleMouseMove = (e) => {
      if (!enableMouseInteraction) return;
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouseX = x;
      mouseY = y;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // 9. Resize Observer
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // 10. Animation Loop
    let animFrameId;
    let clock = new THREE.Clock();

    const speedMultiplier = reducedMotion 
      ? 0.1 
      : animationIntensity === 'high' 
        ? 1.4 
        : animationIntensity === 'low' 
          ? 0.6 
          : 1.0;

    const animate = () => {
      // Pause if browser tab is hidden
      if (document.hidden) {
        animFrameId = requestAnimationFrame(animate);
        return;
      }

      const elapsedTime = clock.getElapsedTime() * speedMultiplier;

      // Base 360-degree rotation
      neuralGroup.rotation.y += 0.005 * speedMultiplier;
      neuralGroup.rotation.x += 0.002 * speedMultiplier;

      // Mouse responsive parallax lerp
      if (enableMouseInteraction) {
        targetRotationY = mouseX * 0.6;
        targetRotationX = -mouseY * 0.6;
        neuralGroup.rotation.y += (targetRotationY - (neuralGroup.rotation.y % (Math.PI * 2))) * 0.02;
        neuralGroup.rotation.x += (targetRotationX - (neuralGroup.rotation.x % (Math.PI * 2))) * 0.02;
      }

      // Orbiting holographic rings rotation
      ring1.rotation.z += 0.008 * speedMultiplier;
      ring2.rotation.z -= 0.006 * speedMultiplier;

      // Core pulsing
      const coreScale = 1 + Math.sin(elapsedTime * 2) * 0.12;
      coreMesh.scale.set(coreScale, coreScale, coreScale);

      // Node subtle continuous harmonic oscillation
      const posAttr = lineGeometry.attributes.position;
      let posIndex = 0;

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        const offset = Math.sin(elapsedTime * 2 + node.phase) * 0.08;
        const currentPos = node.basePos.clone().multiplyScalar(1 + offset);
        node.mesh.position.copy(currentPos);
      }

      // Update line vertices
      for (let k = 0; k < lineIndices.length; k += 2) {
        const iA = lineIndices[k];
        const iB = lineIndices[k + 1];
        const posA = nodes[iA].mesh.position;
        const posB = nodes[iB].mesh.position;

        posAttr.array[posIndex++] = posA.x;
        posAttr.array[posIndex++] = posA.y;
        posAttr.array[posIndex++] = posA.z;
        posAttr.array[posIndex++] = posB.x;
        posAttr.array[posIndex++] = posB.y;
        posAttr.array[posIndex++] = posB.z;
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);
      animFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animFrameId);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      // Dispose Three.js objects
      nodeGeometry.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      ring1.geometry.dispose();
      ring2.geometry.dispose();
      ringMat1.dispose();
      ringMat2.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      renderer.dispose();
    };
  }, [enable3D, enableMouseInteraction, reducedMotion, animationIntensity, themeConfig]);

  const handleInteractionBurst = (e) => {
    setInteractiveCount(prev => prev + 1);
    playExplosion();
    playClick();

    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 50,
      spread: 70,
      origin: { x, y },
      colors: [themeConfig.accent, themeConfig.secondary, '#FFFFFF', '#06B6D4'],
      ticks: 120,
      gravity: 0.8,
      scalar: 0.9,
      disableForReducedMotion: true
    });
  };

  if (!enable3D) {
    return (
      <div className="relative w-72 h-72 sm:w-80 sm:h-80 mx-auto flex items-center justify-center">
        <div 
          className="w-64 h-64 rounded-full border-2 border-dashed animate-spin-slow flex items-center justify-center p-6"
          style={{ borderColor: themeConfig.accent, background: 'radial-gradient(circle, var(--theme-surface) 0%, transparent 70%)' }}
        >
          <div 
            className="w-48 h-48 rounded-full border border-double flex items-center justify-center"
            style={{ borderColor: themeConfig.secondary }}
          >
            <div className="text-center font-mono text-xs">
              <Zap className="w-8 h-8 mx-auto mb-2 animate-pulse" style={{ color: themeConfig.accent }} />
              <span className="font-bold block text-white">NEURAL CORE</span>
              <span className="text-slate-400 text-[10px]">3D Disabled (Performance)</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex flex-col items-center">
      {/* 3D Canvas Container */}
      <div 
        ref={containerRef}
        onClick={handleInteractionBurst}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] md:w-[480px] md:h-[480px] cursor-pointer relative group transition-transform duration-300 hover:scale-105"
        title="Click to trigger Neural Particle Explosion!"
        role="button"
        tabIndex={0}
        aria-label="Interactive 3D Neural Sphere. Click for particle burst."
      />

      {/* Holographic Overlay Badge & Interactive Cue */}
      <div className="mt-[-15px] sm:mt-[-25px] z-10 flex items-center gap-2">
        <button
          onClick={handleInteractionBurst}
          className="px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold flex items-center gap-2 border shadow-lg transition-all hover:scale-105 active:scale-95"
          style={{
            background: 'var(--theme-surface-elev)',
            borderColor: themeConfig.accent,
            color: 'var(--theme-text)'
          }}
        >
          <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ color: themeConfig.accent }} />
          <span>Click Neural Sphere for Synaptic Burst</span>
          <span 
            className="px-1.5 py-0.2 rounded text-[10px] font-bold"
            style={{ background: themeConfig.accent, color: '#FFFFFF' }}
          >
            {interactiveCount > 0 ? `${interactiveCount} Bursts` : '3D Active'}
          </span>
        </button>
      </div>
    </div>
  );
}
