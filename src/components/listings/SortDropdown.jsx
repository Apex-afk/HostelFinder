import { ChevronDown } from "lucide-react";
import { SORT_OPTIONS } from "../../utils/constants";

export default function SortDropdown({ value, onChange }) {
  return (
    <div className="relative">
      <select
        value={value || "newest"}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none pl-4 pr-10 py-2.5 bg-white dark:bg-dark-800 border border-gray-200 
                   dark:border-dark-600 rounded-xl text-sm text-gray-700 dark:text-dark-200 
                   focus:outline-none focus:ring-2 focus:ring-primary-500 cursor-pointer transition-all"
        id="sort-dropdown"
      >
        {SORT_OPTIONS.map(({ id, label }) => (
          <option key={id} value={id}>{label}</option>
        ))}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
    </div>
  );
}
