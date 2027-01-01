import { useEffect, useRef } from 'react';

const VIDEO_ID = 'txbuNoxhqRE';

const CLIPS = [
  { start: 157, end: 162 }, // 2:37 - 2:42
  { start: 141, end: 151 }, // 2:21 - 2:31
  { start: 172, end: 177 }, // 2:52 - 2:57
];

declare global {
  interface Window {
    YT?: {
      Player: new (
        el: HTMLElement | string,
        opts: {
          videoId: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (e: { target: YTPlayer }) => void;
            onStateChange?: (e: { data: number; target: YTPlayer }) => void;
          };
        }
      ) => YTPlayer;
      PlayerState?: { PLAYING: number; ENDED: number };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YTPlayer {
  playVideo: () => void;
  mute: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  getCurrentTime: () => number;
  destroy: () => void;
}

export default function HeroClipPlayer() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let player: YTPlayer | null = null;
    let intervalId: number | null = null;
    let clipIdx = 0;
    let destroyed = false;

    const initPlayer = () => {
      if (destroyed || !containerRef.current || !window.YT?.Player) return;

      player = new window.YT.Player(containerRef.current, {
        videoId: VIDEO_ID,
        playerVars: {
          autoplay: 1,
          mute: 1,
          controls: 0,
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
          start: CLIPS[0].start,
        },
        events: {
          onReady: (e) => {
            e.target.mute();
            e.target.seekTo(CLIPS[0].start, true);
            e.target.playVideo();
          },
          onStateChange: (e) => {
            if (e.data === 0) {
              clipIdx = 0;
              e.target.seekTo(CLIPS[0].start, true);
              e.target.playVideo();
            }
          },
        },
      });

      intervalId = window.setInterval(() => {
        if (!player) return;
        const currentTime = player.getCurrentTime?.() ?? 0;
        if (currentTime >= CLIPS[clipIdx].end) {
          clipIdx = (clipIdx + 1) % CLIPS.length;
          player.seekTo(CLIPS[clipIdx].start, true);
        }
      }, 250);
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevReady?.();
        initPlayer();
      };
      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        document.head.appendChild(tag);
      }
    }

    return () => {
      destroyed = true;
      if (intervalId !== null) window.clearInterval(intervalId);
      player?.destroy?.();
    };
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden bg-black">
      <div
        ref={containerRef}
        className="w-full h-full scale-[1.25] pointer-events-none"
      />
    </div>
  );
}
