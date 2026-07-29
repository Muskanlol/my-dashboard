import Box from '@mui/material/Box';
import { DataGrid } from '@mui/x-data-grid';
import axios from 'axios';
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Dialog, DialogBackdrop, DialogPanel } from '@headlessui/react';

export default function CategoryList() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);

  const [isEditOpen, setEditOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editLoading, setEditLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    image: '',
    description: ''
  });
  const [isUpdating, setUpdating] = useState(false);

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

  const handleView = (id) => {
    setModalLoading(true);
    setIsModalOpen(true);

    axios
      .get(`https://6a477aa6abfcbaade1188546.mockapi.io/Category/${id}`)
      .then((res) => {
        setSelectedCategory(res.data);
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
      .get(`https://6a477aa6abfcbaade1188546.mockapi.io/Category/${id}`)
      .then((res) => {
        setFormData({
          name: res.data.name || '',
          image: res.data.image || '',
          description: res.data.description || ''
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

    axios
      .put(`https://6a477aa6abfcbaade1188546.mockapi.io/Category/${editId}`, formData)
      .then((res) => {
        setCategories((prev) =>
          prev.map((item) => (item.id === editId ? res.data : item))
        );
        setUpdating(false);
        setEditOpen(false);
        setEditId(null);
      })
      .catch((err) => {
        console.error("Error updating category:", err);
        setUpdating(false);
      });
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete the category "${name}"?`)) {
      axios
        .delete(`https://6a477aa6abfcbaade1188546.mockapi.io/Category/${id}`)
        .then(() => {
          (`${name} deleted successfully!!`)
          setCategories(categories.filter(item => item.id !== id));
        })
        .catch((err) => {
          console.error("Error deleting category:", err);
        });
    }
  };

  const columns = [
    { field: 'id', headerName: 'ID', width: 90 },
    { field: 'name', headerName: 'Category Name', width: 200 },
    {
      field: 'image',
      headerName: 'Image',
      width: 100,
      renderCell: (params) => (
        <img
          src={params.value}
          alt={params.row.name}
          style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }}
        />
      )
    },
    {
      field: 'description',
      headerName: 'Description',
      width: 400,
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
        <h1 className="text-3xl font-bold text-gray-900">Category</h1>
        <p className="text-teal-500 text-sm mt-1">View, Edit and Delete Category</p>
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
          rows={categories}
          columns={columns}
          initialState={{ pagination: { paginationModel: { pageSize: 5 } } }}
          pageSizeOptions={[5, 10, 25]}
          checkboxSelection
          disableRowSelectionOnClick
          loading={categories.length === 0}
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
            ) : selectedCategory ? (
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">ID: {selectedCategory.id}</span>
                    <h3 className="text-2xl font-bold leading-6 text-gray-900 mt-1">{selectedCategory.name}</h3>
                  </div>
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="text-gray-400 hover:text-gray-600 text-xl font-bold"
                  >
                    &times;
                  </button>
                </div>

                <div className="flex flex-col gap-4">
                  {selectedCategory.image && (
                    <img
                      src={selectedCategory.image}
                      className="w-full h-48 object-cover rounded-xl shadow-inner"
                      alt={selectedCategory.name}
                    />
                  )}
                  <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 p-3 rounded-lg border border-gray-100">
                    {selectedCategory.description || "No description provided."}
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
              <h3 className="text-2xl font-bold leading-6 text-gray-900">Edit Category</h3>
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