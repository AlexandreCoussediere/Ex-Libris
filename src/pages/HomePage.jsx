import { useState } from 'react';
import AutoLinkText from '../components/AutoLinkText';
import { Link } from 'react-router-dom';
import fiches from '../data/fiches.json';

const HomePage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const filtered = fiches.filter(f => {
    const matchesSearch = searchTerm === '' ||
      f.titre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.resume.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.sections.some(s => s.contenu.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === '' || f.categorie === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Fiches de révision</h1>
        <div className="flex items-center">
          <input
            type="text"
            placeholder="Rechercher..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full md:w-1/2 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
            className="ml-4 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Tout</option>
            <option value="écrivain">Auteur</option>
            <option value="œuvre">Oeuvre</option>
            <option value="mouvement">Mouvement littéraire</option>
            <option value="genre">Genre</option>
            <option value="contexte">contexte historique et littéraire</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
        {filtered.map(fiche => (
          <div key={fiche.id} className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg">
            <div className="flex justify-between items-center mb-3">
              <span className="inline-block bg-blue-600 text-white text-xs px-2 py-1 rounded">{fiche.categorie}</span>
              <h2 className="text-xl font-semibold">
                <Link
                  to={`/fiche/${fiche.id}`}
                  className="text-red-600 hover:text-red-800 hover:underline"
                >
                  {fiche.titre}
                </Link>
              </h2>
            </div>
            <p className="text-gray-700 mb-2">{fiche.dates}</p>
            <AutoLinkText text={fiche.resume} currentId={fiche.id} className="mt-2" />
            <h3 className="font-bold mb-1">Sections</h3>
            <div className="space-y-2">
              {fiche.sections.map(section => (
                <div key={section.sousTitre} className="mt-2">
                  <p className="font-semibold">{section.sousTitre}</p>
                  <AutoLinkText text={section.contenu} currentId={fiche.id} className="mt-1" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;