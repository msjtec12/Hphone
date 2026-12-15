"use client";

import { createContext, useContext, useEffect, useId, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { Box, RotateCcw, X } from "lucide-react";
import type { IphoneColorOption, IphoneModel } from "@/data/catalog";
import type { createPhoneScene } from "./phone-scene";

const ViewContext = createContext<{ current: string | null; open: (id: string | null) => void }>({ current:null,open:()=>{} });

export function usePhoneViews() { return useContext(ViewContext); }

export function PhoneViews({ children }: { children: ReactNode }) {
  const [current,open]=useState<string|null>(null);
  return <ViewContext.Provider value={{current,open}}>{children}</ViewContext.Provider>;
}

const front = -.40;
const back = Math.PI + .42;
const small = "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-[#d4af37]/50 bg-[#121217] px-3 text-sm text-[#f3e5ab] hover:border-[#f3e5ab] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3e5ab]";
type Model = ReturnType<typeof createPhoneScene>;

export function PhoneView({ model, color, children, hero=false }:{
  model:IphoneModel; color:IphoneColorOption; children:ReactNode; hero?:boolean;
}) {
  const id=useId();
  const view=useContext(ViewContext);
  const active=view.current===id;
  const canvas=useRef<HTMLCanvasElement>(null);
  const scene=useRef<Model|null>(null);
  const finish=useRef(color);
  const angle=useRef(front);
  const frame=useRef(0);
  const opener=useRef<HTMLButtonElement>(null);
  const closer=useRef<HTMLButtonElement>(null);
  const [visible,setVisible]=useState<"loading"|"ready"|"error">("loading");
  const drag=useRef<{id:number; x:number; y:number; angle:number; horizontal:boolean}|null>(null);
  const {cameraLayout:layout,id:modelId}=model;
  const hasNotch=modelId==="iphone-13-seminovo";
  const wide=modelId.includes("max");

  function paint(){
    if(!frame.current) frame.current=requestAnimationFrame(()=>{frame.current=0;scene.current?.draw(angle.current);});
  }
  useEffect(()=>{
    finish.current=color;
    if(scene.current) {scene.current.finish(color.hex,color.frameHex);paint();}
  },[color]);
  useEffect(()=>{
    if(!active||!canvas.current)return;
    let cancelled=false;
    let observer:ResizeObserver|undefined;
    let modelScene:Model|undefined;
    const target=canvas.current;
    angle.current=front;
    import("./phone-scene").then(({createPhoneScene})=>{
      if(cancelled)return;
      modelScene=createPhoneScene(target,{layout,wide,hasNotch},()=>{
        if(!cancelled)setVisible("error");
      });
      scene.current=modelScene;
      modelScene.finish(finish.current.hex,finish.current.frameHex);
      observer=new ResizeObserver(paint);
      observer.observe(target);
      paint();
      setVisible("ready");
    }).catch(()=>{if(!cancelled)setVisible("error");});
    return ()=>{
      cancelled=true;
      observer?.disconnect();
      cancelAnimationFrame(frame.current);
      frame.current=0;
      scene.current=null;
      drag.current=null;
      modelScene?.dispose();
    };
  },[active,hasNotch,layout,wide]);
  function show(){
    setVisible("loading");
    view.open(id);
    requestAnimationFrame(()=>closer.current?.focus({preventScroll:true}));
  }
  function close(){
    view.open(null);
    requestAnimationFrame(()=>opener.current?.focus({preventScroll:true}));
  }
  function down(e:PointerEvent<HTMLCanvasElement>){
    if(visible!=="ready"||!e.isPrimary||e.button!==0)return;
    drag.current={id:e.pointerId,x:e.clientX,y:e.clientY,angle:angle.current,horizontal:false};
  }
  function move(e:PointerEvent<HTMLCanvasElement>){
    const d=drag.current;if(!d||d.id!==e.pointerId)return;
    const dx=e.clientX-d.x,dy=e.clientY-d.y;
    if(!d.horizontal){
      if(Math.abs(dy)>9&&Math.abs(dy)>Math.abs(dx)){drag.current=null;return;}
      if(Math.abs(dx)<7)return;
      d.horizontal=true;e.currentTarget.setPointerCapture(e.pointerId);
    }
    angle.current=d.angle+dx*.017;paint();
  }
  function clear(e:PointerEvent<HTMLCanvasElement>){
    if(drag.current?.id===e.pointerId)drag.current=null;
  }
  return (
    <div id={hero?"explore-3d":undefined} className="relative isolate overflow-hidden rounded-2xl" data-phone-view={model.id}>
      <div aria-hidden={active&&visible==="ready"}>{children}</div>
      {!active ? (
        <button ref={opener} type="button" onClick={show} className={small+" absolute bottom-3 right-3 z-10"} aria-label={"Ver "+model.name+" em 3D"}>
          <Box size={16} aria-hidden="true"/>{hero?"Explore em 3D":"Ver em 3D"}
        </button>
      ) : (
        <div className="pointer-events-none absolute inset-0 z-10" onKeyDown={e=>{if(e.key==="Escape"){e.stopPropagation();close();}}}>
          <canvas ref={canvas} onPointerDown={down} onPointerMove={move} onPointerUp={clear} onPointerCancel={clear} onLostPointerCapture={clear} aria-hidden="true"
            className={"absolute inset-0 h-full w-full touch-pan-y bg-[radial-gradient(ellipse_at_55%_46%,#433830_0%,#171923_53%,#101014_85%)] "+(visible==="ready"?"pointer-events-auto cursor-grab active:cursor-grabbing":"invisible")}/>
          {visible!=="ready"&&<p role="status" className="absolute bottom-3 left-3 right-3 rounded-xl bg-[#101014]/95 px-3 py-2 text-sm text-white">{visible==="loading"?"Carregando o 3D…":"3D indisponível. Você ainda pode ver a imagem e consultar disponibilidade."}</p>}
          <button ref={closer} type="button" aria-label="Fechar 3D" onClick={close} className={small+" pointer-events-auto absolute right-2 top-2"}><X size={17} aria-hidden="true"/></button>
          {visible==="ready"&&(
            <>
              <span className="absolute left-2 top-2 rounded-full bg-[#121217] px-2 py-1 text-[11px] text-zinc-100">Modelo ilustrativo</span>
              <div role="group" aria-label="Rotação do aparelho" className="absolute inset-x-0 bottom-2 flex flex-wrap justify-center gap-1.5 px-2">
                <button type="button" onClick={()=>{angle.current=front;paint();}} className={small+" pointer-events-auto"}>Frente</button>
                <button type="button" onClick={()=>{angle.current+=Math.PI/5;paint();}} className={small+" pointer-events-auto"}><RotateCcw size={15} aria-hidden="true"/>Girar</button>
                <button type="button" onClick={()=>{angle.current=back;paint();}} className={small+" pointer-events-auto"}>Verso</button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
