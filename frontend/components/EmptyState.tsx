interface EmptyStateProps {
  message?: string;
  emoji?: string;
  action?: () => void;
  actionText?: string;
}

export default function EmptyState({ 
  message = "You're all caught up!", 
  emoji = "🎉", 
  action, 
  actionText 
}: EmptyStateProps) {
  return (
    <div className="text-center py-12 bg-white/50 backdrop-blur-sm rounded-2xl border border-gray-200/50">
      <div className="text-5xl mb-4">{emoji}</div>
      <h3 className="text-xl font-medium text-gray-800 mb-2">{message}</h3>
      <p className="text-gray-600">Add a new task to get started</p>
      {action && actionText && (
        <button
          onClick={action}
          className="mt-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-full hover:opacity-90 transition-all font-medium"
        >
          {actionText}
        </button>
      )}
    </div>
  );
}