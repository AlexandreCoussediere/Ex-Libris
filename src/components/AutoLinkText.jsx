import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import fiches from '../../data/fiches.json';

const AutoLinkText = ({ text, currentId }) => {
  const [wordMap, setWordMap] = useState(new Map());

  useEffect(() => {
    const map = new Map();
    fiches.forEach(f => {
      if (f.id === currentId) return;
      if (f.titre) {
        const key = f.titre.toLowerCase();
        if (!map.has(key)) map.set(key, f.id);
      }
      (f.motsCles || []).forEach(w => {
        const key = w.toLowerCase();
        if (!map.has(key)) map.set(key, f.id);
      });
    });
    setWordMap(map);
  }, [fiches, currentId]);

  const renderProcessed = () => {
    const linked = new Set();
    const result = [];
    let i = 0;
    const regex = /\b\w+\b/g;
    let match;
    while ((match = regex.exec(text)) !== null) {
      const word = match[0];
      const lower = word.toLowerCase();
      result.push(text.slice(i, match.index));
      if (wordMap.has(lower) && !linked.has(lower)) {
        const id = wordMap.get(lower);
        result.push(
          <Link key={id} to={`/fiche/${id}`} className="auto-link">
            {word}
          </Link>
        );
        linked.add(lower);
      } else {
        result.push(word);
      }
      i = regex.lastIndex;
    }
    result.push(text.slice(i));
    return result;
  };

  return <span>{renderProcessed()}</span>;
};

export default AutoLinkText;