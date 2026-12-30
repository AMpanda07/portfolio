"use client";

import { useCallback, useEffect, useRef } from "react";

export function SoundEffectsProvider({ children }) {
  const audioCtxRef = useRef(null);
  const lastRustleRef = useRef(0);

  const getAudioContext = useCallback(() => {
    if (typeof window === "undefined") return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    if (audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }, []);

  /**
   * Short tactile paper-flick / sticky-note tap synthesized with shaped noise.
   */
  const playPaperTap = useCallback(
    (intensity = 1) => {
      try {
        const ctx = getAudioContext();
        if (!ctx) return;

        const now = ctx.currentTime;
        const duration = 0.068;
        const sampleCount = Math.floor(ctx.sampleRate * duration);
        const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
        const data = buffer.getChannelData(0);

        for (let i = 0; i < sampleCount; i++) {
          const t = i / sampleCount;
          // Crisp attack, soft crinkly decay
          const env = Math.pow(t, 0.25) * Math.pow(1 - t, 2.2);
          const crinkle = Math.sin(t * 24 + (i % 7)) * 0.25 + 0.75;
          data[i] = (Math.random() * 2 - 1) * env * crinkle;
        }

        const source = ctx.createBufferSource();
        source.buffer = buffer;

        const highpass = ctx.createBiquadFilter();
        highpass.type = "highpass";
        highpass.frequency.setValueAtTime(950, now);

        const bandpass = ctx.createBiquadFilter();
        bandpass.type = "bandpass";
        bandpass.frequency.setValueAtTime(2400, now);
        bandpass.frequency.exponentialRampToValueAtTime(1450, now + duration);
        bandpass.Q.setValueAtTime(1.1, now);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.11 * intensity, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

        source.connect(highpass);
        highpass.connect(bandpass);
        bandpass.connect(gain);
        gain.connect(ctx.destination);
        source.start(now);
      } catch {
        // Ignore if audio context is unavailable or blocked
      }
    },
    [getAudioContext],
  );

  /**
   * Gentle soft paper-rustle when navigating or flipping sections.
   */
  const playPaperRustle = useCallback(() => {
    const nowMs = Date.now();
    if (nowMs - lastRustleRef.current < 180) return;
    lastRustleRef.current = nowMs;

    try {
      const ctx = getAudioContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const duration = 0.14;
      const sampleCount = Math.floor(ctx.sampleRate * duration);
      const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
      const data = buffer.getChannelData(0);

      for (let i = 0; i < sampleCount; i++) {
        const t = i / sampleCount;
        const env = Math.sin(t * Math.PI) * (0.65 + 0.35 * Math.sin(t * 18));
        data[i] = (Math.random() * 2 - 1) * env;
      }

      const source = ctx.createBufferSource();
      source.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1850, now);
      filter.frequency.exponentialRampToValueAtTime(3100, now + duration);
      filter.Q.setValueAtTime(0.85, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.045, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      source.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      source.start(now);
    } catch {
      // Ignore if audio context is unavailable or blocked
    }
  }, [getAudioContext]);

  useEffect(() => {
    const handlePointerDown = (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const interactive = target.closest('a, button, [role="button"]');
      if (interactive) {
        // Slightly fuller rustle when switching section anchors or expanding case studies
        if (interactive.matches('a[href^="#"], button[aria-expanded]')) {
          playPaperRustle();
        } else {
          playPaperTap(1);
        }
        return;
      }

      // Subtle paper touch anywhere on the page
      playPaperTap(0.45);
    };

    const handleScroll = () => {
      if (!audioCtxRef.current || audioCtxRef.current.state !== "running") return;
      playPaperRustle();
    };

    document.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [playPaperTap, playPaperRustle]);

  return children;
}
