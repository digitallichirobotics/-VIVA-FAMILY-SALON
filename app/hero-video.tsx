import { useEffect, useRef, useState } from 'react';

export default function HeroVideo() {
  return <SalonVideo src="/images/hero_video/Video-10827.mp4" poster="/images/studio.webp" label="Inside Viva Family Salon"/>;
}

export function SalonVideo({src, poster, label, mobileOnly = false}: {src: string; poster: string; label: string; mobileOnly?: boolean}) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobile = window.matchMedia('(max-width: 600px)');
    const player = video.current;
    if (!player) return;

    function updatePlayback() {
      if (preference.matches || (mobileOnly && !mobile.matches)) player?.pause();
      else void player?.play().catch(() => {});
    }

    updatePlayback();
    preference.addEventListener('change', updatePlayback);
    if (mobileOnly) mobile.addEventListener('change', updatePlayback);
    return () => {
      preference.removeEventListener('change', updatePlayback);
      if (mobileOnly) mobile.removeEventListener('change', updatePlayback);
    };
  }, [mobileOnly]);

  function togglePlayback() {
    const player = video.current;
    if (!player) return;
    if (player.paused) void player.play().catch(() => {});
    else player.pause();
  }

  return (
    <>
      <img src={poster} alt={label} loading="eager"/>
      <video
        ref={video}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        hidden={failed}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      {!failed && (
        <button type="button" className="heroVideoToggle" aria-label={(playing ? "Pause " : "Play ") + label} onClick={togglePlayback}>
          {playing ? 'Pause video' : 'Play video'}
        </button>
      )}
    </>
  );
}
