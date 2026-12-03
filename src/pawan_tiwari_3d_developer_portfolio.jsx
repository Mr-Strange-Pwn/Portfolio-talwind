import React, { useState, useEffect, useRef, useMemo } from 'react';
import * as THREE from 'three';
import {
  Code2,
  Cpu,
  Layers,
  Sparkles,
  ExternalLink,
  // Github,
  // Linkedin,
  Mail,
  Check,
  Copy,
  Terminal,
  Box,
  Workflow,
  Zap,
  ChevronRight,
  X,
  GraduationCap,
  Briefcase,
  Globe,
  Send,
  Sliders,
  Maximize2,
  Activity,
  Server,
  Eye
} from 'lucide-react';

// ============================================================================
// DATA & PORTFOLIO CONFIGURATION
// ============================================================================

const Github = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const PROJECTS = [
  {
    id: 'enterprise-analytics',
    title: 'Enterprise Analytics & State Engine',
    category: 'Frontend Architecture',
    accent: '#06b6d4', // Cyan
    gradient: 'from-cyan-500/20 via-blue-500/10 to-transparent',
    borderAccent: 'border-cyan-500/30 hover:border-cyan-400',
    badgeBg: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30',
    shortDesc:
      'High-frequency real-time telemetry grid and normalized Redux Toolkit state engine processing 15,000+ WebSocket ticks per second with sub-16ms frame budgets.',
    metrics: [
      { label: 'Throughput', value: '15k msg/s' },
      { label: 'Frame Time', value: '8.4 ms' },
      { label: 'Memory Footprint', value: '-42%' }
    ],
    techStack: ['React 18', 'Redux Toolkit', 'TypeScript', 'WebSockets', 'Web Workers', 'Virtualization'],
    architectureHighlights: [
      'Offloaded binary WebSocket frame decoding and stream aggregation to dedicated Web Workers to keep the React main thread completely unblocked.',
      'Engineered an entity-normalized Redux Toolkit store with custom memoized selectors, preventing cascading re-renders across 120+ live dashboard widgets.',
      'Implemented window-virtualized canvas/DOM hybrid data grids capable of smoothly scrolling 250,000+ rows with zero layout shift.'
    ],
    liveDemoUrl: 'https://telemetry-engine.pawantiwari.dev',
    repoUrl: 'https://github.com/pawantiwari-dev/enterprise-state-engine',
    previewType: 'telemetry'
  },
  {
    id: 'nextjs-saas-arch',
    title: 'Next.js Full-Stack SaaS Architecture',
    category: 'Full-Stack & Edge',
    accent: '#10b981', // Emerald
    gradient: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    borderAccent: 'border-emerald-500/30 hover:border-emerald-400',
    badgeBg: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
    shortDesc:
      'Multi-tenant B2B SaaS platform built on Next.js App Router, hybrid SSR/ISR edge caching, RBAC middleware, and Node.js microservices.',
    metrics: [
      { label: 'Lighthouse Perf', value: '99 / 100' },
      { label: 'Edge TTFB', value: '38 ms' },
      { label: 'Tenant Isolation', value: '100% RLS' }
    ],
    techStack: ['Next.js', 'React Server Components', 'Node.js', 'PostgreSQL', 'Redis Edge', 'Tailwind CSS'],
    architectureHighlights: [
      'Architected subdomain-based multi-tenant routing at the Edge middleware layer with zero-latency tenant context injection.',
      'Combined React Server Components with granular Stale-While-Revalidate (ISR) tags for instant dashboard navigation and real-time cache invalidation.',
      'Built modular Node.js REST & GraphQL API gateways with rate limiting, JWT rotation, and automated audit logging.'
    ],
    liveDemoUrl: 'https://nexus-saas.pawantiwari.dev',
    repoUrl: 'https://github.com/pawantiwari-dev/nextjs-multitenant-core',
    previewType: 'saas'
  },
  {
    id: 'comfyui-node-studio',
    title: 'Local AI & ComfyUI Node Studio',
    category: 'AI Workflows & WebGL',
    accent: '#8b5cf6', // Violet
    gradient: 'from-violet-500/20 via-purple-500/10 to-transparent',
    borderAccent: 'border-violet-500/30 hover:border-violet-400',
    badgeBg: 'bg-violet-500/10 text-violet-300 border-violet-500/30',
    shortDesc:
      'Browser-based visual node graph orchestrator for local quantized Flux.1, SDXL, and img2img ComfyUI pipelines backed by Python/FastAPI.',
    metrics: [
      { label: 'VRAM Savings', value: '48% (FP8)' },
      { label: 'Graph Nodes', value: '60+ Custom' },
      { label: 'Batch Latency', value: '1.9s / img' }
    ],
    techStack: ['React', 'Custom Node Canvas', 'Python', 'FastAPI', 'ComfyUI API', 'WebSockets'],
    architectureHighlights: [
      'Designed an interactive directed acyclic graph (DAG) UI with live latent preview thumbnails, type-safe socket validation, and JSON workflow serialization.',
      'Integrated Python FastAPI backend workers to manage local GPU VRAM queues, GGUF/FP8 quantized model swapping, and ControlNet conditioning.',
      'Added real-time step-by-step denoising telemetry streamed via binary WebSockets directly into canvas preview nodes.'
    ],
    liveDemoUrl: 'https://node-studio.pawantiwari.dev',
    repoUrl: 'https://github.com/pawantiwari-dev/comfyui-react-studio',
    previewType: 'ai-nodes'
  },
  {
    id: 'spatial-configurator',
    title: '3D Spatial Configurator & Visualizer',
    category: '3D & WebGL Engineering',
    accent: '#38bdf8', // Sky
    gradient: 'from-sky-500/20 via-indigo-500/10 to-transparent',
    borderAccent: 'border-sky-500/30 hover:border-sky-400',
    badgeBg: 'bg-sky-500/10 text-sky-300 border-sky-500/30',
    shortDesc:
      'Interactive architectural room and product configurator powered by Three.js, custom GLSL PBR shaders, dynamic lighting presets, and BOM export.',
    metrics: [
      { label: 'Render FPS', value: '60 FPS' },
      { label: 'Draw Calls', value: '< 45' },
      { label: 'Shader Variants', value: '24 PBR' }
    ],
    techStack: ['Three.js', 'React', 'GLSL Shaders', 'Procedural Geometry', 'PBR Materials', 'Tailwind CSS'],
    architectureHighlights: [
      'Wrote custom GLSL vertex and fragment shaders for procedural wood grain, brushed anodized aluminum, and architectural glass refraction.',
      'Implemented instanced mesh batching and dynamic environment map baking to maintain locked 60 FPS on mobile and desktop GPUs.',
      'Synchronized 3D scene graph selections bidirectionally with React state to calculate live dimensions, material pricing, and CAD-ready specs.'
    ],
    liveDemoUrl: 'https://spatial-studio.pawantiwari.dev',
    repoUrl: 'https://github.com/pawantiwari-dev/threejs-spatial-configurator',
    previewType: 'spatial'
  }
];

const SKILLS = [
  {
    name: 'React 18 / 19',
    category: 'Frontend & 3D',
    level: 'Expert • 6+ Yrs',
    desc: 'Concurrent rendering, custom hooks, performance profiling & micro-frontends.',
    accent: 'cyan'
  },
  {
    name: 'Next.js (App Router)',
    category: 'Frontend & 3D',
    level: 'Expert • 4+ Yrs',
    desc: 'SSR, ISR, Server Actions, Edge middleware & Core Web Vitals optimization.',
    accent: 'cyan'
  },
  {
    name: 'Redux & State Systems',
    category: 'Frontend & 3D',
    level: 'Expert • 6+ Yrs',
    desc: 'Redux Toolkit, Zustand, XState & high-throughput normalized caches.',
    accent: 'cyan'
  },
  {
    name: 'TypeScript',
    category: 'Frontend & 3D',
    level: 'Expert • 5+ Yrs',
    desc: 'Strict type-level programming, generics, AST tooling & end-to-end safety.',
    accent: 'cyan'
  },
  {
    name: 'Three.js / WebGL',
    category: 'Frontend & 3D',
    level: 'Advanced • 3+ Yrs',
    desc: 'Custom GLSL shaders, interactive scenes, raycasting & GPU memory lifecycle.',
    accent: 'violet'
  },
  {
    name: 'Tailwind CSS & Design Systems',
    category: 'Frontend & 3D',
    level: 'Expert • 5+ Yrs',
    desc: 'Accessible component libraries, design tokens & fluid responsive layouts.',
    accent: 'cyan'
  },
  {
    name: 'Node.js & GraphQL',
    category: 'Backend & AI',
    level: 'Advanced • 5+ Yrs',
    desc: 'Event-driven microservices, WebSockets, REST APIs & BFF architectures.',
    accent: 'emerald'
  },
  {
    name: 'Python & FastAPI',
    category: 'Backend & AI',
    level: 'Advanced • 3+ Yrs',
    desc: 'Async inference servers, automation pipelines & data processing workers.',
    accent: 'emerald'
  },
  {
    name: 'ComfyUI & Local AI Pipelines',
    category: 'Backend & AI',
    level: 'Specialist • 2+ Yrs',
    desc: 'Quantized Flux/SDXL node graphs, ControlNet, LoRA & local LLM orchestration.',
    accent: 'violet'
  }
];

const TIMELINE = [
  {
    period: '2022 — Present',
    role: 'Senior React & Frontend Engineer',
    organization: 'Uplers & Enterprise Global Clients',
    type: 'experience',
    summary:
      'Leading frontend architecture for high-scale SaaS platforms, real-time analytics dashboards, and interactive 3D/AI web interfaces. Mentored cross-functional UI teams, cut bundle sizes by 38%, and standardized TypeScript + Redux Toolkit patterns.',
    highlights: ['React 18 / Next.js', 'System Architecture', 'Performance Engineering', 'Team Leadership']
  },
  {
    period: '2020 — 2022',
    role: 'Frontend Software Developer (React)',
    organization: 'Product Engineering & Cloud Solutions',
    type: 'experience',
    summary:
      'Engineered modular component libraries, complex multi-step workflow builders, and REST/GraphQL data layers. Transitioned legacy monolithic SPAs into modern, accessible React + Redux applications.',
    highlights: ['React & Redux', 'Design Systems', 'GraphQL / WebSockets', 'CI/CD']
  },
  {
    period: '2018 — 2020',
    role: 'Master of Computer Applications (MCA)',
    organization: 'Roorkee Institute of Technology (RIT)',
    type: 'education',
    summary:
      'Postgraduate specialization in Software Engineering, Distributed Systems, Data Structures, Algorithms, and Web Technologies.',
    highlights: ['Algorithms & DS', 'Distributed Computing', 'Full-Stack Web']
  },
  {
    period: '2015 — 2018',
    role: 'Bachelor of Computer Applications (BCA)',
    organization: 'SSJ Campus, Almora',
    type: 'education',
    summary:
      'Foundational computer science degree covering object-oriented programming, database management systems, computer graphics, and networking.',
    highlights: ['Computer Graphics', 'DBMS', 'OOP & C++/Java']
  }
];

// ============================================================================
// 1. THREE.JS HERO BACKGROUND COMPONENT (CRYSTALLINE NEURAL & ISOMETRIC MATRIX)
// ============================================================================

function HeroThreeCanvas({ activeThemeHue }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrameId;
    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x090d16, 0.045);

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 0.6, 11.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // Lighting Setup (Cyan, Emerald, Violet futuristic rim lights)
    const ambientLight = new THREE.AmbientLight(0x1e293b, 1.4);
    scene.add(ambientLight);

    const cyanLight = new THREE.PointLight(0x06b6d4, 4.5, 25);
    cyanLight.position.set(5, 4, 6);
    scene.add(cyanLight);

    const violetLight = new THREE.PointLight(0x8b5cf6, 4.2, 25);
    violetLight.position.set(-6, -3, 5);
    scene.add(violetLight);

    const emeraldLight = new THREE.PointLight(0x10b981, 3.2, 22);
    emeraldLight.position.set(0, 6, -4);
    scene.add(emeraldLight);

    // Root Group for Mouse Parallax + Drag Orbit
    const rootGroup = new THREE.Group();
    // Shift slightly right on wide screens so left typography has maximum clarity
    rootGroup.position.x = width > 1024 ? 2.6 : 0;
    scene.add(rootGroup);

    // Central Crystalline Core (Nested Icosahedron + Wireframe Cage)
    const coreGeo = new THREE.IcosahedronGeometry(1.75, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      emissive: 0x0891b2,
      emissiveIntensity: 0.35,
      roughness: 0.15,
      metalness: 0.85,
      wireframe: false,
      flatShading: true
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    const wireGeo = new THREE.IcosahedronGeometry(2.05, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.38
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    rootGroup.add(wireMesh);

    // Orbital Rings (Architectural Gyroscope)
    const ringGroup = new THREE.Group();
    rootGroup.add(ringGroup);

    const createRing = (radius, tube, color, rotX, rotY) => {
      const geo = new THREE.TorusGeometry(radius, tube, 16, 100);
      const mat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.28
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.set(rotX, rotY, 0);
      ringGroup.add(mesh);
      return mesh;
    };

    const ring1 = createRing(3.1, 0.015, 0x06b6d4, Math.PI / 3, 0.2);
    const ring2 = createRing(3.75, 0.012, 0x8b5cf6, -Math.PI / 4, 0.5);
    const ring3 = createRing(4.4, 0.01, 0x10b981, Math.PI / 2.2, -0.3);

    // Floating Isometric Tech Nodes + Neural Synapses
    const nodeCount = 26;
    const nodes = [];
    const nodePositions = [];
    const boxGeo = new THREE.BoxGeometry(0.26, 0.26, 0.26);
    const octGeo = new THREE.OctahedronGeometry(0.2, 0);

    const palette = [0x06b6d4, 0x10b981, 0x8b5cf6, 0x38bdf8];

    for (let i = 0; i < nodeCount; i++) {
      const phi = Math.acos(-1 + (2 * i) / nodeCount);
      const theta = Math.sqrt(nodeCount * Math.PI) * phi;
      const radius = 3.1 + (i % 3) * 0.65;

      const x = radius * Math.cos(theta) * Math.sin(phi);
      const y = radius * Math.sin(theta) * Math.sin(phi);
      const z = radius * Math.cos(phi);

      const mat = new THREE.MeshStandardMaterial({
        color: palette[i % palette.length],
        emissive: palette[i % palette.length],
        emissiveIntensity: 0.45,
        roughness: 0.25,
        metalness: 0.8
      });

      const mesh = new THREE.Mesh(i % 2 === 0 ? boxGeo : octGeo, mat);
      mesh.position.set(x, y, z);
      mesh.userData = {
        basePos: new THREE.Vector3(x, y, z),
        phase: i * 0.65,
        speed: 0.6 + (i % 4) * 0.2
      };

      rootGroup.add(mesh);
      nodes.push(mesh);
      nodePositions.push(mesh.position);
    }

    // Neural Network Connections (LineSegments between nearby nodes)
    const linePoints = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const dist = nodes[i].userData.basePos.distanceTo(nodes[j].userData.basePos);
        if (dist < 2.95) {
          linePoints.push(nodes[i].position, nodes[j].position);
        }
      }
    }

    const linesGeo = new THREE.BufferGeometry().setFromPoints(linePoints);
    const linesMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.22
    });
    const neuralLines = new THREE.LineSegments(linesGeo, linesMat);
    rootGroup.add(neuralLines);

    // Ambient Deep Space Dust Particles
    const particleCount = 260;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 26;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 18 - 3;
    }
    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particlesMat = new THREE.PointsMaterial({
      color: 0x67e8f9,
      size: 0.045,
      transparent: true,
      opacity: 0.55
    });
    const particleField = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particleField);

    // Interactive Pointer & Drag Orbit Controls
    let targetMouseX = 0;
    let targetMouseY = 0;
    let isDragging = false;
    let prevPointerX = 0;
    let prevPointerY = 0;
    let manualRotX = 0;
    let manualRotY = 0;

    const handlePointerMove = (e) => {
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;

      targetMouseX = (clientX / window.innerWidth) * 2 - 1;
      targetMouseY = -(clientY / window.innerHeight) * 2 + 1;

      if (isDragging) {
        const deltaX = clientX - prevPointerX;
        const deltaY = clientY - prevPointerY;
        manualRotY += deltaX * 0.0065;
        manualRotX += deltaY * 0.0065;
        prevPointerX = clientX;
        prevPointerY = clientY;
      }
    };

    const handlePointerDown = (e) => {
      isDragging = true;
      prevPointerX = e.touches ? e.touches[0].clientX : e.clientX;
      prevPointerY = e.touches ? e.touches[0].clientY : e.clientY;
    };

    const handlePointerUp = () => {
      isDragging = false;
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    container.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('mouseup', handlePointerUp);
    container.addEventListener('touchstart', handlePointerDown, { passive: true });
    window.addEventListener('touchmove', handlePointerMove, { passive: true });
    window.addEventListener('touchend', handlePointerUp);

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      rootGroup.position.x = width > 1024 ? 2.6 : 0;
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Core & Cage continuous rotation
      coreMesh.rotation.y = elapsed * 0.22;
      coreMesh.rotation.x = Math.sin(elapsed * 0.3) * 0.2;
      wireMesh.rotation.y = -elapsed * 0.16;
      wireMesh.rotation.z = elapsed * 0.12;

      // Gyroscopic rings
      ring1.rotation.z = elapsed * 0.25;
      ring2.rotation.z = -elapsed * 0.2;
      ring3.rotation.x = Math.PI / 2.2 + Math.sin(elapsed * 0.4) * 0.15;

      // Float nodes & update neural line geometry dynamically
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        const { basePos, phase, speed } = node.userData;
        node.position.x = basePos.x + Math.sin(elapsed * speed + phase) * 0.14;
        node.position.y = basePos.y + Math.cos(elapsed * speed * 0.9 + phase) * 0.14;
        node.position.z = basePos.z + Math.sin(elapsed * speed * 0.7 + phase) * 0.14;
        node.rotation.x += 0.012;
        node.rotation.y += 0.015;
      }

      // Refresh line vertex buffer so lines remain locked to floating nodes
      const updatedLinePts = [];
      for (let i = 0; i < nodeCount; i++) {
        for (let j = i + 1; j < nodeCount; j++) {
          const dist = nodes[i].userData.basePos.distanceTo(nodes[j].userData.basePos);
          if (dist < 2.95) {
            updatedLinePts.push(nodes[i].position, nodes[j].position);
          }
        }
      }
      linesGeo.setFromPoints(updatedLinePts);

      // Smooth Parallax + Manual Orbit Interpolation
      const desiredRotY = manualRotY + targetMouseX * 0.42 + elapsed * 0.06;
      const desiredRotX = manualRotX - targetMouseY * 0.28;

      rootGroup.rotation.y += (desiredRotY - rootGroup.rotation.y) * 0.06;
      rootGroup.rotation.x += (desiredRotX - rootGroup.rotation.x) * 0.06;

      particleField.rotation.y = elapsed * 0.025;

      renderer.render(scene, camera);
    };

    animate();

    // Strict Resource Cleanup (Zero Memory Leaks)
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handlePointerMove);
      container.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('mouseup', handlePointerUp);
      container.removeEventListener('touchstart', handlePointerDown);
      window.removeEventListener('touchmove', handlePointerMove);
      window.removeEventListener('touchend', handlePointerUp);
      window.removeEventListener('resize', handleResize);

      // Dispose geometries & materials
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      boxGeo.dispose();
      octGeo.dispose();
      linesGeo.dispose();
      linesMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();

      nodes.forEach((n) => n.material.dispose());
      ringGroup.children.forEach((r) => {
        r.geometry.dispose();
        r.material.dispose();
      });

      renderer.dispose();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [activeThemeHue]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing z-0"
      aria-label="Interactive 3D Neural Matrix"
    />
  );
}

// ============================================================================
// 2. INTERACTIVE 3D MINI-CONFIGURATOR PREVIEW FOR PROJECT MODAL
// ============================================================================

function ProjectInteractivePreview({ project }) {
  const [simSpeed, setSimSpeed] = useState(1);
  const [selectedMaterial, setSelectedMaterial] = useState('cyan');
  const [activeNode, setActiveNode] = useState('ksampler');

  if (project.previewType === 'telemetry') {
    return (
      <div className="rounded-xl bg-[#060911] border border-cyan-500/25 p-4 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="flex items-center gap-2 text-cyan-300 font-mono">
            <Activity className="w-4 h-4 animate-pulse" />
            LIVE WORKER STREAM • {14800 * simSpeed} TICKS/SEC
          </span>
          <div className="flex gap-1.5">
            {[1, 2, 4].map((mult) => (
              <button
                key={mult}
                onClick={() => setSimSpeed(mult)}
                className={`px-2 py-0.5 rounded text-xs font-mono transition ${
                  simSpeed === mult
                    ? 'bg-cyan-500 text-slate-950 font-semibold'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {mult}x Load
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-12 gap-1.5 h-24 items-end pt-2">
          {Array.from({ length: 24 }).map((_, idx) => {
            const heightPct = 25 + ((idx * 19 + simSpeed * 23) % 72);
            return (
              <div
                key={idx}
                style={{ height: `${heightPct}%` }}
                className="bg-gradient-to-t from-cyan-600/40 to-cyan-400 rounded-t transition-all duration-300"
              />
            );
          })}
        </div>
        <div className="flex justify-between text-[11px] font-mono text-slate-400">
          <span>Redux Store: Normalized (O(1) Lookup)</span>
          <span className="text-emerald-400">Main Thread: 99.4% Idle</span>
        </div>
      </div>
    );
  }

  if (project.previewType === 'ai-nodes') {
    const pipelineNodes = [
      { id: 'checkpoint', label: 'Flux.1 Dev FP8', sub: 'GGUF Quantized • 11.2GB' },
      { id: 'ksampler', label: 'KSampler Euler', sub: 'Steps: 24 • CFG: 3.5' },
      { id: 'vae', label: 'Tiled VAE Decode', sub: '1024x1024 • 1.9s' }
    ];
    return (
      <div className="rounded-xl bg-[#060911] border border-violet-500/25 p-4 space-y-3">
        <div className="flex items-center justify-between text-xs text-violet-300 font-mono">
          <span className="flex items-center gap-2">
            <Workflow className="w-4 h-4" />
            COMFYUI DAG GRAPH INSPECTOR
          </span>
          <span className="px-2 py-0.5 rounded bg-violet-500/20 text-violet-200">GPU: 62°C</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {pipelineNodes.map((n, i) => (
            <button
              key={n.id}
              onClick={() => setActiveNode(n.id)}
              className={`text-left p-3 rounded-lg border transition ${
                activeNode === n.id
                  ? 'bg-violet-500/20 border-violet-400 shadow-lg shadow-violet-500/10'
                  : 'bg-slate-900/90 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-mono text-violet-400">NODE 0{i + 1}</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
              </div>
              <div className="text-xs font-semibold text-white">{n.label}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">{n.sub}</div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (project.previewType === 'spatial') {
    const materials = {
      cyan: { name: 'Anodized Cobalt', color: 'from-cyan-400 to-blue-600', price: '$1,240' },
      emerald: { name: 'Brushed Emerald Alloy', color: 'from-emerald-400 to-teal-700', price: '$1,390' },
      violet: { name: 'Obsidian Dichroic Glass', color: 'from-violet-400 to-indigo-700', price: '$1,520' }
    };
    const current = materials[selectedMaterial];

    return (
      <div className="rounded-xl bg-[#060911] border border-sky-500/25 p-4 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="text-sky-300 font-mono flex items-center gap-1.5">
            <Box className="w-4 h-4" />
            GLSL PBR SHADER SWITCHER
          </span>
          <span className="font-mono text-white font-semibold">Est. BOM: {current.price}</span>
        </div>
        <div className="flex items-center gap-4">
          <div
            className={`w-16 h-16 rounded-xl bg-gradient-to-br ${current.color} shadow-lg flex items-center justify-center border border-white/20 transition-all duration-300`}
          >
            <Layers className="w-7 h-7 text-white/90" />
          </div>
          <div className="flex-1 space-y-2">
            <div className="text-sm font-medium text-white">{current.name}</div>
            <div className="flex flex-wrap gap-2">
              {Object.keys(materials).map((key) => (
                <button
                  key={key}
                  onClick={() => setSelectedMaterial(key)}
                  className={`px-2.5 py-1 rounded-md text-xs capitalize transition ${
                    selectedMaterial === key
                      ? 'bg-sky-500 text-slate-950 font-semibold'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {key} PBR
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Default SaaS Edge Architecture Preview
  return (
    <div className="rounded-xl bg-[#060911] border border-emerald-500/25 p-4 space-y-3">
      <div className="flex items-center justify-between text-xs font-mono text-emerald-300">
        <span className="flex items-center gap-1.5">
          <Server className="w-4 h-4" />
          EDGE MULTI-TENANT ROUTING MATRIX
        </span>
        <span>CACHE HIT: 98.7%</span>
      </div>
      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
          <div className="text-slate-400 text-[11px]">Edge Middleware</div>
          <div className="text-emerald-400 font-mono font-semibold mt-0.5">12 ms</div>
        </div>
        <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
          <div className="text-slate-400 text-[11px]">RSC Hydration</div>
          <div className="text-cyan-400 font-mono font-semibold mt-0.5">26 ms</div>
        </div>
        <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
          <div className="text-slate-400 text-[11px]">RLS Postgres</div>
          <div className="text-violet-400 font-mono font-semibold mt-0.5">18 ms</div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 3. INTERACTIVE 3D-TILT SKILL CARD COMPONENT
// ============================================================================

function TiltSkillCard({ skill }) {
  const cardRef = useRef(null);
  const [transformStyle, setTransformStyle] = useState(
    'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
  );
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    setTransformStyle(
      `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
        2
      )}deg) scale3d(1.02, 1.02, 1.02)`
    );
    setGlowPos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 1
    });
  };

  const handleMouseLeave = () => {
    setTransformStyle('perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setGlowPos((prev) => ({ ...prev, opacity: 0 }));
  };

  const accentColors = {
    cyan: 'text-cyan-400 border-cyan-500/20 group-hover:border-cyan-400/50',
    emerald: 'text-emerald-400 border-emerald-500/20 group-hover:border-emerald-400/50',
    violet: 'text-violet-400 border-violet-500/20 group-hover:border-violet-400/50'
  };

  const glowRgba =
    skill.accent === 'emerald'
      ? 'rgba(16, 185, 129, 0.16)'
      : skill.accent === 'violet'
      ? 'rgba(139, 92, 246, 0.16)'
      : 'rgba(6, 182, 212, 0.16)';

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: transformStyle }}
      className={`group relative rounded-2xl bg-slate-900/60 backdrop-blur-md border p-5 transition-transform duration-200 ease-out overflow-hidden ${
        accentColors[skill.accent]
      }`}
    >
      {/* Dynamic Cursor Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: glowPos.opacity,
          background: `radial-gradient(circle at ${glowPos.x}% ${glowPos.y}%, ${glowRgba}, transparent 65%)`
        }}
      />

      <div className="relative z-10 flex items-start justify-between gap-2 mb-2.5">
        <h3 className="text-base font-semibold text-white group-hover:text-cyan-200 transition-colors">
          {skill.name}
        </h3>
        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-slate-950/80 border border-slate-800 text-slate-300 whitespace-nowrap">
          {skill.level}
        </span>
      </div>
      <p className="relative z-10 text-sm text-slate-400 leading-relaxed">{skill.desc}</p>
      <div className="relative z-10 mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-500">
        <span>{skill.category}</span>
        <span className={accentColors[skill.accent].split(' ')[0]}>● Verified</span>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [skillFilter, setSkillFilter] = useState('All');
  const [copiedField, setCopiedField] = useState(null);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: 'Senior React / Frontend Architecture Role',
    message: ''
  });
  const [formStatus, setFormStatus] = useState({ type: 'idle', message: '' });
  const [activeSection, setActiveSection] = useState('hero');

  // Filter skills cleanly
  const filteredSkills = useMemo(() => {
    if (skillFilter === 'All') return SKILLS;
    return SKILLS.filter((s) => s.category === skillFilter);
  }, [skillFilter]);

  // Track scroll position for active navigation indicator
  useEffect(() => {
    const sections = ['hero', 'projects', 'stack', 'experience', 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 240;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && scrollPos >= el.offsetTop && scrollPos < el.offsetTop + el.offsetHeight) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close project modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && selectedProject) {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopy = (text, fieldName) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2200);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setFormStatus({
        type: 'error',
        message: 'Please complete your name, email address, and project details.'
      });
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formState.email)) {
      setFormStatus({
        type: 'error',
        message: 'Please enter a valid email address.'
      });
      return;
    }

    setFormStatus({
      type: 'success',
      message: `Thanks ${formState.name}! Your message has been queued. Pawan will respond within 24 hours.`
    });
    setFormState({
      name: '',
      email: '',
      subject: 'Senior React / Frontend Architecture Role',
      message: ''
    });
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200 font-sans overflow-x-hidden">
      {/* ==================================================================== */}
      {/* FLOATING GLASSMORPHIC NAVIGATION BAR                                 */}
      {/* ==================================================================== */}
      <header className="fixed top-0 inset-x-0 z-40 border-b border-white/[0.06] bg-[#090d16]/75 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <button
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-2.5 text-left group focus:outline-none"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 via-blue-600 to-violet-600 p-[1px]">
              <div className="w-full h-full rounded-[11px] bg-[#090d16] flex items-center justify-center font-mono font-bold text-sm text-cyan-300 group-hover:bg-transparent group-hover:text-white transition-all">
                PT
              </div>
            </div>
            <div>
              <span className="font-semibold tracking-tight text-white block leading-none">
                Pawan Tiwari
              </span>
              <span className="text-[11px] font-mono text-cyan-400/90">Senior React Engineer</span>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-1 bg-slate-900/70 border border-slate-800/80 rounded-full p-1">
            {[
              { id: 'hero', label: 'Overview' },
              { id: 'projects', label: 'Projects' },
              { id: 'stack', label: 'Tech Stack' },
              { id: 'experience', label: 'Journey' },
              { id: 'contact', label: 'Contact' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                  activeSection === item.id
                    ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => scrollToSection('contact')}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-semibold text-xs sm:text-sm transition-all shadow-lg shadow-cyan-500/20"
            >
              Hire / Collaborate
            </button>
          </div>
        </div>
      </header>

      {/* ==================================================================== */}
      {/* 1. 3D INTERACTIVE HERO SECTION                                       */}
      {/* ==================================================================== */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden"
      >
        {/* Three.js WebGL Canvas */}
        <HeroThreeCanvas activeThemeHue="cyan" />

        {/* Subtle Radial Vignette for Text Legibility */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#090d16] via-[#090d16]/80 to-transparent z-[1]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#090d16] to-transparent z-[1]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl space-y-6">
            {/* Availability & Experience Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/30 backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
              </span>
              <span className="text-xs font-mono text-slate-200">
                6+ Years Experience • MCA • React & WebGL Architect
              </span>
            </div>

            {/* Hero Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                Pawan Tiwari
                <span className="block mt-2 bg-gradient-to-r from-cyan-400 via-emerald-300 to-violet-400 bg-clip-text text-transparent">
                  Senior Frontend &amp; React Engineer
                </span>
              </h1>
            </div>

            {/* Tagline */}
            <p className="text-base sm:text-lg text-slate-300/90 leading-relaxed max-w-xl">
              Architecting high-throughput React &amp; Next.js applications, interactive Three.js
              spatial interfaces, and local AI / ComfyUI node workflows with deterministic state
              management and 60fps precision.
            </p>

            {/* Quick CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                onClick={() => scrollToSection('projects')}
                className="px-6 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm flex items-center gap-2 transition-all shadow-lg shadow-cyan-500/25"
              >
                Explore Projects
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => scrollToSection('stack')}
                className="px-5 py-3.5 rounded-xl bg-slate-900/85 hover:bg-slate-800 text-white border border-slate-700/80 hover:border-violet-400/50 font-medium text-sm flex items-center gap-2 backdrop-blur-md transition-all"
              >
                <Cpu className="w-4 h-4 text-violet-400" />
                Tech Stack
              </button>

              <button
                onClick={() => scrollToSection('contact')}
                className="px-5 py-3.5 rounded-xl bg-slate-900/60 hover:bg-slate-800/80 text-slate-200 border border-slate-800 hover:border-emerald-400/50 font-medium text-sm flex items-center gap-2 backdrop-blur-md transition-all"
              >
                <Mail className="w-4 h-4 text-emerald-400" />
                Get in Touch
              </button>
            </div>

            {/* Key Engineering Metrics Strip */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800/80 max-w-lg">
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-white font-mono">6+</div>
                <div className="text-xs text-slate-400 mt-0.5">Years in React &amp; UI</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-cyan-400 font-mono">60fps</div>
                <div className="text-xs text-slate-400 mt-0.5">WebGL &amp; State Perf</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-emerald-400 font-mono">AI+3D</div>
                <div className="text-xs text-slate-400 mt-0.5">ComfyUI &amp; Three.js</div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Hint Badge */}
        <div className="hidden lg:flex items-center gap-2 absolute bottom-8 right-8 z-10 px-3.5 py-2 rounded-full bg-slate-900/70 border border-slate-800/90 backdrop-blur-md text-xs font-mono text-slate-400">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          Drag or move cursor to orbit neural matrix
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 2. INTERACTIVE SPATIAL PROJECT SHOWCASE                              */}
      {/* ==================================================================== */}
      <section id="projects" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400 mb-2">
              <Layers className="w-4 h-4" />
              Featured Engineering Systems
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Spatial &amp; Full-Stack Project Showcase
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md">
            Select any architecture card to inspect system benchmarks, interactive telemetry/shader
            simulators, and technical trade-offs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {PROJECTS.map((project, index) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
              className={`group relative rounded-2xl bg-slate-900/65 backdrop-blur-xl border ${project.borderAccent} p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl cursor-pointer flex flex-col justify-between overflow-hidden`}
            >
              {/* Ambient Card Gradient */}
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-60 group-hover:opacity-100 transition-opacity`}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span
                    className={`text-xs font-mono px-3 py-1 rounded-full border ${project.badgeBg}`}
                  >
                    0{index + 1} • {project.category}
                  </span>
                  <span className="w-9 h-9 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-center text-slate-400 group-hover:text-white group-hover:border-slate-600 transition">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2.5 group-hover:text-cyan-200 transition-colors">
                  {project.title}
                </h3>

                <p className="text-sm text-slate-300/90 leading-relaxed mb-6">
                  {project.shortDesc}
                </p>
              </div>

              <div className="relative z-10 space-y-5">
                {/* Performance Metrics Row */}
                <div className="grid grid-cols-3 gap-2.5 p-3 rounded-xl bg-[#060911]/85 border border-slate-800/90">
                  {project.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="text-[11px] text-slate-400">{m.label}</div>
                      <div className="text-sm font-mono font-semibold text-white mt-0.5">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2.5 py-1 rounded-md bg-slate-950/90 border border-slate-800 text-slate-300 font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-2 flex items-center justify-between text-xs font-semibold text-cyan-400 group-hover:text-cyan-300">
                  <span className="flex items-center gap-1.5">
                    <Eye className="w-4 h-4" />
                    Inspect Architecture &amp; Live Simulator
                  </span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 3. INTERACTIVE TECH STACK MATRIX (WITH 3D TILT CARDS)                */}
      {/* ==================================================================== */}
      <section
        id="stack"
        className="relative py-24 px-4 sm:px-6 lg:px-8 border-y border-white/[0.06] bg-slate-950/40"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-violet-400 mb-2">
                <Code2 className="w-4 h-4" />
                Core Engineering Capabilities
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Interactive Tech Stack Matrix
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2 bg-slate-900/90 p-1.5 rounded-xl border border-slate-800">
              {['All', 'Frontend & 3D', 'Backend & AI'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSkillFilter(cat)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                    skillFilter === cat
                      ? 'bg-gradient-to-r from-cyan-500 to-violet-500 text-slate-950 shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredSkills.map((skill) => (
              <TiltSkillCard key={skill.name} skill={skill} />
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 4. CAREER & EDUCATION TIMELINE                                       */}
      {/* ==================================================================== */}
      <section id="experience" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400 mb-2">
            <Terminal className="w-4 h-4" />
            Career &amp; Academic Foundation
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            6+ Years of Engineering Progression
          </h2>
        </div>

        <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-cyan-500 before:via-violet-500 before:to-emerald-500/30">
          {TIMELINE.map((item, idx) => {
            const isExp = item.type === 'experience';
            return (
              <div
                key={idx}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
              >
                {/* Timeline Center Icon */}
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full border-2 bg-[#090d16] z-10 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-lg ${
                    isExp
                      ? 'border-cyan-400 text-cyan-400 shadow-cyan-500/20'
                      : 'border-violet-400 text-violet-400 shadow-violet-500/20'
                  }`}
                >
                  {isExp ? (
                    <Briefcase className="w-4 h-4" />
                  ) : (
                    <GraduationCap className="w-4 h-4" />
                  )}
                </div>

                {/* Timeline Card */}
                <div className="w-[calc(100%-3.5rem)] md:w-[calc(50%-2.5rem)] rounded-2xl bg-slate-900/70 backdrop-blur-md border border-slate-800 hover:border-slate-700 p-6 transition-all">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span
                      className={`text-xs font-mono px-2.5 py-0.5 rounded-full ${
                        isExp
                          ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30'
                          : 'bg-violet-500/10 text-violet-300 border border-violet-500/30'
                      }`}
                    >
                      {item.period}
                    </span>
                    <span className="text-xs font-mono text-slate-500 uppercase">
                      {isExp ? 'Experience' : 'Education'}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white">{item.role}</h3>
                  <div className="text-sm font-medium text-emerald-400 mb-3">
                    {item.organization}
                  </div>
                  <p className="text-sm text-slate-300/90 leading-relaxed mb-4">{item.summary}</p>

                  <div className="flex flex-wrap gap-1.5">
                    {item.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 5. CONTACT & SOCIAL GLASSMORPHIC SECTION                             */}
      {/* ==================================================================== */}
      <section
        id="contact"
        className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] bg-gradient-to-b from-[#090d16] to-[#05070d]"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Direct Contact & Social Hub */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400 mb-2">
                  <Sparkles className="w-4 h-4" />
                  Initiate Collaboration
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  Let&apos;s Build Something Extraordinary
                </h2>
                <p className="text-sm text-slate-400 mt-3 leading-relaxed">
                  Available for Senior Frontend / React Architecture roles, interactive 3D web
                  experiences, and custom local AI / ComfyUI workflow engineering.
                </p>
              </div>

              {/* Quick Copy Cards */}
              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="truncate">
                      <div className="text-xs text-slate-400">Direct Email</div>
                      <div className="text-sm font-mono text-white truncate">
                        pawan.tiwari9411@gmail.com
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy('pawan.tiwari9411@gmail.com', 'email')}
                    className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 flex items-center gap-1.5 shrink-0 transition"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-violet-500/10 border border-violet-500/30 flex items-center justify-center text-violet-400 shrink-0">
                      <Globe className="w-5 h-5" />
                    </div>
                    <div className="truncate">
                      <div className="text-xs text-slate-400">Location &amp; Timezone</div>
                      <div className="text-sm font-mono text-white truncate">
                        India (IST / UTC+5:30) • Remote Global
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Buttons */}
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="https://github.com/Mr-Strange-Pwn/"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-600 text-sm text-slate-200 flex items-center gap-2 transition"
                >
                  <Github className="w-4 h-4 text-cyan-400" />
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/pawan-tiwari-1253a6a8/"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-600 text-sm text-slate-200 flex items-center gap-2 transition"
                >
                  <Linkedin className="w-4 h-4 text-blue-400" />
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Right Interactive Contact Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleContactSubmit}
                className="rounded-2xl bg-slate-900/65 backdrop-blur-xl border border-slate-800 p-6 sm:p-8 space-y-5 shadow-2xl"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-2">
                      YOUR NAME *
                    </label>
                    <input
                      type="text"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Alex Rivera"
                      className="w-full px-4 py-3 rounded-xl bg-[#060911] border border-slate-800 focus:border-cyan-400 focus:outline-none text-sm text-white placeholder-slate-600 transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-2">
                      EMAIL ADDRESS *
                    </label>
                    <input
                      type="email"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="alex@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#060911] border border-slate-800 focus:border-cyan-400 focus:outline-none text-sm text-white placeholder-slate-600 transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-2">
                    ENGAGEMENT SCOPE
                  </label>
                  <select
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#060911] border border-slate-800 focus:border-cyan-400 focus:outline-none text-sm text-white transition"
                  >
                    <option>Senior React / Frontend Architecture Role</option>
                    <option>Next.js Full-Stack SaaS Development</option>
                    <option>3D WebGL / Three.js Interactive Configurator</option>
                    <option>Local AI / ComfyUI Custom Node Workflow</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-2">
                    PROJECT OR ROLE DETAILS *
                  </label>
                  <textarea
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Tell me about your technical stack, timeline, and engineering goals..."
                    className="w-full px-4 py-3 rounded-xl bg-[#060911] border border-slate-800 focus:border-cyan-400 focus:outline-none text-sm text-white placeholder-slate-600 transition resize-none"
                  />
                </div>

                {formStatus.type !== 'idle' && (
                  <div
                    className={`p-3.5 rounded-xl text-xs font-medium border ${
                      formStatus.type === 'success'
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                        : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                    }`}
                  >
                    {formStatus.message}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 transition-all"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            </div>
          </div>

          {/* Footer */}
          <footer className="mt-20 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-mono">
            <div>© {new Date().getFullYear()} Pawan Tiwari. Engineered with React &amp; Three.js.</div>
            <div className="flex items-center gap-4">
              <span className="text-emerald-400">● WebGL 2.0 Accelerated</span>
              <span>MCA • 6+ Yrs React</span>
            </div>
          </footer>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* PROJECT DETAIL MODAL / DRAWER                                        */}
      {/* ==================================================================== */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0b101d] border border-slate-700/80 shadow-2xl p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-5">
              <div>
                <span
                  className={`inline-block text-xs font-mono px-3 py-1 rounded-full border mb-2.5 ${selectedProject.badgeBg}`}
                >
                  {selectedProject.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-400 hover:text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Interactive Live Simulator Widget */}
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-cyan-400" />
                Interactive Architecture Telemetry &amp; Preview
              </div>
              <ProjectInteractivePreview project={selectedProject} />
            </div>

            {/* Benchmark Metrics */}
            <div className="grid grid-cols-3 gap-3">
              {selectedProject.metrics.map((m) => (
                <div
                  key={m.label}
                  className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 text-center"
                >
                  <div className="text-lg sm:text-xl font-bold font-mono text-cyan-300">
                    {m.value}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">{m.label}</div>
                </div>
              ))}
            </div>

            {/* System Architecture Highlights */}
            <div className="space-y-3">
              <h4 className="text-sm font-mono uppercase tracking-wider text-white flex items-center gap-2">
                <Zap className="w-4 h-4 text-emerald-400" />
                System Architecture &amp; Engineering Highlights
              </h4>
              <ul className="space-y-2.5">
                {selectedProject.architectureHighlights.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed bg-slate-900/50 p-3 rounded-xl border border-slate-800/80"
                  >
                    <span className="font-mono text-xs text-cyan-400 mt-0.5">0{idx + 1}</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                Production Stack
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-3 py-1 rounded-lg bg-slate-900 border border-slate-700 text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Footer Links */}
            <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-sm font-medium text-white flex items-center gap-2 transition"
              >
                <Github className="w-4 h-4" />
                Architecture Source
              </a>
              <a
                href={selectedProject.liveDemoUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm flex items-center gap-2 transition"
              >
                Launch Live Deployment
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}