import { useParams, useNavigate, Link } from 'react-router-dom';
import { useState } from 'react';
import AutoLinkText from '../components/AutoLinkText';
import fiches from '../data/fiches.json';

const FichePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [reviewMode, setReviewMode] = useState(false);

  const fiche = fiches.find(f => String(f.id) === String(id));

  if (!fiche) {
    return <div className="p-4 text-red-600">Fiche non trouvée</div>;
  }

  const relatedIds = new Set();

  fiches.forEach(f => {
    if (
      String(f.id) !== String(id) &&
      f.categorie === fiche.categorie
    ) {
      relatedIds.add(f.id);
    }
  });

  return (
    <div className="max-w-4xl mx-auto p-4">

      {/* En-tête */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => navigate(-1)}
          className="text-gray-600 hover:text-gray-900 hover:underline"
        >
          Retour
        </button>
        
        <div className="flex items-center gap-3">
          <span className="bg-green-600 text-white text-xs px-2 py-1 rounded">
            {fiche.categorie}
          </span>
        
          <h1 className="text-2xl font-bold">
            <Link
              to={`/fiche/${fiche.id}`}
              style={{ color: 'red', textDecoration: 'underline' }}
            >
              {fiche.titre}
            </Link>
          </h1>
        </div>
      </div>
        
      {/* Dates */}
      <p className={`text-sm text-gray-600 ${reviewMode ? 'blur' : ''}`}>
        Dates : {fiche.dates}
      </p>

      {/* Résumé */}
      <div className="mt-4">
        <AutoLinkText text={fiche.resume || ''} currentId={fiche.id} />
      </div>

      {/* Sections */}
      <h3 className="font-bold mb-2 mt-6">Sections</h3>

      <div className="space-y-2">
        {(fiche.sections || []).map((section, index) => (
          <div key={section.sousTitre || index} className="mt-2">
            <p className="font-semibold">{section.sousTitre}</p>

            <div className="mt-1">
              <AutoLinkText
                text={section.contenu || ''}
                currentId={fiche.id}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Citations */}
      <h3 className="font-bold mb-2 mt-6">Citations</h3>

      <div className={`mt-2 ${reviewMode ? 'blur' : ''}`}>
        {(fiche.citations || []).map((citation, index) => (
          <p
            key={citation.source || index}
            className="italic text-gray-700"
          >
            "{citation.texte}" – {citation.source}
          </p>
        ))}
      </div>

      {/* Mode révision */}
      <div className="mt-6">
        <button
          onClick={() => setReviewMode(!reviewMode)}
          className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
        >
          {reviewMode ? 'Désactiver le mode révision' : 'Mode Révision'}
        </button>
      </div>

      {/* Fiches liées */}
      <h3 className="font-bold mb-2 mt-6">Fiches liées</h3>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {Array.from(relatedIds).map(relatedId => {
          const related = fiches.find(
            f => String(f.id) === String(relatedId)
          );

          return related ? (
            <Link
              key={related.id}
              to={`/fiche/${related.id}`}
              className="block bg-white rounded p-3 shadow hover:shadow-md transition-shadow"
            >
              <p className="font-semibold text-red-600 hover:text-red-800 hover:underline">
                {related.titre}
              </p>

              <p className="text-sm text-gray-600">
                {related.categorie}
              </p>
            </Link>
          ) : null;
        })}
      </div>

    </div>
  );
};

export default FichePage;