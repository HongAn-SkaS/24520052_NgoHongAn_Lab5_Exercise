import { useState } from 'react';
import { ReelCard } from './ReelCard';
import './ReelsFeed.css';

const INITIAL_REELS = Array.from({ length: 5 }, (_, i) => ({
  _id: `reel_${i + 1}`,
  title: `Handcam POV PGS Tournament ${i + 1}`,
  videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
  endorsements: 120 + i,
}));

export function ReelsFeed() {
  const [reels, setReels] = useState(INITIAL_REELS);

  const handleEndorseSuccess = (id) => {
    setReels((prev) => 
      prev.map((r) => r._id === id ? { ...r, endorsements: r.endorsements + 1 } : r)
    );
  };

  return (
    <section className="reels-container" aria-label="Short Video Reels">
      {reels.map((clip) => (
        <ReelCard key={clip._id} clip={clip} onEndorse={handleEndorseSuccess} />
      ))}
    </section>
  );
}