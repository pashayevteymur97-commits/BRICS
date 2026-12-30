"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The bronze "B" from the logo as a 3D object: a polished metal wire that
 * first draws itself, then sways slowly and leans towards the pointer.
 * three.js is loaded only on this page and only in the browser; until it is
 * ready (or if WebGL is missing) the flat logo stays in its place.
 */

// The logo's lines, in the logo's own coordinates (viewBox 5 5 93 120).
const OUTLINE = "M30 122 H8 V8 H62 A24 24 0 0 1 62 56 H8 M8 56 H62 A33 33 0 0 1 62 122 H56.62";
const DOOR = "M57.31 124.3 V92.16";
const ARC = { cx: 56.62, cy: 119.7, r: 27.08 }; // the door's dashed swing, from (56.62, 92.62) to (29.54, 119.7)

const DRAW_SECONDS = 2.6;

export function BronzeB3D({ className }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      const { SVGLoader } = await import("three/addons/loaders/SVGLoader.js");
      const { RoomEnvironment } = await import("three/addons/environments/RoomEnvironment.js");
      if (disposed) return;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      } catch {
        return; // no WebGL: keep the flat logo
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      el.appendChild(renderer.domElement);
      renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%";

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

      const camera = new THREE.PerspectiveCamera(28, 1, 1, 2000);
      camera.position.set(0, 0, 300);

      const key = new THREE.DirectionalLight(0xfff1dc, 2.2);
      key.position.set(120, 160, 200);
      const rim = new THREE.DirectionalLight(0xffd7a0, 1.4);
      rim.position.set(-180, -60, -120);
      scene.add(key, rim, new THREE.AmbientLight(0xffffff, 0.15));

      const bronze = new THREE.MeshStandardMaterial({ color: 0xc4a273, metalness: 1, roughness: 0.26 });
      const bronzeThin = new THREE.MeshStandardMaterial({ color: 0xc4a273, metalness: 1, roughness: 0.34 });

      // Centre of the logo, so it turns around its middle; y is flipped (SVG y goes down).
      const cx = 51.5;
      const cy = 65;
      const to3 = (x: number, y: number, target = new THREE.Vector3()) => target.set(x - cx, cy - y, 0);

      class Lift extends THREE.Curve<InstanceType<typeof THREE.Vector3>> {
        constructor(private c: InstanceType<typeof THREE.Curve<InstanceType<typeof THREE.Vector2>>>) {
          super();
        }
        getPoint(t: number, target = new THREE.Vector3()) {
          const p = this.c.getPoint(t);
          return to3(p.x, p.y, target);
        }
      }

      const group = new THREE.Group();
      scene.add(group);
      // Each piece is revealed in turn while the wire "draws" itself.
      const pieces: { geo: InstanceType<typeof THREE.BufferGeometry>; start: number; end: number; joint?: boolean }[] = [];
      let length = 0;

      const addTube = (curve: InstanceType<typeof THREE.Curve<InstanceType<typeof THREE.Vector2>>>, radius: number, mat: InstanceType<typeof THREE.Material>) => {
        const l = curve.getLength();
        const geo = new THREE.TubeGeometry(new Lift(curve), Math.max(8, Math.round(l * 1.5)), radius, 24, false);
        group.add(new THREE.Mesh(geo, mat));
        pieces.push({ geo, start: length, end: length + l });
        length += l;
        return curve;
      };
      const addJoint = (x: number, y: number, radius: number, mat: InstanceType<typeof THREE.Material>) => {
        const geo = new THREE.SphereGeometry(radius, 24, 16);
        const m = new THREE.Mesh(geo, mat);
        to3(x, y, m.position);
        group.add(m);
        pieces.push({ geo, start: length, end: length, joint: true });
      };

      const R = 2.3;
      const loader = new SVGLoader();
      for (const sub of loader.parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${OUTLINE}"/></svg>`).paths[0].subPaths) {
        sub.curves.forEach((c, i) => {
          if (i === 0) {
            const p = c.getPoint(0);
            addJoint(p.x, p.y, R, bronze);
          }
          addTube(c, R, bronze);
          const e = c.getPoint(1);
          addJoint(e.x, e.y, R, bronze);
        });
      }
      for (const sub of loader.parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${DOOR}"/></svg>`).paths[0].subPaths) {
        sub.curves.forEach((c) => addTube(c, 0.75, bronzeThin));
      }
      // The dashed swing: short beads along a quarter circle.
      const dashes = 11;
      for (let i = 0; i < dashes; i++) {
        const a0 = -Math.PI / 2 - (i / dashes) * (Math.PI / 2);
        const a1 = a0 - (Math.PI / 2 / dashes) * 0.48;
        const arc = new THREE.ArcCurve(ARC.cx, ARC.cy, ARC.r, a0, a1, true);
        addTube(arc, 0.5, bronzeThin);
      }

      const setProgress = (p: number) => {
        const at = p * length;
        for (const piece of pieces) {
          const count = piece.geo.index ? piece.geo.index.count : piece.geo.attributes.position.count;
          const share = piece.joint ? (at >= piece.start ? 1 : 0) : Math.min(1, Math.max(0, (at - piece.start) / (piece.end - piece.start)));
          // Whole triangles only (3 indices each), and whole rings of the tube.
          piece.geo.setDrawRange(0, Math.floor((count * share) / 6) * 6);
        }
      };

      const resize = () => {
        const w = el.clientWidth;
        const h = el.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        // Fit the B (about 125 high, 95 wide) with some air around it.
        const fitH = 160 / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
        const fitW = 130 / camera.aspect / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
        camera.position.z = Math.max(fitH, fitW);
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      const pointer = { x: 0, y: 0 };
      const onPointer = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
        pointer.y = ((e.clientY - r.top) / r.height) * 2 - 1;
      };
      window.addEventListener("pointermove", onPointer);

      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let visible = true;
      const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
      io.observe(el);

      const clock = new THREE.Clock();
      let raf = 0;
      let tiltX = 0;
      let tiltY = 0;
      const frame = () => {
        raf = requestAnimationFrame(frame);
        if (!visible || document.hidden) return;
        const t = clock.getElapsedTime();
        const p = Math.min(1, t / DRAW_SECONDS);
        setProgress(1 - Math.pow(1 - p, 3));
        tiltY += (pointer.x * 0.35 - tiltY) * 0.05;
        tiltX += (pointer.y * 0.2 - tiltX) * 0.05;
        group.rotation.y = Math.sin(t * 0.45) * 0.55 + tiltY;
        group.rotation.x = tiltX + Math.sin(t * 0.3) * 0.05;
        group.position.y = Math.sin(t * 0.8) * 2;
        renderer.render(scene, camera);
      };

      if (still) {
        setProgress(1);
        group.rotation.set(0.05, -0.45, 0);
        renderer.render(scene, camera);
      } else {
        setProgress(0);
        frame();
      }
      setReady(true);

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener("pointermove", onPointer);
        for (const piece of pieces) piece.geo.dispose();
        bronze.dispose();
        bronzeThin.dispose();
        scene.environment?.dispose();
        pmrem.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <div ref={host} className={`relative ${className ?? ""}`}>
      {/* Flat logo until the 3D one is ready */}
      <svg
        viewBox="5 5 93 120"
        fill="none"
        stroke="currentColor"
        aria-hidden="true"
        className={`absolute inset-0 m-auto h-[70%] w-auto text-bronze transition-opacity duration-200 ${ready ? "opacity-0" : "opacity-100"}`}
      >
        <path strokeWidth={2.2} d={OUTLINE} />
        <path strokeWidth={0.9} d={DOOR} />
        <path strokeWidth={0.6} strokeDasharray="2.146 2.341" d="M56.62 92.62 A27.08 27.08 0 0 0 29.54 119.7" />
      </svg>
    </div>
  );
}
