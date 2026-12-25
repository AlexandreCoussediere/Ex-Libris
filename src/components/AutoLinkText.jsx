import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import fiches from '../data/fiches.json';

const AutoLinkText = ({ text = '', currentId }) => {
  const wordMap = useMemo(() => {
    const map = new Map();

    fiches.forEach((f) => {
      if (String(f.id) === String(currentId)) return;

      if (f.titre) {
        map.set(f.titre.toLowerCase(), f.id);
      }

      (f.motsCles || []).forEach((w) => {
        const key = w.toLowerCase();
        if (!map.has(key)) map.set(key, f.id);
      });
    });

    return map;
  }, [currentId]);

  const terms = Array.from(wordMap.keys())
    .sort((a, b) => b.length - a.length);

  const renderProcessed = () => {
    if (!text || !terms.length) return text;

    const regex = new RegExp(
      `(${terms.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`,
      'giu'
    );

    const result = [];
    let lastIndex = 0;
    let match;
    const linked = new Set();

    while ((match = regex.exec(text)) !== null) {
      result.push(text.slice(lastIndex, match.index));

      const key = match[0].toLowerCase();
      const id = wordMap.get(key);

      if (id !== undefined && !linked.has(key)) {
        result.push(
          <Link
            key={`${id}-${match.index}`}
            to={`/fiche/${id}`}
            className="text-red-600 font-semibold hover:text-red-800 hover:underline transition-colors duration-200"
          >
            {match[0]}
          </Link>
        );

        linked.add(key);
      } else {
        result.push(match[0]);
      }

      lastIndex = regex.lastIndex;
    }

    result.push(text.slice(lastIndex));

    return result;
  };

  return <span>{renderProcessed()}</span>;
};

export default AutoLinkText;