"use client";
import React, { useState, useRef, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";

interface Track {
  id: string | number;
  title: string;
  speaker: string;
  audioUrl?: string;
}

interface AudioPlayerProps {
  track: Track | null;
  onClose?: () => void;
}

export function AudioPlayer({ track, onClose }: AudioPlayerProps) {
  const { t } = useLanguage();
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);

  useEffect(() => {
    if (track && audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  }, [track]);

  if (!track) return null;

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
      setDuration(audioRef.current.duration || 0);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    setCurrentTime(time);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  };

  const skipSeconds = (sec: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.max(0, Math.min(duration, audioRef.current.currentTime + sec));
    }
  };

  const changeSpeed = () => {
    const speeds = [1, 1.25, 1.5, 2];
    const nextSpeed = speeds[(speeds.indexOf(playbackRate) + 1) % speeds.length];
    setPlaybackRate(nextSpeed);
    if (audioRef.current) {
      audioRef.current.playbackRate = nextSpeed;
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <div className="fixed bottom-16 left-0 right-0 z-50 px-4 max-w-2xl mx-auto animate-page-enter">
      {/* Hidden native audio element */}
      <audio
        ref={audioRef}
        src={track.audioUrl || "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"}
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => setIsPlaying(false)}
      />

      <div className="bg-surface-container-high/95 backdrop-blur-md border border-outline-variant p-4 rounded-2xl neo-raised shadow-xl flex flex-col gap-2 text-on-surface">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="size-10 rounded-xl bg-primary text-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-xl">
                {isPlaying ? "graphic_eq" : "graphic_eq"}
              </span>
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-wider text-primary">{t("nowPlaying")}</p>
              <h4 className="font-semibold text-sm truncate">{track.title}</h4>
              <p className="text-xs text-on-surface-variant truncate">{track.speaker}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={changeSpeed}
              className="px-2 py-1 rounded-lg bg-surface text-[10px] font-bold text-on-surface-variant neo-raised"
              type="button"
            >
              {playbackRate}x
            </button>
            {onClose && (
              <button
                onClick={onClose}
                className="size-8 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface"
                type="button"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            )}
          </div>
        </div>

        {/* Progress bar */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-on-surface-variant w-8">{formatTime(currentTime)}</span>
          <input
            type="range"
            min={0}
            max={duration || 100}
            value={currentTime}
            onChange={handleSeek}
            className="w-full accent-primary h-1 bg-surface-container-highest rounded-lg cursor-pointer"
          />
          <span className="text-[10px] font-mono text-on-surface-variant w-8">{formatTime(duration)}</span>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 pt-1">
          <button
            onClick={() => skipSeconds(-10)}
            className="text-on-surface-variant hover:text-on-surface flex items-center gap-0.5 text-xs font-semibold"
            type="button"
          >
            <span className="material-symbols-outlined text-lg">replay_10</span>
          </button>

          <button
            onClick={togglePlay}
            className="size-10 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-md neo-interactive"
            type="button"
          >
            <span className="material-symbols-outlined text-2xl">
              {isPlaying ? "pause" : "play_arrow"}
            </span>
          </button>

          <button
            onClick={() => skipSeconds(10)}
            className="text-on-surface-variant hover:text-on-surface flex items-center gap-0.5 text-xs font-semibold"
            type="button"
          >
            <span className="material-symbols-outlined text-lg">forward_10</span>
          </button>
        </div>
      </div>
    </div>
  );
}
