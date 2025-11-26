export function ShopItem({ product }) {
  return (
    <>
      <div className="product-row">
        <div className="product-row-image-container">
          <img
            src={product.img}
            alt="Product image"
            className="product-image"
          />
        </div>
        <h4 className="product-name">{product.name}</h4>
        <p className="product-color">{product.color}</p>
        <p className="product-price">${product.price}</p>
        <button className="product-btn">Add to cart</button>
      </div>
    </>
  );
}
