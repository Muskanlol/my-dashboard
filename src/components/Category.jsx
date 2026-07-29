import axios from "axios";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

// npm i axios

export default function Category() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("https://6a477aa6abfcbaade1188546.mockapi.io/Category")
      .then((res) => {
        console.log(res.data);
        setProducts(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900">
          Category List
        </h2>
         <div className="mt-4 flex justify-right">
        <Link to="/dashboard">
          <button className="flex items-center gap-1 border-2 bg-white px-4 py-2 rounded hover:bg-gray-100">
            👺 Dashboard
          </button>
        </Link>
      </div>

        <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
          {products.map((product) => (
            <div key={product.id} className="group relative">
              <img
                alt={product.name}
                src={product.image}
                className="aspect-square w-full rounded-md bg-gray-200 object-cover group-hover:opacity-75 lg:aspect-auto lg:h-80"
              />
              <div className="mt-4 flex justify-between">
                <div>
                  <h3 className="text-md text-gray-700">
                    <Link to={`/category/${product.id}`}>
                      <span aria-hidden="true" className="absolute inset-0"/>
                      {product.name}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">{product.color}</p>
                </div>
                <p className="text-sm font-medium text-gray-900">
                  {product.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
