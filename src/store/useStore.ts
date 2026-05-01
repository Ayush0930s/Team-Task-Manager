import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, Project, Task } from '../types';

interface AppState {
  users: User[];
  projects: Project[];
  tasks: Task[];
  currentUser: User | null;
  
  // Auth
  setCurrentUser: (user: User | null) => void;
  addUser: (user: User) => void;
  
  // Projects
  addProject: (project: Project) => void;
  updateProject: (project: Project) => void;
  deleteProject: (id: string) => void;
  
  // Tasks
  addTask: (task: Task) => void;
  updateTask: (task: Task) => void;
  deleteTask: (id: string) => void;
}

// Initial mock data if empty
const initialUsers: User[] = [
  { id: '1', name: 'Admin User', email: 'admin@example.com', role: 'Admin' },
  { id: '2', name: 'Member User', email: 'member@example.com', role: 'Member' },
];

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      users: initialUsers,
      projects: [
        { 
          id: 'p1', 
          name: 'Website Redesign', 
          description: 'Overhaul the company website with modern design and improved performance.', 
          ownerId: '1', 
          members: ['1', '2'], 
          createdAt: new Date().toISOString() 
        },
        { 
          id: 'p2', 
          name: 'Mobile App Development', 
          description: 'Build a cross-platform mobile app for task management on the go.', 
          ownerId: '1', 
          members: ['1'], 
          createdAt: new Date().toISOString() 
        }
      ],
      tasks: [
        {
          id: 't1',
          projectId: 'p1',
          title: 'Design Wireframes',
          description: 'Create low-fidelity wireframes for the new homepage.',
          status: 'Completed',
          priority: 'High',
          assignedTo: '1',
          dueDate: new Date().toISOString(),
          createdAt: new Date().toISOString(),
        },
        {
          id: 't2',
          projectId: 'p1',
          title: 'Develop Landing Page',
          description: 'Implement the designed landing page using React and Tailwind.',
          status: 'In Progress',
          priority: 'Medium',
          assignedTo: '2',
          dueDate: new Date(Date.now() + 86400000 * 3).toISOString(),
          createdAt: new Date().toISOString(),
        },
        {
          id: 't3',
          projectId: 'p2',
          title: 'Initial API Setup',
          description: 'Set up the backend API structure and authentication.',
          status: 'Todo',
          priority: 'High',
          assignedTo: '1',
          dueDate: new Date(Date.now() - 86400000).toISOString(), // Overdue
          createdAt: new Date().toISOString(),
        }
      ],
      currentUser: null,

      setCurrentUser: (user: User | null) => set({ currentUser: user }),
      addUser: (user: User) => set((state) => ({ users: [...state.users, user] })),

      addProject: (project: Project) => set((state) => ({ projects: [...state.projects, project] })),
      updateProject: (project: Project) => set((state) => ({
        projects: state.projects.map((p) => (p.id === project.id ? project : p)),
      })),
      deleteProject: (id: string) => set((state) => ({
        projects: state.projects.filter((p) => p.id !== id),
        tasks: state.tasks.filter((t) => t.projectId !== id),
      })),

      addTask: (task: Task) => set((state) => ({ tasks: [...state.tasks, task] })),
      updateTask: (task: Task) => set((state) => ({
        tasks: state.tasks.map((t) => (t.id === task.id ? task : t)),
      })),
      deleteTask: (id: string) => set((state) => ({
        tasks: state.tasks.filter((t) => t.id !== id),
      })),
    }),
    {
      name: 'team-task-manager-storage',
    }
  )
);
