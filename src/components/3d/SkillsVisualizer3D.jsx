import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useTheme } from '../../context/ThemeContext';
import { ExternalLink, Code2, GitBranch, Terminal, Cpu, CheckCircle2, ArrowRight } from 'lucide-react';

const SKILL_OBJECTS = [
  {
    id: 'python',
    name: 'Python Systems & Testing',
    type: 'knot', // Torus Knot
    color: '#38BDF8',
    secondaryColor: '#F59E0B',
    category: 'Programming & Logic',
    level: 'Intermediate (Practical)',
    description: 'Core language used for Git plumbing test harnesses, hash-object verification, tree object parsing, and quantitative modeling.',
    verifiedIn: 'write-yourself-a-git & WorldQuant BRAIN',
    relatedTaskIds: ['TASK-01', 'TASK-05', 'TASK-07'],
    targetHref: '#contributions'
  },
  {
    id: 'git',
    name: 'Git Internals & Architecture',
    type: 'branch', // Branching structure
    color: '#F43F5E',
    secondaryColor: '#8B5CF6',
    category: 'Version Control Systems',
    level: 'Intermediate (Plumbing & Porcelain)',
    description: 'Deep understanding of Git objects (blobs, trees, commits, tags), refs/heads dereferencing, index serialization, and state invariance.',
    verifiedIn: '10 S&AI open-source tasks on write-yourself-a-git',
    relatedTaskIds: ['TASK-03', 'TASK-08', 'TASK-10'],
    targetHref: '#contributions'
  },
  {
    id: 'linux',
    name: 'Linux / POSIX Environments',
    type: 'cube', // Wireframe cyber cube
    color: '#10B981',
    secondaryColor: '#06B6D4',
    category: 'Developer Environment',
    level: 'Working Knowledge',
    description: 'Proficiency in Ubuntu Linux, macOS terminal, file permissions, POSIX path sanitization, and shell automation scripts.',
    verifiedIn: 'Coursework Practicum & Sandboxed Repository QA',
    relatedTaskIds: ['TASK-04', 'TASK-10'],
    targetHref: '#skills'
  },
  {
    id: 'aiml',
    name: 'Applied AI & Neural Concepts',
    type: 'lattice', // Neural Polytope
    color: '#A855F7',
    secondaryColor: '#EC4899',
    category: 'Specialization Track',
    level: 'Academic Foundation (Class of 2030)',
    description: 'Mathematical intuition, tensor operations, algorithmic optimization, loss functions, and neural network engineering trajectory.',
    verifiedIn: 'B.Tech CSE (AI & ML) Curriculum & Quantitative Modeling',
    relatedTaskIds: ['TASK-02', 'TASK-09'],
    targetHref: '#about'
  }
];

function Skill3DCanvas({ item, isSelected, onClick }) {
  const containerRef = useRef(null);
  const { enable3D, animationIntensity, reducedMotion, playHover } = useTheme();

  useEffect(() => {
    if (!enable3D || !containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth || 160;
    const height = container.clientHeight || 160;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.z = 4.2;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const color1 = new THREE.Color(item.color);
    const color2 = new THREE.Color(item.secondaryColor);

    let mesh;
    let extraMesh;

    if (item.type === 'knot') {
      // Python: Torus Knot
      const geo = new THREE.TorusKnotGeometry(1.0, 0.28, 64, 16, 2, 3);
      const mat = new THREE.MeshBasicMaterial({ color: color1, wireframe: true, transparent: true, opacity: 0.75 });
      mesh = new THREE.Mesh(geo, mat);
      group.add(mesh);
    } else if (item.type === 'branch') {
      // Git: Branching lattice
      const geo = new THREE.OctahedronGeometry(1.2, 1);
      const mat = new THREE.MeshBasicMaterial({ color: color1, wireframe: true, transparent: true, opacity: 0.7 });
      mesh = new THREE.Mesh(geo, mat);
      group.add(mesh);

      const innerGeo = new THREE.IcosahedronGeometry(0.6, 0);
      const innerMat = new THREE.MeshBasicMaterial({ color: color2, wireframe: true, transparent: true, opacity: 0.8 });
      extraMesh = new THREE.Mesh(innerGeo, innerMat);
      group.add(extraMesh);
    } else if (item.type === 'cube') {
      // Linux: Terminal Cyber Cube
      const geo = new THREE.BoxGeometry(1.6, 1.6, 1.6);
      const mat = new THREE.MeshBasicMaterial({ color: color1, wireframe: true, transparent: true, opacity: 0.75 });
      mesh = new THREE.Mesh(geo, mat);
      group.add(mesh);

      const innerGeo = new THREE.SphereGeometry(0.65, 12, 12);
      const innerMat = new THREE.MeshBasicMaterial({ color: color2, wireframe: true, transparent: true, opacity: 0.6 });
      extraMesh = new THREE.Mesh(innerGeo, innerMat);
      group.add(extraMesh);
    } else {
      // AI/ML: Neural Synaptic Polytope
      const geo = new THREE.IcosahedronGeometry(1.3, 1);
      const mat = new THREE.MeshBasicMaterial({ color: color1, wireframe: true, transparent: true, opacity: 0.8 });
      mesh = new THREE.Mesh(geo, mat);
      group.add(mesh);

      const ringGeo = new THREE.TorusGeometry(1.7, 0.03, 8, 48);
      const ringMat = new THREE.MeshBasicMaterial({ color: color2, transparent: true, opacity: 0.6 });
      extraMesh = new THREE.Mesh(ringGeo, ringMat);
      extraMesh.rotation.x = Math.PI / 4;
      group.add(extraMesh);
    }

    let animId;
    const speed = reducedMotion ? 0.002 : animationIntensity === 'high' ? 0.02 : 0.01;

    const animate = () => {
      if (document.hidden) {
        animId = requestAnimationFrame(animate);
        return;
      }
      group.rotation.x += speed * 0.7;
      group.rotation.y += speed;
      if (extraMesh) {
        extraMesh.rotation.z -= speed * 1.2;
      }
      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [enable3D, item, animationIntensity, reducedMotion]);

  return (
    <div
      onClick={onClick}
      onMouseEnter={playHover}
      className={`relative p-5 rounded-2xl glass-panel cursor-pointer transition-all duration-300 preserve-3d group ${
        isSelected ? 'ring-2 ring-purple-500 scale-[1.03] shadow-2xl' : 'hover:-translate-y-1.5'
      }`}
      style={{
        boxShadow: isSelected ? `0 10px 30px -5px ${item.color}50` : undefined
      }}
    >
      {/* 3D Canvas / Fallback icon */}
      <div className="flex items-center justify-center h-36 relative">
        {enable3D ? (
          <div ref={containerRef} className="w-full h-full flex items-center justify-center" />
        ) : (
          <div 
            className="w-20 h-20 rounded-2xl flex items-center justify-center border"
            style={{ backgroundColor: `${item.color}15`, borderColor: item.color }}
          >
            {item.id === 'python' && <Code2 className="w-10 h-10" style={{ color: item.color }} />}
            {item.id === 'git' && <GitBranch className="w-10 h-10" style={{ color: item.color }} />}
            {item.id === 'linux' && <Terminal className="w-10 h-10" style={{ color: item.color }} />}
            {item.id === 'aiml' && <Cpu className="w-10 h-10" style={{ color: item.color }} />}
          </div>
        )}
      </div>

      {/* Info Header */}
      <div className="text-center mt-2">
        <span 
          className="text-[10px] font-mono uppercase font-bold tracking-wider px-2 py-0.5 rounded-full"
          style={{ backgroundColor: `${item.color}20`, color: item.color, border: `1px solid ${item.color}50` }}
        >
          {item.category}
        </span>
        <h4 className="font-bold text-white text-base mt-2 group-hover:text-blue-300 transition-colors">
          {item.name}
        </h4>
        <p className="text-xs text-slate-400 mt-1 font-mono">
          {item.level}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono">
        <span className="text-slate-400 group-hover:text-white transition-colors">Click for details</span>
        <ArrowRight className="w-3.5 h-3.5 text-purple-400 group-hover:translate-x-1 transition-transform" />
      </div>
    </div>
  );
}

export default function SkillsVisualizer3D() {
  const [selectedSkill, setSelectedSkill] = useState(SKILL_OBJECTS[0]);
  const { playClick } = useTheme();

  return (
    <div className="mb-14">
      <div className="flex items-center justify-between mb-6">
        <div>
          <span className="text-xs font-mono text-purple-400 uppercase tracking-widest font-semibold flex items-center gap-1.5 mb-1">
            <Cpu className="w-3.5 h-3.5" />
            <span>Interactive 3D Competency Matrix</span>
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-white">
            Floating 3D Engineering Artifacts
          </h3>
        </div>
        <span className="hidden sm:inline-block text-xs font-mono px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-400">
          Rotate • Hover Depth • Click Details
        </span>
      </div>

      {/* 4 Floating 3D Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {SKILL_OBJECTS.map((item) => (
          <Skill3DCanvas
            key={item.id}
            item={item}
            isSelected={selectedSkill?.id === item.id}
            onClick={() => {
              playClick();
              setSelectedSkill(item);
            }}
          />
        ))}
      </div>

      {/* Active Selected Skill Detail Showcase */}
      {selectedSkill && (
        <div 
          className="p-6 rounded-2xl glass-card-elevated border transition-all duration-300 animate-fadeIn"
          style={{ borderColor: `${selectedSkill.color}50` }}
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span 
                  className="w-2.5 h-2.5 rounded-full animate-ping"
                  style={{ backgroundColor: selectedSkill.color }}
                />
                <h4 className="text-xl font-bold text-white">{selectedSkill.name}</h4>
                <span 
                  className="text-xs font-mono px-2 py-0.5 rounded"
                  style={{ backgroundColor: `${selectedSkill.color}20`, color: selectedSkill.color }}
                >
                  {selectedSkill.level}
                </span>
              </div>
              <p className="text-xs font-mono text-slate-400">
                Category: <strong className="text-slate-200">{selectedSkill.category}</strong>
              </p>
            </div>

            <a
              href={selectedSkill.targetHref}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold text-white shadow-md transition-all hover:scale-105"
              style={{ backgroundColor: selectedSkill.color }}
            >
              <span>Explore Verifiable Work</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 text-xs">
            <div className="md:col-span-2">
              <span className="font-mono text-slate-400 font-semibold block mb-1">Technical Scope & Practical Use:</span>
              <p className="text-slate-300 leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                {selectedSkill.description}
              </p>
            </div>

            <div>
              <span className="font-mono text-slate-400 font-semibold block mb-1">Verified Implementation:</span>
              <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-start gap-1.5 text-emerald-400 font-mono text-[11px]">
                  <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                  <span>{selectedSkill.verifiedIn}</span>
                </div>
                <div className="flex flex-wrap gap-1 mt-1">
                  {selectedSkill.relatedTaskIds.map((taskId) => (
                    <a
                      key={taskId}
                      href="#contributions"
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-purple-950 text-purple-300 border border-purple-800 hover:bg-purple-900"
                    >
                      {taskId}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
