import React from 'react';
import { useStore } from '../store/useStore';
import { 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  ListTodo 
} from 'lucide-react';
import { format } from 'date-fns';

export const Dashboard: React.FC = () => {
  const { tasks, projects, currentUser } = useStore();

  const userTasks = tasks.filter(t => t.assignedTo === currentUser?.id);
  const totalTasks = currentUser?.role === 'Admin' ? tasks.length : userTasks.length;
  const completedTasks = (currentUser?.role === 'Admin' ? tasks : userTasks).filter(t => t.status === 'Completed').length;
  const inProgressTasks = (currentUser?.role === 'Admin' ? tasks : userTasks).filter(t => t.status === 'In Progress').length;
  const overdueTasks = (currentUser?.role === 'Admin' ? tasks : userTasks).filter(t => {
    const dueDate = new Date(t.dueDate);
    return t.status !== 'Completed' && dueDate < new Date();
  }).length;

  const stats = [
    { name: 'Total Tasks', value: totalTasks, icon: ListTodo, color: 'bg-blue-500' },
    { name: 'In Progress', value: inProgressTasks, icon: Clock, color: 'bg-yellow-500' },
    { name: 'Completed', value: completedTasks, icon: CheckCircle2, color: 'bg-green-500' },
    { name: 'Overdue', value: overdueTasks, icon: AlertCircle, color: 'bg-red-500' },
  ];

  const recentTasks = [...tasks].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Welcome back, {currentUser?.name}!</h1>
        <p className="text-gray-600">Here's what's happening with your projects today.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className={`${stat.color} p-3 rounded-lg text-white`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">{stat.name}</p>
              <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold mb-4 text-gray-800">Recent Tasks</h3>
          <div className="space-y-4">
            {recentTasks.length > 0 ? (
              recentTasks.map((task) => (
                <div key={task.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${
                      task.priority === 'High' ? 'bg-red-500' : task.priority === 'Medium' ? 'bg-yellow-500' : 'bg-blue-500'
                    }`} />
                    <div>
                      <p className="font-medium text-gray-800">{task.title}</p>
                      <p className="text-xs text-gray-500">Project: {projects.find(p => p.id === task.projectId)?.name || 'Unknown'}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      task.status === 'Completed' ? 'bg-green-100 text-green-700' : 
                      task.status === 'In Progress' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {task.status}
                    </span>
                    <p className="text-xs text-gray-400 mt-1">{format(new Date(task.dueDate), 'MMM d')}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4">No tasks yet</p>
            )}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold mb-4 text-gray-800">Project Overview</h3>
          <div className="space-y-4">
            {projects.length > 0 ? (
              projects.map((project) => {
                const projectTasks = tasks.filter(t => t.projectId === project.id);
                const progress = projectTasks.length > 0 
                  ? Math.round((projectTasks.filter(t => t.status === 'Completed').length / projectTasks.length) * 100)
                  : 0;
                
                return (
                  <div key={project.id} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-gray-700">{project.name}</span>
                      <span className="text-gray-500">{progress}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div 
                        className="bg-indigo-600 h-2 rounded-full transition-all duration-500" 
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="text-gray-500 text-center py-4">No projects yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};