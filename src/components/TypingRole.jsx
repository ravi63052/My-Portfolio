import { useEffect, useState } from 'react';

export default function TypingRole({ headline, reduced, paused }) {
  const [length, setLength] = useState(0);

  useEffect(() => {
    if (reduced || paused || length >= headline.length) return;
    const timer = setTimeout(() => setLength(length + 1), 38);
    return () => clearTimeout(timer);
  }, [headline, length, paused, reduced]);

  return (
    <div className="typing-role" style={{ display: 'grid' }}>
      <span style={{ gridArea: '1 / 1', visibility: 'hidden' }} aria-hidden="true">{headline}</span>
      <span className="sr-only">{headline}</span>
      <span style={{ gridArea: '1 / 1' }} aria-hidden="true">
        {reduced ? headline : headline.slice(0, length)}
        {!reduced && length < headline.length && <span className="typing-caret"/>}
      </span>
    </div>
  );
}
