import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { drawSite } from './construction';

interface Building3DSceneProps {
  stepRef: React.MutableRefObject<number>;
  visible: boolean;
}

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const ramp = (x: number, from: number, to: number) => {
  const t = clamp((x - from) / (to - from));
  return t * t * (3 - 2 * t);
};

export function Building3DScene({ stepRef, visible }: Building3DSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      renderer = null;
    }

    // Fallback to 2D architectural canvas if WebGL context cannot be created
    if (!renderer) {
      let raf = 0;
      const render2d = () => {
        const ratio = Math.min(2, window.devicePixelRatio || 1);
        const w = Math.max(1, Math.round(canvas.clientWidth * ratio));
        const h = Math.max(1, Math.round(canvas.clientHeight * ratio));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        drawSite(canvas, Math.max(0.65, stepRef.current));
        raf = requestAnimationFrame(render2d);
      };
      raf = requestAnimationFrame(render2d);
      return () => cancelAnimationFrame(raf);
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 220);
    camera.position.set(28, 20, 32);

    // Architectural studio + golden hour lighting
    const hemi = new THREE.HemisphereLight(0xbbe4ff, 0x0a1926, 1.05);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xffeedd, 2.2);
    sun.position.set(26, 38, 22);
    scene.add(sun);

    const rimOrange = new THREE.DirectionalLight(0xff601c, 1.5);
    rimOrange.position.set(-24, 14, -20);
    scene.add(rimOrange);

    const root = new THREE.Group();
    scene.add(root);

    // 1. Survey Grid & Plot Pad
    const gridHelper = new THREE.GridHelper(34, 17, 0xff601c, 0x294b63);
    gridHelper.position.y = -0.35;
    (gridHelper.material as THREE.Material).transparent = true;
    (gridHelper.material as THREE.Material).opacity = 0.38;
    root.add(gridHelper);

    const padGeo = new THREE.BoxGeometry(20, 0.35, 14);
    const padMat = new THREE.MeshStandardMaterial({
      color: 0x132635,
      roughness: 0.85,
      metalness: 0.1,
    });
    const pad = new THREE.Mesh(padGeo, padMat);
    pad.position.y = -0.18;
    root.add(pad);

    // Corner survey beacons
    const beaconGeo = new THREE.BoxGeometry(0.35, 0.35, 0.35);
    const beaconMat = new THREE.MeshBasicMaterial({ color: 0xff601c });
    for (const bx of [-9.8, 9.8]) {
      for (const bz of [-6.8, 6.8]) {
        const b = new THREE.Mesh(beaconGeo, beaconMat);
        b.position.set(bx, 0.18, bz);
        root.add(b);
      }
    }

    // 2. Holographic Blueprint Wireframe Cage
    const bpGroup = new THREE.Group();
    root.add(bpGroup);
    const floors = 8;
    const storeyH = 2.05;
    const bW = 14;
    const bD = 9.5;
    const bpLineMat = new THREE.LineBasicMaterial({
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.65,
    });
    const bpAccentMat = new THREE.LineBasicMaterial({
      color: 0xff601c,
      transparent: true,
      opacity: 0.9,
    });
    for (let f = 0; f <= floors; f++) {
      const box = new THREE.BoxGeometry(bW, 0.06, bD);
      const edges = new THREE.EdgesGeometry(box);
      const line = new THREE.LineSegments(
        edges,
        f === floors ? bpAccentMat : bpLineMat
      );
      line.position.y = f * storeyH + 0.1;
      bpGroup.add(line);
    }

    // 3. Monolithic Foundation & Structural Floors
    const concreteMat = new THREE.MeshStandardMaterial({
      color: 0xd6d4cc,
      roughness: 0.72,
      metalness: 0.08,
    });
    const slabEdgeMat = new THREE.MeshStandardMaterial({
      color: 0x9aa6af,
      roughness: 0.6,
      metalness: 0.15,
    });
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x263b4a,
      roughness: 0.55,
      metalness: 0.25,
    });
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x2f7496,
      roughness: 0.12,
      metalness: 0.85,
      transparent: true,
      opacity: 0.8,
    });
    const litWindowMat = new THREE.MeshStandardMaterial({
      color: 0xffcc88,
      emissive: 0xff8533,
      emissiveIntensity: 0.65,
      roughness: 0.2,
    });
    const orangeSteelMat = new THREE.MeshStandardMaterial({
      color: 0xff601c,
      roughness: 0.35,
      metalness: 0.55,
      emissive: 0x661a00,
      emissiveIntensity: 0.35,
    });

    const foundGeo = new THREE.BoxGeometry(15.2, 0.65, 10.6);
    const foundationMesh = new THREE.Mesh(foundGeo, slabEdgeMat);
    foundationMesh.position.y = 0.25;
    root.add(foundationMesh);

    interface FloorUnit {
      group: THREE.Group;
      columns: THREE.Mesh[];
      slab: THREE.Mesh;
      core: THREE.Mesh;
      facades: THREE.Mesh[];
      safetyRail: THREE.LineSegments;
    }

    const floorUnits: FloorUnit[] = [];
    const colGeo = new THREE.BoxGeometry(0.45, storeyH, 0.45);
    const slabGeo = new THREE.BoxGeometry(bW + 0.25, 0.24, bD + 0.25);
    const coreGeo = new THREE.BoxGeometry(3.4, storeyH, 2.6);

    for (let i = 0; i < floors; i++) {
      const fg = new THREE.Group();
      fg.position.y = 0.55 + i * storeyH;

      const core = new THREE.Mesh(coreGeo, coreMat);
      core.position.y = storeyH / 2;
      fg.add(core);

      const columns: THREE.Mesh[] = [];
      for (const cx of [-bW / 2 + 0.4, -bW / 6, bW / 6, bW / 2 - 0.4]) {
        for (const cz of [-bD / 2 + 0.4, 0, bD / 2 - 0.4]) {
          if (Math.abs(cx) < 1 && Math.abs(cz) < 1) continue;
          const col = new THREE.Mesh(colGeo, concreteMat);
          col.position.set(cx, storeyH / 2, cz);
          fg.add(col);
          columns.push(col);
        }
      }

      const slab = new THREE.Mesh(slabGeo, concreteMat);
      slab.position.y = storeyH - 0.12;
      fg.add(slab);

      const railGeo = new THREE.EdgesGeometry(
        new THREE.BoxGeometry(bW + 0.1, 0.48, bD + 0.1)
      );
      const safetyRail = new THREE.LineSegments(
        railGeo,
        new THREE.LineBasicMaterial({ color: 0xff601c })
      );
      safetyRail.position.y = storeyH + 0.24;
      fg.add(safetyRail);

      // Glass facade bays (front + right)
      const facades: THREE.Mesh[] = [];
      const bayCount = 7;
      const bayW = bW / bayCount;
      for (let b = 0; b < bayCount; b++) {
        const isLit = (i * 5 + b * 3) % 7 < 2;
        const pane = new THREE.Mesh(
          new THREE.BoxGeometry(bayW - 0.16, storeyH - 0.26, 0.12),
          isLit ? litWindowMat : glassMat
        );
        pane.position.set(-bW / 2 + bayW * (b + 0.5), (storeyH - 0.24) / 2, bD / 2 + 0.04);
        fg.add(pane);
        facades.push(pane);
      }
      const sideBays = 5;
      const sideD = bD / sideBays;
      for (let b = 0; b < sideBays; b++) {
        const isLit = (i * 3 + b * 7) % 8 < 2;
        const pane = new THREE.Mesh(
          new THREE.BoxGeometry(0.12, storeyH - 0.26, sideD - 0.16),
          isLit ? litWindowMat : glassMat
        );
        pane.position.set(bW / 2 + 0.04, (storeyH - 0.24) / 2, -bD / 2 + sideD * (b + 0.5));
        fg.add(pane);
        facades.push(pane);
      }

      root.add(fg);
      floorUnits.push({ group: fg, columns, slab, core, facades, safetyRail });
    }

    // 4. Rooftop Penthouse & Parapet
    const roofGroup = new THREE.Group();
    const roofCrown = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 1.35, 3.8),
      coreMat
    );
    roofCrown.position.y = 0.675;
    roofGroup.add(roofCrown);
    const roofAccent = new THREE.Mesh(
      new THREE.BoxGeometry(5.9, 0.22, 4.1),
      orangeSteelMat
    );
    roofAccent.position.y = 1.42;
    roofGroup.add(roofAccent);
    roofGroup.position.y = 0.55 + floors * storeyH;
    root.add(roofGroup);

    // 5. Animated 3D Tower Crane (open lattice mast + full visible jib)
    const craneGroup = new THREE.Group();
    craneGroup.position.set(8.8, 0, -5.2);
    root.add(craneGroup);

    const mastWire = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(0.95, 1, 0.95)),
      new THREE.LineBasicMaterial({ color: 0xff601c })
    );
    const mastDiag = new THREE.LineSegments(
      new THREE.WireframeGeometry(new THREE.CylinderGeometry(0.55, 0.55, 1, 4, 6, true)),
      new THREE.LineBasicMaterial({ color: 0xff8549, transparent: true, opacity: 0.78 })
    );
    const mastMesh = new THREE.Group();
    mastMesh.add(mastWire, mastDiag);
    craneGroup.add(mastMesh);

    const jibPivot = new THREE.Group();
    craneGroup.add(jibPivot);

    const cab = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.15, 1.25), concreteMat);
    cab.position.set(0.2, 0.55, 0.45);
    jibPivot.add(cab);

    const jibArm = new THREE.Mesh(new THREE.BoxGeometry(16.5, 0.55, 0.65), orangeSteelMat);
    jibArm.position.set(-4.8, 0.75, 0);
    jibPivot.add(jibArm);

    const counterWeight = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.0, 1.2), coreMat);
    counterWeight.position.set(3.2, 0.5, 0);
    jibPivot.add(counterWeight);

    const trolley = new THREE.Group();
    const trolleyBox = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.35, 0.75), coreMat);
    const cable = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 3.2, 8),
      new THREE.MeshBasicMaterial({ color: 0xdbeafe })
    );
    cable.position.y = -1.6;
    const hook = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.55, 0.45), orangeSteelMat);
    hook.position.y = -3.2;
    trolley.add(trolleyBox, cable, hook);
    trolley.position.set(-8, 0.55, 0);
    jibPivot.add(trolley);

    // Track pointer parallax gently
    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const resize = () => {
      const w = Math.max(1, canvas.clientWidth);
      const h = Math.max(1, canvas.clientHeight);
      renderer!.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    let rafId = 0;
    const start = performance.now();

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      if (!visible) return;

      const t = (now - start) * 0.001;
      const rawStep = stepRef.current;

      // On initial screen (rawStep === 0), continuously showcase a live animated preview cycle!
      const idleBreath = 0.5 + 0.5 * Math.sin(t * 0.55);
      const step = rawStep > 0.08 ? rawStep : 2.35 + idleBreath * 1.45;

      const foundation = ramp(step, 0.6, 1.45);
      const frame = ramp(step, 1.2, 3.15);
      const facade = ramp(step, 2.75, 4.18);
      const finish = ramp(step, 4.05, 4.95);
      const craneVis = ramp(step, 1.0, 1.7) * (1 - ramp(step, 3.85, 4.45));

      // Gentle camera orbit + mouse parallax (framed so entire crane jib fits cleanly)
      const orbit = 0.74 + Math.sin(t * 0.25) * 0.14 + rawStep * 0.16;
      const radius = 36 - finish * 3.5;
      camera.position.set(
        Math.cos(orbit) * radius + pointerX * 2.2,
        17.5 + frame * 3.5 - pointerY * 1.4,
        Math.sin(orbit) * radius
      );
      camera.lookAt(0, 5.5 + frame * 4.5, 0);

      // Blueprint fade & shimmer
      bpGroup.visible = foundation < 0.98;
      bpLineMat.opacity = (1 - foundation * 0.7) * (0.45 + 0.25 * Math.sin(t * 2));
      bpAccentMat.opacity = 1 - foundation * 0.85;

      // Foundation
      foundationMesh.scale.y = Math.max(0.01, foundation);
      foundationMesh.visible = foundation > 0.01;

      // Floor-by-floor assembly
      const currentTopY = Math.max(4, floors * storeyH * frame + 1);
      for (let i = 0; i < floors; i++) {
        const unit = floorUnits[i];
        const built = clamp(frame * floors - i);
        const clad = clamp(facade * floors - i);

        unit.group.visible = built > 0.01;
        if (!unit.group.visible) continue;

        unit.core.scale.y = built;
        unit.core.position.y = (storeyH * built) / 2;
        for (const c of unit.columns) {
          c.scale.y = built;
          c.position.y = (storeyH * built) / 2;
        }
        unit.slab.visible = built > 0.82;
        unit.safetyRail.visible = built > 0.92 && clad < 0.4 && finish < 0.5;

        for (const f of unit.facades) {
          f.visible = clad > 0.05;
          f.scale.y = clad;
        }
      }

      // Roof crown
      roofGroup.visible = finish > 0.05;
      roofGroup.scale.setScalar(Math.max(0.01, finish));

      // Crane animation
      craneGroup.visible = craneVis > 0.02;
      if (craneGroup.visible) {
        const mastH = currentTopY + 2.6;
        mastMesh.scale.y = mastH;
        mastMesh.position.y = mastH / 2;
        jibPivot.position.y = mastH;
        jibPivot.rotation.y = 0.35 + Math.sin(t * 0.45 + step) * 0.35;
        trolley.position.x = -7.5 + Math.sin(t * 0.8) * 3.8;
      }

      renderer!.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      renderer?.dispose();
    };
  }, [stepRef, visible]);

  return (
    <canvas
      ref={canvasRef}
      className="hero-3d-canvas"
      aria-hidden="true"
    />
  );
}
