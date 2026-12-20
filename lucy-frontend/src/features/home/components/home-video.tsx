"use client";

import { useEffect, useRef, useState } from "react";
import { HomeIcons } from "./icons";
import { Button } from "@/src/shared/components/shadcn/button";
import { Slider } from "@/src/shared/components/shadcn/slider";

const SKIP_SECONDS = 3;

const formatTime = (s: number) => {
  if (!Number.isFinite(s)) return "00:00";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
};

// shadcn Slider can hand back a number or an array depending on version
const first = (v: number | readonly number[]) =>
  Array.isArray(v) ? v[0] : (v as number);

type HomeVideoComponentProps = {
  src?: string;
  poster?: string;
  className?: string;
};

export default function HomeVideoComponent({
  src = "/videos/intro.mp4",
  poster,
  className = "",
}: HomeVideoComponentProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const seekDuration = Number.isFinite(duration) && duration > 0 ? duration : 0;

  useEffect(() => {
    const onChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play().catch(() => setPlaying(false));
    } else {
      v.pause();
    }
  };

  const skip = (delta: number) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = Math.min(
      Math.max(v.currentTime + delta, 0),
      v.duration || 0,
    );
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (v) v.muted = !v.muted;
  };

  const changeVolume = (value: number) => {
    const v = videoRef.current;
    if (!v) return;
    v.volume = value;
    v.muted = value === 0;
  };

  const seek = (value: number) => {
    const v = videoRef.current;
    if (!v || !Number.isFinite(value)) return;
    const nextTime = Math.min(Math.max(value, 0), duration || 0);
    v.currentTime = nextTime;
    setCurrent(nextTime);
  };

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else containerRef.current?.requestFullscreen();
  };

  const controlBtn =
    "size-8 text-white hover:bg-white/10 hover:text-brand-primary-light sm:size-10";

  return (
    <div
      ref={containerRef}
      className={`group relative mt-14 aspect-video w-full overflow-hidden bg-black sm:mt-0 ${className}`}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        playsInline
        preload="metadata"
        onClick={togglePlay}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => {
          const video = e.currentTarget;
          setCurrent(video.currentTime);
          if (Number.isFinite(video.duration)) setDuration(video.duration);
        }}
        onLoadedMetadata={(e) => {
          if (Number.isFinite(e.currentTarget.duration)) {
            setDuration(e.currentTarget.duration);
          }
        }}
        onDurationChange={(e) => {
          if (Number.isFinite(e.currentTarget.duration)) {
            setDuration(e.currentTarget.duration);
          }
        }}
        onSeeked={(e) => setCurrent(e.currentTarget.currentTime)}
        onVolumeChange={(e) => {
          setMuted(e.currentTarget.muted);
          setVolume(e.currentTarget.volume);
        }}
        className="h-full w-full cursor-pointer object-contain sm:object-cover"
      />

      {/* Big center play button */}
      {!playing && (
        <Button
          onClick={togglePlay}
          aria-label="Play video"
          size="icon"
          className="absolute left-1/2 top-1/2 size-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white text-black shadow-lg hover:scale-105 hover:bg-brand-primary-light"
        >
          <HomeIcons.Play className="ml-0.5 size-6 cursor-pointer" />
        </Button>
      )}

      {/* Controls bar */}
      <div
        className={`absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent pt-10 text-white transition-opacity duration-300 focus-within:opacity-100 ${
          playing ? "opacity-0 group-hover:opacity-100" : "opacity-100"
        }`}
      >
        {/* Seek bar */}
        <Slider
          min={0}
          max={seekDuration}
          step={0.01}
          value={[Math.min(current, seekDuration)]}
          onValueChange={(value) => seek(first(value))}
          disabled={seekDuration === 0}
          aria-label="Seek"
          className="w-full"
        />

        <div className="relative flex items-center justify-between px-3 py-1">
          {/* Left: volume + time */}
          <div className="flex min-w-0 items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleMute}
              aria-label={muted ? "Unmute" : "Mute"}
              className={controlBtn}
            >
              {muted || volume === 0 ? (
                <HomeIcons.VolumeMuted className="size-5 cursor-pointer" />
              ) : (
                <HomeIcons.Volume className="size-5 cursor-pointer" />
              )}
            </Button>
            <Slider
              min={0}
              max={1}
              step={0.05}
              value={[muted ? 0 : volume]}
              onValueChange={(v) => changeVolume(first(v))}
              aria-label="Volume"
              className="hidden w-32 shrink-0 sm:flex md:w-36"
            />
            <span className="min-w-0 whitespace-nowrap text-[10px] tabular-nums sm:min-w-26 sm:text-xs">
              {formatTime(current)} / {formatTime(duration)}
            </span>
          </div>

          {/* Center: rewind / play / forward */}
          <div className="absolute left-1/2 flex -translate-x-1/2 items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => skip(-SKIP_SECONDS)}
              aria-label={`Back ${SKIP_SECONDS} seconds`}
              className={`${controlBtn} hidden sm:inline-flex`}
            >
              <HomeIcons.Rewind className="size-4.5 cursor-pointer" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={togglePlay}
              aria-label={playing ? "Pause" : "Play"}
              className={controlBtn}
            >
              {playing ? (
                <HomeIcons.Pause className="size-5 cursor-pointer" />
              ) : (
                <HomeIcons.Play className="size-5 cursor-pointer" />
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => skip(SKIP_SECONDS)}
              aria-label={`Forward ${SKIP_SECONDS} seconds`}
              className={`${controlBtn} hidden sm:inline-flex`}
            >
              <HomeIcons.FastForward className="size-4.5 cursor-pointer" />
            </Button>
          </div>

          {/* Right: fullscreen */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
            className={controlBtn}
          >
            {isFullscreen ? (
              <HomeIcons.ExitFullscreen className="size-5 cursor-pointer" />
            ) : (
              <HomeIcons.Fullscreen className="size-5 cursor-pointer" />
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
