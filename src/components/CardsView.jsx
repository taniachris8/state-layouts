import { ShopCard } from "./ShopCard";

export function CardsView({ products }) {
  return (
    <>
      <div className="cards-container">
        {products.map((product) => (
          <ShopCard product={product} key={product.id}/>
        ))}
      </div>
    </>
  );
}
