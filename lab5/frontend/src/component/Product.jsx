
function Product({product}) {
  

  return (
    <>
      <h1>Total {product.length} products found</h1>
      <div className="container">
        <h1>Our Products</h1>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {product.map((item) => (
            <div
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition duration-300"
              key={item.id}
            >
              <img
                className="w-full h-52 object-contain p-4"
                src={item.thumbnail}
                alt={item.title}
              />

              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-500 mb-3 line-clamp-2">
                  {item.description}
                </p>

                <h2 className="text-xl font-bold text-blue-600 mb-4">
                  ${item.price}
                </h2>

                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition">
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Product