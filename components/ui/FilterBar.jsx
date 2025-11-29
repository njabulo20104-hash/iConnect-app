// FilterBar.jsx
import React from 'react';
import { Search, Filter, ChevronDown } from 'lucide-react';

export default function FilterBar({ selectedRole, setSelectedRole }) {
  const roles = ['All Projects', 'General', 'Software', 'Build'];
  
  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-8">
      {/* Search */}
      <div className="relative flex-1">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6A6A6A]" />
        <input
          type="text"
          placeholder="Search projects..."
          className="w-full pl-12 pr-4 py-3 bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl text-white placeholder-[#6A6A6A] focus:outline-none focus:border-[#008080] transition-colors"
        />
      </div>
      
      {/* Role Filter */}
      <div className="relative">
        <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6A6A6A]" />
        <select
          value={selectedRole}
          onChange={(e) => setSelectedRole(e.target.value)}
          className="appearance-none w-full sm:w-48 pl-11 pr-10 py-3 bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl text-white focus:outline-none focus:border-[#008080] transition-colors cursor-pointer"
        >
          {roles.map((role) => (
            <option key={role} value={role} className="bg-[#1E1E1E]">
              {role}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6A6A6A] pointer-events-none" />
      </div>
    </div>
  );
}