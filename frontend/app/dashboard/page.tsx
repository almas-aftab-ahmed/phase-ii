'use client';

import { useState, useEffect } from 'react';
import { useAuthContext } from '@/components/AuthProvider';
import { todoAPI } from '@/lib/api';

// Define the Todo type
type Todo = {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
};

// Define filter types
type FilterType = 'all' | 'completed' | 'pending';
type SortType = 'newest' | 'oldest';

export default function DashboardPage() {
  const { isAuthenticated, logout, user } = useAuthContext();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState({ title: '', description: '' });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingText, setEditingText] = useState('');
  const [editingDescription, setEditingDescription] = useState('');
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<FilterType>('all');
  const [sort, setSort] = useState<SortType>('newest');
  const [error, setError] = useState<string | null>(null);

  // Apply filters and sorting
  const filteredAndSortedTodos = todos
    .filter(todo => {
      if (filter === 'completed') return todo.completed;
      if (filter === 'pending') return !todo.completed;
      return true;
    })
    .sort((a, b) => {
      if (sort === 'newest') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      } else {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
    });

  // Fetch todos when the component mounts
  useEffect(() => {
    if (!isAuthenticated) return;

    const fetchTodos = async () => {
      try {
        // Get the token from localStorage
        const token = localStorage.getItem('token');
        if (!token) {
          throw new Error('No authentication token found');
        }

        const data = await todoAPI.getAll(token);
        setTodos(data);
      } catch (error: any) {
        console.error('Error fetching todos:', error);
        setError(error.message || 'Failed to load tasks');
      } finally {
        setLoading(false);
      }
    };

    fetchTodos();
  }, [isAuthenticated]);

  const addTodo = async () => {
    if (!newTodo.title.trim()) return;

    try {
      // Get the token from localStorage
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      const createdTodo = await todoAPI.create(token, newTodo);
      setTodos([createdTodo, ...todos]);
      setNewTodo({ title: '', description: '' });
    } catch (error: any) {
      console.error('Error adding todo:', error);
      setError(error.message || 'Failed to add task');
    }
  };

  const toggleTodo = async (id: number) => {
    try {
      // Get the token from localStorage
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      const updatedTodo = await todoAPI.toggleComplete(token, id);
      setTodos(todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      ));
    } catch (error: any) {
      console.error('Error toggling todo:', error);
      setError(error.message || 'Failed to update task');
    }
  };

  const startEditing = (todo: Todo) => {
    setEditingId(todo.id);
    setEditingText(todo.title);
    setEditingDescription(todo.description || '');
  };

  const saveEdit = async () => {
    if (editingId === null) return;

    try {
      // Get the token from localStorage
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      const updatedTodo = await todoAPI.update(token, editingId, {
        title: editingText,
        description: editingDescription,
      });

      setTodos(todos.map(todo =>
        todo.id === editingId
          ? { ...todo, title: editingText, description: editingDescription, updatedAt: new Date().toISOString() }
          : todo
      ));
      setEditingId(null);
    } catch (error: any) {
      console.error('Error saving edited todo:', error);
      setError(error.message || 'Failed to update task');
    }
  };

  const deleteTodo = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      // Get the token from localStorage
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      await todoAPI.delete(token, id);
      setTodos(todos.filter(todo => todo.id !== id));
    } catch (error: any) {
      console.error('Error deleting todo:', error);
      setError(error.message || 'Failed to delete task');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-violet-50 flex items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600 mb-4"></div>
          <p className="text-gray-600">Loading your tasks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-violet-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200/50 py-4 px-6 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="h-10 w-10 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">T</span>
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Taskify
            </h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <span className="text-gray-700 hidden md:block">Hi, {user?.name || 'User'}!</span>
            <button
              onClick={logout}
              className="text-gray-600 hover:text-indigo-600 transition-colors font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto py-8 px-4 sm:px-6">
        {/* Stats Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white/70 backdrop-blur-sm rounded-xl p-5 border border-gray-200/50 shadow-sm">
            <h3 className="text-gray-500 text-sm font-medium">Total Tasks</h3>
            <p className="text-2xl font-bold text-gray-800">{todos.length}</p>
          </div>
          <div className="bg-white/70 backdrop-blur-sm rounded-xl p-5 border border-gray-200/50 shadow-sm">
            <h3 className="text-gray-500 text-sm font-medium">Completed</h3>
            <p className="text-2xl font-bold text-green-600">{todos.filter(t => t.completed).length}</p>
          </div>
          <div className="bg-white/70 backdrop-blur-sm rounded-xl p-5 border border-gray-200/50 shadow-sm">
            <h3 className="text-gray-500 text-sm font-medium">Pending</h3>
            <p className="text-2xl font-bold text-indigo-600">{todos.filter(t => !t.completed).length}</p>
          </div>
        </div>

        {/* Add Todo Form */}
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-gray-200/50 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Add New Task</h2>
          <div className="flex flex-col space-y-4">
            <input
              type="text"
              value={newTodo.title}
              onChange={(e) => setNewTodo({...newTodo, title: e.target.value})}
              placeholder="What needs to be done?"
              className="px-4 py-3 border border-gray-300/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-transparent bg-white/50 backdrop-blur-sm transition-all"
              onKeyDown={(e) => e.key === 'Enter' && addTodo()}
            />
            <textarea
              value={newTodo.description}
              onChange={(e) => setNewTodo({...newTodo, description: e.target.value})}
              placeholder="Add details (optional)"
              className="px-4 py-3 border border-gray-300/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-transparent bg-white/50 backdrop-blur-sm transition-all"
              rows={2}
            />
            <button
              onClick={addTodo}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-3 rounded-xl hover:opacity-90 transition-all font-medium"
            >
              Add Task
            </button>
          </div>
        </div>

        {/* Filters and Sorting */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
          <div className="flex space-x-2">
            {(['all', 'completed', 'pending'] as FilterType[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  filter === f
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white/70 text-gray-700 hover:bg-gray-100/70'
                }`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
          
          <div className="flex items-center space-x-2">
            <span className="text-gray-600 text-sm">Sort by:</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortType)}
              className="bg-white/70 border border-gray-300/50 rounded-full px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            >
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
            </select>
          </div>
        </div>

        {/* Todo List */}
        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Your Tasks</h2>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          )}

          {filteredAndSortedTodos.length === 0 ? (
            <div className="text-center py-12 bg-white/50 backdrop-blur-sm rounded-2xl border border-gray-200/50">
              <div className="text-5xl mb-4">🎉</div>
              <h3 className="text-xl font-medium text-gray-800 mb-2">You have no tasks yet ✨</h3>
              <p className="text-gray-600">Add a new task to get started</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredAndSortedTodos.map((todo) => (
                <div
                  key={todo.id}
                  className={`p-5 rounded-2xl border transition-all duration-300 ${
                    todo.completed
                      ? 'bg-green-50/50 border-green-200/50'
                      : 'bg-white/70 border-gray-200/50'
                  } shadow-sm hover:shadow-md backdrop-blur-sm`}
                >
                  {editingId === todo.id ? (
                    <div className="space-y-3">
                      <input
                        type="text"
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50 bg-white/50 backdrop-blur-sm"
                        autoFocus
                      />
                      <textarea
                        value={editingDescription}
                        onChange={(e) => setEditingDescription(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50 bg-white/50 backdrop-blur-sm"
                        rows={2}
                      />
                      <div className="flex space-x-2">
                        <button
                          onClick={saveEdit}
                          className="bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700 transition text-sm"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          className="bg-gray-500 text-white px-3 py-1 rounded-lg hover:bg-gray-600 transition text-sm"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-start">
                      <input
                        type="checkbox"
                        checked={todo.completed}
                        onChange={() => toggleTodo(todo.id)}
                        className="mt-1 mr-3 h-5 w-5 text-indigo-600 rounded focus:ring-indigo-500 accent-indigo-600"
                      />
                      <div className="flex-grow">
                        <h3 className={`font-medium ${
                          todo.completed 
                            ? 'line-through text-gray-500' 
                            : 'text-gray-800'
                        }`}>
                          {todo.title}
                        </h3>
                        {todo.description && (
                          <p className={`mt-2 text-sm ${
                            todo.completed 
                              ? 'line-through text-gray-400' 
                              : 'text-gray-600'
                          }`}>
                            {todo.description}
                          </p>
                        )}
                        <div className="flex justify-between items-center mt-3">
                          <span className="text-xs text-gray-500">
                            {new Date(todo.createdAt).toLocaleDateString()}
                          </span>
                          <div className="flex space-x-2">
                            <button
                              onClick={() => startEditing(todo)}
                              className="text-indigo-600 hover:text-indigo-800 text-sm"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => deleteTodo(todo.id)}
                              className="text-red-600 hover:text-red-800 text-sm"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}