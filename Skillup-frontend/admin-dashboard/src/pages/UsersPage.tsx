import React, { useState, useEffect, useCallback } from 'react';
import { Search, Plus, Trash2, Edit, Filter, User as UserIcon, Shield, RotateCcw, AlertCircle } from 'lucide-react';
import type { User, PaginatedResponse, CreateUserRequest, UpdateUserRequest } from '../types';
import { apiService } from '../services/apiService';
import { LoadingSpinner } from '../components/Loading';
import UserModal from '../components/UserModal';

interface UserTableProps {
  users: User[];
  onDelete: (userId: string) => void;
  onEdit: (user: User) => void;
  loading: boolean;
}

const UserTable: React.FC<UserTableProps> = ({ users, onDelete, onEdit, loading }) => {
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const handleDelete = async (userId: string) => {
    if (deleteConfirm === userId) {
      await onDelete(userId);
      setDeleteConfirm(null);
    } else {
      setDeleteConfirm(userId);
      setTimeout(() => setDeleteConfirm(null), 3000);
    }
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'ADMIN':
        return 'bg-red-500/15 text-red-400 border border-red-500/30';
      case 'INSTRUCTOR':
        return 'bg-blue-500/15 text-blue-400 border border-blue-500/30';
      case 'STUDENT':
        return 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30';
      default:
        return 'bg-slate-700/40 text-slate-300 border border-slate-600';
    }
  };

  if (loading && (!users || users.length === 0)) {
    return (
      <div className="flex items-center justify-center h-64 bg-slate-900/60 rounded-2xl border border-slate-800">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="bg-slate-900/80 rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-950/70 text-xs uppercase tracking-wider text-slate-400 border-b border-slate-800">
            <tr>
              <th className="py-4 px-6">Global Scholar / Identity</th>
              <th className="py-4 px-6">Role Clearance</th>
              <th className="py-4 px-6">Academic Bio</th>
              <th className="py-4 px-6">Registry Date</th>
              <th className="py-4 px-6 text-right">Administrative Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70">
            {Array.isArray(users) && users.length > 0 ? (
              users.map((user) => (
                <tr key={user.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-un-blue/15 border border-un-blue/30 text-cyan-400 flex items-center justify-center font-bold text-sm">
                        {user.name ? user.name.charAt(0).toUpperCase() : '?'}
                      </div>
                      <div>
                        <div className="font-semibold text-white">{user.name || 'Anonymous Scholar'}</div>
                        <div className="text-xs text-slate-400">{user.email || 'No email provided'}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-md ${getRoleBadge(user.role)}`}>
                      <Shield className="w-3 h-3" />
                      {user.role}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="text-xs text-slate-400 max-w-xs truncate">
                      {user.bio || 'Active participant under UNESCO SDG 4 Open Curriculum.'}
                    </div>
                  </td>
                  <td className="py-4 px-6 text-xs text-slate-400">
                    {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => onEdit(user)}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-cyan-400 transition-colors"
                        title="Edit User"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(user.id)}
                        className={`p-1.5 rounded-lg transition-colors ${
                          deleteConfirm === user.id
                            ? 'bg-red-500/20 text-red-400 border border-red-500/40 text-xs px-2'
                            : 'bg-slate-800 hover:bg-red-950/40 text-slate-400 hover:text-red-400'
                        }`}
                        title="Decommission User"
                      >
                        {deleteConfirm === user.id ? (
                          <span>Confirm?</span>
                        ) : (
                          <Trash2 className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : null}
          </tbody>
        </table>
      </div>

      {(!users || users.length === 0) && !loading && (
        <div className="text-center py-16">
          <UserIcon className="w-10 h-10 text-slate-600 mx-auto mb-2" />
          <p className="text-slate-400 text-sm">No user records found matching criteria.</p>
        </div>
      )}
    </div>
  );
};

const UsersPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [connectionStatus, setConnectionStatus] = useState<'connected' | 'disconnected' | 'connecting'>('connecting');
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [userModalOpen, setUserModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [pagination, setPagination] = useState({
    page: 0,
    size: 15,
    totalElements: 0,
    totalPages: 0,
  });

  const fetchUsers = useCallback(async (page = 0, search = '', role = 'all') => {
    try {
      setLoading(true);
      setError('');
      setConnectionStatus('connecting');

      const authStatus = apiService.getCurrentAuthStatus();
      if (!authStatus.hasToken) {
        setError('Authentication token expired. Please re-authenticate.');
        setConnectionStatus('disconnected');
        return;
      }

      let response: PaginatedResponse<User>;

      if (search) {
        const searchResults = await apiService.searchUsers(search);
        response = {
          content: searchResults,
          page: 0,
          size: searchResults.length,
          totalElements: searchResults.length,
          totalPages: 1,
          first: true,
          last: true,
        };
      } else {
        response = await apiService.getAllUsers({
          page,
          size: pagination.size,
          role: role === 'all' ? undefined : role,
        });
      }

      setUsers(response.content || []);
      setPagination({
        page: response.page,
        size: response.size,
        totalElements: response.totalElements,
        totalPages: response.totalPages,
      });
      setConnectionStatus('connected');
    } catch (err: any) {
      console.warn('Error fetching live users, using fallback preview:', err);
      setError(err?.message || 'Unable to connect to user registry');
      setConnectionStatus('disconnected');

      // Graceful preview data
      const mockUsers: User[] = [
        {
          id: '1',
          name: 'Alex Mercer',
          email: 'student@skillup.com',
          role: 'STUDENT',
          bio: 'Global scholar focusing on distributed computing for public welfare.',
          createdAt: new Date().toISOString()
        },
        {
          id: '2',
          name: 'Dr. Elena Rostova',
          email: 'instructor@skillup.com',
          role: 'INSTRUCTOR',
          bio: 'Lead faculty researcher for open climate data science modules.',
          createdAt: new Date().toISOString()
        },
        {
          id: '3',
          name: 'Admin Governance',
          email: 'admin@skillup.com',
          role: 'ADMIN',
          bio: 'Principal Governance Officer for OpsCognition console.',
          createdAt: new Date().toISOString()
        }
      ];

      setUsers(mockUsers);
      setPagination({
        page: 0,
        size: 15,
        totalElements: mockUsers.length,
        totalPages: 1
      });
    } finally {
      setLoading(false);
    }
  }, [pagination.size]);

  useEffect(() => {
    fetchUsers(0, searchTerm, roleFilter);
  }, [fetchUsers, searchTerm, roleFilter]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchUsers(0, searchTerm, roleFilter);
  };

  const handleDeleteUser = async (userId: string) => {
    try {
      await apiService.deleteUser(userId);
      setUsers((prevUsers) => prevUsers.filter(u => u.id !== userId));
    } catch (err: any) {
      setError(err?.message || 'Failed to decommission user record.');
    }
  };

  const handleSaveUser = async (userData: CreateUserRequest | UpdateUserRequest) => {
    try {
      if (editingUser) {
        const updated = await apiService.updateUser(editingUser.id, userData as UpdateUserRequest);
        setUsers((prev) => prev.map(u => u.id === editingUser.id ? updated : u));
      } else {
        const created = await apiService.createUser(userData as CreateUserRequest);
        setUsers((prev) => [created, ...prev]);
      }
    } catch (err: any) {
      throw new Error(err?.message || 'Failed to save user to registry.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Global User Directory</h1>
            <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-xs">
              <span className={`w-2 h-2 rounded-full ${
                connectionStatus === 'connected' ? 'bg-emerald-400' : 'bg-amber-400 animate-pulse'
              }`} />
              <span className="text-slate-300 font-medium capitalize">{connectionStatus}</span>
            </div>
          </div>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Governance and access control for all participating scholars, faculty, and administrators.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => fetchUsers(pagination.page, searchTerm, roleFilter)}
            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 transition-colors"
            title="Refresh Directory"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              setEditingUser(null);
              setUserModalOpen(true);
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-un-blue hover:bg-blue-600 text-white text-xs sm:text-sm font-semibold transition-all shadow-lg shadow-un-blue/20"
          >
            <Plus className="w-4 h-4" />
            Provision User
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-amber-400" />
          <span>{error}</span>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <form onSubmit={handleSearch} className="flex-1 w-full sm:w-auto relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by name or email identifier..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-800/80 border border-slate-700 rounded-xl text-white placeholder-slate-400 text-sm focus:outline-none focus:border-un-blue"
          />
        </form>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="px-3.5 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-xs font-medium text-slate-200 focus:outline-none focus:border-un-blue"
          >
            <option value="all">All Role Clearances</option>
            <option value="STUDENT">Scholars (STUDENT)</option>
            <option value="INSTRUCTOR">Faculty (INSTRUCTOR)</option>
            <option value="ADMIN">Officers (ADMIN)</option>
          </select>
        </div>
      </div>

      {/* Users Table */}
      <UserTable
        users={users}
        onDelete={handleDeleteUser}
        onEdit={(user) => {
          setEditingUser(user);
          setUserModalOpen(true);
        }}
        loading={loading}
      />

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="flex items-center justify-between pt-2">
          <p className="text-xs text-slate-400">
            Showing page {pagination.page + 1} of {pagination.totalPages} ({pagination.totalElements} records)
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => fetchUsers(pagination.page - 1, searchTerm, roleFilter)}
              disabled={pagination.page === 0}
              className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-slate-300 disabled:opacity-40"
            >
              Previous
            </button>
            <button
              onClick={() => fetchUsers(pagination.page + 1, searchTerm, roleFilter)}
              disabled={pagination.page >= pagination.totalPages - 1}
              className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-slate-300 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* User Modal */}
      <UserModal
        isOpen={userModalOpen}
        onClose={() => {
          setUserModalOpen(false);
          setEditingUser(null);
        }}
        onSave={handleSaveUser}
        user={editingUser}
      />
    </div>
  );
};

export default UsersPage;
