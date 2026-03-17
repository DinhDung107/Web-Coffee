"use client";

import React, { useState, useRef, useEffect } from "react";
import { Music, Pause, Play, Volume2, VolumeX } from "lucide-react";

export default function AmbientSound() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Khởi tạo audio
    audioRef.current = new Audio("/saigon_dep_lam.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;

    // Lắng nghe sự kiện để phát nhạc ngay thao tác đầu tiên
    const handleFirstInteraction = () => {
      if (!hasInteracted && audioRef.current) {
        audioRef.current.play().then(() => {
          setIsPlaying(true);
          setHasInteracted(true);
          // Gỡ bỏ sự kiện sau khi đã phát thành công
          ["click", "touchstart", "keydown", "scroll"].forEach(evt => 
            window.removeEventListener(evt, handleFirstInteraction)
          );
        }).catch(err => {
          console.log("Auto-play blocked by browser:", err);
        });
      }
    };

    // Đăng ký các sự kiện tương tác
    ["click", "touchstart", "keydown", "scroll"].forEach(evt => 
      window.addEventListener(evt, handleFirstInteraction, { once: true, passive: true })
    );

    // Cố gắng phát nhạc ngay lập tức (sẽ bị chặn nếu chưa tương tác)
    audioRef.current.play().then(() => {
      setIsPlaying(true);
      setHasInteracted(true);
    }).catch(err => {
      console.log("Autoplay will wait for user interaction");
    });

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      ["click", "touchstart", "keydown", "scroll"].forEach(evt => 
        window.removeEventListener(evt, handleFirstInteraction)
      );
    };
  }, [hasInteracted]);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
    setHasInteracted(true);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-3 pointer-events-none">
      {/* Tooltip hướng dẫn */}
      {!hasInteracted && (
        <div className="bg-black/80 backdrop-blur-md text-white text-sm px-4 py-2 rounded-full shadow-lg animate-bounce pointer-events-auto">
          Click bất kỳ đâu để phát nhạc...
        </div>
      )}

      {/* Tùy chỉnh widget nhạc */}
      <button
        onClick={togglePlay}
        className={`pointer-events-auto flex items-center justify-center gap-2 p-4 rounded-full shadow-2xl transition-all duration-300 ${
          isPlaying 
            ? 'bg-saigon-yellow text-saigon-dark w-[160px] animate-pulse-slow' 
            : 'bg-white/90 backdrop-blur-md text-gray-500 hover:bg-white hover:text-saigon-red w-14'
        }`}
        aria-label="Toggle Sài Gòn Đẹp Lắm"
        title="Nhạc Sài Gòn Đẹp Lắm"
      >
        {isPlaying ? (
          <>
            <div className="flex gap-1 items-end h-4 mr-1">
              <span className="w-1 bg-saigon-dark h-2 animate-[bounce_1s_infinite]"></span>
              <span className="w-1 bg-saigon-dark h-4 animate-[bounce_1s_infinite_0.2s]"></span>
              <span className="w-1 bg-saigon-dark h-3 animate-[bounce_1s_infinite_0.4s]"></span>
            </div>
            <span className="font-medium text-sm whitespace-nowrap overflow-hidden">Sài Gòn Đẹp Lắm</span>
            <Pause size={18} className="ml-1" />
          </>
        ) : (
          <Music size={24} />
        )}
      </button>
    </div>
  );
}
