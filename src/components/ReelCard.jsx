import { useEffect, useRef } from 'react';

export function ReelCard({ clip, onEndorse }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Ex 1.1: IntersectionObserver threshold 0.75
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch((err) => console.log('Autoplay prevented:', err));
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.75 } 
    );

    observer.observe(video);

    // RULE 6: EFFECT CLEANUP (Bắt buộc)
    return () => observer.disconnect();
  }, []);

  const handleEndorse = async () => {
    // Sprint 2: Gọi API Backend
    try {
      await fetch(`/api/v2/reels/${clip._id}/endorse`, { method: 'PATCH' });
      if (onEndorse) onEndorse(clip._id); // Cập nhật UI
    } catch (error) {
      console.error('Failed to endorse:', error);
    }
  };

  return (
    <article className="reel-card">
      <figure>
        <video ref={videoRef} src={clip.videoUrl} loop muted playsInline className="reel-video" />
        <figcaption className="reel-overlay">
          <h3>{clip.title}</h3>
          <p>{clip.endorsements} Endorsements</p>
          <button 
            onClick={handleEndorse} 
            aria-label="Endorse this clip"
            style={{ minWidth: '44px', minHeight: '44px' }} // A11y Touch Target
          >
            Endorse
          </button>
        </figcaption>
      </figure>
    </article>
  );
}