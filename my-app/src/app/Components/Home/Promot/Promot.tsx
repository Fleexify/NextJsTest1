"use client";

import { useEffect, useRef, useState } from "react";

export default function PromoVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    video.addEventListener("play", handlePlay);
    video.addEventListener("pause", handlePause);

    return () => {
      video.removeEventListener("play", handlePlay);
      video.removeEventListener("pause", handlePause);
    };
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  };

  return (
    <div className="video-wrapper relative overflow-hidden rounded-[20px] shadow-[0_12px_25px_rgba(0,0,0,0.15)] max-w-[390px] mx-auto mt-8">
      <video
        ref={videoRef}
        className="block w-full rounded-[20px] aspect-[9/16] object-cover"
        poster="http://dina-beauty.ir/wp-content/uploads/2025/08/1755745306062-copy.webp"
        controls
        preload="metadata"
      >
        <source src="http://dina-beauty.ir/wp-content/uploads/2025/08/compressed_IMG_5409-1.mp4" type="video/mp4" />
        مرورگز شما این ویدیو را پشتیبانی نمی کند
      </video>

      {!isPlaying && (
        <div className="absolute inset-0 flex justify-center items-center">
          <svg
            onClick={togglePlay}
            className="w-[70px] h-[70px] cursor-pointer select-none z-10 animate-pulseGlow"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="button"
            aria-label="پخش ویدیو"
          >
            <circle cx="32" cy="32" r="30" stroke="#fbbf24" strokeWidth="3" />
            <polygon points="26,20 48,32 26,44" fill="#fbbf24" />
          </svg>
        </div>
      )}

      <style jsx>{`
        @keyframes pulseGlow {
          0%, 100% { filter: drop-shadow(0 0 0 #fbbf24); opacity: 1; }
          50% { filter: drop-shadow(0 0 18px #fbbf24); opacity: 0.85; }
        }
        .animate-pulseGlow {
          animation: pulseGlow 2.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
