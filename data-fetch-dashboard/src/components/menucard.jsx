function MenuCard({ item }) {
  const { title, description, image } = item;

  return (
    <div className="bg-white rounded-xl shadow-lg p-4">
      <img src={image} alt={title} className="h-40 w-full object-cover rounded-md mb-4" />
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="text-gray-500 text-sm my-2">{description || 'No description available.'}</p>
    </div>
  );
}

export default MenuCard;
