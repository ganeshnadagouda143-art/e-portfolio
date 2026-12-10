import {
  AmbientLight,
  BufferGeometry,
  EdgesGeometry,
  Float32BufferAttribute,
  Group,
  IcosahedronGeometry,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  PointLight,
  Points,
  PointsMaterial,
  Scene,
  TorusGeometry,
  WebGLRenderer,
} from 'three';

/**
 * Initializes the lightweight 3D centerpiece inside `.scene-shell`
 * with automatic fallback for reduced motion or unavailable WebGL.
 */
export function initHeroScene(shellElement) {
  if (!shellElement) return () => {};

  const canvas = shellElement.querySelector('[data-scene-canvas]');
  const caption = shellElement.querySelector('[data-scene-caption]');
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  const activateFallback = (reasonText) => {
    shellElement.classList.add('is-fallback');
    if (caption) {
      caption.textContent = reasonText;
    }
  };

  if (reducedMotionQuery.matches) {
    activateFallback('Static geometric emblem (reduced motion enabled)');
    return () => {};
  }

  if (!canvas || !hasWebGLSupport(canvas)) {
    activateFallback('Static geometric emblem');
    return () => {};
  }

  let renderer;
  try {
    renderer = new WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'low-power',
    });
  } catch {
    activateFallback('Static geometric emblem');
    return () => {};
  }

  shellElement.classList.remove('is-fallback');
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));

  const scene = new Scene();
  const camera = new PerspectiveCamera(42, 1, 0.1, 50);
  camera.position.set(0, 0, 5.4);

  // Lighting for subtle depth on the inner core
  const ambientLight = new AmbientLight(0xcbd5e1, 0.75);
  const cyanLight = new PointLight(0x22d3ee, 18, 16);
  cyanLight.position.set(3.2, 2.6, 3.5);
  const indigoLight = new PointLight(0x818cf8, 16, 16);
  indigoLight.position.set(-3.2, -2.4, 2.5);
  scene.add(ambientLight, cyanLight, indigoLight);

  // Centerpiece group
  const centerpiece = new Group();
  scene.add(centerpiece);

  // 1. Outer crisp wireframe icosahedron
  const outerGeo = new IcosahedronGeometry(1.48, 0);
  const outerEdges = new EdgesGeometry(outerGeo);
  const outerMat = new LineBasicMaterial({
    color: 0x67e8f9,
    transparent: true,
    opacity: 0.78,
  });
  const outerWireframe = new LineSegments(outerEdges, outerMat);
  centerpiece.add(outerWireframe);

  // 2. Inner glowing faceted core
  const coreGeo = new IcosahedronGeometry(0.76, 0);
  const coreMat = new MeshStandardMaterial({
    color: 0x312e81,
    emissive: 0x4f46e5,
    emissiveIntensity: 0.65,
    roughness: 0.28,
    metalness: 0.55,
    flatShading: true,
  });
  const innerCore = new Mesh(coreGeo, coreMat);
  centerpiece.add(innerCore);

  // 3. Subtle orbital ring
  const ringGeo = new TorusGeometry(1.98, 0.011, 8, 72);
  const ringMat = new MeshStandardMaterial({
    color: 0x818cf8,
    emissive: 0x6366f1,
    emissiveIntensity: 0.45,
    transparent: true,
    opacity: 0.55,
  });
  const orbitalRing = new Mesh(ringGeo, ringMat);
  orbitalRing.rotation.x = Math.PI * 0.36;
  orbitalRing.rotation.y = Math.PI * 0.14;
  centerpiece.add(orbitalRing);

  // 4. Lightweight ambient particle field
  const particleCount = 44;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i += 1) {
    const angle = (i / particleCount) * Math.PI * 2;
    const radius = 2.15 + ((i * 37) % 10) * 0.12;
    const ySpread = (((i * 53) % 19) - 9) * 0.18;
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = ySpread;
    positions[i * 3 + 2] = Math.sin(angle) * radius * 0.65 - 0.6;
  }
  const particleGeo = new BufferGeometry();
  particleGeo.setAttribute('position', new Float32BufferAttribute(positions, 3));
  const particleMat = new PointsMaterial({
    color: 0x94a3b8,
    size: 0.045,
    transparent: true,
    opacity: 0.55,
  });
  const particles = new Points(particleGeo, particleMat);
  scene.add(particles);

  // Resize handling
  const updateSize = () => {
    const width = shellElement.clientWidth || 320;
    const height = shellElement.clientHeight || 320;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  };
  updateSize();

  const resizeObserver =
    typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateSize) : null;
  resizeObserver?.observe(shellElement);

  // Gentle pointer parallax
  const pointer = { targetX: 0, targetY: 0, currentX: 0, currentY: 0 };
  const onPointerMove = (event) => {
    const xNorm = (event.clientX / window.innerWidth) * 2 - 1;
    const yNorm = (event.clientY / window.innerHeight) * 2 - 1;
    pointer.targetX = xNorm * 0.38;
    pointer.targetY = yNorm * 0.28;
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  // Pause rendering when off-screen or tab hidden
  let isInView = true;
  let rafId = 0;
  let elapsed = 0;
  let lastTimestamp = 0;

  const visibilityObserver =
    typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(
          (entries) => {
            isInView = entries[0]?.isIntersecting ?? true;
            if (isInView && !document.hidden && !rafId) {
              lastTimestamp = performance.now();
              rafId = requestAnimationFrame(renderFrame);
            }
          },
          { threshold: 0.05 }
        )
      : null;
  visibilityObserver?.observe(shellElement);

  const renderFrame = (timestamp) => {
    if (!isInView || document.hidden || reducedMotionQuery.matches) {
      rafId = 0;
      return;
    }

    const delta = lastTimestamp ? Math.min((timestamp - lastTimestamp) / 1000, 0.05) : 0.016;
    lastTimestamp = timestamp;
    elapsed += delta;

    pointer.currentX += (pointer.targetX - pointer.currentX) * 0.06;
    pointer.currentY += (pointer.targetY - pointer.currentY) * 0.06;

    centerpiece.rotation.y = elapsed * 0.26 + pointer.currentX;
    centerpiece.rotation.x = Math.sin(elapsed * 0.45) * 0.12 + pointer.currentY;
    centerpiece.position.y = Math.sin(elapsed * 1.15) * 0.1;

    innerCore.rotation.y = -elapsed * 0.42;
    innerCore.rotation.z = elapsed * 0.2;
    orbitalRing.rotation.z = elapsed * 0.18;
    particles.rotation.y = -elapsed * 0.08 + pointer.currentX * 0.25;

    renderer.render(scene, camera);
    rafId = requestAnimationFrame(renderFrame);
  };

  const onVisibilityChange = () => {
    if (!document.hidden && isInView && !rafId && !reducedMotionQuery.matches) {
      lastTimestamp = performance.now();
      rafId = requestAnimationFrame(renderFrame);
    }
  };
  document.addEventListener('visibilitychange', onVisibilityChange);

  const onReducedMotionChange = (event) => {
    if (event.matches) {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      activateFallback('Static geometric emblem (reduced motion enabled)');
    }
  };
  reducedMotionQuery.addEventListener?.('change', onReducedMotionChange);

  lastTimestamp = performance.now();
  rafId = requestAnimationFrame(renderFrame);

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    resizeObserver?.disconnect();
    visibilityObserver?.disconnect();
    window.removeEventListener('pointermove', onPointerMove);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    reducedMotionQuery.removeEventListener?.('change', onReducedMotionChange);

    outerGeo.dispose();
    outerEdges.dispose();
    outerMat.dispose();
    coreGeo.dispose();
    coreMat.dispose();
    ringGeo.dispose();
    ringMat.dispose();
    particleGeo.dispose();
    particleMat.dispose();
    renderer.dispose();
  };
}

function hasWebGLSupport(canvas) {
  try {
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}
