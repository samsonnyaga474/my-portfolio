import { useEffect, useRef, useState } from 'react';

const THREE_MODULE_URL =
  'https://unpkg.com/three@0.187.0/build/three.module.js';
const BADGE_HOME = { x: 0, y: -0.25, z: 0.2 };
const BADGE_SIZE = { width: 1.6, height: 2.25 };
const MAX_BADGE_TILT = 0.24;
const BADGE_SPRING_STIFFNESS = 0.012;
const BADGE_SPRING_DAMPING = 0.88;

function drawBadgeTexture(THREE, isBack, portrait) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = isBack ? 672 : 736;

  const context = canvas.getContext('2d');
  if (context === null) {
    throw new Error('Canvas 2D context is unavailable.');
  }

  context.fillStyle = isBack ? '#121615' : '#F1EEE5';
  context.fillRect(0, 0, canvas.width, canvas.height);

  if (isBack) {
    context.fillStyle = '#E3FF00';
    context.fillRect(0, 0, canvas.width, 12);
    context.strokeStyle = 'rgba(255,255,255,.2)';
    context.lineWidth = 3;
    context.beginPath();
    context.arc(256, 270, 118, 0, Math.PI * 2);
    context.stroke();
    context.fillStyle = '#FFFFFF';
    context.textAlign = 'center';
    context.font = '700 24px system-ui, sans-serif';
    context.fillText('INFORMATION SCIENCE', 256, 454);
    context.fillStyle = '#B8C2BD';
    context.font = '500 20px system-ui, sans-serif';
    context.fillText('NAIROBI · KENYA', 256, 492);
    context.fillStyle = '#E3FF00';
    context.font = '600 16px system-ui, sans-serif';
    context.fillText('LEARNING BY BUILDING', 256, 588);
  } else {
    const scale = Math.max(
      canvas.width / portrait.naturalWidth,
      canvas.height / portrait.naturalHeight
    );
    const drawWidth = portrait.naturalWidth * scale;
    const drawHeight = portrait.naturalHeight * scale;
    context.drawImage(
      portrait,
      (canvas.width - drawWidth) / 2,
      (canvas.height - drawHeight) / 2,
      drawWidth,
      drawHeight
    );

    const nameGradient = context.createLinearGradient(
      0,
      canvas.height * 0.65,
      0,
      canvas.height
    );
    nameGradient.addColorStop(0, 'rgba(12,11,11,0)');
    nameGradient.addColorStop(1, 'rgba(12,11,11,.86)');
    context.fillStyle = nameGradient;
    context.fillRect(0, canvas.height * 0.65, canvas.width, canvas.height * 0.35);

    context.fillStyle = '#FFFFFF';
    context.textAlign = 'center';
    context.font = '700 32px system-ui, sans-serif';
    context.fillText('Samson Nyaga', canvas.width / 2, canvas.height - 38);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function drawStrapTexture(THREE) {
  const canvas = document.createElement('canvas');
  canvas.width = 96;
  canvas.height = 512;

  const context = canvas.getContext('2d');
  if (context === null) {
    throw new Error('Canvas 2D context is unavailable.');
  }

  context.fillStyle = '#151918';
  context.fillRect(0, 0, canvas.width, canvas.height);

  for (let x = 0; x < canvas.width; x += 8) {
    context.fillStyle = x % 16 === 0 ? '#242A28' : '#1A201E';
    context.fillRect(x, 0, 4, canvas.height);
  }

  for (let y = 0; y < canvas.height; y += 8) {
    context.fillStyle = y % 16 === 0
      ? 'rgba(255,255,255,.12)'
      : 'rgba(0,0,0,.2)';
    context.fillRect(0, y, canvas.width, 2);
  }

  context.fillStyle = '#18B6AA';
  context.fillRect(8, 0, 5, canvas.height);
  context.fillStyle = '#E3FF00';
  context.fillRect(83, 0, 3, canvas.height);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 4;
  return texture;
}

function makeBadgeShape(THREE) {
  const { width, height } = BADGE_SIZE;
  const radius = 0.12;
  const shape = new THREE.Shape();

  shape.moveTo(-width / 2 + radius, -height / 2);
  shape.lineTo(width / 2 - radius, -height / 2);
  shape.quadraticCurveTo(width / 2, -height / 2, width / 2, -height / 2 + radius);
  shape.lineTo(width / 2, height / 2 - radius);
  shape.quadraticCurveTo(width / 2, height / 2, width / 2 - radius, height / 2);
  shape.lineTo(-width / 2 + radius, height / 2);
  shape.quadraticCurveTo(-width / 2, height / 2, -width / 2, height / 2 - radius);
  shape.lineTo(-width / 2, -height / 2 + radius);
  shape.quadraticCurveTo(-width / 2, -height / 2, -width / 2 + radius, -height / 2);

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.075,
    bevelEnabled: true,
    bevelSegments: 3,
    bevelSize: 0.024,
    bevelThickness: 0.024,
    curveSegments: 8,
  });
  geometry.translate(0, 0, -0.0375);
  return geometry;
}

function makeRibbonGeometry(THREE, segmentCount) {
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array((segmentCount + 1) * 2 * 3);
  const uvs = new Float32Array((segmentCount + 1) * 2 * 2);
  const indices = [];

  for (let index = 0; index <= segmentCount; index += 1) {
    const offset = index * 4;
    const v = index / segmentCount;
    uvs[offset] = 0;
    uvs[offset + 1] = v;
    uvs[offset + 2] = 1;
    uvs[offset + 3] = v;

    if (index < segmentCount) {
      const vertex = index * 2;
      indices.push(vertex, vertex + 2, vertex + 1);
      indices.push(vertex + 1, vertex + 2, vertex + 3);
    }
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  return geometry;
}

function updateRibbonGeometry(THREE, geometry, rope, width) {
  const positions = geometry.attributes.position;

  for (let index = 0; index < rope.nodes.length; index += 1) {
    const previous = rope.nodes[Math.max(0, index - 1)].position;
    const next = rope.nodes[Math.min(rope.nodes.length - 1, index + 1)].position;
    const tangent = next.clone().sub(previous).normalize();
    const normal = new THREE.Vector3(-tangent.y, tangent.x, 0);
    const center = rope.nodes[index].position;
    const offset = index * 2;

    positions.setXYZ(
      offset,
      center.x + normal.x * width / 2,
      center.y + normal.y * width / 2,
      center.z
    );
    positions.setXYZ(
      offset + 1,
      center.x - normal.x * width / 2,
      center.y - normal.y * width / 2,
      center.z
    );
  }

  positions.needsUpdate = true;
  geometry.computeVertexNormals();
}

function makeRope(THREE, side, badgeGroup, segmentCount) {
  badgeGroup.updateMatrixWorld(true);
  const anchor = new THREE.Vector3(side * 0.27, 1.5, 0.08);
  const attachment = badgeGroup.localToWorld(
    new THREE.Vector3(side * 0.2, 1.18, 0.08)
  );
  const restLength = anchor.distanceTo(attachment) / segmentCount + 0.018;
  const nodes = [];

  for (let index = 0; index <= segmentCount; index += 1) {
    const position = anchor.clone().lerp(attachment, index / segmentCount);
    position.y -= Math.sin((index / segmentCount) * Math.PI) * 0.06;
    nodes.push({ position, previous: position.clone() });
  }

  return { anchor, nodes, restLength, side };
}

function simulateRope(rope, endpoint, frameScale) {
  const lastIndex = rope.nodes.length - 1;
  const end = rope.nodes[lastIndex];

  rope.nodes[0].position.copy(rope.anchor);
  end.position.copy(endpoint);

  for (let index = 1; index < lastIndex; index += 1) {
    const node = rope.nodes[index];
    const velocity = node.position.clone().sub(node.previous).multiplyScalar(0.985);
    node.previous.copy(node.position);
    node.position.add(velocity);
    node.position.y -= 0.0012 * frameScale * frameScale;
  }

  for (let iteration = 0; iteration < 6; iteration += 1) {
    rope.nodes[0].position.copy(rope.anchor);
    end.position.copy(endpoint);

    for (let index = 0; index < lastIndex; index += 1) {
      const first = rope.nodes[index].position;
      const second = rope.nodes[index + 1].position;
      const difference = second.clone().sub(first);
      const distance = difference.length();
      if (distance === 0) {
        continue;
      }

      const correction = difference.multiplyScalar(
        (distance - rope.restLength) / distance
      );

      if (index === 0) {
        second.sub(correction);
      } else if (index + 1 === lastIndex) {
        first.add(correction);
      } else {
        first.addScaledVector(correction, 0.5);
        second.addScaledVector(correction, -0.5);
      }
    }
  }
}

function Lanyard({ className = '' }) {
  const canvasRef = useRef(null);
  const wrapperRef = useRef(null);
  const flipBadgeRef = useRef(null);
  const [isReady, setIsReady] = useState(false);
  const [fallbackReason, setFallbackReason] = useState('');
  const [fallbackFlipped, setFallbackFlipped] = useState(false);
  const [fallbackTilt, setFallbackTilt] = useState({ x: 0, y: 0 });

  function handleBadgeKeyDown(event) {
    if (event.key !== 'Enter' && event.key !== ' ') {
      return;
    }

    event.preventDefault();
    if (flipBadgeRef.current) {
      flipBadgeRef.current();
    } else {
      setFallbackFlipped((flipped) => !flipped);
    }
  }

  useEffect(function createLanyardScene() {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (canvas === null || wrapper === null) {
      return undefined;
    }

    let disposed = false;
    let resourcesDisposed = false;
    let renderer = null;
    let scene = null;
    let resizeObserver = null;
    let intersectionObserver = null;
    let disposeMotionPreference = null;
    let animationFrame = 0;
    let isVisible = true;
    let targetFlip = 0;
    let flipVelocity = 0;
    let lastFrameTime = 0;
    let reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let badgeGroup = null;
    let badgeBody = null;
    let badgeVelocity = null;
    let raycaster = null;
    let dragPlane = null;
    let dragPoint = null;
    let dragOffset = null;
    let leftRope = null;
    let rightRope = null;
    let strapMaterial = null;
    const portraitPromise = new Promise((resolve, reject) => {
      const portrait = new Image();
      portrait.onload = () => resolve(portrait);
      portrait.onerror = () => reject(new Error('The supplied portrait could not be loaded.'));
      portrait.src = '/portrait.jpg';
    });
    let pointer = {
      active: false,
      id: null,
      startX: 0,
      startY: 0,
      lastX: 0,
      lastWorld: null,
      moved: false,
      startedAt: 0,
      tilt: 0,
    };

    function flipBadge() {
      targetFlip = targetFlip < Math.PI / 2 ? Math.PI : 0;
      if (reducedMotion && badgeGroup !== null) {
        badgeGroup.rotation.y = targetFlip;
        flipVelocity = 0;
      }
    }

    function constrainBadgePosition(position) {
      const viewHeight =
        2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const tiltCosine = Math.cos(MAX_BADGE_TILT);
      const tiltSine = Math.sin(MAX_BADGE_TILT);
      const projectedHalfWidth =
        (BADGE_SIZE.width / 2) * tiltCosine +
        (BADGE_SIZE.height / 2) * tiltSine;
      const projectedHalfHeight =
        (BADGE_SIZE.height / 2) * tiltCosine +
        (BADGE_SIZE.width / 2) * tiltSine;
      const horizontalLimit = Math.max(
        0,
        (viewHeight * camera.aspect) / 2 - projectedHalfWidth - 0.05
      );
      const verticalLimit = Math.max(
        0,
        viewHeight / 2 - projectedHalfHeight - 0.05
      );

      position.x = THREE.MathUtils.clamp(
        position.x,
        -horizontalLimit,
        horizontalLimit
      );
      position.y = THREE.MathUtils.clamp(
        position.y,
        -verticalLimit,
        verticalLimit
      );
    }

    function stopAnimation() {
      if (animationFrame !== 0) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      }
    }

    function startAnimation() {
      if (
        animationFrame === 0 &&
        isVisible &&
        document.visibilityState !== 'hidden' &&
        !disposed
      ) {
        animationFrame = window.requestAnimationFrame(renderFrame);
      }
    }

    function disposeResources() {
      if (resourcesDisposed) {
        return;
      }

      resourcesDisposed = true;
      stopAnimation();
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerCancel);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      disposeMotionPreference?.();
      flipBadgeRef.current = null;

      if (scene !== null) {
        scene.traverse((object) => {
          if (object.geometry) {
            object.geometry.dispose();
          }
          if (object.material) {
            const materials = Array.isArray(object.material)
              ? object.material
              : [object.material];
            materials.forEach((material) => {
              material.map?.dispose();
              material.dispose();
            });
          }
        });
      }

      renderer?.dispose();
      renderer = null;
    }

    function renderFrame(now) {
      animationFrame = 0;
      if (
        disposed ||
        renderer === null ||
        !isVisible ||
        document.visibilityState === 'hidden'
      ) {
        return;
      }

      const delta = lastFrameTime === 0 ? 1 / 60 : Math.min((now - lastFrameTime) / 1000, 1 / 30);
      const frameScale = delta * 60;
      lastFrameTime = now;

      const idleSway = reducedMotion ? 0 : Math.sin(now * 0.00115) * 0.025;
      if (!pointer.active) {
        const springX = idleSway - badgeGroup.position.x;
        const springY = BADGE_HOME.y - badgeGroup.position.y;
        badgeVelocity.x += springX * BADGE_SPRING_STIFFNESS * frameScale;
        badgeVelocity.y += springY * BADGE_SPRING_STIFFNESS * frameScale;
        badgeVelocity.multiplyScalar(
          Math.pow(BADGE_SPRING_DAMPING, frameScale)
        );
        const nextX = badgeGroup.position.x + badgeVelocity.x;
        const nextY = badgeGroup.position.y + badgeVelocity.y;
        badgeGroup.position.add(badgeVelocity);
        constrainBadgePosition(badgeGroup.position);
        if (badgeGroup.position.x !== nextX) {
          badgeVelocity.x *= -0.2;
        }
        if (badgeGroup.position.y !== nextY) {
          badgeVelocity.y *= -0.2;
        }
      }

      const flipDelta = targetFlip - badgeGroup.rotation.y;
      flipVelocity += flipDelta * 0.12 * frameScale;
      flipVelocity *= Math.pow(0.72, frameScale);
      badgeGroup.rotation.y += flipVelocity;
      badgeGroup.rotation.z +=
        ((pointer.active ? pointer.tilt : 0) - badgeGroup.rotation.z) *
        Math.min(0.12 * frameScale, 1);
      badgeGroup.rotation.x +=
        (0 - badgeGroup.rotation.x) * Math.min(0.1 * frameScale, 1);

      badgeGroup.updateMatrixWorld(true);
      const leftEnd = badgeGroup.localToWorld(
        new THREE.Vector3(-0.2, 1.18, 0.08)
      );
      const rightEnd = badgeGroup.localToWorld(
        new THREE.Vector3(0.2, 1.18, 0.08)
      );
      leftRope.restLength =
        leftRope.anchor.distanceTo(leftEnd) / (leftRope.nodes.length - 1) + 0.018;
      rightRope.restLength =
        rightRope.anchor.distanceTo(rightEnd) / (rightRope.nodes.length - 1) + 0.018;
      simulateRope(leftRope, leftEnd, frameScale);
      simulateRope(rightRope, rightEnd, frameScale);
      updateRibbonGeometry(THREE, leftRope.geometry, leftRope, 0.19);
      updateRibbonGeometry(THREE, rightRope.geometry, rightRope, 0.19);

      renderer.render(scene, camera);
      startAnimation();
    }

    function onVisibilityChange() {
      if (document.visibilityState === 'hidden') {
        stopAnimation();
      } else {
        startAnimation();
      }
    }

    function onPointerDown(event) {
      if (event.button !== 0 || !event.isPrimary || renderer === null) {
        return;
      }

      const rect = canvas.getBoundingClientRect();
      const pointerPosition = new THREE.Vector2(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -((event.clientY - rect.top) / rect.height) * 2 + 1
      );
      raycaster.setFromCamera(pointerPosition, camera);

      if (raycaster.intersectObject(badgeBody, false).length === 0) {
        return;
      }

      event.preventDefault();
      dragPlane.constant = -badgeGroup.position.z;
      if (!raycaster.ray.intersectPlane(dragPlane, dragPoint)) {
        return;
      }

      canvas.setPointerCapture(event.pointerId);
      dragOffset.copy(badgeGroup.position).sub(dragPoint);
      pointer = {
        active: true,
        id: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        lastX: event.clientX,
        lastWorld: badgeGroup.position.clone(),
        moved: false,
        startedAt: performance.now(),
        tilt: 0,
      };
      badgeVelocity.set(0, 0, 0);
      startAnimation();
    }

    function onPointerMove(event) {
      if (!pointer.active || pointer.id !== event.pointerId) {
        return;
      }

      event.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const pointerPosition = new THREE.Vector2(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -((event.clientY - rect.top) / rect.height) * 2 + 1
      );
      raycaster.setFromCamera(pointerPosition, camera);

      if (raycaster.ray.intersectPlane(dragPlane, dragPoint)) {
        const nextPosition = dragPoint.clone().add(dragOffset);
        constrainBadgePosition(nextPosition);
        badgeVelocity.copy(nextPosition).sub(pointer.lastWorld).multiplyScalar(0.82);
        badgeGroup.position.copy(nextPosition);
        pointer.lastWorld.copy(nextPosition);
      }

      if (
        Math.abs(event.clientX - pointer.startX) > 5 ||
        Math.abs(event.clientY - pointer.startY) > 5
      ) {
        pointer.moved = true;
      }

      pointer.tilt = THREE.MathUtils.clamp(
        (event.clientX - pointer.lastX) * 0.025,
        -MAX_BADGE_TILT,
        MAX_BADGE_TILT
      );
      pointer.lastX = event.clientX;
      startAnimation();
    }

    function finishPointer(event, allowFlip) {
      if (!pointer.active || pointer.id !== event.pointerId) {
        return;
      }

      const wasClick =
        allowFlip &&
        !pointer.moved &&
        performance.now() - pointer.startedAt < 360;
      pointer.active = false;
      pointer.id = null;
      pointer.tilt = 0;

      if (canvas.hasPointerCapture(event.pointerId)) {
        canvas.releasePointerCapture(event.pointerId);
      }
      if (wasClick) {
        flipBadge();
      }
      startAnimation();
    }

    function onPointerUp(event) {
      finishPointer(event, true);
    }

    function onPointerCancel(event) {
      finishPointer(event, false);
    }

    function onResize() {
      if (renderer === null) {
        return;
      }

      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) {
        return;
      }

      renderer.setSize(rect.width, rect.height, false);
      camera.aspect = rect.width / rect.height;
      const fieldOfView = THREE.MathUtils.degToRad(camera.fov);
      camera.position.z = Math.max(
        7.5,
        2.6 / (2 * Math.tan(fieldOfView / 2) * camera.aspect)
      );
      camera.updateProjectionMatrix();
      startAnimation();
    }

    let THREE;
    let camera;

    Promise.all([
      import(/* @vite-ignore */ THREE_MODULE_URL),
      portraitPromise,
    ])
      .then(([threeModule, portrait]) => {
        if (disposed) {
          return;
        }

        THREE = threeModule;
        try {
          renderer = new THREE.WebGLRenderer({
            canvas,
            alpha: true,
            antialias: window.innerWidth > 700,
            powerPreference: 'low-power',
          });
        } catch {
          setFallbackReason(
            'WebGL is unavailable in this browser; the badge is shown in a lightweight fallback.'
          );
          return;
        }

        const isSmallScreen = window.matchMedia('(max-width: 700px)').matches;
        renderer.setPixelRatio(
          Math.min(window.devicePixelRatio || 1, isSmallScreen ? 1 : 1.5)
        );
        renderer.setClearColor(0x000000, 0);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.05;

        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(24, 1, 0.1, 40);
        camera.position.set(0, 0, 7.5);
        camera.lookAt(0, 0, 0);
        scene.add(new THREE.AmbientLight(0xffffff, 1.45));

        const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
        keyLight.position.set(-3.2, 4.5, 6);
        scene.add(keyLight);

        const edgeLight = new THREE.DirectionalLight(0x7ce4d9, 1.1);
        edgeLight.position.set(3.5, 0, 2.5);
        scene.add(edgeLight);

        badgeGroup = new THREE.Group();
        badgeGroup.position.set(BADGE_HOME.x, BADGE_HOME.y, BADGE_HOME.z);
        scene.add(badgeGroup);

        const edgeMaterial = new THREE.MeshStandardMaterial({
          color: 0xcac5b9,
          metalness: 0.28,
          roughness: 0.5,
        });
        const frontMaterial = new THREE.MeshStandardMaterial({
          map: drawBadgeTexture(THREE, false, portrait),
          roughness: 0.78,
        });
        const backMaterial = new THREE.MeshStandardMaterial({
          map: drawBadgeTexture(THREE, true, portrait),
          roughness: 0.78,
        });

        badgeBody = new THREE.Mesh(makeBadgeShape(THREE), [
          edgeMaterial,
          edgeMaterial,
        ]);
        badgeBody.name = 'interactive-id-badge';
        const faceGeometry = new THREE.PlaneGeometry(
          BADGE_SIZE.width - 0.12,
          BADGE_SIZE.height - 0.12
        );
        const frontFace = new THREE.Mesh(faceGeometry, frontMaterial);
        frontFace.position.set(0, -0.015, 0.064);
        const backFace = new THREE.Mesh(faceGeometry, backMaterial);
        backFace.position.set(0, -0.015, -0.064);
        backFace.rotation.y = Math.PI;
        badgeGroup.add(badgeBody, frontFace, backFace);

        const metalMaterial = new THREE.MeshStandardMaterial({
          color: 0xbfc4bd,
          metalness: 0.78,
          roughness: 0.28,
        });
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(0.14, 0.022, 10, 28),
          metalMaterial
        );
        ring.position.set(0, 1.2, 0.025);
        badgeGroup.add(ring);

        const clipGeometry = new THREE.CylinderGeometry(0.034, 0.034, 0.13, 12);
        [-1, 1].forEach((side) => {
          const clip = new THREE.Mesh(clipGeometry, metalMaterial);
          clip.position.set(side * 0.2, 1.1, 0.04);
          clip.rotation.z = side * -0.14;
          badgeGroup.add(clip);
        });

        strapMaterial = new THREE.MeshStandardMaterial({
          map: drawStrapTexture(THREE),
          color: 0xffffff,
          roughness: 0.88,
          metalness: 0,
          side: THREE.DoubleSide,
        });

        const segmentCount = 18;
        const leftGeometry = makeRibbonGeometry(THREE, segmentCount);
        const rightGeometry = makeRibbonGeometry(THREE, segmentCount);
        leftRope = makeRope(THREE, -1, badgeGroup, segmentCount);
        rightRope = makeRope(THREE, 1, badgeGroup, segmentCount);
        leftRope.geometry = leftGeometry;
        rightRope.geometry = rightGeometry;

        const leftRibbon = new THREE.Mesh(leftGeometry, strapMaterial);
        const rightRibbon = new THREE.Mesh(rightGeometry, strapMaterial);
        leftRibbon.frustumCulled = false;
        rightRibbon.frustumCulled = false;
        scene.add(leftRibbon, rightRibbon);

        badgeVelocity = new THREE.Vector3();
        raycaster = new THREE.Raycaster();
        dragPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -BADGE_HOME.z);
        dragPoint = new THREE.Vector3();
        dragOffset = new THREE.Vector3();

        canvas.addEventListener('pointerdown', onPointerDown);
        canvas.addEventListener('pointermove', onPointerMove);
        canvas.addEventListener('pointerup', onPointerUp);
        canvas.addEventListener('pointercancel', onPointerCancel);
        window.addEventListener('resize', onResize);
        document.addEventListener('visibilitychange', onVisibilityChange);

        if (typeof ResizeObserver !== 'undefined') {
          resizeObserver = new ResizeObserver(onResize);
          resizeObserver.observe(wrapper);
        }

        if (typeof IntersectionObserver !== 'undefined') {
          intersectionObserver = new IntersectionObserver(([entry]) => {
            isVisible = entry.isIntersecting;
            if (isVisible) {
              startAnimation();
            } else {
              stopAnimation();
            }
          });
          intersectionObserver.observe(wrapper);
        }

        const motionPreference = window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        );
        const onMotionPreferenceChange = (event) => {
          reducedMotion = event.matches;
          if (reducedMotion && badgeGroup !== null) {
            badgeGroup.rotation.y = targetFlip;
            flipVelocity = 0;
          }
        };
        motionPreference.addEventListener('change', onMotionPreferenceChange);
        disposeMotionPreference = () => {
          motionPreference.removeEventListener('change', onMotionPreferenceChange);
        };
        flipBadgeRef.current = flipBadge;
        onResize();
        setIsReady(true);
        startAnimation();
      })
      .catch((error) => {
        if (!disposed) {
          disposeResources();
          setFallbackReason(
            error instanceof Error && error.message.includes('portrait')
              ? 'The supplied portrait could not be loaded; the badge is shown in a lightweight fallback.'
              : 'Interactive 3D could not be initialized; the badge is shown in a lightweight fallback.'
          );
        }
      });

    return () => {
      disposed = true;
      disposeResources();
    };
  }, []);

  function handleFallbackPointerMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setFallbackTilt({
      x: Math.max(-7, Math.min(7, -y * 14)),
      y: Math.max(-9, Math.min(9, x * 18)),
    });
  }

  return (
    <div
      ref={wrapperRef}
      className={`lanyard-wrapper${isReady ? ' is-ready' : ''} ${className}`}
      role="group"
      aria-label="Interactive portrait badge. Drag to stretch and swing its lanyard. Use Enter or Space to turn it over."
      tabIndex={0}
      onKeyDown={handleBadgeKeyDown}
    >
      <canvas
        ref={canvasRef}
        className="lanyard-canvas"
        aria-hidden="true"
      />
      {!isReady && (
        <div
          className="lanyard-fallback"
          aria-hidden="true"
          onPointerMove={handleFallbackPointerMove}
          onPointerLeave={() => setFallbackTilt({ x: 0, y: 0 })}
          onClick={() => setFallbackFlipped((flipped) => !flipped)}
        >
          <div
            className={`lanyard-fallback-card${fallbackFlipped ? ' is-flipped' : ''}`}
            style={{
              '--fallback-rotate-x': `${fallbackTilt.x}deg`,
              '--fallback-rotate-y': `${fallbackTilt.y}deg`,
            }}
          >
            <div className="lanyard-fallback-face lanyard-fallback-front">
              <img src="/portrait.jpg" alt="Samson Nyaga" />
              <strong>Samson Nyaga</strong>
            </div>
            <div className="lanyard-fallback-face lanyard-fallback-back">
              <strong>Learning by building</strong>
              <span>Field notes · 01</span>
            </div>
          </div>
        </div>
      )}
      {fallbackReason && (
        <p className="lanyard-status" role="status">
          {fallbackReason}
        </p>
      )}
      {!isReady && !fallbackReason && (
        <span className="visually-hidden" role="status">
          Loading the interactive badge.
        </span>
      )}
    </div>
  );
}

export default Lanyard;
