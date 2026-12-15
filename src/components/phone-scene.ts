import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import type { CameraLayout } from "@/data/catalog";

export type PhoneGeometry = { layout: CameraLayout; hasNotch: boolean; wide: boolean; markers?: boolean };

export function createPhoneScene(canvas: HTMLCanvasElement, spec: PhoneGeometry, onLost: () => void) {
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = T.SRGBColorSpace;
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(33, 1, .1, 50);
  const phone = new T.Group();
  scene.add(phone);
  const material = (color: T.ColorRepresentation, metalness = 0, roughness = .42, emissive = 0) =>
    new T.MeshStandardMaterial({ color, metalness, roughness, emissive, emissiveIntensity: .55 });
  const frame = material("#a88f78", .44, .27);
  const back = material("#c5ad96", .12);
  const border = material(0x06070c);
  const glass = material(0x14192c, .15, .22, 0x1b2548);
  const lens = material(0x132434, .3, .16, 0x091f47);
  const black = material(0x03050b);
  const flash = material(0xe6d6ae,0,.45,0x8d6f2e);
  const windowW = spec.wide ? 1.61 : 1.48;
  const block = (w: number, h: number, d: number, radius: number, mat: T.Material, x=0, y=0, z=0) => {
    const box = new T.Mesh(new RoundedBoxGeometry(w,h,d,4,radius), mat);
    box.position.set(x,y,z);
    phone.add(box);
  };
  const disc = (radius: number, depth: number, mat: T.Material, x: number, y: number, z: number) => {
    const mesh = new T.Mesh(new T.CylinderGeometry(radius, radius, depth, 32), mat);
    mesh.rotation.x = Math.PI / 2;
    mesh.position.set(x,y,z);
    phone.add(mesh);
  };
  block(windowW,3.12,.23,.105,frame);
  block(windowW-.05,3.07,.06,.028,back,0,0,-.115);
  block(windowW-.05,3.07,.065,.030,border,0,0,.116);
  block(windowW-.16,2.94,.045,.020,glass,0,0,.15);
  const notchWidth = spec.hasNotch ? .67 : .35;
  // The model front and back are original, illustrative geometry, not manufacturer CAD.
  const display = document.createElement("canvas");
  display.width=256; display.height=512;
  const ctx=display.getContext("2d");
  let screenTexture: T.CanvasTexture | undefined;
  if(ctx) {
    const g=ctx.createRadialGradient(188,396,5,128,240,320);
    g.addColorStop(0,"#d8ab73"); g.addColorStop(.38,"#443c54"); g.addColorStop(.66,"#14172a"); g.addColorStop(1,"#0c101c");
    ctx.fillStyle=g; ctx.fillRect(0,0,256,512);
    ctx.strokeStyle="#aaa1cc80"; ctx.lineWidth=2;
    for(let i=0;i<6;i++){ctx.beginPath();ctx.ellipse(172,410,109+i*14,118+i*18,.25,0,Math.PI*2);ctx.stroke();}
    screenTexture=new T.CanvasTexture(display);
    screenTexture.colorSpace=T.SRGBColorSpace;
    const screen=new T.Mesh(new T.PlaneGeometry(windowW-.22,2.86),new T.MeshBasicMaterial({map:screenTexture}));
    screen.position.z=.175; phone.add(screen);
  }
  // The pill/notch sits above the display graphic.
  block(notchWidth,.09,.020,.010,black,0,spec.hasNotch?1.392:1.30,.185);
  const x=-windowW/2+.35;
  let centers: [number,number][];
  if(spec.layout==="vertical-dual") {
    block(.33,.64,.09,.044,frame,x-.09,1.07,-.162);
    block(.30,.61,.10,.045,back,x-.09,1.07,-.184);
    centers=[[x-.09,1.21],[x-.09,.94]];
    disc(.035,.030,flash,x+.18,1.10,-.149);
  } else {
    block(.63,.69,.105,.049,frame,x+.015,1.06,-.165);
    block(.59,.65,.085,.04,back,x+.015,1.06,-.207);
    centers=spec.layout==="pro-triple"?[[x-.125,1.205],[x+.135,1.06],[x-.125,.912]]:[[x-.125,1.205],[x+.135,.91]];
    disc(.038,.032,flash,x+.16,1.25,-.258);
  }
  const lensZ=spec.layout==="vertical-dual"?-.227:-.264;
  for(const [cx,cy] of centers) {
    disc(.128,.044,frame,cx,cy,lensZ);
    disc(.106,.048,black,cx,cy,lensZ-.015);
    disc(.080,.052,lens,cx,cy,lensZ-.027);
  }
  block(.043,.36,.075,.02,frame,windowW/2,.46,0);
  block(.043,.22,.075,.02,frame,-windowW/2,.60,0);
  block(.043,.22,.075,.02,frame,-windowW/2,.29,0);
  const key = new T.DirectionalLight(0xffebd2, 2.55);
  key.position.set(3, 4, 5);
  const rim = new T.DirectionalLight(0xc3d0ff, 2.3);
  rim.position.set(-4, 2, -5);
  scene.add(new T.HemisphereLight(0xf2f4ff,0x4e596c,2.3), key, rim);
  const lost = (event: Event) => { event.preventDefault(); onLost(); };
  canvas.addEventListener("webglcontextlost", lost);
  const points=[new T.Vector3(.37,.36,.20),new T.Vector3(x,1.06,-.34),new T.Vector3(.22,-.68,-.17)];
  let lastWidth=0,lastHeight=0;
  return {
    finish(body: string, rail: string) { back.color.set(body); frame.color.set(rail); },
    draw(angle: number) {
      const width=canvas.clientWidth,height=canvas.clientHeight;
      if (!width || !height) return [];
      if(width!==lastWidth||height!==lastHeight) {
        lastWidth=width;lastHeight=height;
        renderer.setSize(width,height,false);
        camera.aspect=width/height;
        camera.position.set(0,.18,Math.max(7.15,3.45/camera.aspect));
        camera.lookAt(0,0,0);
        camera.updateProjectionMatrix();
      }
      phone.rotation.set(-.10,angle,-.10);
      renderer.render(scene,camera);
      if(!spec.markers)return [];
      const normal=new T.Vector3(0,0,1).applyQuaternion(phone.quaternion);
      return points.map((point,i)=>{
        if(i===0?normal.z<.26:normal.z>-.26)return null;
        const pos=phone.localToWorld(point.clone()).project(camera);
        return {x:(pos.x+1)*50,y:(1-pos.y)*50};
      });
    },
    dispose() {
      canvas.removeEventListener("webglcontextlost",lost);
      const materials=new Set<T.Material>();
      phone.traverse((object)=>{
        if(object instanceof T.Mesh){object.geometry.dispose();materials.add(object.material as T.Material);}
      });
      materials.forEach(m=>m.dispose());
      screenTexture?.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
