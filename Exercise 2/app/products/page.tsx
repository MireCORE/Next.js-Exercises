type Product = {
  id: number;
  title: string;
};

type ProductsResponse = {
  products: Product[];
};

export default async function ProductsPage() {
  const response = await fetch("https://dummyjson.com/products");

  if (!response.ok) {
    throw new Error("Failed to fetch products. Please try again.");
  }

  const data: ProductsResponse = await response.json();

  return (
    <main className="container">
      <div className="eyebrow">Exercise 01 · Server Component</div>
      <h1>Products</h1>
      <p className="lead">The first five product titles are fetched on the server from DummyJSON.</p>

      <section className="panel">
        <h2>First five products</h2>
        <ul className="product-list">
          {data.products.slice(0, 5).map((product) => (
            <li key={product.id}>{product.title}</li>
          ))}
        </ul>
      </section>
      <a className="back-link" href="/">← Back to exercises</a>
    </main>
  );
}
