const getProducts = async () => {
  const res = await fetch(`https://my-server-n1p2.onrender.com/products`);
  const data = res.json();
  return data;
};

const HomePage = async () => {
  const products = await getProducts();

  return (
    <div className="container px-5 mx-auto py-5 md:py-20">
      <h2 className="font-bold text-4xl">Products</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 py-5 md:py-20">
        {products.map((product) => {
          return (
            <div
              className="p-5 border-2 border-b-cyan-800 rounded-xl"
              key={product.id}
            >
              <h2>Name: {product.name}</h2>
              <h2>Brand: {product.brand}</h2>
              <h2>Category: {product.category}</h2>
              <h2>Price: {product.price}</h2>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HomePage;
