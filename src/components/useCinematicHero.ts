"use client";

import { useEffect, useRef, useState } from "react";

const SRC = "/videos/hphone-titanio-deserto-360.mp4";
const DESKTOP = "(min-width: 1024px) and (min-height: 750px) and (prefers-reduced-motion: no-preference)";

export function useCinematicHero() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const pausedRef = useRef(false);
  const refresh = useRef<(() => void) | null>(null);
  const [desktop, setDesktop] = useState(false);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(DESKTOP);
    const sync = () => {
      const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
      setDesktop(query.matches && !connection?.saveData);
    };
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const player = video.current;
    const track = section.current;
    const pin = stage.current;
    if (!player || !track || !pin) return;

    if (!desktop || failed) return;
    if (!player.hasAttribute("src")) player.src = SRC;
    player.pause();
    let frame = 0;

    const update = () => {
      frame = 0;
      if (pausedRef.current) return;

      const rect = track.getBoundingClientRect();
      const range = rect.height - pin.getBoundingClientRect().height;
      if (range <= 0) return;
      const progress = Math.max(0, Math.min(1, -rect.top / range));
      pin.style.setProperty("--cinematic-progress", String(progress));
      pin.style.setProperty("--cinematic-tilt", `${1.7 * Math.sin(Math.PI * progress)}deg`);

      if (player.readyState < 1 || !Number.isFinite(player.duration) || player.seeking) return;
      // Integer frame positions, stopping at the last visible frame rather than at EOF.
      const lastFrame = Math.max(0, Math.round(player.duration * 24) - 1);
      const target = Math.round(lastFrame * progress) / 24;
      if (Math.abs(player.currentTime - target) > 1 / 48) player.currentTime = target;
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    refresh.current = schedule;
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    player.addEventListener("loadedmetadata", schedule);
    player.addEventListener("seeked", schedule);
    schedule();

    return () => {
      refresh.current = null;
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      player.removeEventListener("loadedmetadata", schedule);
      player.removeEventListener("seeked", schedule);
      window.cancelAnimationFrame(frame);
      pin.style.removeProperty("--cinematic-progress");
      pin.style.removeProperty("--cinematic-tilt");
    };
  }, [desktop, failed]);

  function toggle() {
    const player = video.current;
    if (!player || failed) return;
    if (desktop) {
      pausedRef.current = !pausedRef.current;
      setPaused(pausedRef.current);
      if (!pausedRef.current) refresh.current?.();
      return;
    }

    if (!player.paused) {
      player.pause();
      return;
    }
    if (!player.hasAttribute("src")) player.src = SRC;
    if (player.ended || (player.duration && player.currentTime >= player.duration - 1 / 24)) {
      player.currentTime = 0;
    }
    void player.play().catch(() => setPlaying(false));
  }

  return {
    section, stage, video, ready, failed, toggle,
    scrub: desktop && !failed,
    label: desktop ? (paused ? "Retomar efeito" : "Pausar efeito") : (playing ? "Pausar vídeo" : "Reproduzir vídeo"),
    onReady: () => setReady(true),
    onPlay: () => setPlaying(true),
    onPause: () => setPlaying(false),
    onError: () => { setReady(false); setFailed(true); },
  };
}
