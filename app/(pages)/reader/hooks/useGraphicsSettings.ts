
import { useEffect, useState } from "react";

type GraphicsQuality = "high" | "medium" | "low";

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

const QUALITY_PRESETS: Record<GraphicsQuality, GraphicsSettings> = {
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

export function useGraphicsSettings() {
  const [settings, setSettings] = useState<GraphicsSettings>(
    QUALITY_PRESETS.medium,
  );

  useEffect(() => {
    const nav = navigator as Navigator & {
      deviceMemory?: number;
    };

    const cores = navigator.hardwareConcurrency || 4;
    const memory = nav.deviceMemory || 4;
    const isMobile = window.matchMedia(
      "(max-width: 768px)",
    ).matches;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let quality: GraphicsQuality = "high";

    if (
      memory <= 2 ||
      cores <= 4 ||
      isMobile
    ) {
      quality = "low";
    } else if (
      memory <= 4 ||
      cores <= 6
    ) {
      quality = "medium";
    }

    const preset = QUALITY_PRESETS[quality];

    setSettings({
      ...preset,
      animations: preset.animations && !reducedMotion,
      mouseInteraction:
        preset.mouseInteraction && !reducedMotion,
      followMouse: preset.followMouse && !reducedMotion,
    });
  }, []);

  return settings;
}
