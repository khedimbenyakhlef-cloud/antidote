/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useEffect, useState } from 'react';
import { SimulationParameters, Hotspot } from '../types';

interface MicroscopeCanvasProps {
  params: SimulationParameters;
  zoom: number; // e.g. 100, 400, 1000, 10000
  focus: number; // 0 to 100, 50 is perfect sharp
  brightness: number; // 20 to 150
  contrast: number; // 50 to 150
  lightMode: 'brightfield' | 'darkfield' | 'fluorescence' | 'phase-contrast' | 'sem';
  hotspots: Hotspot[];
  selectedHotspot: Hotspot | null;
  onHotspotClick: (hotspot: Hotspot) => void;
  dimensionMode: '2d' | '3d' | '3d-realistic';
}

interface ParticleState {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  radius: number;
  angle: number;
  spinSpeed: number;
  organelles: { xOff: number; yOff: number; r: number; color: string }[];
  pulseOffset: number;
  flagellaAngle: number;
}

export default function MicroscopeCanvas({
  params,
  zoom,
  focus,
  brightness,
  contrast,
  lightMode,
  hotspots,
  selectedHotspot,
  onHotspotClick,
  dimensionMode
}: MicroscopeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const particlesRef = useRef<ParticleState[]>([]);
  const animationFrameId = useRef<number | null>(null);
  const [dimensions, setDimensions] = useState({ width: 500, height: 500 });

  // Handle ResizeObserver to gracefully support full responsiveness
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver((entries) => {
      if (!entries || entries.length === 0) return;
      const { width, height } = entries[0].contentRect;
      // Keep it square within bounds for slide eyepiece
      const size = Math.min(width, height, 580) || 450;
      setDimensions({ width: size, height: size });
    });

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  // Initialize and persist particles when simulation params change
  useEffect(() => {
    const particles: ParticleState[] = [];
    const count = params.particleCount || 20;
    const baseSize = params.particleSize || 12;

    for (let i = 0; i < count; i++) {
      // Form organelle nodes inside cells
      const organellesCount = Math.floor(Math.random() * 3) + 1;
      const organelles = [];
      for (let j = 0; j < organellesCount; j++) {
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.random() * (baseSize * 0.4);
        organelles.push({
          xOff: Math.cos(angle) * dist,
          yOff: Math.sin(angle) * dist,
          r: Math.max(2, Math.random() * (baseSize * 0.25)),
          color: Math.random() > 0.5 ? params.secondaryColor : '#ffffff'
        });
      }

      particles.push({
        x: Math.random() * 400 + 50,
        y: Math.random() * 400 + 50,
        z: Math.random() * 140 + 10,
        vx: (Math.random() - 0.5) * params.movementSpeed,
        vy: (Math.random() - 0.5) * params.movementSpeed,
        vz: (Math.random() - 0.5) * params.movementSpeed * 0.5,
        radius: baseSize * (0.8 + Math.random() * 0.4),
        angle: Math.random() * Math.PI * 2,
        spinSpeed: (Math.random() - 0.5) * 0.02,
        organelles,
        pulseOffset: Math.random() * 100,
        flagellaAngle: 0
      });
    }

    particlesRef.current = particles;
  }, [params]);

  // Main animation render loop matching standard simulation constraints
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let localFrameId: number;

    const render = () => {
      const { width, height } = dimensions;
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      // Eyepiece view radius
      const viewRadius = (width / 2) * 0.95;

      // Blur calculation based on focus deviation from 50 (perfect focus)
      const blurAmount = Math.abs(focus - 50) * 0.22;
      
      // Select base colors based on Microscopy Light Modes
      let bgColor = '#0f172a'; // Default slate dark
      let lensGlowColor = 'rgba(147, 197, 253, 0.05)';

      if (lightMode === 'brightfield') {
        // Bright translucent white/yellow background
        bgColor = '#f8fafc';
        lensGlowColor = 'rgba(251, 191, 36, 0.1)';
      } else if (lightMode === 'darkfield') {
        bgColor = '#030712'; // Absolute dark space
        lensGlowColor = 'rgba(99, 102, 241, 0.04)';
      } else if (lightMode === 'fluorescence') {
        bgColor = '#020617'; // Ultraviolet deep color
        lensGlowColor = 'rgba(16, 185, 129, 0.08)';
      } else if (lightMode === 'phase-contrast') {
        bgColor = '#334155'; // Textured grey phase
        lensGlowColor = 'rgba(255, 255, 255, 0.05)';
      } else if (lightMode === 'sem') {
        bgColor = '#1e293b'; // Grayscale scanned electron
        lensGlowColor = 'rgba(148, 163, 184, 0.05)';
      }

      // Draw outer square framing
      ctx.save();
      ctx.fillStyle = '#060a13';
      ctx.fillRect(0, 0, width, height);

      // Clip canvas drawing inside the circular aperture
      ctx.beginPath();
      ctx.arc(cx, cy, viewRadius, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();

      // Apply lens-wide styles: brightness, contrast & blur
      ctx.filter = `blur(${blurAmount}px) brightness(${brightness}%) contrast(${contrast}%)`;

      // Draw slide base background
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, width, height);

      // Draw faint background measurement grids
      ctx.strokeStyle = lightMode === 'brightfield' ? 'rgba(100, 116, 139, 0.05)' : 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw simulated specimen particles
      const particles = [...particlesRef.current];
      const time = Date.now() * 0.001;

      // Draw 3D Ultra-Realistic volumetric lighting glow shafts in background
      if (dimensionMode === '3d-realistic') {
        ctx.save();
        const lightGrad = ctx.createRadialGradient(cx, cy, 10, cx, cy, viewRadius * 1.25);
        const rColor = lightMode === 'fluorescence' ? 'rgba(16, 185, 129, 0.08)' : (lightMode === 'brightfield' ? 'rgba(251, 191, 36, 0.06)' : 'rgba(99, 102, 241, 0.07)');
        lightGrad.addColorStop(0, rColor);
        lightGrad.addColorStop(0.4, 'rgba(147, 197, 253, 0.03)');
        lightGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = lightGrad;
        ctx.fillRect(cx - viewRadius, cy - viewRadius, viewRadius * 2, viewRadius * 2);
        
        ctx.strokeStyle = lightMode === 'fluorescence' ? 'rgba(16, 185, 129, 0.08)' : 'rgba(139, 92, 246, 0.05)';
        ctx.lineWidth = 45;
        ctx.beginPath();
        ctx.arc(cx, cy, viewRadius * 0.45 + Math.sin(time) * 12, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 3D Matrix rotators
      const sceneRotX = Math.sin(time * 0.15) * 0.12;
      const sceneRotY = Math.cos(time * 0.10) * 0.15;

      // Draw molecular connecting bond lattice lines in 3D modes
      if (dimensionMode !== '2d') {
        ctx.save();
        ctx.strokeStyle = lightMode === 'brightfield' ? 'rgba(99, 102, 241, 0.07)' : 'rgba(129, 140, 248, 0.15)';
        ctx.lineWidth = 1.0;
        
        for (let i = 0; i < particles.length; i++) {
          const pi = particles[i];
          const rx_i = pi.x - cx;
          const ry_i = pi.y - cy;
          const rz_i = (pi.z || 80) - 80;

          // Rotate
          const xRot_i = rx_i * Math.cos(sceneRotY) - rz_i * Math.sin(sceneRotY);
          const zRot1_i = rx_i * Math.sin(sceneRotY) + rz_i * Math.cos(sceneRotY);
          const yRot_i = ry_i * Math.cos(sceneRotX) - zRot1_i * Math.sin(sceneRotX);
          const zRot_i = ry_i * Math.sin(sceneRotX) + zRot1_i * Math.cos(sceneRotX);
          const scale_i = 250 / (250 + zRot_i);
          const xProj_i = cx + xRot_i * scale_i;
          const yProj_i = cy + yRot_i * scale_i;

          for (let j = i + 1; j < particles.length; j++) {
            const pj = particles[j];
            const dx = pi.x - pj.x;
            const dy = pi.y - pj.y;
            const dz = (pi.z || 80) - (pj.z || 80);
            const d3d = Math.hypot(dx, dy, dz);
            
            if (d3d < 110) {
              const rx_j = pj.x - cx;
              const ry_j = pj.y - cy;
              const rz_j = (pj.z || 80) - 80;

              const xRot_j = rx_j * Math.cos(sceneRotY) - rz_j * Math.sin(sceneRotY);
              const zRot1_j = rx_j * Math.sin(sceneRotY) + rz_j * Math.cos(sceneRotY);
              const yRot_j = ry_j * Math.cos(sceneRotX) - zRot1_j * Math.sin(sceneRotX);
              const zRot_j = ry_j * Math.sin(sceneRotX) + zRot1_j * Math.cos(sceneRotX);
              const scale_j = 250 / (250 + zRot_j);
              const xProj_j = cx + xRot_j * scale_j;
              const yProj_j = cy + yRot_j * scale_j;

              if (Math.hypot(xProj_i - cx, yProj_i - cy) < viewRadius - 20 && Math.hypot(xProj_j - cx, yProj_j - cy) < viewRadius - 20) {
                ctx.beginPath();
                ctx.moveTo(xProj_i, yProj_i);
                ctx.lineTo(xProj_j, yProj_j);
                ctx.stroke();
              }
            }
          }
        }
        ctx.restore();

        // Sort for painter's depth algorithm (deepest first, closest last)
        particles.sort((a, b) => b.z - a.z);
      }

      particles.forEach((p) => {
        // Update physics: soft Brownian noise + velocity
        const randAmp = params.noiseLevel * 0.8;
        p.x += p.vx + (Math.random() - 0.5) * randAmp;
        p.y += p.vy + (Math.random() - 0.5) * randAmp;
        p.angle += p.spinSpeed;

        if (dimensionMode !== '2d') {
          p.z = (p.z || 80) + p.vz + (Math.random() - 0.5) * randAmp * 0.25;
          if (p.z < 10) {
            p.z = 10;
            p.vz = Math.abs(p.vz);
          } else if (p.z > 150) {
            p.z = 150;
            p.vz = -Math.abs(p.vz);
          }
        }

        // Soft bounce boundaries within eyepiece limit
        const distFromCenter = Math.hypot(p.x - cx, p.y - cy);
        if (distFromCenter > viewRadius - p.radius - 10) {
          const angleToCenter = Math.atan2(cy - p.y, cx - p.x);
          p.vx = Math.cos(angleToCenter) * Math.abs(p.vx);
          p.vy = Math.sin(angleToCenter) * Math.abs(p.vy);
          p.x += p.vx * 2;
          p.y += p.vy * 2;
        }

        // --- Multi-dimensional positioning calculations ---
        let renderX = p.x;
        let renderY = p.y;
        let scaleMultiplier = 1.0;
        let particleBlur = 0;
        let depthBrightness = 100;

        if (dimensionMode !== '2d') {
          const rx = p.x - cx;
          const ry = p.y - cy;
          const rz = p.z - 80;

          // Rotate
          const xRot = rx * Math.cos(sceneRotY) - rz * Math.sin(sceneRotY);
          const zRot1 = rx * Math.sin(sceneRotY) + rz * Math.cos(sceneRotY);
          const yRot = ry * Math.cos(sceneRotX) - zRot1 * Math.sin(sceneRotX);
          const zRot = ry * Math.sin(sceneRotX) + zRot1 * Math.cos(sceneRotX);

          scaleMultiplier = 250 / (250 + zRot);
          renderX = cx + xRot * scaleMultiplier;
          renderY = cy + yRot * scaleMultiplier;

          if (dimensionMode === '3d-realistic') {
            const perfectFocusTarget = (focus - 50) * 1.5;
            const deviation = Math.abs(zRot - perfectFocusTarget);
            particleBlur = Math.max(0, (deviation - 12) * 0.12);
            depthBrightness = Math.max(35, 100 - deviation * 0.28);
          }
        }

        ctx.save();
        
        // Apply focal blur & brightness shadows in ultra real mode
        if (dimensionMode === '3d-realistic') {
          if (particleBlur > 0.3) {
            ctx.filter = `blur(${particleBlur.toFixed(1)}px) brightness(${depthBrightness}%)`;
          } else {
            ctx.filter = `brightness(${depthBrightness}%)`;
          }
        }

        ctx.translate(renderX, renderY);
        ctx.rotate(p.angle);

        // Adjust size representing lens magnification factors
        const zoomScale = (Math.log10(zoom) * 0.5 + 0.5) * scaleMultiplier;
        const currentRadius = p.radius * zoomScale;

        // Setup colors based on microscopy light modes
        let fillStyle = params.primaryColor;
        let strokeStyle = params.secondaryColor;
        let alpha = 0.75;

        if (lightMode === 'fluorescence') {
          alpha = 0.9;
          fillStyle = params.primaryColor;
          ctx.shadowBlur = 15 * scaleMultiplier;
          ctx.shadowColor = params.primaryColor;
        } else if (lightMode === 'sem') {
          alpha = 0.8;
          fillStyle = '#94a3b8';
          strokeStyle = '#334155';
          ctx.shadowBlur = 5 * scaleMultiplier;
          ctx.shadowColor = 'rgba(0,0,0,0.5)';
        } else if (lightMode === 'phase-contrast') {
          alpha = 0.6;
          ctx.shadowBlur = 4 * scaleMultiplier;
          ctx.shadowColor = '#ffffff';
        }

        // Apply depth-based lighting scaling in ultra-realistic
        if (dimensionMode === '3d-realistic') {
          alpha *= (depthBrightness / 100);
        }

        ctx.globalAlpha = alpha;

        // Draw structural style matching requested scientific category
        if (params.particleType === 'cell') {
          // Organic fluid cell shape
          ctx.beginPath();
          const points = 8;
          const rOffset = Math.sin(time * 3 + p.pulseOffset) * (currentRadius * 0.05);
          for (let i = 0; i < points; i++) {
            const angle = (i / points) * Math.PI * 2;
            const r = currentRadius + rOffset + Math.sin(time * 1.5 + i * 1.2) * 1.5;
            const px = Math.cos(angle) * r;
            const py = Math.sin(angle) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fillStyle = fillStyle;
          ctx.fill();
          ctx.strokeStyle = strokeStyle;
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // Draw interior organelles
          p.organelles.forEach((org) => {
            ctx.beginPath();
            ctx.arc(org.xOff * zoomScale, org.yOff * zoomScale, org.r * zoomScale, 0, Math.PI * 2);
            ctx.fillStyle = org.color;
            ctx.fill();
          });

          // Draw flagella tails if flagellated
          if (params.hasFlagella) {
            ctx.restore(); // Exit rotated state to draw flowing tail
            ctx.save();
            
            // Re-apply focal filters to flagella
            if (dimensionMode === '3d-realistic') {
              if (particleBlur > 0.3) ctx.filter = `blur(${particleBlur.toFixed(1)}px) brightness(${depthBrightness}%)`;
              else ctx.filter = `brightness(${depthBrightness}%)`;
            }

            ctx.translate(renderX, renderY);
            
            ctx.beginPath();
            ctx.moveTo(0, 0);
            
            const tailAngle = Math.atan2(p.vy, p.vx) + Math.PI; // Tail trails velocity
            const tailLen = currentRadius * 2.5;
            
            ctx.strokeStyle = strokeStyle;
            ctx.lineWidth = 1.5;
            
            ctx.beginPath();
            ctx.moveTo(0,0);
            for(let j=0; j<tailLen; j+=3) {
              const freq = 0.15;
              const amp = 4 * (j / tailLen); // wave amp increases away from body
              const offset = Math.sin(time * 12 + j * freq + p.pulseOffset) * amp;
              const lx = Math.cos(tailAngle) * j + Math.cos(tailAngle + Math.PI/2) * offset;
              const ly = Math.sin(tailAngle) * j + Math.sin(tailAngle + Math.PI/2) * offset;
              ctx.lineTo(lx, ly);
            }
            ctx.stroke();
          }

        } else if (params.particleType === 'crystal') {
          // Absolute symmetric monoclinic geometric crystal shard
          ctx.beginPath();
          ctx.moveTo(-currentRadius, -currentRadius * 0.6);
          ctx.lineTo(0, -currentRadius * 1.1);
          ctx.lineTo(currentRadius, -currentRadius * 0.6);
          ctx.lineTo(currentRadius * 0.8, currentRadius * 0.8);
          ctx.lineTo(-currentRadius * 0.7, currentRadius * 0.9);
          ctx.closePath();

          ctx.fillStyle = fillStyle;
          ctx.fill();
          ctx.strokeStyle = strokeStyle;
          ctx.lineWidth = 1.8;
          ctx.stroke();

          // Reflective polarized facets
          ctx.beginPath();
          ctx.moveTo(0, -currentRadius * 1.1);
          ctx.lineTo(0, currentRadius * 0.8);
          ctx.moveTo(-currentRadius, -currentRadius * 0.6);
          ctx.lineTo(currentRadius, -currentRadius * 0.6);
          ctx.strokeStyle = strokeStyle;
          ctx.globalAlpha = 0.35;
          ctx.stroke();

        } else if (params.particleType === 'rod') {
          // Capsule Pill-Bacteria structure
          const px = currentRadius * 1.6;
          const py = currentRadius * 0.7;
          
          ctx.beginPath();
          ctx.roundRect(-px / 2, -py / 2, px, py, py / 2);
          ctx.fillStyle = fillStyle;
          ctx.fill();
          ctx.strokeStyle = strokeStyle;
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // Inner fission wall or septum
          ctx.beginPath();
          ctx.moveTo(0, -py / 2);
          ctx.lineTo(0, py / 2);
          ctx.strokeStyle = strokeStyle;
          ctx.globalAlpha = 0.4;
          ctx.stroke();

        } else if (params.particleType === 'spore') {
          // Clustered circular spores
          ctx.beginPath();
          ctx.arc(-currentRadius*0.3, -currentRadius*0.3, currentRadius*0.6, 0, Math.PI*2);
          ctx.arc(currentRadius*0.4, -currentRadius*0.2, currentRadius*0.5, 0, Math.PI*2);
          ctx.arc(-currentRadius*0.2, currentRadius*0.4, currentRadius*0.5, 0, Math.PI*2);
          ctx.fillStyle = fillStyle;
          ctx.fill();
          ctx.strokeStyle = strokeStyle;
          ctx.stroke();

          // Outer cell membrane spikes
          ctx.beginPath();
          ctx.arc(0, 0, currentRadius * 0.7, 0, Math.PI * 2);
          ctx.strokeStyle = strokeStyle;
          ctx.stroke();

        } else if (params.particleType === 'particle') {
          // Floating quantum or physical fluid lattice particles with trails
          ctx.beginPath();
          ctx.arc(0, 0, currentRadius * 0.7, 0, Math.PI * 2);
          ctx.fillStyle = fillStyle;
          ctx.fill();
          
          // Electron shell lines
          ctx.beginPath();
          ctx.ellipse(0, 0, currentRadius * 1.4, currentRadius * 0.5, Math.PI/4, 0, Math.PI*2);
          ctx.ellipse(0, 0, currentRadius * 1.4, currentRadius * 0.5, -Math.PI/4, 0, Math.PI*2);
          ctx.strokeStyle = strokeStyle;
          ctx.lineWidth = 1.0;
          ctx.globalAlpha = 0.4;
          ctx.stroke();

        } else {
          // Field lines or generic background plasma waves
          ctx.beginPath();
          ctx.arc(0, 0, currentRadius * 0.9, 0, Math.PI * 2);
          ctx.fillStyle = fillStyle;
          ctx.fill();
        }

        ctx.restore();
        
        // Reset custom filters
        ctx.filter = 'none';
      });

      ctx.restore(); // Restore filter settings

      // Ultra-realistic curved glass reflections
      if (dimensionMode === '3d-realistic') {
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, viewRadius, 0, Math.PI * 2);
        ctx.clip();

        // Top-left soft specular flare
        const flareGrad = ctx.createRadialGradient(cx - viewRadius * 0.4, cy - viewRadius * 0.4, 10, cx - viewRadius * 0.4, cy - viewRadius * 0.4, viewRadius * 0.65);
        flareGrad.addColorStop(0, 'rgba(255, 255, 255, 0.18)');
        flareGrad.addColorStop(0.2, 'rgba(255, 255, 255, 0.08)');
        flareGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = flareGrad;
        ctx.fillRect(cx - viewRadius, cy - viewRadius, viewRadius * 2, viewRadius * 2);

        // Curved reflection crescent rim at top-left
        const rimGrad = ctx.createLinearGradient(cx - viewRadius, cy - viewRadius, cx + viewRadius, cy + viewRadius);
        rimGrad.addColorStop(0, 'rgba(255, 255, 255, 0.12)');
        rimGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0)');
        rimGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.strokeStyle = rimGrad;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, viewRadius - 6, Math.PI * 0.8, Math.PI * 1.7);
        ctx.stroke();

        ctx.restore();
      }

      // EYEPIECE OVERLAY (Outer lens bezel and chromatic aberration)
      // Dark visual mask framing looking like real microscope glass tube!
      ctx.save();
      const grad = ctx.createRadialGradient(cx, cy, viewRadius * 0.85, cx, cy, viewRadius * 1.05);
      grad.addColorStop(0, 'rgba(0, 0, 0, 0)');
      grad.addColorStop(0.2, 'rgba(0, 0, 0, 0.15)');
      grad.addColorStop(0.85, 'rgba(0, 0, 0, 0.85)');
      grad.addColorStop(1, 'rgba(6, 10, 19, 1)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Chromatic aberration border glare
      ctx.beginPath();
      ctx.arc(cx, cy, viewRadius, 0, Math.PI*2);
      ctx.strokeStyle = 'rgba(139, 92, 246, 0.2)'; // purple chromatic rim
      ctx.lineWidth = 6;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, viewRadius - 3, 0, Math.PI*2);
      ctx.strokeStyle = 'rgba(6, 185, 129, 0.15)'; // teal chromatic rim
      ctx.lineWidth = 3;
      ctx.stroke();

      // ============== MICROSCOPE IA ANIMATED SCANNER HUD SYSTEM =============
      // 1. ROTATING DIGITAL TECH TELEMETRY RINGS (Microscope IA scan HUD)
      ctx.save();
      ctx.translate(cx, cy);
      
      // Outer slow rotating ticking compass ring
      ctx.rotate(time * 0.1); 
      ctx.strokeStyle = lightMode === 'brightfield' ? 'rgba(99, 102, 241, 0.25)' : 'rgba(99, 102, 241, 0.45)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 12, 18, 12]);
      ctx.beginPath();
      ctx.arc(0, 0, viewRadius - 15, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]); // clear dash

      // Inner opposite rotating broken scanning target circle
      ctx.rotate(-time * 0.25);
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.35)'; // active emerald scanner ring
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, viewRadius - 30, 0, Math.PI * 0.3);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, viewRadius - 30, Math.PI, Math.PI * 1.3);
      ctx.stroke();
      
      // Floating data brackets
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)'; // sky blue detail
      ctx.beginPath();
      ctx.arc(0, 0, viewRadius - 50, Math.PI * 0.4, Math.PI * 0.6);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, viewRadius - 50, Math.PI * 1.4, Math.PI * 1.6);
      ctx.stroke();

      ctx.restore();

      // 2. HORIZONTAL SWEEPING GREEN LASER (Visual AI scan analyzer)
      ctx.save();
      // Clip within a slightly smaller radius to avoid scanner line showing outside glass bezel
      ctx.beginPath();
      ctx.arc(cx, cy, viewRadius - 5, 0, Math.PI * 2);
      ctx.clip();

      const scanCycle = (time * 0.5) % 2; // cycles from 0 to 2
      // Normalize to go back and forth cleanly
      const scanProgress = scanCycle > 1 ? 2 - scanCycle : scanCycle; // 0 -> 1 -> 0
      const scanY = cy - (viewRadius - 10) + scanProgress * (viewRadius - 10) * 2;

      // Laser line
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.75)'; // Brilliant green front
      ctx.lineWidth = 2.5;
      ctx.shadowBlur = 8;
      ctx.shadowColor = '#10b981';
      ctx.moveTo(cx - viewRadius, scanY);
      ctx.lineTo(cx + viewRadius, scanY);
      ctx.stroke();
      // reset shadow
      ctx.shadowBlur = 0;

      // Sweeping light trail
      const scanGrad = ctx.createLinearGradient(0, scanY - 40, 0, scanY + 40);
      scanGrad.addColorStop(0, 'rgba(16, 185, 129, 0)');
      scanGrad.addColorStop(0.5, 'rgba(16, 185, 129, 0.12)');
      scanGrad.addColorStop(1, 'rgba(16, 185, 129, 0)');
      ctx.fillStyle = scanGrad;
      ctx.fillRect(cx - viewRadius, scanY - 40, viewRadius * 2, 80);

      ctx.restore();
      // ======================================================================

      // Measurement Reticle (Crosshairs with micrometer ticks)
      ctx.beginPath();
      ctx.strokeStyle = lightMode === 'brightfield' ? 'rgba(15, 23, 42, 0.15)' : 'rgba(255, 255, 255, 0.12)';
      ctx.lineWidth = 1;
      
      // Center miniature target circle
      ctx.arc(cx, cy, 30, 0, Math.PI * 2);
      ctx.stroke();

      // Crosshairs ticks
      ctx.beginPath();
      ctx.moveTo(cx - 100, cy); ctx.lineTo(cx - 35, cy);
      ctx.moveTo(cx + 35, cy); ctx.lineTo(cx + 100, cy);
      ctx.moveTo(cx, cy - 100); ctx.lineTo(cx, cy - 35);
      ctx.moveTo(cx, cy + 35); ctx.lineTo(cx, cy + 100);
      
      // Horizontal centimeter subdivisions
      for (let i = -80; i <= 80; i += 20) {
        if (i === 0) continue;
        ctx.moveTo(cx + i, cy - 5);
        ctx.lineTo(cx + i, cy + 5);
        ctx.moveTo(cx - 5, cy + i);
        ctx.lineTo(cx + 5, cy + i);
      }
      ctx.stroke();

      // Simple HUD stats stamp in monospaced font
      ctx.fillStyle = 'rgba(34, 197, 94, 0.8)';
      ctx.font = '9px var(--font-mono)';
      ctx.fillText(`MAG: ${zoom.toLocaleString()}X`, cx - 80, cy + 130);
      ctx.fillText(`RES: ${(0.22 / (zoom / 1000)).toFixed(4)} µm`, cx + 15, cy + 130);

      ctx.restore();

      localFrameId = requestAnimationFrame(render);
    };

    localFrameId = requestAnimationFrame(render);
    animationFrameId.current = localFrameId;

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [dimensions, params, zoom, focus, brightness, contrast, lightMode, dimensionMode]);

  return (
    <div ref={containerRef} className="relative w-full aspect-square flex items-center justify-center bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl grow-pulse">
      {/* Dynamic eyepiece grid frame */}
      <canvas
        ref={canvasRef}
        width={dimensions.width}
        height={dimensions.height}
        className="block block max-w-full pointer-events-none rounded-full"
      />

      {/* Real-time interactive overlay tags for Hotspots */}
      {hotspots.map((hs, index) => {
        const cx = dimensions.width / 2;
        const cy = dimensions.height / 2;
        const viewRadius = (dimensions.width / 2) * 0.95;

        // Convert standard percentage offsets into coordinates
        const xCoord = (hs.x / 100) * dimensions.width;
        const yCoord = (hs.y / 100) * dimensions.height;

        // Only render hotspot indicators if they fall within lens visual view bounds
        const d = Math.hypot(xCoord - cx, yCoord - cy);
        if (d > viewRadius - 20) return null;

        const isSelected = selectedHotspot?.name === hs.name;

        return (
          <button
            key={index}
            onClick={() => onHotspotClick(hs)}
            className="absolute p-0 m-0 z-20 group transition-all duration-300"
            style={{
              left: `${xCoord}px`,
              top: `${yCoord}px`,
              transform: 'translate(-50%, -50%)',
            }}
          >
            {/* Visual pulsing rings representing microscope focus points */}
            <span className={`absolute inline-flex h-6 w-6 -left-1 -top-1 rounded-full bg-violet-400 opacity-60 ${isSelected ? 'animate-ping' : 'group-hover:animate-ping'}`} />
            <span className={`relative flex items-center justify-center h-4 w-4 rounded-full border border-violet-300 text-[10px] font-mono leading-none ${isSelected ? 'bg-violet-600 text-white shadow-lg' : 'bg-slate-900/90 text-violet-300 group-hover:bg-violet-500 group-hover:text-white'}`}>
              {index + 1}
            </span>

            {/* Specimen tooltips */}
            <div className={`absolute left-1/2 -translate-x-1/2 bottom-5 pointer-events-none transition-all duration-300 opacity-0 group-hover:opacity-100 flex flex-col items-center z-30 mb-1 w-32`}>
              <div className="bg-slate-900 border border-slate-700 text-[10px] font-medium py-1 px-2 rounded shadow-xl text-center leading-tight">
                {hs.name}
              </div>
              <div className="w-1.5 h-1.5 bg-slate-900 border-r border-b border-slate-700 rotate-45 -mt-[4px]" />
            </div>
          </button>
        );
      })}

      {/* Micro scale slide calibration markings in bezel margins */}
      <div className="absolute right-3 top-3 border border-emerald-500/20 bg-slate-950/90 py-1 px-2 rounded-md font-mono text-[9px] text-emerald-400 flex items-center gap-1.5 select-none shadow-md">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
        SLIDE SECURED
      </div>
    </div>
  );
}
