import Box from '@mui/material/Box';
import { DataGrid } from '@mui/x-data-grid';
import axios from 'axios';
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Dialog, DialogBackdrop, DialogPanel } from '@headlessui/react';

export default function ProductList() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);

  const [isEditOpen, setEditOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editLoading, setEditLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    image: '',
    description: '',
    categoryId: '',
    material: '',
    price: '',
    discount: '',
    quantitysold: '',
    tags: ''
  });
  const [isUpdating, setUpdating] = useState(false);

  useEffect(() => {
    axios
      .get("https://6a477aa6abfcbaade1188546.mockapi.io/Category/")
      .then((res) => {
        setCategories(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  useEffect(() => {
    axios
      .get("https://6a477d3aabfcbaade1188a49.mockapi.io/products/")
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  const getCategoryName = (categoryId) => {
    const match = categories.find((c) => String(c.id) === String(categoryId));
    return match ? match.name : '-';
  };

  const handleView = (id) => {
    setModalLoading(true);
    setIsModalOpen(true);

    axios
      .get(`https://6a477d3aabfcbaade1188a49.mockapi.io/products/${id}`)
      .then((res) => {
        setSelectedProduct(res.data);
        setModalLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setModalLoading(false);
      });
  };

  const handleEdit = (id) => {
    setEditId(id);
    setEditLoading(true);
    setEditOpen(true);

    axios
      .get(`https://6a477d3aabfcbaade1188a49.mockapi.io/products/${id}`)
      .then((res) => {
        setFormData({
          name: res.data.name || '',
          image: res.data.image || '',
          description: res.data.description || '',
          categoryId: res.data.categoryId || '',
          material: res.data.material || '',
          price: res.data.price || '',
          discount: res.data.discount || '',
          quantitysold: res.data.quantitysold || '',
          tags: Array.isArray(res.data.tags) ? res.data.tags.join(', ') : (res.data.tags || '')
        });
        setEditLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setEditLoading(false);
      });
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = () => {
    setUpdating(true);

    const payload = {
      ...formData,
      tags: formData.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      price: formData.price === '' ? '' : Number(formData.price),
      discount: formData.discount === '' ? '' : Number(formData.discount),
      quantitysold: formData.quantitysold === '' ? '' : Number(formData.quantitysold),
    };

    axios
      .put(`https://6a477d3aabfcbaade1188a49.mockapi.io/products/${editId}`, payload)
      .then((res) => {
        setProducts((prev) =>
          prev.map((item) => (item.id === editId ? res.data : item))
        );
        setUpdating(false);
        setEditOpen(false);
        setEditId(null);
      })
      .catch((err) => {
        console.error("Error updating product:", err);
        setUpdating(false);
      });
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete the product "${name}"?`)) {
      axios
        .delete(`https://6a477d3aabfcbaade1188a49.mockapi.io/products/${id}`)
        .then(() => {
          setProducts(products.filter(item => item.id !== id));
        })
        .catch((err) => {
          console.error("Error deleting product:", err);
        });
    }
  };

  const columns = [
    { field: 'id', headerName: 'ID', width: 90 },
    { field: 'name', headerName: 'Product Name', width: 180 },
    {
      field: 'image',
      headerName: 'Image',
      width: 90,
      renderCell: (params) => (
        <img
          src={params.value}
          alt={params.row.name}
          style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }}
        />
      )
    },
    {
      field: 'categoryId',
      headerName: 'Category',
      width: 150,
      renderCell: (params) => (
        <span className="truncate">
          {getCategoryName(params.row.categoryId)}
        </span>
      )
    },
    { field: 'material', headerName: 'Material', width: 120 },
    { field: 'price', headerName: 'Price', width: 90 },
    { field: 'discount', headerName: 'Disc...', width: 90 },
    { field: 'quantitysold', headerName: 'Sold', width: 90 },
    {
      field: 'tags',
      headerName: 'Tags',
      width: 180,
      renderCell: (params) => (
        <span className="truncate">
          {Array.isArray(params.row.tags) ? params.row.tags.join(', ') : params.row.tags}
        </span>
      )
    },
    {
      field: 'description',
      headerName: 'Description',
      width: 300,
      renderCell: (params) => (
        <span className="truncate">
          {params.value?.length > 60 ? params.value.substring(0, 60) + '...' : params.value}
        </span>
      )
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 150,
      sortable: false,
      renderCell: (params) => (
        <div className="flex gap-2 items-center h-full">

          <button
            onClick={() => handleView(params.row.id)}
            className="rounded-md bg-gray-800 px-2.5 py-1.5 text-sm font-semibold text-white hover:bg-gray-700"
          >
            👁️
          </button>

          <button
            className="p-1 hover:text-green-500"
            onClick={() => handleEdit(params.row.id)}
          >✏️</button>

          <button
            onClick={() => handleDelete(params.row.id, params.row.name)}
            className="p-1 hover:text-red-600 transition-colors text-lg"
            title="Delete"
          >
            🗑️
          </button>

          </div>
      )
    },
  ];

  return (
    <div className="p-8 bg-gray-50 min-h-screen">

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Products</h1>
        <p className="text-teal-500 text-sm mt-1">View, Edit and Delete Products</p>
      </div>

      <div className="flex gap-4 mb-4 text-sm text-gray-600">
        <Link to="/dashboard">
          <button className="flex items-center gap-1 hover:text-gray-900 border-2 bg-white pl-2 pr-2 py-1">
            👺 Dashboard
          </button>
        </Link>
      </div>

      <Box sx={{ height: 500, width: '100%' }}>
        <DataGrid
          rows={products}
          columns={columns}
          initialState={{ pagination: { paginationModel: { pageSize: 5 } } }}
          pageSizeOptions={[5, 10, 25]}
          checkboxSelection
          disableRowSelectionOnClick
          loading={products.length === 0}
          sx={{
            '& .MuiDataGrid-cell': { fontSize: '14px' },
            '& .MuiDataGrid-columnHeaders': { backgroundColor: '#f3f4f6', fontWeight: 'bold' },
          }}
        />
      </Box>

      <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
        <DialogBackdrop className="fixed inset-0 bg-black/40 transition-opacity" />

        <div className="fixed inset-0 z-10 w-screen overflow-y-auto flex items-center justify-center p-4">
          <DialogPanel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">

            {modalLoading ? (
              <div className="text-center py-4 text-gray-500">Loading details...</div>
            ) : selectedProduct ? (
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">ID: {selectedProduct.id}</span>
                    <h3 className="text-2xl font-bold leading-6 text-gray-900 mt-1">{selectedProduct.name}</h3>
                  </div>
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="text-gray-400 hover:text-gray-600 text-xl font-bold"
                  >
                    &times;
                  </button>
                </div>

                <div className="flex flex-col gap-4">
                  {selectedProduct.image && (
                    <img
                      src={selectedProduct.image}
                      className="w-full h-48 object-cover rounded-xl shadow-inner"
                      alt={selectedProduct.name}
                    />
                  )}

                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-400 font-semibold">Category:</span>{' '}
                      {getCategoryName(selectedProduct.categoryId)}
                    </div>
                    <div>
                      <span className="text-gray-400 font-semibold">Material:</span>{' '}
                      {selectedProduct.material || '-'}
                    </div>
                    <div>
                      <span className="text-gray-400 font-semibold">Price:</span>{' '}
                      {selectedProduct.price ?? '-'}
                    </div>
                    <div>
                      <span className="text-gray-400 font-semibold">Discount:</span>{' '}
                      {selectedProduct.discount ?? '-'}
                    </div>
                    <div>
                      <span className="text-gray-400 font-semibold">Sold:</span>{' '}
                      {selectedProduct.quantitysold ?? '-'}
                    </div>
                    <div>
                      <span className="text-gray-400 font-semibold">Tags:</span>{' '}
                      {Array.isArray(selectedProduct.tags) ? selectedProduct.tags.join(', ') : (selectedProduct.tags || '-')}
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 p-3 rounded-lg border border-gray-100">
                    {selectedProduct.description || "No description provided."}
                  </p>
                </div>
              </div>
            ) : (
              <div className="text-center py-4 text-red-500">Failed to load data.</div>
            )}

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                className="inline-flex justify-center rounded-md border border-transparent bg-gray-100 px-4 py-2 text-sm font-medium text-gray-900 hover:bg-gray-200 focus:outline-none"
                onClick={() => setIsModalOpen(false)}
              >
                Close
              </button>
            </div>
          </DialogPanel>
        </div>
      </Dialog>

      <Dialog open={isEditOpen} onClose={() => setEditOpen(false)} className="relative z-50">
        <DialogBackdrop className="fixed inset-0 bg-black/40 transition-opacity" />

        <div className="fixed inset-0 z-10 w-screen overflow-y-auto flex items-center justify-center p-4">
          <DialogPanel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">

            <div className="flex justify-between items-start mb-4">
              <h3 className="text-2xl font-bold leading-6 text-gray-900">Edit Product</h3>
              <button
                onClick={() => setEditOpen(false)}
                className="text-gray-400 hover:text-gray-600 text-xl font-bold"
              >
                &times;
              </button>
            </div>

            {editLoading ? (
              <div className="text-center py-4 text-gray-500">Loading details...</div>
            ) : (
              <div className="flex flex-col gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <select
                    name="categoryId"
                    value={formData.categoryId}
                    onChange={handleFormChange}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  >
                    <option value="">Select category</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Material</label>
                    <input
                      type="text"
                      name="material"
                      value={formData.material}
                      onChange={handleFormChange}
                      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                    <input
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleFormChange}
                      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Discount</label>
                    <input
                      type="number"
                      name="discount"
                      value={formData.discount}
                      onChange={handleFormChange}
                      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Sold</label>
                    <input
                      type="number"
                      name="quantitysold"
                      value={formData.quantitysold}
                      onChange={handleFormChange}
                      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tags</label>
                  <input
                    type="text"
                    name="tags"
                    value={formData.tags}
                    onChange={handleFormChange}
                    placeholder="e.g. oversize, t-shirt, cotton"
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                  <input
                    type="text"
                    name="image"
                    value={formData.image}
                    onChange={handleFormChange}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                  {formData.image && (
                    <img
                      src={formData.image}
                      className="mt-2 w-full h-40 object-cover rounded-xl shadow-inner"
                      alt="preview"
                    />
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleFormChange}
                    rows={4}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>
            )}

            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                className="inline-flex justify-center rounded-md border border-transparent bg-gray-100 px-4 py-2 text-sm font-medium text-gray-900 hover:bg-gray-200 focus:outline-none"
                onClick={() => setEditOpen(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isUpdating || editLoading}
                className="inline-flex justify-center rounded-md border border-transparent bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700 focus:outline-none disabled:opacity-50"
                onClick={handleUpdate}
              >
                {isUpdating ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </DialogPanel>
        </div>
      </Dialog>

    </div>
  );
}