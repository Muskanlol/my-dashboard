import { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function AddProduct() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    image: '',
    description: '',
    categoryId: '',
    material: '',
    price: '',
    discount: '',
    quantitysold: '',
    tags: '',
    avgRating: ''
  });

  useEffect(() => {
    axios
      .get("https://6a477aa6abfcbaade1188546.mockapi.io/Category")
      .then((res) => {
        setCategories(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const totalRevenue = useMemo(() => {
    const price = parseFloat(formData.price) || 0;
    const discount = parseFloat(formData.discount) || 0;
    const sold = parseFloat(formData.quantitysold) || 0;
    const net = Math.max(price - discount, 0);
    return (net * sold).toFixed(2);
  }, [formData.price, formData.discount, formData.quantitysold]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      tags: formData.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      price: formData.price === '' ? '' : Number(formData.price),
      discount: formData.discount === '' ? '' : Number(formData.discount),
      quantitysold: formData.quantitysold === '' ? '' : Number(formData.quantitysold),
      avgRating: formData.avgRating === '' ? '' : Number(formData.avgRating),
      totalRevenue: Number(totalRevenue),
    };

    axios
      .post('https://6a477d3aabfcbaade1188a49.mockapi.io/products', payload)
      .then(() => {
        navigate('/prodList');
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const inputClass =
    "block w-full rounded-md bg-white px-3 py-2 text-sm text-gray-900 border border-gray-300 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500";

  return (
    <div className="min-h-full bg-gray-50 px-6 py-10 lg:px-8">
      <div className="mx-auto max-w-4xl">

        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Add Product</h1>
          <p className="text-teal-500 text-sm mt-1">Create or add product here!!</p>
        </div>

        <div className="mb-6">
          <Link to="/dashboard">
            <button className="flex items-center gap-1 border-2 bg-white px-4 py-2 rounded hover:bg-gray-100 text-sm text-gray-600">
              👺 Dashboard
            </button>
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          <fieldset className="border border-teal-600 rounded-lg px-5 pb-5 pt-3">
            <legend className="px-2 text-sm font-semibold text-teal-700">
              Product Information
            </legend>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                name="name"
                type="text"
                required
                placeholder="Product Name"
                value={formData.name}
                onChange={handleChange}
                className={inputClass}
              />
              <input
                name="image"
                type="text"
                required
                placeholder="Product Image"
                value={formData.image}
                onChange={handleChange}
                className={inputClass}
              />
              <textarea
                name="description"
                rows="2"
                required
                placeholder="Product Description"
                value={formData.description}
                onChange={handleChange}
                className={`${inputClass} md:col-span-2`}
              />
              <input
                name="material"
                type="text"
                required
                placeholder="Product Material"
                value={formData.material}
                onChange={handleChange}
                className={inputClass}
              />
              <input
                name="price"
                type="number"
                min="0"
                step="0.01"
                required
                placeholder="Product Price"
                value={formData.price}
                onChange={handleChange}
                className={inputClass}
              />
              <input
                name="discount"
                type="number"
                min="0"
                step="0.01"
                required
                placeholder="Product Discount"
                value={formData.discount}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
          </fieldset>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <fieldset className="border border-teal-600 rounded-lg px-5 pb-5 pt-3">
              <legend className="px-2 text-sm font-semibold text-teal-700">
                Product Category
              </legend>
              <select
                name="categoryId"
                required
                value={formData.categoryId}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Product Category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </fieldset>

            <fieldset className="border border-teal-600 rounded-lg px-5 pb-5 pt-3">
              <legend className="px-2 text-sm font-semibold text-teal-700">
                Sales Information
              </legend>
              <div className="grid grid-cols-2 gap-4">
                <input
                  name="quantitysold"
                  type="number"
                  min="0"
                  required
                  placeholder="Quantity Sold"
                  value={formData.quantitysold}
                  onChange={handleChange}
                  className={inputClass}
                />
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Total Revenue</label>
                  <input
                    type="text"
                    readOnly
                    value={totalRevenue}
                    className="block w-full rounded-md bg-gray-100 px-3 py-2 text-sm text-gray-700 border border-gray-300 cursor-not-allowed"
                  />
                </div>
              </div>
            </fieldset>
          </div>
          
          <fieldset className="border border-teal-600 rounded-lg px-5 pb-5 pt-3">
            <legend className="px-2 text-sm font-semibold text-teal-700">
              Additional Information
            </legend>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <input
                  name="tags"
                  type="text"
                  placeholder="Tags"
                  value={formData.tags}
                  onChange={handleChange}
                  className={inputClass}
                />
                <p className="text-xs text-gray-400 mt-1">
                  Separate each tag with comma between them eg: black, cotton, jeans
                </p>
              </div>
              <input
                name="avgRating"
                type="number"
                min="0"
                max="5"
                step="0.1"
                placeholder="avgRating"
                value={formData.avgRating}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
          </fieldset>

          <div>
            <button
              type="submit"
              className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}