"use client";

import { memo, useCallback, useEffect, useRef, useState } from "react";
import SideRays from "@/components/SideRays";
import AeroShards from "@/components/AeroShards";
import { BACKGROUND_THEMES, THEME_KIND, type ThemeKey } from "../config";
import {
  GraphicsSettings,
  useGraphicsSettings,
} from "../hooks/useGraphicsSettings";

type Status = "entering" | "active" | "leaving";
type Layer = { id: number; theme: ThemeKey; status: Status };

const EASING = "cubic-bezier(0.4, 0, 0.2, 1)";

const BackgroundLayer = memo(function BackgroundLayer({
  id,
  theme,
  status,
  fadeMs,
  graphics,
  onFadeStart,
  onEntered,
  onGone,
}: {
  id: number;
  theme: ThemeKey;
  status: Status;
  fadeMs: number;
  graphics: GraphicsSettings;
  onFadeStart: (id: number) => void;
  onEntered: (id: number) => void;
  onGone: (id: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const animRef = useRef<Animation | null>(null);
  // Set once. React never touches opacity again; the animations own it.
  const initialOpacity = useRef(status === "entering" ? 0 : 1).current;

  const preset = BACKGROUND_THEMES[theme];
  const kind = THEME_KIND[theme];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (status === "entering") {
      let r1 = 0;
      let r2 = 0;
      // Let the WebGL mount settle for two frames before fading
      r1 = requestAnimationFrame(() => {
        r2 = requestAnimationFrame(() => {
          onFadeStart(id); // tells older layers to fade out in sync
          const anim = el.animate([{ opacity: 0 }, { opacity: 1 }], {
            duration: fadeMs,
            easing: EASING,
            fill: "forwards",
          });
          animRef.current = anim;

          anim.onfinish = () => {
            el.style.opacity = "1";
            onEntered(id);
          };
        });
      });
      return () => {
        cancelAnimationFrame(r1);
        cancelAnimationFrame(r2);
      };
    }

    if (status === "leaving") {
      // Start from wherever the opacity currently is (handles rapid changes)
      const from = parseFloat(getComputedStyle(el).opacity);

      animRef.current?.cancel();

      const anim = el.animate([{ opacity: from }, { opacity: 0 }], {
        duration: fadeMs,
        easing: EASING,
        fill: "forwards",
      });

      animRef.current = anim;

      anim.onfinish = () => {
        el.style.opacity = "0";
        onGone(id);
      };

      return () => anim.cancel();
    }
  }, [status]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      ref={ref}
      className="absolute inset-0 will-change-[opacity]"
      style={{ opacity: initialOpacity }}
    >
      {kind === "rays" ? (
        <SideRays
          {...preset.rays}
          spread={2}
          density={5}
          followMouse={graphics.followMouse}
          blend={0.6}
          sharpness={0.5}
          tilt={0}
          falloff={1.6}
          glow={1}
          saturation={1}
          dust={0}
          mouseInfluence={graphics.mouseStrength}
          intro={graphics.animations}
          lightMode={false}
          opacity={1}
        />
      ) : (
        <AeroShards
          {...preset.shards}
          placement="full"
          material="glass"
          markers="plus"
          count={graphics.shardCount}
          depthOfField={graphics.depthOfField}
          vignette={graphics.vignette}
          mouseInteraction={graphics.mouseInteraction}
          pulseOnClick={graphics.animations}
          holdToGather={false}
          lightMode={false}
          shardSize={1}
          spread={1}
          billow={1}
          scale={1}
          grain={graphics.grain}
          intro={graphics.animations}
          mouseStrength={graphics.mouseStrength}
          parallax={graphics.parallax}
          paused={!graphics.animations}
        />
      )}
    </div>
  );
});

export default function MoodBackground({
  theme,
  transitionMs,
}: {
  theme: ThemeKey;
  transitionMs: number;
}) {
  // States
  const [layers, setLayers] = useState<Layer[]>([
    { id: 0, theme, status: "active" },
  ]);

  // Refs
  const idRef = useRef(0);

  // Callbacks
  // New layer's fade has begun -> everything older starts fading out
  const onFadeStart = useCallback(
    (id: number) =>
      setLayers((prev) =>
        prev.map((l) => (l.id < id ? { ...l, status: "leaving" } : l)),
      ),
    [],
  );

  const onEntered = useCallback(
    (id: number) =>
      setLayers((prev) =>
        prev.map((l) => (l.id === id ? { ...l, status: "active" } : l)),
      ),
    [],
  );

  const onGone = useCallback(
    (id: number) => setLayers((prev) => prev.filter((l) => l.id !== id)),
    [],
  );

  // Hooks
  const graphics = useGraphicsSettings();

  // Effects
  useEffect(() => {
    setLayers((prev) => {
      const latest = prev[prev.length - 1];

      if (latest.theme === theme) return prev;

      idRef.current += 1;

      // Keep only the newest existing scene.
      // This guarantees no more than two mounted WebGL scenes.
      return [
        {
          ...latest,
          status: "active",
        },
        {
          id: idRef.current,
          theme,
          status: "entering",
        },
      ];
    });
  }, [theme]);

  return (
    <div className="absolute inset-0 z-0">
      {layers.map((layer) => (
        <BackgroundLayer
          key={layer.id}
          id={layer.id}
          theme={layer.theme}
          status={layer.status}
          fadeMs={transitionMs}
          graphics={graphics}
          onFadeStart={onFadeStart}
          onEntered={onEntered}
          onGone={onGone}
        />
      ))}
    </div>
  );
}
