export function ShopCard({ product }) {
  return (
    <>
      <div className="product-card">
        <h4 className="product-name">{product.name}</h4>
        <p className="product-color">{product.color}</p>
        <div className="product-image-container">
          <img
            className="product-image"
            src={product.img}
            alt="Product image"
          />
        </div>

        <div className="card-details">
          <p className="product-price">${product.price}</p>
          <button className="product-btn">Add to cart</button>
        </div>
      </div>
    </>
  );
}
