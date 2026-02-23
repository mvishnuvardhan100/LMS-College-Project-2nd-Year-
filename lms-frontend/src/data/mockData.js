// Mock data for development and testing

export const mockUsers = {
  admin: {
    id: 1,
    name: 'Admin User',
    email: 'admin@lms.com',
    role: 'admin',
  },
  instructor: {
    id: 2,
    name: 'Instructor User',
    email: 'instructor@lms.com',
    role: 'instructor',
  },
  student: {
    id: 3,
    name: 'Student User',
    email: 'student@lms.com',
    role: 'student',
  },
  contentCreator: {
    id: 4,
    name: 'Content Creator',
    email: 'creator@lms.com',
    role: 'contentCreator',
  },
};

export const mockCourses = [
  {
    id: 1,
    title: 'React Fundamentals',
    description: 'Learn the basics of React and build modern web applications',
    instructor: 'Jane Smith',
    students: 45,
    lessons: 12,
    status: 'active',
  },
  {
    id: 2,
    title: 'Advanced JavaScript',
    description: 'Master advanced JavaScript concepts and patterns',
    instructor: 'Bob Johnson',
    students: 32,
    lessons: 15,
    status: 'active',
  },
  {
    id: 3,
    title: 'Node.js Basics',
    description: 'Introduction to Node.js and server-side development',
    instructor: 'Alice Williams',
    students: 28,
    lessons: 10,
    status: 'active',
  },
];

export const mockAssignments = [
  {
    id: 1,
    title: 'React Project - Todo App',
    course: 'React Fundamentals',
    dueDate: '2024-12-25',
    submissions: 23,
    totalStudents: 45,
    status: 'pending',
  },
  {
    id: 2,
    title: 'JavaScript Algorithms',
    course: 'Advanced JavaScript',
    dueDate: '2024-12-20',
    submissions: 18,
    totalStudents: 32,
    status: 'submitted',
  },
];

export const mockContent = [
  {
    id: 1,
    title: 'React Hooks Tutorial',
    description: 'Comprehensive guide to React Hooks',
    type: 'article',
    status: 'published',
    views: 234,
    createdAt: '2024-12-15',
  },
  {
    id: 2,
    title: 'JavaScript ES6 Features',
    description: 'Learn modern JavaScript features',
    type: 'tutorial',
    status: 'draft',
    views: 0,
    createdAt: '2024-12-20',
  },
];
