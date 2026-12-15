import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export function createPhoneScene(canvas: HTMLCanvasElement, onLost: () => void) {
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = T.SRGBColorSpace;
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(33, 1, .1, 50);
  camera.position.set(0, .18, 7.6);
  camera.lookAt(0, 0, 0);
  const phone = new T.Group();
  scene.add(phone);
  const material = (color: number, metalness = 0, roughness = .42, emissive = 0) =>
    new T.MeshStandardMaterial({ color, metalness, roughness, emissive, emissiveIntensity: .47 });
  const champagne = material(0xb6a681, .66, .27);
  const graphite = material(0x272730, .2);
  const border = material(0x06070c);
  const glass = material(0x14192c, .15, .22, 0x1b2548);
  const crown = material(0x344574, .12, .36, 0x2c467d);
  const lens = material(0x101c30, .28, .14, 0x071e44);
  const black = material(0x03050b);
  const block = (w: number, h: number, d: number, radius: number, mat: T.Material, x=0, y=0, z=0) => {
    const box = new T.Mesh(new RoundedBoxGeometry(w,h,d,4,radius), mat);
    box.position.set(x,y,z);
    phone.add(box);
    return box;
  };
  const disc = (radius: number, depth: number, mat: T.Material, x: number, y: number, z: number) => {
    const mesh = new T.Mesh(new T.CylinderGeometry(radius, radius, depth, 32), mat);
    mesh.rotation.x = Math.PI / 2;
    mesh.position.set(x,y,z);
    phone.add(mesh);
  };
  block(1.56,3.12,.23,.105,champagne);
  block(1.51,3.07,.06,.028,graphite,0,0,-.115);
  block(1.51,3.07,.065,.030,border,0,0,.116);
  block(1.39,2.94,.045,.020,glass,0,0,.15);
  block(1.26,1.70,.024,.011,crown,0,-.23,.165).rotation.z=.06;
  block(.39,.092,.023,.011,black,0,1.30,.172);
  block(.58,.72,.10,.045,champagne,-.40,1.02,-.168);
  block(.55,.68,.085,.040,graphite,-.40,1.02,-.20);
  for(const [x,y] of [[-.50,1.18],[-.30,1.04],[-.50,.87]]) {
    disc(.126,.055,champagne,x,y,-.255);
    disc(.102,.060,black,x,y,-.275);
    disc(.079,.068,lens,x,y,-.292);
  }
  disc(.038,.025,material(0xe6d6ae,0,.45,0x8d6f2e),-.30,.84,-.25);
  block(.044,.36,.075,.02,champagne,.785,.46,0);
  block(.044,.22,.075,.02,champagne,-.785,.60,0);
  block(.044,.22,.075,.02,champagne,-.785,.29,0);
  const key = new T.DirectionalLight(0xffe4b5, 2.9);
  key.position.set(3, 4, 5);
  const rim = new T.DirectionalLight(0x8eb0ff, 2.4);
  rim.position.set(-4, 2, -5);
  scene.add(new T.HemisphereLight(0xffeed4,0x283751,2.2), key, rim);
  const points = [
    new T.Vector3(.37,.36,.19),
    new T.Vector3(-.40,1.03,-.34),
    new T.Vector3(.22,-.68,-.16),
  ];
  const lost = (event: Event) => { event.preventDefault(); onLost(); };
  canvas.addEventListener("webglcontextlost", lost);
  let lastWidth = 0, lastHeight = 0;
  return {
    draw(angle: number) {
      const width = canvas.clientWidth, height = canvas.clientHeight;
      if (!width || !height) return [];
      if (lastWidth !== width || lastHeight !== height) {
        lastWidth = width; lastHeight = height;
        renderer.setSize(width,height,false);
        camera.aspect = width/height;
        camera.position.z = Math.max(7.6, 4.2 / camera.aspect);
        camera.updateProjectionMatrix();
      }
      phone.rotation.set(-.13, angle, -.12);
      renderer.render(scene,camera);
      const normal = new T.Vector3(0,0,1).applyQuaternion(phone.quaternion);
      return points.map((point,index)=>{
        if (index === 0 ? normal.z < .26 : normal.z > -.26) return null;
        const pos = phone.localToWorld(point.clone()).project(camera);
        return { x: (pos.x + 1) * 50, y: (1 - pos.y) * 50 };
      });
    },
    dispose() {
      canvas.removeEventListener("webglcontextlost", lost);
      const materials = new Set<T.Material>();
      phone.traverse((object)=>{
        if (object instanceof T.Mesh) {
          object.geometry.dispose();
          materials.add(object.material as T.Material);
        }
      });
      materials.forEach(m=>m.dispose());
      renderer.dispose();
    },
  };
}
