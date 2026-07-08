'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function VanillaCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // Floating particles (stars/dust)
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 800;
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * 15;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.02,
      color: '#00f0ff',
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    // Second particle layer (purple)
    const particlesGeometry2 = new THREE.BufferGeometry();
    const posArray2 = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount * 3; i++) {
      posArray2[i] = (Math.random() - 0.5) * 20;
    }
    particlesGeometry2.setAttribute('position', new THREE.BufferAttribute(posArray2, 3));
    const particlesMaterial2 = new THREE.PointsMaterial({
      size: 0.015,
      color: '#b829dd',
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending,
    });
    const particlesMesh2 = new THREE.Points(particlesGeometry2, particlesMaterial2);
    scene.add(particlesMesh2);

    // Floating geometric shapes (wireframe devices)
    const shapes: THREE.Mesh[] = [];
    const shapeData = [
      { geo: new THREE.BoxGeometry(1.5, 0.08, 1), color: '#00f0ff', pos: [-2.5, 0.5, -1] },      // Laptop
      { geo: new THREE.BoxGeometry(0.4, 0.8, 0.05), color: '#b829dd', pos: [2.5, -0.3, -2] },   // Phone
      { geo: new THREE.BoxGeometry(1.8, 1.2, 0.1), color: '#ffd700', pos: [0, -1.5, 1] },         // Desktop
    ];

    shapeData.forEach((data, i) => {
      const material = new THREE.MeshBasicMaterial({ 
        color: data.color, 
        wireframe: true,
        transparent: true,
        opacity: 0.25
      });
      const mesh = new THREE.Mesh(data.geo, material);
      mesh.position.set(data.pos[0], data.pos[1], data.pos[2]);
      scene.add(mesh);
      shapes.push(mesh);
    });

    // Glowing orbs (lights)
    const orbs: THREE.Mesh[] = [];
    const orbColors = ['#00f0ff', '#b829dd', '#ffd700'];
    const orbPositions = [[-3, 2, -3], [3, 1, -4], [0, 3, -5]];

    orbPositions.forEach((pos, i) => {
      const geometry = new THREE.SphereGeometry(0.15, 32, 32);
      const material = new THREE.MeshBasicMaterial({ 
        color: orbColors[i],
        transparent: true,
        opacity: 0.8
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(pos[0], pos[1], pos[2]);
      scene.add(mesh);
      orbs.push(mesh);
    });

    // Connecting lines between orbs
    const lineMaterial = new THREE.LineBasicMaterial({ 
      color: '#00f0ff', 
      transparent: true, 
      opacity: 0.15 
    });
    const lineGeometry = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-3, 2, -3),
      new THREE.Vector3(3, 1, -4),
      new THREE.Vector3(0, 3, -5),
      new THREE.Vector3(-3, 2, -3)
    ]);
    const lineMesh = new THREE.Line(lineGeometry, lineMaterial);
    scene.add(lineMesh);

    camera.position.z = 5;

    // Mouse interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Scroll interaction
    let scrollY = 0;
    const handleScroll = () => {
      scrollY = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll);

    // Animation
    let animationId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse follow
      targetX += (mouseX * 0.5 - targetX) * 0.05;
      targetY += (mouseY * 0.5 - targetY) * 0.05;
      
      camera.position.x = targetX;
      camera.position.y = targetY + scrollY * 0.002;
      camera.lookAt(0, 0, 0);

      // Rotate particles
      particlesMesh.rotation.y = elapsedTime * 0.05;
      particlesMesh.rotation.x = elapsedTime * 0.02;
      particlesMesh2.rotation.y = -elapsedTime * 0.03;
      particlesMesh2.rotation.x = -elapsedTime * 0.01;

      // Float shapes
      shapes.forEach((shape, i) => {
        shape.rotation.x = elapsedTime * 0.3 * (i + 1) * 0.3;
        shape.rotation.y = elapsedTime * 0.2 * (i + 1) * 0.3;
        shape.position.y += Math.sin(elapsedTime * 0.5 + i * 2) * 0.002;
      });

      // Pulse orbs
      orbs.forEach((orb, i) => {
        const scale = 1 + Math.sin(elapsedTime * 2 + i) * 0.3;
        orb.scale.set(scale, scale, scale);
        orb.position.y += Math.sin(elapsedTime * 0.8 + i * 1.5) * 0.003;
      });

      // Pulse line opacity
      lineMaterial.opacity = 0.1 + Math.sin(elapsedTime) * 0.05;

      renderer.render(scene, camera);
    };
    animate();

    // Resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      particlesGeometry.dispose();
      particlesMaterial.dispose();
      particlesGeometry2.dispose();
      particlesMaterial2.dispose();
      shapeData.forEach(d => d.geo.dispose());
      lineGeometry.dispose();
      lineMaterial.dispose();
      if (containerRef.current && renderer.domElement.parentNode === containerRef.current) {
        containerRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="fixed inset-0 z-0" style={{ pointerEvents: 'none' }} />;
}