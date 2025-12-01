export function ShopItem({ product }) {
  const { name, price, color, img } = product;
  return (
    <>
      <div className="product-row">
        <div className="product-row-image-container">
          <img
            src={img}
            alt="Product image"
            className="product-image"
          />
        </div>
        <h4 className="product-name">{name}</h4>
        <p className="product-color">{color}</p>
        <p className="product-price">${price}</p>
        <button className="product-btn">Add to cart</button>
      </div>
    </>
  );
}
