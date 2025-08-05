import React, { useState, useEffect } from 'react';
import ImageCard from './components/ImageCard';
import Dashboard from './components/dashboard';

const App = () => {
  const [images, setImages] = useState([]);
  const [query, setQuery] = useState('catering');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchImages = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        `https://api.unsplash.com/search/photos?query=${query}&client_id=1rFeoOS9I52kv8PwBplvuPf8yARRDdV3y_Yw7vDLVyI`
      );
      const data = await res.json();
      if (data.results && data.results.length > 0) {
        setImages(data.results);
      } else {
        setImages([]);
        setError('No results found');
      }
    } catch (err) {
      setError('Failed to fetch images');
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchImages();
  }, []);

  return (
    <div className="p-6 bg-gradient-to-br from-orange-50 to-gray-100 min-h-screen">
      <h1 className="text-4xl font-bold mb-6 text-center text-orange-700 shadow-sm">
        🍽️ HOST N SERVE
      </h1>

      {/* Dashboard component with Menus and Events buttons */}
      <Dashboard />

      <div className="mb-6 text-center">
        <input
          type="text"
          placeholder="Search images..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="p-2 border border-gray-300 rounded shadow-sm w-60"
        />
        <button
          onClick={fetchImages}
          className="ml-3 px-4 py-2 bg-orange-500 text-white rounded shadow-md hover:bg-orange-600 transition duration-200"
        >
          Search
        </button>
      </div>

      {loading && <p className="text-center text-blue-500 text-lg">Loading...</p>}
      {error && <p className="text-center text-red-600 text-lg">{error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {images.map((image) => (
          <ImageCard key={image.id} image={image} />
        ))}
      </div>

      {!loading && images.length === 0 && !error && (
        <p className="text-center text-gray-600 mt-10">No images to display.</p>
      )}
    </div>
  );
};

export default App;
