const ImageCard = ({ image }) => {
  return (
    <div className="bg-white rounded shadow-md overflow-hidden">
      <img src={image.urls.small} alt={image.alt_description} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2 capitalize">
          {image.alt_description || 'Untitled Dish'}
        </h3>
        <p className="text-gray-600 text-sm">By {image.user.name}</p>
      </div>
    </div>
  );
};

export default ImageCard;
