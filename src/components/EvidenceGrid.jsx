// src/components/EvidenceGrid.jsx
import { useState } from 'react';
import './EvidenceGrid.css';

// Mock data
const MOCK_CLIPS = Array.from({ length: 25 }, (_, i) => ({
  _id: `clip_${i + 1}`,
  title: `Evidence Clip ${i + 1}`,
}));

export function EvidenceGrid({ clips = MOCK_CLIPS, pageSize = 6 }) {
  // Fix React 8 Bug: Khởi tạo useState đúng cách
  const [page, setPage] = useState(1);

  // ZERO-EFFECT LAW: Derived state tính trực tiếp trong render
  const totalPages = Math.ceil(clips.length / pageSize);
  const startIdx = (page - 1) * pageSize;
  const visibleItems = clips.slice(startIdx, startIdx + pageSize);

  const handleNext = () => setPage((p) => Math.min(p + 1, totalPages));
  const handlePrev = () => setPage((p) => Math.max(p - 1, 1));

  return (
    // Rule 3: Zero Div-Soup. Sử dụng section, header, article, figure.
    <section className="evidence-container" aria-label="Evidence Clips">
      <header className="grid-header">
        <h2>Evidence Dashboard</h2>
        <output aria-live="polite">
          Page {page} of {totalPages}
        </output>
      </header>

      <div className="grid-layout">
        {visibleItems.map((clip) => (
          // Fix React 8 Bug: Dùng stable _id làm key
          <article key={clip._id} className="evidence-card">
            <figure>
              <figcaption>{clip.title}</figcaption>
            </figure>
          </article>
        ))}
      </div>

      <nav className="pagination-controls" aria-label="Pagination">
        <button onClick={handlePrev} disabled={page === 1} aria-label="Previous Page">
          Previous
        </button>
        <button onClick={handleNext} disabled={page === totalPages} aria-label="Next Page">
          Next
        </button>
      </nav>
    </section>
  );
}