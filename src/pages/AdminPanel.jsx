import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Upload,
  BarChart3,
  Package,
  Users,
  DollarSign,
  Star
} from 'lucide-react';
import api from '../config/api';
import AddJewelryModal from '../components/AddJewelryModal';
import EditJewelryModal from '../components/EditJewelryModal';
import toast from 'react-hot-toast';

const AdminPanel = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedJewelry, setSelectedJewelry] = useState(null);
  const [currentTab, setCurrentTab] = useState('dashboard');
  const queryClient = useQueryClient();

  // Fetch admin dashboard stats
  const { data: stats, isLoading: statsLoading } = useQuery(
    'adminStats',
    () => api.get('/admin/dashboard/stats').then(res => res.data),
    { staleTime: 5 * 60 * 1000 }
  );

  // Fetch all jewelry for admin
  const { data: jewelryData, isLoading: jewelryLoading } = useQuery(
    'adminJewelry',
    () => api.get('/admin/jewelry').then(res => res.data),
    { staleTime: 2 * 60 * 1000 }
  );

  // Delete jewelry mutation
  const deleteMutation = useMutation(
    (id) => api.delete(`/admin/jewelry/${id}`),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('adminJewelry');
        toast.success('Jewelry deleted successfully');
      },
      onError: () => {
        toast.error('Failed to delete jewelry');
      }
    }
  );

  // Toggle status mutation
  const toggleStatusMutation = useMutation(
    ({ id, isActive }) => api.patch(`/admin/jewelry/${id}/toggle-status`, { isActive }),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('adminJewelry');
        toast.success('Status updated successfully');
      },
      onError: () => {
        toast.error('Failed to update status');
      }
    }
  );

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this jewelry item?')) {
      deleteMutation.mutate(id);
    }
  };

  const handleEdit = (jewelry) => {
    setSelectedJewelry(jewelry);
    setIsEditModalOpen(true);
  };

  const tabs = [
    { id: 'dashboard', name: 'Dashboard', icon: BarChart3 },
    { id: 'jewelry', name: 'Jewelry Management', icon: Package },
    { id: 'users', name: 'Users', icon: Users },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
          <p className="text-gray-600 mt-2">Manage your jewelry showcase website</p>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setCurrentTab(tab.id)}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  currentTab === tab.id
                    ? 'border-yellow-500 text-yellow-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon className="w-4 h-4 inline mr-2" />
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Dashboard Tab */}
        {currentTab === 'dashboard' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            {/* Stats Cards */}
            {statsLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="bg-white p-6 rounded-lg shadow animate-pulse">
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
                    <div className="h-8 bg-gray-200 rounded w-1/2"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-lg shadow">
                  <div className="flex items-center">
                    <Package className="w-8 h-8 text-blue-600" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Total Items</p>
                      <p className="text-2xl font-bold text-gray-900">{stats?.overview?.totalItems || 0}</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white p-6 rounded-lg shadow">
                  <div className="flex items-center">
                    <Eye className="w-8 h-8 text-green-600" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Active Items</p>
                      <p className="text-2xl font-bold text-gray-900">{stats?.overview?.activeItems || 0}</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white p-6 rounded-lg shadow">
                  <div className="flex items-center">
                    <Star className="w-8 h-8 text-yellow-600" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Featured Items</p>
                      <p className="text-2xl font-bold text-gray-900">{stats?.overview?.featuredItems || 0}</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white p-6 rounded-lg shadow">
                  <div className="flex items-center">
                    <DollarSign className="w-8 h-8 text-green-600" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Total Value</p>
                      <p className="text-2xl font-bold text-gray-900">
                        ${stats?.overview?.totalValue?.toLocaleString() || 0}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Category and Material Stats */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Category Distribution</h3>
                {stats?.categoryStats?.map((cat) => (
                  <div key={cat._id} className="flex justify-between items-center py-2">
                    <span className="text-gray-600 capitalize">{cat._id}</span>
                    <span className="font-semibold">{cat.count} items</span>
                  </div>
                ))}
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Material Distribution</h3>
                {stats?.materialStats?.map((mat) => (
                  <div key={mat._id} className="flex justify-between items-center py-2">
                    <span className="text-gray-600 capitalize">{mat._id.replace('_', ' ')}</span>
                    <span className="font-semibold">{mat.count} items</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Jewelry Management Tab */}
        {currentTab === 'jewelry' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            {/* Add Jewelry Button */}
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Jewelry Management</h2>
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 transition-colors flex items-center"
              >
                <Plus className="w-5 h-5 mr-2" />
                Add New Jewelry
              </button>
            </div>

            {/* Jewelry Table */}
            {jewelryLoading ? (
              <div className="bg-white rounded-lg shadow animate-pulse">
                <div className="h-64 bg-gray-200 rounded-t-lg"></div>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Item
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Category
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Price
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {jewelryData?.map((item) => (
                        <tr key={item._id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <img
                                src={item.images?.[0]?.url || 'https://via.placeholder.com/40x40'}
                                alt={item.name}
                                className="w-10 h-10 rounded-lg object-cover"
                              />
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900">{item.name}</div>
                                <div className="text-sm text-gray-500">{item.material}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800 capitalize">
                              {item.category}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            ${item.price?.toLocaleString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                              item.isActive 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-red-100 text-red-800'
                            }`}>
                              {item.isActive ? 'Active' : 'Inactive'}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                            <button
                              onClick={() => handleEdit(item)}
                              className="text-blue-600 hover:text-blue-900"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => toggleStatusMutation.mutate({ id: item._id, isActive: !item.isActive })}
                              className="text-green-600 hover:text-green-900"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDelete(item._id)}
                              className="text-red-600 hover:text-red-900"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* Users Tab */}
        {currentTab === 'users' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <h2 className="text-2xl font-bold text-gray-900">User Management</h2>
            <div className="bg-white rounded-lg shadow p-6">
              <p className="text-gray-600">User management features coming soon...</p>
            </div>
          </motion.div>
        )}
      </div>

      {/* Modals */}
      {isAddModalOpen && (
        <AddJewelryModal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onSuccess={() => {
            setIsAddModalOpen(false);
            queryClient.invalidateQueries('adminJewelry');
          }}
        />
      )}

      {isEditModalOpen && selectedJewelry && (
        <EditJewelryModal
          isOpen={isEditModalOpen}
          jewelry={selectedJewelry}
          onClose={() => {
            setIsEditModalOpen(false);
            setSelectedJewelry(null);
          }}
          onSuccess={() => {
            setIsEditModalOpen(false);
            setSelectedJewelry(null);
            queryClient.invalidateQueries('adminJewelry');
          }}
        />
      )}
    </div>
  );
};

export default AdminPanel;
