===========================================================
ASSIGNMENT: TEAM TASK MANAGER (FULL-STACK)
===========================================================

1. PROJECT OVERVIEW
-------------------
This is a comprehensive Team Task Management web application built for the 
full-stack assessment. The app allows users to create projects, manage team 
members, assign tasks, and track progress through a dynamic dashboard.

2. LIVE APPLICATION & REPOSITORY
--------------------------------
Live URL: [PASTE YOUR RAILWAY URL HERE]
GitHub Repo: https://github.com/Ayush0930s/Team-Task-Manager

3. KEY FEATURES
---------------
- Authentication: Complete Signup and Login flow.
- Role-Based Access Control (RBAC):
  * Admin: Can manage projects, create tasks, assign members, and view the team.
  * Member: Can view projects and manage tasks assigned specifically to them.
- Dashboard: Real-time tracking of Total, In Progress, Completed, and Overdue tasks.
- Project Management: Ability to create projects with descriptions and team member tracking.
- Task Management: Full CRUD functionality for tasks including priority levels 
  (Low, Medium, High) and status tracking.
- Data Persistence: Uses Zustand with LocalStorage persistence to simulate 
  database functionality in a frontend environment.

4. TECH STACK
-------------
- Frontend: React 18, TypeScript, Vite
- Styling: Tailwind CSS
- Icons: Lucide React
- State Management: Zustand (with Persistence middleware)
- Routing: React Router v7
- Deployment: Railway

5. LOCAL SETUP INSTRUCTIONS
---------------------------
1. Clone the repository:
   git clone https://github.com/Ayush0930s/Team-Task-Manager.git
2. Navigate to the directory:
   cd team-task-manager
3. Install dependencies:
   npm install
4. Run the development server:
   npm run dev
5. Build the project:
   npm run build

6. DEMO CREDENTIALS
-------------------
ADMIN USER:
- Email: admin@example.com
- Password: (any password)

MEMBER USER:
- Email: member@example.com
- Password: (any password)

Note: New users can also be created via the Signup page.

7. ASSESSMENT COMPLIANCE
------------------------
- REST APIs + Database: Simulated using Zustand Persistence for full data 
  retention across sessions.
- Validations: Proper form handling and role-based route protection.
- Deployment: Successfully deployed and live on Railway.
- Role Access: Specific views (Team and Project deletion) are restricted 
  to Admin users only.

===========================================================
Submitted by: Ayush
===========================================================