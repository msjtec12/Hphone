"use client";

import { useEffect, useRef, useState } from "react";

const SRC = "/videos/hphone-hero.mp4";
const DESKTOP =
  "(min-width: 1024px) and (min-height: 750px) and (prefers-reduced-motion: no-preference)";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

export function useCinematicHero() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const refresh = useRef<(() => void) | null>(null);
  const [desktop, setDesktop] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const desktopQuery = window.matchMedia(DESKTOP);
    const motionQuery = window.matchMedia(REDUCED_MOTION);
    const sync = () => {
      const connection = (
        navigator as Navigator & { connection?: { saveData?: boolean } }
      ).connection;
      setReducedMotion(motionQuery.matches);
      setDesktop(desktopQuery.matches && !connection?.saveData);
    };
    sync();
    desktopQuery.addEventListener("change", sync);
    motionQuery.addEventListener("change", sync);
    return () => {
      desktopQuery.removeEventListener("change", sync);
      motionQuery.removeEventListener("change", sync);
    };
  }, []);

  // Carrega e reproduz automaticamente em loop contínuo (respeitando reduced-motion)
  useEffect(() => {
    const player = video.current;
    if (!player || failed || reducedMotion) return;

    if (!player.hasAttribute("src")) {
      player.src = SRC;
    }
    void player.play().catch(() => {
      setPlaying(false);
    });
  }, [failed, reducedMotion]);

  // Efeito sutil de inclinação e progresso durante a rolagem no desktop
  useEffect(() => {
    const track = section.current;
    const pin = stage.current;
    if (!track || !pin || !desktop || failed) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = track.getBoundingClientRect();
      const range = rect.height - pin.getBoundingClientRect().height;
      if (range <= 0) return;
      const progress = Math.max(0, Math.min(1, -rect.top / range));
      pin.style.setProperty("--cinematic-progress", String(progress));
      pin.style.setProperty(
        "--cinematic-tilt",
        `${1.7 * Math.sin(Math.PI * progress)}deg`
      );
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    refresh.current = schedule;
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();

    return () => {
      refresh.current = null;
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.cancelAnimationFrame(frame);
      pin.style.removeProperty("--cinematic-progress");
      pin.style.removeProperty("--cinematic-tilt");
    };
  }, [desktop, failed]);

  function toggle() {
    const player = video.current;
    if (!player || failed) return;

    if (!player.paused) {
      player.pause();
      return;
    }
    if (!player.hasAttribute("src")) {
      player.src = SRC;
    }
    void player.play().catch(() => setPlaying(false));
  }

  return {
    section,
    stage,
    video,
    ready,
    failed,
    toggle,
    scrub: desktop && !failed,
    autoplay: !reducedMotion && !failed,
    label: playing ? "Pausar vídeo" : "Reproduzir vídeo",
    onReady: () => setReady(true),
    onPlay: () => setPlaying(true),
    onPause: () => setPlaying(false),
    onError: () => {
      setReady(false);
      setFailed(true);
    },
  };
}
