export const courses = [
  {
    id: 'course-1',
    code: 'WEB-401',
    title: 'Modern Web Development',
    description: 'Master React, Node, deployment pipelines, and accessibility best practices.',
    teacher: 'Avery Bell',
    assistants: ['Harper Vance'],
    term: 'Spring 2026',
    category: 'Engineering',
    deliveryMode: 'blended',
    enrollment: 128,
    progress: 72,
  },
  {
    id: 'course-2',
    code: 'CS-302',
    title: 'Data Structures Lab',
    description: 'Hands-on journey through DS & Algorithms with real data sets.',
    teacher: 'Samir Patel',
    assistants: ['Isa Wynn'],
    term: 'Spring 2026',
    category: 'Engineering',
    deliveryMode: 'in-person',
    enrollment: 96,
    progress: 43,
  },
  {
    id: 'course-3',
    code: 'ART-210',
    title: 'Creative Writing Studio',
    description: 'Storytelling craft, peer feedback, and publishing roadmaps.',
    teacher: 'London Hayes',
    assistants: [],
    term: 'Spring 2026',
    category: 'Arts',
    deliveryMode: 'online',
    enrollment: 65,
    progress: 88,
  },
  {
    id: 'course-4',
    code: 'CS-101',
    title: 'Introduction to Programming',
    description: 'Fundamentals of programming using Python and C++.',
    teacher: 'Dr. Alan Turing',
    assistants: [],
    term: 'Spring 2026',
    category: 'Engineering',
    deliveryMode: 'online',
    enrollment: 200,
    progress: 10,
  },
  {
    id: 'course-5',
    code: 'CS-201',
    title: 'Object Oriented Concepts',
    description: 'Deep dive into OOP principles: inheritance, polymorphism, encapsulation.',
    teacher: 'Grace Hopper',
    assistants: [],
    term: 'Spring 2026',
    category: 'Engineering',
    deliveryMode: 'in-person',
    enrollment: 150,
    progress: 35,
  },
  {
    id: 'course-6',
    code: 'WEB-300',
    title: 'Internet & Web Technologies',
    description: 'Understanding the web stack: HTTP, DNS, HTML, CSS, and JS.',
    teacher: 'Tim Berners-Lee',
    assistants: [],
    term: 'Spring 2026',
    category: 'Engineering',
    deliveryMode: 'blended',
    enrollment: 180,
    progress: 50,
  },
  {
    id: 'course-7',
    code: 'CS-202',
    title: 'Object Oriented Concepts II',
    description: 'Advanced OOP patterns and design principles.',
    teacher: 'Barbara Liskov',
    assistants: [],
    term: 'Spring 2026',
    category: 'Engineering',
    deliveryMode: 'in-person',
    enrollment: 140,
    progress: 20,
  },
];

export const lessons = [
  {
    id: 'lesson-1',
    courseId: 'course-1',
    title: 'State Management Patterns',
    duration: '26 min',
    format: 'video',
    mediaUrl: 'https://player.vimeo.com/video/123456',
    releaseDate: '2025-12-05',
  },
  {
    id: 'lesson-2',
    courseId: 'course-1',
    title: 'Deploying with CI/CD',
    duration: '19 min',
    format: 'pdf',
    mediaUrl: '/docs/ci-cd-playbook.pdf',
    releaseDate: '2025-12-08',
  },
  {
    id: 'lesson-3',
    courseId: 'course-2',
    title: 'Graph Traversal Workshop',
    duration: '32 min',
    format: 'scorm',
    mediaUrl: '/scorm/graph-traversal.zip',
    releaseDate: '2025-12-02',
  },
];

export const assignments = [
  {
    id: 'assign-1',
    courseId: 'course-1',
    title: 'Build a Kanban Board',
    dueDate: '2025-12-12',
    status: 'submitted',
    maxPoints: 100,
  },
  {
    id: 'assign-2',
    courseId: 'course-2',
    title: 'Optimize Dijkstra Implementation',
    dueDate: '2025-12-14',
    status: 'pending',
    maxPoints: 50,
  },
  {
    id: 'assign-3',
    courseId: 'course-3',
    title: 'Narrative Arc Draft',
    dueDate: '2025-12-20',
    status: 'draft',
    maxPoints: 80,
  },
];

export const submissions = [
  { id: 'sub-1', assignmentId: 'assign-1', student: 'Nova Park', grade: 92, status: 'graded' },
  { id: 'sub-2', assignmentId: 'assign-1', student: 'Eli Navarro', grade: 88, status: 'graded' },
  { id: 'sub-3', assignmentId: 'assign-2', student: 'Mina Cross', grade: null, status: 'submitted' },
];

export const enrollmentRequests = [
  { id: 'enroll-1', courseId: 'course-1', student: 'Nova Park', status: 'approved' },
  { id: 'enroll-2', courseId: 'course-2', student: 'Eli Navarro', status: 'pending' },
  { id: 'enroll-3', courseId: 'course-3', student: 'River Stone', status: 'waitlisted' },
];

export const notifications = [
  { id: 'notif-1', title: 'Assignment graded', body: 'Kanban Board scored 92/100.', type: 'assignment', read: false },
  { id: 'notif-2', title: 'New lesson published', body: 'Deploying with CI/CD is live.', type: 'course', read: true },
  { id: 'notif-3', title: 'Ticket updated', body: 'Support ticket #221 moved to in_progress.', type: 'system', read: false },
];

export const messages = [
  {
    id: 'msg-1',
    from: 'Counselor Team',
    subject: 'Weekly wellbeing drop-in',
    preview: 'Come by the studio on Friday for wellbeing hour...',
    time: '2h ago',
    unread: true,
  },
  {
    id: 'msg-2',
    from: 'IT Desk',
    subject: 'Planned maintenance',
    preview: 'LMS will be read-only Sunday 1-3am UTC.',
    time: '1d ago',
    unread: false,
  },
];

export const tickets = [];

export const users = [
  { id: 'u-1', name: 'Nova Park', role: 'student', email: 'nova@luminate.edu', status: 'active' },
  { id: 'u-2', name: 'Eli Navarro', role: 'student', email: 'eli@luminate.edu', status: 'active' },
  { id: 'u-3', name: 'Avery Bell', role: 'teacher', email: 'avery@luminate.edu', status: 'active' },
  { id: 'u-4', name: 'London Hayes', role: 'teacher', email: 'london@luminate.edu', status: 'onboarding' },
  { id: 'u-5', name: 'Mina Cross', role: 'counselor', email: 'mina@luminate.edu', status: 'active' },
  { id: 'u-6', name: 'Orion Blake', role: 'admin', email: 'orion@luminate.edu', status: 'active' },
];

export const dashboardStats = {
  student: [
    { label: 'Active Courses', value: 4, delta: '+1 new' },
    { label: 'Assignments Due', value: 2, delta: 'This week' },
    { label: 'Avg. Grade', value: '91%', delta: 'Top 10%' },
  ],
  teacher: [
    { label: 'Courses Managed', value: 3, delta: '18% growth' },
    { label: 'Submissions Awaiting Review', value: 14, delta: 'Today' },
    { label: 'Support Tickets', value: 3, delta: 'Needs reply' },
  ],
  admin: [
    { label: 'Total Users', value: 1840, delta: '+42 this week' },
    { label: 'Active Courses', value: 68, delta: '12 running' },
    { label: 'System Health', value: '99.95%', delta: 'SLA met' },
  ],
  counselor: [
    { label: 'Students Tracked', value: 124, delta: '+6 flagged' },
    { label: 'Meetings Scheduled', value: 18, delta: 'Next 7 days' },
    { label: 'Support Tickets', value: 5, delta: 'Needs review' },
  ],
  it: [
    { label: 'Incidents', value: 2, delta: '0 critical' },
    { label: 'Deployments', value: 4, delta: 'This week' },
    { label: 'Open Tickets', value: 7, delta: '-3 WoW' },
  ],
};

export const analytics = {
  enrollments: [
    { term: 'Fall 2025', students: 1620 },
    { term: 'Winter 2025', students: 1480 },
    { term: 'Spring 2026', students: 1735 },
  ],
  attendance: [
    { week: 'Week 1', rate: 0.94 },
    { week: 'Week 2', rate: 0.9 },
    { week: 'Week 3', rate: 0.92 },
  ],
  performance: [
    { course: 'WEB-401', avgScore: 88 },
    { course: 'CS-302', avgScore: 81 },
    { course: 'ART-210', avgScore: 93 },
  ],
};
