import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Points, PointMaterial, Ring, Sparkles, Line, Html } from '@react-three/drei';
import { useRef, useEffect, useState, useMemo } from 'react';
import * as THREE from 'three';
import soundManager from '../utils/SoundManager';

// ==========================================
// A. PROCEDURAL TEXTURE GENERATORS
// ==========================================
function createPlanetTexture(type) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (type === 'earth') {
    ctx.fillStyle = '#08162b';
    ctx.fillRect(0, 0, 1024, 512);

    ctx.fillStyle = '#1b3b22';
    const continents = [
      { cx: 300, cy: 250, r: 160 },
      { cx: 450, cy: 300, r: 120 },
      { cx: 200, cy: 150, r: 100 },
      { cx: 750, cy: 220, r: 180 },
      { cx: 880, cy: 320, r: 140 },
      { cx: 620, cy: 180, r: 90 }
    ];

    continents.forEach(c => {
      ctx.beginPath();
      ctx.arc(c.cx, c.cy, c.r, 0, Math.PI * 2);
      ctx.fill();

      for (let i = 0; i < 40; i++) {
        const angle = Math.random() * Math.PI * 2;
        const distance = c.r * (0.8 + Math.random() * 0.35);
        const sx = c.cx + Math.cos(angle) * distance;
        const sy = c.cy + Math.sin(angle) * distance;
        const sr = 20 + Math.random() * 45;
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fillStyle = Math.random() > 0.3 ? '#16331c' : '#2d4c31';
        ctx.fill();
      }
    });

    ctx.fillStyle = '#06b6d4';
    for (let i = 0; i < 120; i++) {
      const x = Math.random() * 1024;
      const y = Math.random() * 512;
      const pixel = ctx.getImageData(x, y, 1, 1).data;
      if (pixel[1] > 30) {
        ctx.beginPath();
        ctx.arc(x, y, 1.5 + Math.random() * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = Math.random() > 0.4 ? '#22d3ee' : '#fbbf24';
        ctx.fill();
      }
    }
  } else if (type === 'skills') {
    ctx.fillStyle = '#09081a';
    ctx.fillRect(0, 0, 1024, 512);

    ctx.strokeStyle = 'rgba(139, 92, 246, 0.15)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 1024; i += 64) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 512); ctx.stroke();
    }
    for (let j = 0; j < 512; j += 64) {
      ctx.beginPath(); ctx.moveTo(0, j); ctx.lineTo(1024, j); ctx.stroke();
    }

    for (let i = 0; i < 180; i++) {
      ctx.beginPath();
      ctx.arc(Math.random() * 1024, Math.random() * 512, 2 + Math.random() * 3, 0, Math.PI * 2);
      ctx.fillStyle = Math.random() > 0.5 ? '#8b5cf6' : '#a855f7';
      ctx.fill();
    }
  } else if (type === 'projects') {
    ctx.fillStyle = '#020617';
    ctx.fillRect(0, 0, 1024, 512);

    ctx.strokeStyle = 'rgba(6, 182, 212, 0.15)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 1024; i += 40) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 512); ctx.stroke();
    }
    for (let j = 0; j < 512; j += 40) {
      ctx.beginPath(); ctx.moveTo(0, j); ctx.lineTo(1024, j); ctx.stroke();
    }

    // Tech circuit lines
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 3;
    for (let k = 0; k < 12; k++) {
      const x = Math.random() * 1024;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + (Math.random() - 0.5) * 150, 512);
      ctx.stroke();
    }
    for (let i = 0; i < 60; i++) {
      ctx.beginPath();
      ctx.arc(Math.random() * 1024, Math.random() * 512, 3 + Math.random() * 8, 0, Math.PI * 2);
      ctx.fillStyle = Math.random() > 0.5 ? '#8b5cf6' : '#06b6d4';
      ctx.fill();
    }
  } else if (type === 'contact') {
    ctx.fillStyle = '#0f051d';
    ctx.fillRect(0, 0, 1024, 512);

    ctx.strokeStyle = 'rgba(236, 72, 153, 0.15)';
    ctx.lineWidth = 2;
    for (let r = 50; r < 400; r += 60) {
      ctx.beginPath();
      ctx.arc(512, 256, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(512, 0); ctx.lineTo(512, 512);
    ctx.moveTo(0, 256); ctx.lineTo(1024, 256);
    ctx.stroke();

    for (let i = 0; i < 150; i++) {
      ctx.beginPath();
      ctx.arc(Math.random() * 1024, Math.random() * 512, 2 + Math.random() * 4, 0, Math.PI * 2);
      ctx.fillStyle = Math.random() > 0.4 ? '#ec4899' : '#f43f5e';
      ctx.fill();
    }
  } else if (type === 'clouds') {
    ctx.fillStyle = 'rgba(0, 0, 0, 0)';
    ctx.fillRect(0, 0, 1024, 512);

    for (let i = 0; i < 45; i++) {
      const cx = Math.random() * 1024;
      const cy = Math.random() * 512;
      const r = 60 + Math.random() * 100;

      const grad = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, r);
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.45)');
      grad.addColorStop(0.3, 'rgba(255, 255, 255, 0.25)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

function createBillboardTexture(text, color) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = 'rgba(3, 3, 13, 0.85)';
  ctx.fillRect(0, 0, 512, 128);
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.strokeRect(6, 6, 500, 116);

  ctx.lineWidth = 1;
  ctx.strokeRect(12, 12, 488, 104);

  ctx.font = 'bold 30px monospace';
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = color;
  ctx.shadowBlur = 15;
  ctx.fillText(text, 256, 64);

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

function createSkillNodeTexture(name, color) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, 256, 256);

  // Circular dark semi-transparent backplate
  ctx.fillStyle = 'rgba(8, 8, 22, 0.9)';
  ctx.beginPath();
  ctx.arc(128, 128, 110, 0, Math.PI * 2);
  ctx.fill();

  // Glowing neon circular border
  ctx.strokeStyle = color;
  ctx.lineWidth = 10;
  ctx.shadowColor = color;
  ctx.shadowBlur = 18;
  ctx.beginPath();
  ctx.arc(128, 128, 110, 0, Math.PI * 2);
  ctx.stroke();
  ctx.shadowBlur = 0; // reset

  // Drawing logo symbols
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const sName = name.toLowerCase();

  if (sName.includes('frontend')) {
    // Code brackets < />
    ctx.save();
    ctx.translate(128, 128);
    ctx.beginPath();
    ctx.moveTo(-25, -45); ctx.lineTo(-65, 0); ctx.lineTo(-25, 45);
    ctx.moveTo(25, -45); ctx.lineTo(65, 0); ctx.lineTo(25, 45);
    ctx.moveTo(15, -55); ctx.lineTo(-15, 55);
    ctx.stroke();
    ctx.restore();
  } else if (sName.includes('backend')) {
    // CPU chip
    ctx.save();
    ctx.translate(128, 128);
    ctx.beginPath();
    ctx.rect(-40, -40, 80, 80);
    ctx.stroke();
    ctx.rect(-25, -25, 50, 50);
    ctx.stroke();
    for (let i = -30; i <= 30; i += 20) {
      ctx.moveTo(i, -40); ctx.lineTo(i, -55);
      ctx.moveTo(i, 40); ctx.lineTo(i, 55);
      ctx.moveTo(-40, i); ctx.lineTo(-55, i);
      ctx.moveTo(40, i); ctx.lineTo(55, i);
    }
    ctx.stroke();
    ctx.restore();
  } else if (sName.includes('database')) {
    // Database canisters
    ctx.save();
    ctx.translate(128, 128);
    const drawCylinder = (y) => {
      ctx.beginPath(); ctx.ellipse(0, y - 10, 40, 9, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, y + 10, 40, 9, 0, 0, Math.PI); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-40, y - 10); ctx.lineTo(-40, y + 10);
      ctx.moveTo(40, y - 10); ctx.lineTo(40, y + 10); ctx.stroke();
    };
    drawCylinder(-30); drawCylinder(0); drawCylinder(30);
    ctx.restore();
  } else if (sName.includes('ai') || sName.includes('ml')) {
    // AI synapse network
    ctx.save();
    ctx.translate(128, 128);
    const nodes = [{ x: 0, y: 0 }, { x: -48, y: -40 }, { x: 48, y: -40 }, { x: -40, y: 48 }, { x: 40, y: 48 }];
    ctx.beginPath();
    nodes.forEach(n => { ctx.moveTo(0, 0); ctx.lineTo(n.x, n.y); });
    ctx.stroke();
    nodes.forEach(n => {
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.x === 0 ? 15 : 9, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  } else if (sName.includes('deployment') || sName.includes('devops')) {
    // Git branch network
    ctx.save();
    ctx.translate(128, 128);
    ctx.beginPath();
    ctx.moveTo(-30, -55); ctx.lineTo(-30, 55);
    ctx.moveTo(-30, 15);
    ctx.quadraticCurveTo(0, 15, 30, -15);
    ctx.lineTo(30, -35);
    ctx.stroke();
    ctx.beginPath(); ctx.arc(-30, -45, 10, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(-30, 35, 10, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(30, -35, 10, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  } else if (sName.includes('analytics') || sName.includes('data')) {
    // Analytics Bar Chart
    ctx.save();
    ctx.translate(128, 128);
    ctx.beginPath();
    ctx.moveTo(-45, 45); ctx.lineTo(45, 45);
    ctx.moveTo(-45, -45); ctx.lineTo(-45, 45);
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.fillRect(-35, 10, 18, 35);
    ctx.fillRect(-10, -15, 18, 60);
    ctx.fillRect(15, -35, 18, 80);
    ctx.restore();
  } else {
    // Default fallback cloud
    ctx.save();
    ctx.translate(128, 128);
    ctx.beginPath();
    ctx.moveTo(-30, 20);
    ctx.arc(-30, 5, 18, Math.PI * 0.5, Math.PI * 1.5);
    ctx.arc(-8, -18, 22, Math.PI, Math.PI * 1.85);
    ctx.arc(22, -8, 18, Math.PI * 1.2, Math.PI * 1.95);
    ctx.arc(30, 10, 13, Math.PI * 1.5, Math.PI * 0.5);
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
  }

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

// ==========================================
// B. PROCEDURAL 3D SPACESHIP
// ==========================================
function Spaceship({ scrollSpeed }) {
  const shipRef = useRef();

  useFrame((state) => {
    if (shipRef.current) {
      const bob = Math.sin(state.clock.getElapsedTime() * 2.5) * 0.04;
      shipRef.current.position.y = bob;

      const targetRoll = scrollSpeed * 12.0 * Math.sin(state.clock.getElapsedTime() * 0.6);
      shipRef.current.rotation.z += (targetRoll - shipRef.current.rotation.z) * 0.1;

      const targetPitch = -scrollSpeed * 6.0;
      shipRef.current.rotation.x += (targetPitch - shipRef.current.rotation.x) * 0.15;
    }
  });

  const engineScale = 0.4 + scrollSpeed * 10.0;

  return (
    <group ref={shipRef} scale={[0.8, 0.8, 0.8]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.22, 1.1, 8]} />
        <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.1} emissive="#0f172a" />
      </mesh>

      <mesh position={[0, 0.1, 0.15]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color="#06b6d4" roughness={0.05} metalness={0.8} transparent opacity={0.7} emissive="#0891b2" emissiveIntensity={0.6} />
      </mesh>

      <group position={[0, -0.1, -0.1]}>
        <mesh position={[-0.45, 0, 0]} rotation={[0, 0, 0.15]}>
          <boxGeometry args={[0.6, 0.03, 0.3]} />
          <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0.45, 0, 0]} rotation={[0, 0, -0.15]}>
          <boxGeometry args={[0.6, 0.03, 0.3]} />
          <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>

      <group position={[0, 0, -0.6]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 0.25, 8]} />
          <meshStandardMaterial color="#475569" metalness={0.7} />
        </mesh>

        <mesh position={[0, 0, -0.1]} scale={[1, 1, engineScale]}>
          <coneGeometry args={[0.08, 0.3, 8]} rotation={[-Math.PI / 2, 0, 0]} />
          <meshBasicMaterial color="#ef4444" />
        </mesh>
        <pointLight position={[0, 0, -0.3]} distance={2.5} intensity={1.5 + scrollSpeed * 10} color="#f97316" />
      </group>
    </group>
  );
}

// ==========================================
// C. REALISTIC ASTRONAUT
// ==========================================
function FloatingAstronaut() {
  const astronautRef = useRef();
  const leftNozzleRef = useRef();
  const rightNozzleRef = useRef();

  useFrame((state) => {
    if (astronautRef.current) {
      astronautRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.25) * 0.18;
      astronautRef.current.rotation.x = Math.cos(state.clock.getElapsedTime() * 0.2) * 0.12;
      astronautRef.current.rotation.z = Math.sin(state.clock.getElapsedTime() * 0.15) * 0.05;
      astronautRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 0.9) * 0.12;
    }
    const thrusterScale = 0.8 + Math.sin(state.clock.getElapsedTime() * 10) * 0.25;
    if (leftNozzleRef.current) leftNozzleRef.current.scale.set(1, thrusterScale, 1);
    if (rightNozzleRef.current) rightNozzleRef.current.scale.set(1, thrusterScale, 1);
  });

  return (
    <group ref={astronautRef} position={[0, 0.2, 10.8]} scale={[0.65, 0.65, 0.65]}>
      <mesh position={[0, 0.76, 0]}>
        <sphereGeometry args={[0.33, 32, 32]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.3} metalness={0.15} />
      </mesh>
      <mesh position={[0, 0.44, 0]}>
        <cylinderGeometry args={[0.22, 0.24, 0.08, 24]} />
        <meshStandardMaterial color="#475569" roughness={0.5} metalness={0.8} />
      </mesh>
      <mesh position={[-0.32, 0.76, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.06, 0.06, 0.05, 12]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.7} />
      </mesh>
      <mesh position={[0.32, 0.76, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <cylinderGeometry args={[0.06, 0.06, 0.05, 12]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.7} />
      </mesh>

      <mesh position={[0, 0.76, 0.12]}>
        <sphereGeometry args={[0.25, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} rotation={[Math.PI / 2, 0, 0]} />
        <meshStandardMaterial color="#0b1329" transparent opacity={0.65} metalness={0.95} roughness={0.02} />
      </mesh>

      <mesh position={[0, 0.76, 0.125]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.25, 0.02, 8, 32]} />
        <meshStandardMaterial color="#0f172a" metalness={0.8} />
      </mesh>

      <mesh position={[0, 0.12, 0]}>
        <boxGeometry args={[0.44, 0.62, 0.28]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.5} metalness={0.2} />
      </mesh>
      <mesh position={[-0.14, 0.12, 0.15]}>
        <boxGeometry args={[0.06, 0.63, 0.02]} />
        <meshStandardMaterial color="#334155" roughness={0.7} />
      </mesh>
      <mesh position={[0.14, 0.12, 0.15]}>
        <boxGeometry args={[0.06, 0.63, 0.02]} />
        <meshStandardMaterial color="#334155" roughness={0.7} />
      </mesh>
      <mesh position={[0, -0.1, 0.15]}>
        <boxGeometry args={[0.46, 0.06, 0.02]} />
        <meshStandardMaterial color="#1e293b" roughness={0.8} />
      </mesh>

      <mesh position={[0, 0.22, 0.16]}>
        <boxGeometry args={[0.28, 0.32, 0.08]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.4} metalness={0.3} />
      </mesh>

      <mesh position={[0, 0.12, -0.22]}>
        <boxGeometry args={[0.5, 0.66, 0.24]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.45} metalness={0.15} />
      </mesh>
      <group position={[-0.2, -0.25, -0.28]}>
        <mesh rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.05, 0.1, 8]} />
          <meshStandardMaterial color="#334155" metalness={0.8} />
        </mesh>
        <mesh ref={leftNozzleRef} position={[0, -0.15, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.03, 0.18, 8]} />
          <meshBasicMaterial color="#06b6d4" transparent opacity={0.7} />
        </mesh>
      </group>
      <group position={[0.2, -0.25, -0.28]}>
        <mesh rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.05, 0.1, 8]} />
          <meshStandardMaterial color="#334155" metalness={0.8} />
        </mesh>
        <mesh ref={rightNozzleRef} position={[0, -0.15, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.03, 0.18, 8]} />
          <meshBasicMaterial color="#06b6d4" transparent opacity={0.7} />
        </mesh>
      </group>
    </group>
  );
}

// ==========================================
// D. SPACE CITY PLANET
// ==========================================
function SpaceCityPlanet({ scrollProgress }) {
  const planetRef = useRef();
  const cloudsRef = useRef();
  const hudRingRef = useRef();

  useFrame((state, delta) => {
    if (planetRef.current) {
      planetRef.current.rotation.y += delta * 0.05 + scrollProgress * 0.008;
    }
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += delta * 0.09 + scrollProgress * 0.012;
      cloudsRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.05) * 0.05;
    }
    if (hudRingRef.current) {
      hudRingRef.current.rotation.z += delta * 0.5;
    }
  });

  const textures = useMemo(() => ({
    earth: createPlanetTexture('earth'),
    clouds: createPlanetTexture('clouds')
  }), []);

  const nameTex = useMemo(() => createBillboardTexture("KAVULOORI PRAGHNESH KUMAR", "#06b6d4"), []);

  // Planet board fades out as scroll leaves section
  const planetBoardOpacity = useMemo(() => {
    if (scrollProgress >= 0.20) {
      return Math.max(0, 0.9 - (scrollProgress - 0.20) * 8);
    }
    return 0.9;
  }, [scrollProgress]);

  // Planet itself fades down to make room for Skills planet
  const planetScale = useMemo(() => {
    if (scrollProgress >= 0.20) {
      return Math.max(0.01, 1.0 - (scrollProgress - 0.20) * 3);
    }
    return 1.0;
  }, [scrollProgress]);

  if (planetScale <= 0.01) return null;

  return (
    <group position={[0, 0.5, 8.5]} scale={[planetScale, planetScale, planetScale]}>
      {planetBoardOpacity > 0 && (
        <mesh position={[0, 1.7, 0.45]}>
          <planeGeometry args={[2.5, 0.5]} />
          <meshBasicMaterial map={nameTex} side={THREE.DoubleSide} transparent opacity={planetBoardOpacity} color="#22d3ee" blending={THREE.AdditiveBlending} />
        </mesh>
      )}

      <mesh ref={planetRef}>
        <sphereGeometry args={[1.3, 48, 48]} />
        <meshStandardMaterial map={textures.earth} roughness={0.65} metalness={0.2} />
      </mesh>

      <mesh ref={cloudsRef} scale={[1.025, 1.025, 1.025]}>
        <sphereGeometry args={[1.3, 32, 32]} />
        <meshStandardMaterial map={textures.clouds} transparent opacity={0.4} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>

      <mesh scale={[1.045, 1.045, 1.045]}>
        <sphereGeometry args={[1.3, 32, 32]} />
        <meshStandardMaterial color="#06b6d4" transparent opacity={0.16} blending={THREE.AdditiveBlending} side={THREE.BackSide} />
      </mesh>
      <pointLight color="#22d3ee" intensity={1.8} distance={6} position={[0, 2.5, 0.5]} />
    </group>
  );
}

// ==========================================
// E. BILLBOARD LABELS
// ==========================================
function BillboardNameBoard({ text, color, opacity = 1.0 }) {
  const tex = useMemo(() => createBillboardTexture(text, color), [text, color]);
  const ref = useRef();

  useFrame((state) => {
    if (ref.current) {
      ref.current.lookAt(state.camera.position);
    }
  });

  return (
    <mesh ref={ref}>
      <planeGeometry args={[2.2, 0.55]} />
      <meshBasicMaterial map={tex} transparent opacity={opacity} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} />
    </mesh>
  );
}

// ==========================================
// F. SKILL NODE STAR
// ==========================================
function SkillNodeStar({ skill, index, orbitTimeRef, expProgressRef, exploded, onSelect, selectedSkill, hoveredSkill, setHoveredSkill }) {
  const groupRef = useRef();
  const emblemRef = useRef();
  // Detect mobile once at mount
  const isMobileRef = useRef(typeof window !== 'undefined' && window.innerWidth < 768);
  const sizeMul = isMobileRef.current ? 1.6 : 1.0;   // nodes scaled on mobile to be easily tappable
  const orbitMul = isMobileRef.current ? 1.05 : 1.0;  // matching mobile viewport constraints

  // Generate procedural texture logo
  const skillTexture = useMemo(() => createSkillNodeTexture(skill.name, skill.color), [skill.name, skill.color]);

  useFrame((state, delta) => {
    if (groupRef.current) {
      const radX = 5.2 * orbitMul;
      const radZ = 4.2 * orbitMul;
      const tilt = -8 * Math.PI / 180;

      const expProgress = expProgressRef.current;
      const orbitTime = orbitTimeRef.current;

      // Calculate coordinates on tilted ellipse
      const angle = orbitTime + index * (Math.PI * 2 / 6);
      const xLocal = radX * Math.cos(angle);
      const zLocal = radZ * Math.sin(angle);

      const xRot = xLocal * Math.cos(tilt);
      const yRot = xLocal * Math.sin(tilt);
      const zRot = zLocal;

      // Orbit node spreads outwards as explosion progresses
      const x = -3 + xRot * expProgress;
      const y = 1 + yRot * expProgress;
      const z = -35 + zRot * expProgress;

      const floatOffset = Math.sin(state.clock.getElapsedTime() * 1.5 + index) * 0.08;

      groupRef.current.position.set(x, y + floatOffset, z);
      // Billboard mode (face camera)
      groupRef.current.lookAt(state.camera.position);

      // Force matrix updates so React Three Fiber raycaster detects clicks at the new position
      groupRef.current.updateMatrix();
      groupRef.current.updateMatrixWorld();
    }

    if (emblemRef.current) {
      // Spin the logo emblem only (keeps the hover text label upright)
      emblemRef.current.rotation.z += delta * (hoveredSkill === skill.id ? 1.2 : 0.35);
    }
  });

  const isSelected = selectedSkill && selectedSkill.id === skill.id;
  const isHovered = hoveredSkill === skill.id;

  // Enlarged sizes: normal 0.38, hover 0.55, select 0.65 — scaled by mobile multiplier
  const scale = (isSelected ? 0.65 : (isHovered ? 0.55 : 0.38)) * sizeMul;

  return (
    <group ref={groupRef}>
      {/* Invisible 3D sphere hitbox for desktop raycast click detection */}
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onSelect(skill.id);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredSkill(skill.id);
          soundManager.playHover();
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHoveredSkill(null);
        }}
        style={{ cursor: 'pointer' }}
      >
        <sphereGeometry args={[scale * 1.18, 8, 8]} />
        <meshBasicMaterial visible={false} />
      </mesh>

      {/* Visual representation (flat emblem) */}
      <mesh ref={emblemRef}>
        <circleGeometry args={[scale, 32]} />
        <meshBasicMaterial
          map={skillTexture}
          transparent
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Soft glowing halo backing circle */}
      <mesh scale={[1.22, 1.22, 1.22]} position={[0, 0, -0.015]}>
        <circleGeometry args={[scale, 32]} />
        <meshBasicMaterial
          color={skill.color}
          transparent
          opacity={isHovered ? 0.60 : 0.22}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>

      {isHovered && (
        <Sparkles count={15} scale={scale * 1.5} size={2.5} color={skill.color} speed={1.2} />
      )}

      {/* Interactive Text label — always visible on mobile (tappable), hover-only on desktop */}
      {exploded && (
        <Html
          distanceFactor={isMobileRef.current ? 1.8 : 5.5}
          position={[0, scale + (isMobileRef.current ? 2.2 : 0.52), 0]}
          center
          style={{
            pointerEvents: isMobileRef.current ? 'auto' : 'none',
            transition: 'all 0.2s ease',
            transform: 'translate3d(-50%, -100%, 0)',
            zIndex: 999,
          }}
        >
          <div
            onClick={isMobileRef.current ? (e) => {
              e.stopPropagation();
              onSelect(skill.id);
              soundManager.playClick();
            } : undefined}
            onTouchEnd={isMobileRef.current ? (e) => {
              e.preventDefault();
              e.stopPropagation();
              onSelect(skill.id);
              soundManager.playClick();
            } : undefined}
            style={{
              background: 'rgba(3, 3, 13, 0.92)',
              border: `${isMobileRef.current ? 3 : 1.5}px solid ${skill.color}`,
              boxShadow: `0 0 ${isMobileRef.current ? 30 : 15}px ${skill.color}90, inset 0 0 10px ${skill.color}50`,
              color: '#ffffff',
              padding: isMobileRef.current ? '10px 24px' : '4px 12px',
              borderRadius: isMobileRef.current ? '16px' : '8px',
              fontSize: isMobileRef.current ? '2.6rem' : '0.8rem',
              fontWeight: 900,
              fontFamily: 'monospace',
              whiteSpace: 'nowrap',
              textShadow: `0 0 ${isMobileRef.current ? 20 : 8}px ${skill.color}`,
              transition: 'all 0.2s ease',
              letterSpacing: isMobileRef.current ? '0.06em' : '0',
              cursor: isMobileRef.current ? 'pointer' : 'default',
              WebkitTapHighlightColor: 'transparent',
              userSelect: 'none',
              touchAction: 'manipulation',
            }}
          >
            {skill.name}
          </div>
        </Html>
      )}
    </group>
  );
}

// ==========================================
// G. SKILLS PLANET WITH CINEMATIC EXPLOSION
// ==========================================
function SkillsPlanetExploding({
  scrollProgress,
  exploded,
  selectedSkill,
  onSelectSkill,
  skillsList,
  explosionTimeRef,
  orbitTimeRef,
  expProgressRef
}) {
  const planetRef = useRef();
  const cloudsRef = useRef();
  const explosionLightRef = useRef();
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const textures = useMemo(() => ({
    skills: createPlanetTexture('skills'),
    clouds: createPlanetTexture('clouds')
  }), []);

  // Set up low-poly debris array
  const debris = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 35; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const speed = 4.0 + Math.random() * 8.0;
      const velocity = new THREE.Vector3(
        speed * Math.sin(phi) * Math.cos(theta),
        speed * Math.sin(phi) * Math.sin(theta),
        speed * Math.cos(phi)
      );
      const scale = 0.05 + Math.random() * 0.18;
      const rotationSpeed = [
        (Math.random() - 0.5) * 4.0,
        (Math.random() - 0.5) * 4.0,
        (Math.random() - 0.5) * 4.0
      ];
      arr.push({ velocity, scale, rotationSpeed, ref: { current: null } });
    }
    return arr;
  }, []);

  // Draw tilted elliptical path points
  const orbitPoints = useMemo(() => {
    const pts = [];
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const orbitMul = isMobile ? 1.05 : 1.0;
    const radX = 5.2 * orbitMul;
    const radZ = 4.2 * orbitMul;
    const tilt = -8 * Math.PI / 180;
    for (let i = 0; i <= 64; i++) {
      const angle = (i / 64) * Math.PI * 2;
      const xLocal = radX * Math.cos(angle);
      const zLocal = radZ * Math.sin(angle);
      const xRot = xLocal * Math.cos(tilt);
      const yRot = xLocal * Math.sin(tilt);
      const zRot = zLocal;
      pts.push(new THREE.Vector3(-3 + xRot, 1 + yRot, -35 + zRot));
    }
    return pts;
  }, []);

  useFrame((state, delta) => {
    // 1. Planet self-rotation
    if (planetRef.current) {
      planetRef.current.rotation.y += delta * 0.07;
    }
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += delta * 0.11;
    }

    // 2. Animate expansion of skill nodes
    const targetExp = exploded ? 1.0 : 0.0;
    expProgressRef.current += (targetExp - expProgressRef.current) * 0.07;

    // 3. Accumulate orbit timer (freeze speed if a node is zoomed/inspected)
    if (!selectedSkill) {
      orbitTimeRef.current += delta * 0.18;
    }

    // 4. Explosion calculations
    if (exploded) {
      explosionTimeRef.current += delta;
    } else {
      explosionTimeRef.current = 0;
    }

    // 5. Light flash decay
    if (explosionLightRef.current) {
      const flash = 35 * Math.exp(-explosionTimeRef.current * 4.0);
      explosionLightRef.current.intensity = Math.max(2.0, flash);
    }

    // 6. Debris particles dispersion
    debris.forEach((d) => {
      if (d.ref.current) {
        if (exploded && explosionTimeRef.current > 0) {
          const t = explosionTimeRef.current;
          // Decelerate/drag curve
          const distMultiplier = 1.0 - Math.exp(-t * 2.0);
          d.ref.current.position.set(
            -3 + d.velocity.x * distMultiplier,
            1 + d.velocity.y * distMultiplier,
            -35 + d.velocity.z * distMultiplier
          );
          d.ref.current.rotation.x += d.rotationSpeed[0] * delta;
          d.ref.current.rotation.y += d.rotationSpeed[1] * delta;
          d.ref.current.rotation.z += d.rotationSpeed[2] * delta;

          // Fade out debris
          const op = Math.max(0, 1.0 - t * 0.6);
          if (d.ref.current.material) {
            d.ref.current.material.opacity = op;
            d.ref.current.material.transparent = true;
          }
          d.ref.current.visible = op > 0;
        } else {
          d.ref.current.position.set(-3, 1, -35);
          d.ref.current.visible = false;
        }
      }
    });
  });

  const boardOpacity = useMemo(() => {
    if (scrollProgress >= 0.25 && scrollProgress < 0.48) {
      return Math.min(0.9, (scrollProgress - 0.25) * 8);
    }
    if (scrollProgress >= 0.48) {
      return Math.max(0, 0.9 - (scrollProgress - 0.48) * 15);
    }
    return 0;
  }, [scrollProgress]);

  // Shockwave calculations on frame
  const shockwaveRef = useRef();
  useFrame(() => {
    if (shockwaveRef.current) {
      if (exploded && explosionTimeRef.current > 0) {
        const t = explosionTimeRef.current;
        const scale = 0.2 + t * 18.0;
        const op = Math.max(0, 1.0 - t * 1.8);
        shockwaveRef.current.scale.set(scale, scale, 1);
        shockwaveRef.current.material.opacity = op;
        shockwaveRef.current.visible = op > 0;
      } else {
        shockwaveRef.current.visible = false;
      }
    }
  });

  const planetScale = useMemo(() => {
    if (scrollProgress < 0.20) return 0.01;
    if (scrollProgress >= 0.20 && scrollProgress < 0.25) {
      return 0.01 + (scrollProgress - 0.20) * 20; // scale up
    }
    if (scrollProgress >= 0.48) {
      return Math.max(0.01, 1.0 - (scrollProgress - 0.48) * 10); // scale down
    }
    return 1.0;
  }, [scrollProgress]);

  if (planetScale <= 0.01) return null;

  return (
    <group scale={[planetScale, planetScale, planetScale]}>
      {/* 1. Skill Planet name HUD billboard */}
      {boardOpacity > 0 && (
        <group position={[-3, 1 + 2.3, -35]}>
          <BillboardNameBoard text="SKILL PLANET" color="#8b5cf6" opacity={boardOpacity} />
        </group>
      )}

      {/* 2. Solid Central Planet (remains visible at stable size 1.25) */}
      <mesh ref={planetRef} position={[-3, 1, -35]}>
        <sphereGeometry args={[1.25, 32, 32]} />
        <meshStandardMaterial map={textures.skills} roughness={0.5} metalness={0.3} />
      </mesh>

      <mesh ref={cloudsRef} position={[-3, 1, -35]} scale={[1.02, 1.02, 1.02]}>
        <sphereGeometry args={[1.25, 32, 32]} />
        <meshStandardMaterial map={textures.clouds} transparent opacity={0.35} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>

      {/* Atmospheric Glow */}
      <mesh position={[-3, 1, -35]} scale={[1.035, 1.035, 1.035]}>
        <sphereGeometry args={[1.25, 16, 16]} />
        <meshStandardMaterial color="#8b5cf6" transparent opacity={0.16} blending={THREE.AdditiveBlending} side={THREE.BackSide} />
      </mesh>

      <pointLight ref={explosionLightRef} position={[-3, 1, -35]} color="#8b5cf6" distance={15} />

      {/* 3. Explosion Shockwave Ring */}
      <mesh ref={shockwaveRef} position={[-3, 1, -35]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.05, 0.45, 32]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} />
      </mesh>

      {/* 4. Flying low-poly debris blocks */}
      {debris.map((d, index) => (
        <mesh ref={d.ref} key={index} position={[-3, 1, -35]} scale={[d.scale, d.scale, d.scale]} visible={false}>
          <dodecahedronGeometry args={[1.0, 0]} />
          <meshStandardMaterial color="#581c87" roughness={0.8} metalness={0.2} flatShading={true} />
        </mesh>
      ))}

      {/* 5. Tilted Dotted Orbit Path Line */}
      {exploded && expProgressRef.current > 0.3 && (
        <Line 
          points={orbitPoints} 
          color="#8b5cf6" 
          lineWidth={1.2} 
          transparent 
          opacity={0.32 * expProgressRef.current}
        />
      )}

      {/* 6. The 10 skill star node components */}
      {skillsList.map((skill, index) => (
        <SkillNodeStar
          key={skill.id}
          skill={skill}
          index={index}
          orbitTimeRef={orbitTimeRef}
          expProgressRef={expProgressRef}
          exploded={exploded}
          onSelect={onSelectSkill}
          selectedSkill={selectedSkill}
          hoveredSkill={hoveredSkill}
          setHoveredSkill={setHoveredSkill}
        />
      ))}
    </group>
  );
}

// ==========================================
// G2. PROJECTS PLANET
// ==========================================
function ProjectsPlanet({ scrollProgress }) {
  const planetRef = useRef();
  const cloudsRef = useRef();

  useFrame((state, delta) => {
    if (planetRef.current) {
      planetRef.current.rotation.y += delta * 0.05;
    }
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += delta * 0.08;
    }
  });

  const textures = useMemo(() => ({
    projects: createPlanetTexture('projects'),
    clouds: createPlanetTexture('clouds')
  }), []);

  const boardOpacity = useMemo(() => {
    if (scrollProgress < 0.46) return 0;
    if (scrollProgress >= 0.46 && scrollProgress < 0.50) {
      return (scrollProgress - 0.46) * 25; // fade in
    }
    if (scrollProgress >= 0.70) {
      return Math.max(0, 1.0 - (scrollProgress - 0.70) * 15); // fade out
    }
    return 1.0;
  }, [scrollProgress]);

  const scale = useMemo(() => {
    if (scrollProgress < 0.42) return 0.01;
    if (scrollProgress >= 0.42 && scrollProgress < 0.50) {
      return 0.01 + (scrollProgress - 0.42) * 12; // scale up
    }
    if (scrollProgress >= 0.70) {
      return Math.max(0.01, 1.0 - (scrollProgress - 0.70) * 10); // scale down
    }
    return 1.0;
  }, [scrollProgress]);

  if (scale <= 0.01) return null;

  return (
    <group position={[3, -0.5, -80]} scale={[scale, scale, scale]}>
      {boardOpacity > 0 && (
        <group position={[0, 2.0, 0.45]}>
          <BillboardNameBoard text="PROJECT PLANET" color="#06b6d4" opacity={boardOpacity} />
        </group>
      )}

      <mesh ref={planetRef}>
        <sphereGeometry args={[1.3, 32, 32]} />
        <meshStandardMaterial map={textures.projects} roughness={0.45} metalness={0.7} />
      </mesh>

      <mesh ref={cloudsRef} scale={[1.025, 1.025, 1.025]}>
        <sphereGeometry args={[1.3, 32, 32]} />
        <meshStandardMaterial map={textures.clouds} transparent opacity={0.3} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>

      <mesh scale={[1.045, 1.045, 1.045]}>
        <sphereGeometry args={[1.3, 32, 32]} />
        <meshStandardMaterial color="#06b6d4" transparent opacity={0.15} blending={THREE.AdditiveBlending} side={THREE.BackSide} />
      </mesh>
      <pointLight color="#22d3ee" intensity={1.8} distance={8} position={[0, 2.5, 0.5]} />
    </group>
  );
}

// ==========================================
// G3. CONTACT PLANET
// ==========================================
function ContactPlanet({ scrollProgress }) {
  const planetRef = useRef();
  const ringRef = useRef();

  useFrame((state, delta) => {
    if (planetRef.current) {
      planetRef.current.rotation.y += delta * 0.04;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.15;
    }
  });

  const textures = useMemo(() => ({
    contact: createPlanetTexture('contact')
  }), []);

  const boardOpacity = useMemo(() => {
    if (scrollProgress < 0.70) return 0;
    if (scrollProgress >= 0.70 && scrollProgress < 0.75) {
      return (scrollProgress - 0.70) * 20; // fade in
    }
    return 1.0;
  }, [scrollProgress]);

  const scale = useMemo(() => {
    if (scrollProgress < 0.68) return 0.01;
    if (scrollProgress >= 0.68 && scrollProgress < 0.75) {
      return 0.01 + (scrollProgress - 0.68) * 14; // scale up
    }
    return 1.0;
  }, [scrollProgress]);

  if (scale <= 0.01) return null;

  return (
    <group position={[-1, 0.5, -125]} scale={[scale, scale, scale]}>
      {boardOpacity > 0 && (
        <group position={[0, 2.0, 0.45]}>
          <BillboardNameBoard text="CONTACT PORTAL" color="#ec4899" opacity={boardOpacity} />
        </group>
      )}

      <mesh ref={planetRef}>
        <sphereGeometry args={[1.25, 32, 32]} />
        <meshStandardMaterial map={textures.contact} roughness={0.3} metalness={0.65} />
      </mesh>

      <mesh ref={ringRef} rotation={[Math.PI / 3, Math.PI / 8, 0]}>
        <ringGeometry args={[1.8, 2.0, 64]} />
        <meshBasicMaterial color="#ec4899" transparent opacity={0.4} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} />
      </mesh>

      <mesh scale={[1.04, 1.04, 1.04]}>
        <sphereGeometry args={[1.25, 32, 32]} />
        <meshStandardMaterial color="#ec4899" transparent opacity={0.2} blending={THREE.AdditiveBlending} side={THREE.BackSide} />
      </mesh>
      <pointLight color="#f43f5e" intensity={2.0} distance={8} position={[0, 2.5, 0.5]} />
    </group>
  );
}

// Declare temporary vector outside to avoid frame allocations
const tempLookTarget = new THREE.Vector3();

// ==========================================
// H. CINEMATIC CAMERA PATH RIG
// ==========================================
function CinematicCameraRig({
  scrollProgress,
  activePlanet,
  exploded,
  selectedSkill,
  setScrollSpeed,
  isIntroActive,
  explosionTimeRef,
  orbitTimeRef,
  expProgressRef,
  onProfileArrivalChange,
  onProjectsArrivalChange,
  onContactArrivalChange
}) {
  const { camera } = useThree();
  const prevProgress = useRef(0);
  const currentLookAt = useRef(new THREE.Vector3(0, 0.55, 10.8));
  const lastArrivedRef = useRef(false);
  const lastProjectsArrivedRef = useRef(false);
  const lastContactArrivedRef = useRef(false);
  // Mobile gets camera closer to each planet for full-screen feel
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const mobileZ = isMobile ? 5 : 0; // push camera 5 units closer on mobile

  useFrame((state, delta) => {
    // 1. Loading sequence intro fly-in
    if (isIntroActive) {
      const elapsed = state.clock.getElapsedTime();
      let targetX = 0;
      let targetY = 0.55;
      let targetZ = 15;

      if (elapsed < 2.0) {
        targetZ = 15;
      } else if (elapsed < 6.8) {
        const t = (elapsed - 2.0) / 4.8;
        targetZ = THREE.MathUtils.lerp(15, 11.25, t);
        targetY = THREE.MathUtils.lerp(0.55, 0.69, t);
      } else {
        const t = Math.min(1.0, (elapsed - 6.8) / 0.7);
        targetZ = THREE.MathUtils.lerp(11.25, 10.7, t);
        targetY = THREE.MathUtils.lerp(0.69, 0.76, t);
      }

      camera.position.x = targetX;
      camera.position.y += (targetY - camera.position.y) * 0.06;
      camera.position.z += (targetZ - camera.position.z) * 0.06;
      camera.lookAt(new THREE.Vector3(0, targetY, 10.8));
      return;
    }

    // 2. Normal scroll coordination
    const speed = Math.abs(scrollProgress - prevProgress.current);
    prevProgress.current = scrollProgress;
    setScrollSpeed(speed);

    // Planet camera targets (close-up positions for each page phase)
    const p0 = [0, 0.2, isMobile ? 9.5 : 11.5];
    const p1 = [-3, 1.25, isMobile ? -27.5 : -29.0]; 
    const p2 = [3, -0.2, isMobile ? -72.5 : -74.0];
    const p3 = [-1, 0.8, isMobile ? -117.5 : -119.0];

    let targetX = p0[0], targetY = p0[1], targetZ = p0[2];

    if (scrollProgress < 0.20) {
      targetX = p0[0];
      targetY = p0[1];
      targetZ = p0[2];
    } else if (scrollProgress < 0.30) {
      const t = (scrollProgress - 0.20) / 0.10;
      const ease = t * t * (3 - 2 * t);
      targetX = THREE.MathUtils.lerp(p0[0], p1[0], ease);
      targetY = THREE.MathUtils.lerp(p0[1], p1[1], ease);
      targetZ = THREE.MathUtils.lerp(p0[2], p1[2], ease);
    } else if (scrollProgress < 0.45) {
      targetX = p1[0];
      targetY = p1[1];
      targetZ = p1[2];
    } else if (scrollProgress < 0.55) {
      const t = (scrollProgress - 0.45) / 0.10;
      const ease = t * t * (3 - 2 * t);
      targetX = THREE.MathUtils.lerp(p1[0], p2[0], ease);
      targetY = THREE.MathUtils.lerp(p1[1], p2[1], ease);
      targetZ = THREE.MathUtils.lerp(p1[2], p2[2], ease);
    } else if (scrollProgress < 0.70) {
      targetX = p2[0];
      targetY = p2[1];
      targetZ = p2[2];
    } else if (scrollProgress < 0.80) {
      const t = (scrollProgress - 0.70) / 0.10;
      const ease = t * t * (3 - 2 * t);
      targetX = THREE.MathUtils.lerp(p2[0], p3[0], ease);
      targetY = THREE.MathUtils.lerp(p2[1], p3[1], ease);
      targetZ = THREE.MathUtils.lerp(p2[2], p3[2], ease);
    } else {
      targetX = p3[0];
      targetY = p3[1];
      targetZ = p3[2];
    }

    // 3. Zoom closeups to clicked Skill Star
    let activeStarPos = null;
    if (selectedSkill && expProgressRef.current > 0.8) {
      const idx = selectedSkill.orbitIndex;
      const angle = orbitTimeRef.current + idx * (Math.PI * 2 / 6);
      const rigOrbitMul = isMobile ? 1.05 : 1.0;
      const radX = 5.2 * rigOrbitMul;
      const radZ = 4.2 * rigOrbitMul;
      const tilt = -8 * Math.PI / 180;

      const xLocal = radX * Math.cos(angle);
      const zLocal = radZ * Math.sin(angle);
      const xRot = xLocal * Math.cos(tilt);
      const yRot = xLocal * Math.sin(tilt);
      const zRot = zLocal;

      const starX = -3 + xRot;
      const starY = 1 + yRot;
      const starZ = -35 + zRot;

      activeStarPos = new THREE.Vector3(starX, starY, starZ);

      // Interpolate camera to anchor close to the star
      targetX = starX;
      targetY = starY + 0.25;
      targetZ = starZ + 2.4;
    }

    // Camera positional update
    camera.position.x += (targetX - camera.position.x) * 0.045;
    camera.position.y += (targetY - camera.position.y) * 0.045;
    camera.position.z += (targetZ - camera.position.z) * 0.045;

    // 4. Explosion Screen Shake (Only at explosion, decays rapidly)
    if (exploded && explosionTimeRef.current > 0) {
      const shakeVal = 0.35 * Math.exp(-explosionTimeRef.current * 2.8);
      if (shakeVal > 0.005) {
        camera.position.x += (Math.random() - 0.5) * shakeVal;
        camera.position.y += (Math.random() - 0.5) * shakeVal;
      }
    }

    // 5. LookAt Target coordination
    tempLookTarget.set(0, 0.5, 8.5); // looking at Profile Planet
    if (activeStarPos) {
      tempLookTarget.copy(activeStarPos);
    } else if (scrollProgress < 0.25) {
      tempLookTarget.set(0, 0.5, 8.5); // Look at Profile Planet
    } else if (scrollProgress < 0.50) {
      tempLookTarget.set(-3, 1, -35); // Look at center of Skills Planet
    } else if (scrollProgress < 0.75) {
      tempLookTarget.set(3, -0.5, -80); // Look at center of Projects Planet
    } else {
      tempLookTarget.set(-1, 0.5, -125); // Look at center of Contact Planet
    }

    currentLookAt.current.lerp(tempLookTarget, 0.045);
    camera.lookAt(currentLookAt.current);

    // Profile planet arrival check
    const p0Vec = new THREE.Vector3(0, 0.2, isMobile ? 9.5 : 11.5);
    const distanceToP0 = camera.position.distanceTo(p0Vec);
    const arrived = !isIntroActive && (scrollProgress < 0.18) && (distanceToP0 < 0.08);

    if (arrived !== lastArrivedRef.current) {
      lastArrivedRef.current = arrived;
      if (onProfileArrivalChange) {
        onProfileArrivalChange(arrived);
      }
    }

    // Projects planet arrival check
    const p2Vec = new THREE.Vector3(3, -0.2, isMobile ? -72.5 : -74.0);
    const distanceToP2 = camera.position.distanceTo(p2Vec);
    const projectsArrived = !isIntroActive && (scrollProgress >= 0.55 && scrollProgress < 0.70) && (distanceToP2 < 0.08);

    if (projectsArrived !== lastProjectsArrivedRef.current) {
      lastProjectsArrivedRef.current = projectsArrived;
      if (onProjectsArrivalChange) {
        onProjectsArrivalChange(projectsArrived);
      }
    }

    // Contact planet arrival check
    const p3Vec = new THREE.Vector3(-1, 0.8, isMobile ? -117.5 : -119.0);
    const distanceToP3 = camera.position.distanceTo(p3Vec);
    const contactArrived = !isIntroActive && (scrollProgress >= 0.80) && (distanceToP3 < 0.08);

    if (contactArrived !== lastContactArrivedRef.current) {
      lastContactArrivedRef.current = contactArrived;
      if (onContactArrivalChange) {
        onContactArrivalChange(contactArrived);
      }
    }
  });

  return null;
}

// ==========================================
// I. SPEED LINES & NEBULAS
// ==========================================
function SpeedLines({ scrollSpeed }) {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  const lineCount = isMobile ? 12 : 50;

  const lines = useMemo(() => {
    const arr = [];
    for (let i = 0; i < lineCount; i++) {
      const x = (Math.random() - 0.5) * 16;
      const y = (Math.random() - 0.5) * 16;
      const z = (Math.random() - 0.5) * 130 - 50;
      const length = 4 + Math.random() * 10;
      arr.push({ x, y, z, length });
    }
    return arr;
  }, [lineCount]);

  return (
    <group>
      {lines.map((l, i) => (
        <Line
          key={i}
          points={[[l.x, l.y, l.z], [l.x, l.y, l.z - l.length * scrollSpeed * 2.8]]}
          color="#22d3ee"
          lineWidth={0.5 + scrollSpeed * 2.0}
          transparent
          opacity={Math.min(0.85, scrollSpeed * 5.0)}
          blending={THREE.AdditiveBlending}
        />
      ))}
    </group>
  );
}

function AsteroidField() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  const count = isMobile ? 15 : 40;

  const asteroids = useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 36;
      const y = (Math.random() - 0.5) * 26;
      const z = (Math.random() - 0.5) * 130 - 55;
      const scale = 0.12 + Math.random() * 0.45;
      const rotSpeed = [
        (Math.random() - 0.5) * 0.6,
        (Math.random() - 0.5) * 0.6,
        (Math.random() - 0.5) * 0.6
      ];
      arr.push({ x, y, z, scale, rotSpeed });
    }
    return arr;
  }, [count]);

  return (
    <group>
      {asteroids.map((ast, idx) => (
        <AsteroidItem key={idx} ast={ast} />
      ))}
    </group>
  );
}

function AsteroidItem({ ast }) {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += ast.rotSpeed[0] * delta;
      meshRef.current.rotation.y += ast.rotSpeed[1] * delta;
      meshRef.current.rotation.z += ast.rotSpeed[2] * delta;
    }
  });

  return (
    <mesh ref={meshRef} position={[ast.x, ast.y, ast.z]} scale={[ast.scale, ast.scale, ast.scale]}>
      <dodecahedronGeometry args={[1.0, 1]} />
      <meshStandardMaterial color="#334155" roughness={0.9} metalness={0.2} flatShading={true} />
    </mesh>
  );
}

function CosmicNebula() {
  return (
    <group>
      <group position={[0, -1, 5]}>
        <Sparkles count={90} scale={15} size={7} color="#06b6d4" speed={0.4} opacity={0.25} />
      </group>
      <group position={[-6, 3, -20]}>
        <Sparkles count={130} scale={20} size={9} color="#8b5cf6" speed={0.5} opacity={0.35} />
      </group>
      <group position={[6, -2, -50]}>
        <Sparkles count={130} scale={20} size={9} color="#ec4899" speed={0.6} opacity={0.35} />
      </group>
    </group>
  );
}

// ==========================================
// J. MAIN SPACE CANVAS CONTAINER
// ==========================================
export default function SpaceCanvas({
  scrollProgress = 0,
  activePlanet = 0,
  exploded = false,
  selectedSkill = null,
  onSelectSkill,
  isIntroActive = false,
  skillsList = [],
  onProfileArrivalChange,
  onProjectsArrivalChange,
  onContactArrivalChange
}) {
  const [scrollSpeed, setScrollSpeed] = useState(0);
  const [dprValue, setDprValue] = useState(2);
  const [isMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768);
  const mobileFov = isMobile ? 80 : 60;

  useEffect(() => {
    const isMobileDevice = window.innerWidth < 768;
    setDprValue(isMobileDevice ? 1 : Math.min(2, window.devicePixelRatio));
  }, []);

  // References for coordinates
  const explosionTimeRef = useRef(0);
  const orbitTimeRef = useRef(0);
  const expProgressRef = useRef(0);

  const [coords] = useState(() => {
    const count = window.innerWidth < 768 ? 1200 : 3000;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i += 3) {
      arr[i] = (Math.random() - 0.5) * 80;
      arr[i + 1] = (Math.random() - 0.5) * 80;
      arr[i + 2] = (Math.random() - 0.5) * 220 - 60;
    }
    return arr;
  });

  const shipPos = useMemo(() => {
    let x = 0;
    let y = 0;
    let z = 8;

    if (scrollProgress < 0.25) {
      const t = scrollProgress / 0.25;
      x = 0;
      y = -0.4;
      z = THREE.MathUtils.lerp(10.5, 8.5, t);
    } else if (scrollProgress < 0.50) {
      const t = (scrollProgress - 0.25) / 0.25;
      x = THREE.MathUtils.lerp(0, -3.0, t);
      y = THREE.MathUtils.lerp(-0.4, 0.7, t);
      z = THREE.MathUtils.lerp(8.5, -35.0, t);
    } else if (scrollProgress < 0.75) {
      const t = (scrollProgress - 0.50) / 0.25;
      x = THREE.MathUtils.lerp(-3.0, 3.0, t);
      y = THREE.MathUtils.lerp(0.7, -0.9, t);
      z = THREE.MathUtils.lerp(-35.0, -80.0, t);
    } else {
      const t = Math.min(1.0, (scrollProgress - 0.75) / 0.25);
      x = THREE.MathUtils.lerp(3.0, -1.0, t);
      y = THREE.MathUtils.lerp(-0.9, 0.1, t);
      z = THREE.MathUtils.lerp(-80.0, -125.0, t);
    }

    return [x, y, z - 2];
  }, [scrollProgress]);

  // Handle manual touch scrolling for mobile to prevent blocking raycast clicks
  const startYRef = useRef(0);
  const startXRef = useRef(0);
  const isScrollingRef = useRef(false);

  const handleTouchStart = (e) => {
    if (!isMobile) return;
    startYRef.current = e.touches[0].clientY;
    startXRef.current = e.touches[0].clientX;
    isScrollingRef.current = false;
  };

  const handleTouchMove = (e) => {
    if (!isMobile) return;
    const currentY = e.touches[0].clientY;
    const currentX = e.touches[0].clientX;
    const dy = startYRef.current - currentY;
    const dx = startXRef.current - currentX;

    if (!isScrollingRef.current) {
      if (Math.abs(dy) > 5 && Math.abs(dy) > Math.abs(dx)) {
        isScrollingRef.current = true;
      }
    }

    if (isScrollingRef.current) {
      window.scrollBy(0, dy * 1.35);
      startYRef.current = currentY;
      startXRef.current = currentX;
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 1,
        pointerEvents: 'auto',
        background: '#020207',
        touchAction: isMobile ? 'none' : 'auto',
      }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
    >
      <Canvas
        camera={{ position: [0, 0, 15], fov: mobileFov }}
        dpr={dprValue}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.setClearColor(new THREE.Color('#020207'));
        }}
      >
        <ambientLight intensity={0.55} />
        <pointLight position={[0, 4, 12]} intensity={2.2} color="#06b6d4" />
        <pointLight position={[0, -2, -10]} intensity={2.5} color="#8b5cf6" />
        <pointLight position={[-3, 4, -32]} intensity={2.5} color="#a855f7" />

        {/* Spaceship */}
        {!isIntroActive && (
          <group position={shipPos}>
            <Spaceship scrollSpeed={scrollSpeed} />
          </group>
        )}

        {/* Floating Astronaut during loading */}
        {isIntroActive && <FloatingAstronaut />}

        {/* Profile Planet */}
        {!isIntroActive && <SpaceCityPlanet scrollProgress={scrollProgress} />}

        {/* Skills Planet Exploding Node Constellation */}
        {!isIntroActive && (
          <SkillsPlanetExploding
            scrollProgress={scrollProgress}
            exploded={exploded}
            selectedSkill={selectedSkill}
            onSelectSkill={onSelectSkill}
            skillsList={skillsList}
            explosionTimeRef={explosionTimeRef}
            orbitTimeRef={orbitTimeRef}
            expProgressRef={expProgressRef}
          />
        )}

        {/* Projects Planet */}
        {!isIntroActive && <ProjectsPlanet scrollProgress={scrollProgress} />}

        {/* Contact Planet */}
        {!isIntroActive && <ContactPlanet scrollProgress={scrollProgress} />}

        {/* Environmental elements */}
        <AsteroidField />
        <CosmicNebula />
        <SpeedLines scrollSpeed={scrollSpeed} />

        <Points positions={coords} stride={3} frustumCulled={false}>
          <PointMaterial
            transparent
            color="#38bdf8"
            size={0.07 + scrollSpeed * 0.45}
            sizeAttenuation={true}
            depthWrite={false}
            opacity={isIntroActive ? 0.35 : 0.5 + scrollSpeed * 0.5}
            blending={THREE.AdditiveBlending}
          />
        </Points>

        <CinematicCameraRig
          scrollProgress={scrollProgress}
          activePlanet={activePlanet}
          exploded={exploded}
          selectedSkill={selectedSkill}
          setScrollSpeed={setScrollSpeed}
          isIntroActive={isIntroActive}
          explosionTimeRef={explosionTimeRef}
          orbitTimeRef={orbitTimeRef}
          expProgressRef={expProgressRef}
          onProfileArrivalChange={onProfileArrivalChange}
          onProjectsArrivalChange={onProjectsArrivalChange}
          onContactArrivalChange={onContactArrivalChange}
        />
      </Canvas>
    </div>
  );
}