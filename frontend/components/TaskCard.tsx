import { useState } from 'react';

interface TaskCardProps {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
  onToggle: (id: number) => void;
  onEdit: (id: number, title: string, description: string) => void;
  onDelete: (id: number) => void;
}

export default function TaskCard({ 
  id, 
  title, 
  description, 
  completed, 
  createdAt, 
  onToggle, 
  onEdit, 
  onDelete 
}: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(title);
  const [editDescription, setEditDescription] = useState(description || '');

  const handleSave = () => {
    onEdit(id, editTitle, editDescription);
    setIsEditing(false);
  };

  return (
    <div 
      className={`p-5 rounded-2xl border transition-all duration-300 transform hover:scale-[1.02] ${
        completed
          ? 'bg-green-50/50 border-green-200/50'
          : 'bg-white/70 border-gray-200/50'
      } shadow-sm hover:shadow-md backdrop-blur-sm animate-fade-in`}
    >
      {isEditing ? (
        <div className="space-y-3 animate-slide-down">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50 bg-white/50 backdrop-blur-sm"
            autoFocus
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50 bg-white/50 backdrop-blur-sm"
            rows={2}
          />
          <div className="flex space-x-2">
            <button
              onClick={handleSave}
              className="bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700 transition text-sm"
            >
              Save
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="bg-gray-500 text-white px-3 py-1 rounded-lg hover:bg-gray-600 transition text-sm"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="flex items-start animate-slide-in">
          <input
            type="checkbox"
            checked={completed}
            onChange={() => onToggle(id)}
            className="mt-1 mr-3 h-5 w-5 text-indigo-600 rounded focus:ring-indigo-500 accent-indigo-600 cursor-pointer"
          />
          <div className="flex-grow">
            <h3 className={`font-medium transition-all ${
              completed 
                ? 'line-through text-gray-500' 
                : 'text-gray-800 hover:text-indigo-600'
            }`}>
              {title}
            </h3>
            {description && (
              <p className={`mt-2 text-sm transition-all ${
                completed 
                  ? 'line-through text-gray-400' 
                  : 'text-gray-600'
              }`}>
                {description}
              </p>
            )}
            <div className="flex justify-between items-center mt-3">
              <span className="text-xs text-gray-500 transition-opacity hover:opacity-70">
                {new Date(createdAt).toLocaleDateString()}
              </span>
              <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => setIsEditing(true)}
                  className="text-indigo-600 hover:text-indigo-800 text-sm transition-colors"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(id)}
                  className="text-red-600 hover:text-red-800 text-sm transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>

    <style jsx global>{`
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      @keyframes slideDown {
        from { opacity: 0; transform: translateY(-10px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes slideIn {
        from { opacity: 0; transform: translateX(-10px); }
        to { opacity: 1; transform: translateX(0); }
      }
      .animate-fade-in {
        animation: fadeIn 0.3s ease-out forwards;
      }
      .animate-slide-down {
        animation: slideDown 0.2s ease-out forwards;
      }
      .animate-slide-in {
        animation: slideIn 0.2s ease-out forwards;
      }
    `}</style>
  );
}