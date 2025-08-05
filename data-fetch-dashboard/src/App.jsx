import React, { useState, useEffect } from 'react';
import ImageCard from './components/ImageCard';

const App = () => {
  const [images, setImages] = useState([]);
  const [query, setQuery] = useState('catering');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const menuOptions = ['Catering', 'Buffet', 'Events', 'Weddings', 'Food Truck'];

  const fetchImages = async (searchQuery = query) => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        `https://api.unsplash.com/search/photos?query=${searchQuery}&client_id=1rFeoOS9I52kv8PwBplvuPf8yARRDdV3y_Yw7vDLVyI`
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

  const handleMenuClick = (item) => {
    setQuery(item);
    fetchImages(item);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-gray-100 flex flex-col justify-between">
      {/* Header */}
      <header className="bg-orange-600 text-white py-6 shadow-lg">
        <h1 className="text-5xl font-extrabold text-center tracking-wide drop-shadow-sm">
          🍽️ HostNServe
        </h1>
        <p className="text-center mt-2 text-orange-100 text-lg">Delight in every bite.</p>
      </header>

      {/* Navigation Menu */}
      <nav className="bg-white shadow-md py-4 px-4 flex justify-center space-x-4 sticky top-0 z-10">
        {menuOptions.map((item) => (
          <button
            key={item}
            onClick={() => handleMenuClick(item)}
            className={`px-4 py-2 rounded-full text-sm font-medium shadow-sm transition duration-200 
              ${query === item ? 'bg-orange-500 text-white' : 'bg-gray-200 hover:bg-orange-200'}`}
          >
            {item}
          </button>
        ))}
      </nav>

      {/* Main Content */}
      <main className="p-6 flex-1">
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
      </main>

      {/* Footer */}
      <footer className="bg-orange-700 text-white py-6 mt-10 shadow-inner">
        <div className="text-center text-sm space-y-2">
          <p>© {new Date().getFullYear()} HostNServe. All rights reserved.</p>
          <p>
            Made with ❤️ by the HostNServe Team | Follow us on{' '}
            <a href="#" className="underline hover:text-orange-200">Instagram</a>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
