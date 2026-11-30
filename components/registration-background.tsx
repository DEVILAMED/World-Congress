"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export default function RegistrationBackground() {
  const backdropRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(preference.matches);
    updateMotion();
    preference.addEventListener("change", updateMotion);
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
      if (entry.isIntersecting) setLoaded(true);
    }, { rootMargin: "100px" });
    if (backdropRef.current) observer.observe(backdropRef.current);
    return () => {
      preference.removeEventListener("change", updateMotion);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (loaded && inView && !reducedMotion && !userPaused) {
      video.play().catch(() => setPlaying(false));
    } else {
      video.pause();
    }
  }, [loaded, inView, reducedMotion, userPaused]);

  return (
    <div className="registration-backdrop" ref={backdropRef}>
      <video
        ref={videoRef}
        className="registration-background-video"
        src={loaded && !reducedMotion ? "/videos/conference-networking.mp4" : undefined}
        poster="/videos/conference-networking-poster.webp"
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        disablePictureInPicture
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setPlaying(false)}
      />
      {!reducedMotion && (
        <button
          type="button"
          className="background-video-toggle"
          aria-label={playing ? "Pause background video" : "Play background video"}
          onClick={() => {
            if (playing) {
              setUserPaused(true);
              videoRef.current?.pause();
            } else {
              setUserPaused(false);
              videoRef.current?.play().catch(() => setPlaying(false));
            }
          }}
        >
          {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
          <span>{playing ? "Pause video" : "Play video"}</span>
        </button>
      )}
    </div>
  );
}
