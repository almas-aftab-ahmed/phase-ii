type FilterType = 'all' | 'completed' | 'pending';
type SortType = 'newest' | 'oldest';

interface FilterBarProps {
  filter: FilterType;
  sort: SortType;
  onFilterChange: (filter: FilterType) => void;
  onSortChange: (sort: SortType) => void;
}

export default function FilterBar({ 
  filter, 
  sort, 
  onFilterChange, 
  onSortChange 
}: FilterBarProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
      <div className="flex space-x-2">
        {(['all', 'completed', 'pending'] as FilterType[]).map((f) => (
          <button
            key={f}
            onClick={() => onFilterChange(f)}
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
          onChange={(e) => onSortChange(e.target.value as SortType)}
          className="bg-white/70 border border-gray-300/50 rounded-full px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
        </select>
      </div>
    </div>
  );
}