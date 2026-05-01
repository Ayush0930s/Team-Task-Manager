import React from 'react';
import { useStore } from '../store/useStore';
import { Mail, Shield, User as UserIcon } from 'lucide-react';

export const Team: React.FC = () => {
  const { users, projects, tasks } = useStore();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((user) => {
          const userTasks = tasks.filter(t => t.assignedTo === user.id);
          const userProjects = projects.filter(p => p.members.includes(user.id));
          
          return (
            <div key={user.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-xl">
                  {user.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-800">{user.name}</h3>
                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <Mail size={14} />
                    <span>{user.email}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-6">
                <span className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full font-medium ${
                  user.role === 'Admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                }`}>
                  <Shield size={12} />
                  {user.role}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-50">
                <div className="text-center">
                  <p className="text-xs text-gray-400 uppercase font-semibold">Projects</p>
                  <p className="text-lg font-bold text-gray-800">{userProjects.length}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-400 uppercase font-semibold">Tasks</p>
                  <p className="text-lg font-bold text-gray-800">{userTasks.length}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {users.length === 0 && (
        <div className="py-12 text-center text-gray-500 bg-white rounded-xl border border-gray-100">
          <UserIcon size={48} className="mx-auto mb-4 text-gray-300" />
          <p>No team members found.</p>
        </div>
      )}
    </div>
  );
};
