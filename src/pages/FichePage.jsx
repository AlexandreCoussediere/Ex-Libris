import { useParams } from 'react-router-dom';
import { useState } from 'react';
import AutoLinkText from '../components/AutoLinkText';
import fiches from '../data/fiches.json';
import { useNavigate } from 'react-router-dom';

const FichePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const fiche = fiches.find(f => f.id === id);

  if (!fiche) {
    return <div>Fiche non trouvée</div>;
  }

  const [reviewMode, setReviewMode] = useState(false);
  const relatedIds = new Set();

  fiches.forEach(f => {
    if (f.id !== id && f.categorie === fiche.categorie) {
      relatedIds.add(f.id);
    }
  });

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => navigate(-1)}
          className="text-gray-600 hover:underline"
        >
          Retour
        </button>
        <div className="flex items-center">
          <span className="inline-block bg-green-600 text-white text-xs px-2 py-1 rounded">{fiche.categorie}</span>
          <h1 className="text-2xl font-semibold ml-2">{fiche.titre}</h1>
        </div>
      </div>

      <p className={`text-sm text-gray-600 ${reviewMode ? 'blur' : ''}`}>
        Dates: {fiche.dates}
      </p>

      <AutoLinkText text={fiche.resume} currentId={fiche.id} className="mt-4" />

      <h3 className="font-bold mb-2">Sections</h3>
      <div className="space-y-2">
        {fiche.sections.map(section => (
          <div key={section.sousTitre} className="mt-2">
            <p className="font-semibold">{section.sousTitre}</p>
            <AutoLinkText text={section.contenu} currentId={fiche.id} className="mt-1" />
          </div>
        ))}
      </div>

      <h3 className="font-bold mb-2">Citations</h3>
      <div className={`mt-2 ${reviewMode ? 'blur' : ''}`}>
        {fiche.citations.map(citation => (
          <p key={citation.source} className="italic text-gray-700">
            "{citation.texte}" – {citation.source}
          </p>
        ))}
      </div>

      <div className="mt-6">
        <button
          onClick={() => setReviewMode(!reviewMode)}
          className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
        >
          Mode Révision
        </button>
      </div>

      <h3 className="font-bold mb-2 mt-6">Fiches liées</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {Array.from(relatedIds).map(relatedId => {
          const related = fiches.find(f => f.id === relatedId);
          return related ? (
            <div key={related.id} className="bg-white rounded p-2 shadow">
              <p className="font-semibold">{related.titre}</p>
              <p className="text-sm text-gray-600">{related.categorie}</p>
            </div>
          ) : null;
        })}
      </div>
    </div>
  );
};

export default FichePage;