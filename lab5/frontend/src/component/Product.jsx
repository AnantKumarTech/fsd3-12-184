
function Product({product}) {
  

  return (
    <>
  <h1>Total {product.length} products found</h1>
      <div className="container">
        <h1>Our Products</h1>

        <div className="product-grid">
          {product.map((item) => (
            <div className="product-card" key={item.id}>
              <img src={item.thumbnail} alt={item.title} />

              <div className="product-info">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <h2>${item.price}</h2>
                <button>Buy Now</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Product