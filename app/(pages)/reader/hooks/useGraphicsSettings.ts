
import { useEffect, useState } from "react";

export type GraphicsQuality = "high" | "medium" | "low";

export type GraphicsSettings = {
  quality: GraphicsQuality;
  shardCount: number;
  depthOfField: number;
  vignette: number;
  grain: number;
  mouseStrength: number;
  parallax: number;
  mouseInteraction: boolean;
  followMouse: boolean;
  animations: boolean;
};

const PRESETS: Record<GraphicsQuality, GraphicsSettings> = {
  high: {
    quality: "high",
    shardCount: 1300,
    depthOfField: 0.75,
    vignette: 0.3,
    grain: 0.06,
    mouseStrength: 0.6,
    parallax: 0.5,
    mouseInteraction: true,
    followMouse: true,
    animations: true,
  },
  medium: {
    quality: "medium",
    shardCount: 650,
    depthOfField: 0.3,
    vignette: 0.2,
    grain: 0.02,
    mouseStrength: 0.35,
    parallax: 0.25,
    mouseInteraction: true,
    followMouse: false,
    animations: true,
  },
  low: {
    quality: "low",
    shardCount: 300,
    depthOfField: 0,
    vignette: 0.1,
    grain: 0,
    mouseStrength: 0,
    parallax: 0,
    mouseInteraction: false,
    followMouse: false,
    animations: false,
  },
};

function detectGraphicsQuality(): GraphicsQuality {
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: {
      saveData?: boolean;
    };
  };

  const cores = navigator.hardwareConcurrency || 4;
  const memory = nav.deviceMemory || 4;
  const dpr = window.devicePixelRatio || 1;

  const mobile = window.matchMedia(
    "(max-width: 768px)"
  ).matches;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const canvas = document.createElement("canvas");

  const gl =
    canvas.getContext("webgl2") ||
    canvas.getContext("webgl");

  const hasWebGL = Boolean(gl);

  // Release the temporary context.
  const loseContext = gl?.getExtension("WEBGL_lose_context");
  loseContext?.loseContext();

  if (!hasWebGL) return "low";

  if (
    reducedMotion ||
    nav.connection?.saveData ||
    memory <= 2 ||
    cores <= 4 ||
    (mobile && dpr >= 3)
  ) {
    return "low";
  }

  if (
    memory <= 4 ||
    cores <= 6 ||
    dpr >= 2.5
  ) {
    return "medium";
  }

  return "high";
}

export function useGraphicsSettings() {
  const [settings, setSettings] = useState<GraphicsSettings>(
    PRESETS.medium
  );

  useEffect(() => {
    const quality = detectGraphicsQuality();

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const preset = PRESETS[quality];

    setSettings({
      ...preset,
      animations: preset.animations && !reducedMotion,
      mouseInteraction:
        preset.mouseInteraction && !reducedMotion,
      followMouse:
        preset.followMouse && !reducedMotion,
    });
  }, []);

  // Runtime performance guard.
  // Only downgrade quality; never repeatedly switch up and down.
  useEffect(() => {
    let frame = 0;
    let lastTime = 0;
    let frames = 0;
    let elapsed = 0;
    let stopped = false;

    const monitor = (time: number) => {
      if (stopped) return;

      if (!lastTime) lastTime = time;

      const delta = time - lastTime;
      lastTime = time;

      if (delta < 100) {
        elapsed += delta;
        frames++;
      }

      if (elapsed >= 2500) {
        const fps = (frames / elapsed) * 1000;

        if (fps < 35) {
          setSettings(PRESETS.low);
          stopped = true;
          return;
        }

        if (fps < 48) {
          setSettings((current) =>
            current.quality === "high"
              ? PRESETS.medium
              : current
          );
          stopped = true;
          return;
        }

        frames = 0;
        elapsed = 0;
      }

      frame = requestAnimationFrame(monitor);
    };

    frame = requestAnimationFrame(monitor);

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
    };
  }, []);

  return settings;
}
