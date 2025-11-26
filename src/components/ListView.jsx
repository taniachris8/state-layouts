import { ShopItem } from "./ShopItem";

export function ListView({ products }) {
  return (
    <>
      <div className="list-container">
        {products.map((product) => (
          <ShopItem product={product} key={product.id} />
        ))}
      </div>
    </>
  );
}
