"use client";

import React, { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import type { IphoneColorOption, IphoneModel } from "@/data/catalog";
import { IphoneStudioRender } from "@/components/IphoneStudioRender";

interface PhoneShowcaseMediaProps {
  model: IphoneModel;
  color: IphoneColorOption;
}

export function PhoneShowcaseMedia({ model, color }: PhoneShowcaseMediaProps) {
  const videoSrc =
    model.demoVideosByColor?.[color.name] ?? model.demoVideo ?? null;

  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [reducedMotion, setReducedMotion] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    setVideoReady(false);
    setVideoFailed(false);
  }, [videoSrc]);

  useEffect(() => {
    if (!videoSrc || reducedMotion) return;
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [videoSrc, reducedMotion]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !videoSrc || reducedMotion || videoFailed) return;

    if (isVisible && !userPaused) {
      void vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [isVisible, userPaused, videoSrc, reducedMotion, videoFailed]);

  const showVideo = Boolean(videoSrc && !reducedMotion && !videoFailed);

  return (
    <div ref={containerRef} className="relative">
      <IphoneStudioRender
        color={color}
        cameraLayout={model.cameraLayout}
        modelName={model.name}
      />

      {showVideo && videoSrc && (
        <>
          <video
            key={videoSrc}
            ref={videoRef}
            src={videoSrc}
            muted
            loop
            playsInline
            preload="metadata"
            disablePictureInPicture
            aria-label={`Demonstração em vídeo do ${model.name}`}
            onLoadedData={() => setVideoReady(true)}
            onError={() => setVideoFailed(true)}
            className={`pointer-events-none absolute inset-0 h-full w-full rounded-2xl object-cover transition-opacity duration-500 ${
              videoReady ? "opacity-100" : "opacity-0"
            }`}
          />

          <button
            type="button"
            onClick={() => setUserPaused((prev) => !prev)}
            aria-label={
              userPaused
                ? `Reproduzir demonstração do ${model.name}`
                : `Pausar demonstração do ${model.name}`
            }
            className="absolute bottom-3 left-3 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#121217]/85 text-[#F3E5AB] backdrop-blur-sm transition-colors hover:border-[#F3E5AB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            {userPaused ? (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </>
      )}
    </div>
  );
}
