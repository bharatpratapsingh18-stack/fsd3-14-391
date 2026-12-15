import { useEffect, useState } from "react";

const Products = () => {
  const [products, setProducts] = useState([]);
  const loadProducts = async () => {
    try {
      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();
      setProducts(data.products);
      console.log(data.products);
    } catch (error) {
      console.log("Error:", error);
    }
  };
  const productPromise = loadProducts();

  useEffect(() => {
    loadProducts();
  }, []);

 return (
  <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
    <h1 className="text-2xl font-bold text-gray-900 mb-6">
      Total {products.length} Products found
    </h1>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((item, index) => (
        <div
          key={item.id ?? index}
          className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col"
        >
          <img
            src={item.thumbnail}
            alt={item.title}
            className="w-full h-48 object-cover bg-gray-100"
          />

          <div className="p-4 flex flex-col flex-1">
            <h2 className="text-lg font-semibold text-gray-900 line-clamp-1">
              {item.title}
            </h2>

            <p className="text-sm text-gray-600 mt-1 line-clamp-2 flex-1">
              {item.description}
            </p>

            <div className="flex items-center justify-between mt-4 mb-4">
              <h4 className="text-lg font-bold text-gray-900">
                Price: ${item.price}
              </h4>
              <h3 className="text-sm font-medium text-amber-600 bg-amber-50 px-2 py-1 rounded-md">
                ⭐ {item.rating}
              </h3>
            </div>

            <button className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-medium py-2.5 px-4 rounded-lg transition-colors cursor-pointer">
              Add To Cart
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);
};
export default Products;