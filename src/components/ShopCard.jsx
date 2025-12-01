export function ShopCard({ product }) {
  const { name, price, color, img } = product;
  return (
    <>
      <div className="product-card">
        <h4 className="product-name">{name}</h4>
        <p className="product-color">{color}</p>
        <div className="product-image-container">
          <img
            className="product-image"
            src={img}
            alt="Product image"
          />
        </div>

        <div className="card-details">
          <p className="product-price">${price}</p>
          <button className="product-btn">Add to cart</button>
        </div>
      </div>
    </>
  );
}
