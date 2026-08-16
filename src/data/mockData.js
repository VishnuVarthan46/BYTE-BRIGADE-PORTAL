// Mock Data Store for Byte Brigade Modern AI Education & Talent Portal
// Embedded with Unstop-style layout assets and KIT Coimbatore Biomedical & CSE background

export const initialStudents = [
  {
    id: "STU-1001",
    name: "Srimathi S",
    email: "srimathi@bytebrigade.edu",
    phone: "+91 99655 90056",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    gradeClass: "B.E. Biomedical / CSE",
    college: "Kalaignarkarunanidhi Institute of Technology (KIT), Coimbatore",
    department: "Biomedical Engineering & AI",
    year: "3rd Year",
    semester: "Semester 6",
    gpa: 3.92,
    overallAttendance: 94,
    riskLevel: "Low Risk",
    bio: "Passionate AI developer & Biomedical engineer specializing in biosignal processing, neural networks, and Web Development.",
    skills: ["Java Programming", "Data Structures", "DBMS", "Web Development", "AI & ML", "Biomedical Signals", "React.js"],
    achievements: [
      "1st Place - Byte Brigade CodeSprint 2026",
      "Published Paper in IEEE Bio-AI Conference",
      "Certified Java Full-Stack Developer",
      "Honor Roll Student - Semester 5"
    ],
    completedCoursesCount: 8,
    placementReadiness: "Ready for Hires (Top 5%)",
    enrolledCourses: ["CS-101", "JAVA-201", "DS-202", "DBMS-301", "WEB-101", "AI-401", "BME-301"],
    subjectMarks: {
      "JAVA-201": { midterm: 96, assignmentAvg: 98, finalExam: 94, overall: 96 },
      "DS-202": { midterm: 92, assignmentAvg: 95, finalExam: 90, overall: 92 },
      "DBMS-301": { midterm: 88, assignmentAvg: 90, finalExam: 86, overall: 88 },
      "WEB-101": { midterm: 98, assignmentAvg: 100, finalExam: 96, overall: 98 },
      "AI-401": { midterm: 94, assignmentAvg: 96, finalExam: 92, overall: 94 },
      "BME-301": { midterm: 95, assignmentAvg: 97, finalExam: 93, overall: 95 }
    },
    attendanceLog: [
      { date: "2026-08-10", subject: "JAVA-201", status: "Present" },
      { date: "2026-08-11", subject: "DS-202", status: "Present" },
      { date: "2026-08-12", subject: "DBMS-301", status: "Present" },
      { date: "2026-08-13", subject: "WEB-101", status: "Present" },
      { date: "2026-08-14", subject: "AI-401", status: "Present" }
    ],
    assignments: [
      { id: "ASN-01", title: "Java Inheritance & Polymorphism Project", subject: "JAVA-201", dueDate: "2026-08-18", status: "Evaluated", score: 98, total: 100, feedback: "Flawless object-oriented design patterns!" },
      { id: "ASN-02", title: "Binary Search Tree Optimization", subject: "DS-202", dueDate: "2026-08-20", status: "Submitted", score: 95, total: 100, feedback: "Excellent recursive implementation." },
      { id: "ASN-03", title: "Complex SQL Query & Indexing Lab", subject: "DBMS-301", dueDate: "2026-08-22", status: "In Progress", score: null, total: 100, feedback: null },
      { id: "ASN-04", title: "ECG Bio-Signal Noise Reduction", subject: "BME-301", dueDate: "2026-08-25", status: "Not Started", score: null, total: 100, feedback: null }
    ]
  },
  {
    id: "STU-1002",
    name: "Jordan Lee",
    email: "jordan.lee@bytebrigade.edu",
    phone: "+91 99655 90076",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    gradeClass: "B.Tech CSE 3rd Year",
    college: "KIT Coimbatore",
    department: "Computer Science",
    year: "3rd Year",
    semester: "Semester 6",
    gpa: 2.75,
    overallAttendance: 72,
    riskLevel: "Moderate Risk",
    bio: "Passionate about Web Development and Cyber Security.",
    skills: ["Web Development", "Cyber Security", "Python"],
    achievements: ["Hackathon Participant 2025"],
    completedCoursesCount: 4,
    placementReadiness: "Training in Progress",
    enrolledCourses: ["JAVA-201", "DBMS-301", "WEB-101"],
    subjectMarks: {
      "JAVA-201": { midterm: 72, assignmentAvg: 75, finalExam: 70, overall: 72 },
      "DBMS-301": { midterm: 65, assignmentAvg: 68, finalExam: 62, overall: 65 },
      "WEB-101": { midterm: 80, assignmentAvg: 82, finalExam: 78, overall: 80 }
    },
    attendanceLog: [
      { date: "2026-08-10", subject: "JAVA-201", status: "Present" },
      { date: "2026-08-11", subject: "DBMS-301", status: "Absent" }
    ],
    assignments: [
      { id: "ASN-01", title: "Java Inheritance & Polymorphism Project", subject: "JAVA-201", dueDate: "2026-08-18", status: "Submitted", score: 75, total: 100, feedback: "Good effort, review interfaces." }
    ]
  },
  {
    id: "STU-1003",
    name: "Alex Morgan",
    email: "alex.morgan@bytebrigade.edu",
    phone: "+91 99655 90035",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
    gradeClass: "AI & DS 2nd Year",
    college: "KIT Coimbatore",
    department: "Artificial Intelligence & Data Science",
    year: "2nd Year",
    semester: "Semester 4",
    gpa: 3.85,
    overallAttendance: 96,
    riskLevel: "Low Risk",
    bio: "Data science enthusiast, machine learning researcher, and Python wizard.",
    skills: ["Python", "Machine Learning", "AI", "Data Structures", "Java"],
    achievements: ["Top Scorer in AI Math Quiz", "AI Research Intern"],
    completedCoursesCount: 6,
    placementReadiness: "Placement Star",
    enrolledCourses: ["JAVA-201", "DS-202", "AI-401"],
    subjectMarks: {
      "JAVA-201": { midterm: 94, assignmentAvg: 96, finalExam: 92, overall: 94 },
      "DS-202": { midterm: 96, assignmentAvg: 98, finalExam: 94, overall: 96 },
      "AI-401": { midterm: 98, assignmentAvg: 100, finalExam: 96, overall: 98 }
    },
    attendanceLog: [],
    assignments: []
  }
];

export const initialTeachers = [
  {
    id: "TCH-201",
    name: "Prof. Sarah Jenkins",
    department: "Computer Science & AI",
    email: "sarah.jenkins@bytebrigade.edu",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200",
    assignedCourses: ["JAVA-201", "DS-202", "AI-401"],
    assignedClasses: ["B.E. Biomedical / CSE", "B.Tech CSE 3rd Year"],
    experience: "12 Years",
    officeHours: "Mon & Wed 2:00 PM - 4:00 PM"
  },
  {
    id: "TCH-202",
    name: "Dr. K. Bioscience",
    department: "Biomedical Engineering & Bio-AI",
    email: "dr.bioscience@bytebrigade.edu",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200",
    assignedCourses: ["BME-301"],
    assignedClasses: ["B.E. Biomedical / CSE"],
    experience: "15 Years",
    officeHours: "Tue & Thu 10:00 AM - 12:00 PM"
  }
];

export const initialCourses = [
  {
    id: "JAVA-201",
    title: "Java Programming & Object-Oriented Design",
    category: "Programming",
    level: "Intermediate",
    rating: 4.9,
    enrolledCount: 140,
    instructor: "Prof. Sarah Jenkins",
    duration: "12 Weeks",
    schedule: "Mon & Wed 10:00 AM - 11:30 AM",
    thumbnail: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=600",
    description: "Master core Java syntax, Object-Oriented Programming (OOP) principles, Inheritance, Interfaces, Exception Handling, Multithreading, and Collections Framework.",
    progress: 75,
    completedLessons: 18,
    totalLessons: 24,
    modules: [
      {
        id: "M1",
        title: "Module 1: Introduction to Java & OOP Concepts",
        lessons: [
          {
            id: "L1",
            title: "Lesson 1: Java Virtual Machine (JVM) & Basic Syntax",
            duration: "25 min",
            completed: true,
            type: "video",
            content: "Java is a high-level, class-based, object-oriented programming language designed to have as few implementation dependencies as possible.",
            codeSnippet: `public class HelloWorld {\n    public static void main(String[] args) {\n        System.out.println("Welcome to Java Programming at Byte Brigade Portal!");\n    }\n}`,
            pdfNotes: "https://kitcbe.com/assets/img/Curriculum_and_Syllabus/R2023/Java_Notes.pdf"
          },
          {
            id: "L2",
            title: "Lesson 2: Classes, Objects & Constructors",
            duration: "35 min",
            completed: true,
            type: "reading",
            content: "Classes are blueprints for creating objects. Constructors initialize the state of new objects when instantiated using the 'new' keyword.",
            codeSnippet: `public class Student {\n    private String name;\n    private double gpa;\n\n    public Student(String name, double gpa) {\n        this.name = name;\n        this.gpa = gpa;\n    }\n}`,
            pdfNotes: "https://kitcbe.com/assets/img/Curriculum_and_Syllabus/R2023/Java_OOP.pdf"
          }
        ]
      },
      {
        id: "M2",
        title: "Module 2: Inheritance, Interfaces & Polymorphism",
        lessons: [
          {
            id: "L3",
            title: "Lesson 3: Method Overriding & Abstract Classes",
            duration: "40 min",
            completed: true,
            type: "video",
            content: "Polymorphism allows objects to take on many forms. Overriding allows a subclass to provide a specific implementation of a method declared in a superclass.",
            codeSnippet: `abstract class Animal {\n    abstract void makeSound();\n}\nclass Dog extends Animal {\n    void makeSound() { System.out.println("Bark"); }\n}`,
            pdfNotes: "https://kitcbe.com/assets/img/Curriculum_and_Syllabus/R2023/Java_Polymorphism.pdf"
          }
        ]
      }
    ]
  },
  {
    id: "DS-202",
    title: "Data Structures & Algorithms in Java",
    category: "Computer Science",
    level: "Advanced",
    rating: 4.95,
    enrolledCount: 115,
    instructor: "Prof. Sarah Jenkins",
    duration: "14 Weeks",
    schedule: "Tue & Thu 02:00 PM - 03:30 PM",
    thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=600",
    description: "Deep dive into Linear data structures (Arrays, Linked Lists, Stacks, Queues) and Non-Linear structures (Trees, Graphs, Hash Tables), Dynamic Programming, and Algorithm Analysis.",
    progress: 60,
    completedLessons: 12,
    totalLessons: 20,
    modules: [
      {
        id: "M1",
        title: "Module 1: Binary Search Trees & AVL Balancing",
        lessons: [
          {
            id: "L1",
            title: "Lesson 1: Tree Traversal & Recursion",
            duration: "30 min",
            completed: true,
            type: "code",
            content: "In-order, Pre-order, and Post-order tree traversal techniques evaluated with Big-O time complexity analysis.",
            codeSnippet: `void inOrder(Node root) {\n    if (root != null) {\n        inOrder(root.left);\n        System.out.print(root.val + " ");\n        inOrder(root.right);\n    }\n}`,
            pdfNotes: "https://kitcbe.com/assets/img/Curriculum_and_Syllabus/R2023/DS_Trees.pdf"
          }
        ]
      }
    ]
  },
  {
    id: "DBMS-301",
    title: "Database Management Systems & SQL Optimization",
    category: "Database",
    level: "Intermediate",
    rating: 4.8,
    enrolledCount: 130,
    instructor: "Dr. Marcus Brody",
    duration: "10 Weeks",
    schedule: "Wed & Fri 11:30 AM - 01:00 PM",
    thumbnail: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&q=80&w=600",
    description: "Relational Algebra, SQL queries, Normalization (1NF to BCNF), Transaction Processing, ACID Properties, and Indexing optimizations.",
    progress: 45,
    completedLessons: 9,
    totalLessons: 20,
    modules: []
  },
  {
    id: "WEB-101",
    title: "Full-Stack Web Development (React & Node.js)",
    category: "Web Development",
    level: "Beginner",
    rating: 4.9,
    enrolledCount: 160,
    instructor: "Prof. Sarah Jenkins",
    duration: "12 Weeks",
    schedule: "Mon & Thu 04:00 PM - 05:30 PM",
    thumbnail: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&q=80&w=600",
    description: "Build modern, responsive single-page applications with modern HTML5, CSS3, JavaScript ES7+, React Hooks, Tailwind CSS, REST APIs, and Node.js.",
    progress: 90,
    completedLessons: 22,
    totalLessons: 24,
    modules: []
  },
  {
    id: "AI-401",
    title: "Artificial Intelligence & Deep Learning",
    category: "Artificial Intelligence",
    level: "Advanced",
    rating: 4.95,
    enrolledCount: 95,
    instructor: "Prof. Sarah Jenkins",
    duration: "14 Weeks",
    schedule: "Tue & Fri 09:30 AM - 11:00 AM",
    thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600",
    description: "Neural Networks, Backpropagation, Convolutional Neural Networks (CNNs), Natural Language Processing (NLP), and Prompt Engineering.",
    progress: 80,
    completedLessons: 16,
    totalLessons: 20,
    modules: []
  },
  {
    id: "BME-301",
    title: "B.E. Biomedical Signal Processing & Healthcare AI",
    category: "Biomedical Engineering",
    level: "Advanced",
    rating: 4.98,
    enrolledCount: 96,
    instructor: "Dr. K. Bioscience",
    duration: "14 Weeks",
    schedule: "Mon & Wed 09:30 AM - 11:30 AM",
    thumbnail: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=600",
    description: "Interface between engineering and clinical healthcare. Biosignals (ECG, EEG, EMG), microcontrollers, digital image processing, and AI diagnostic systems.",
    progress: 85,
    completedLessons: 17,
    totalLessons: 20,
    modules: []
  }
];

export const initialNotifications = [
  {
    id: "NOTIF-01",
    sender: "Prof. Sarah Jenkins (Mentor)",
    title: "Assignment Deadline Extended",
    message: "The Java Inheritance & Polymorphism Project deadline has been extended to Friday 6:00 PM.",
    date: "2026-08-16 10:15 AM",
    read: false,
    type: "Teacher -> Student"
  },
  {
    id: "NOTIF-02",
    sender: "Dean Academic Office",
    title: "Cooperative Learning Webinar",
    message: "Register now for the National Symposium on Advancements in Biomedical & AI Systems this weekend.",
    date: "2026-08-15 03:45 PM",
    read: false,
    type: "System -> Student"
  },
  {
    id: "NOTIF-03",
    sender: "System Administration",
    title: "Mid-Term Academic Report Published",
    message: "Your Fall 2026 Mid-Term progress report has been generated. Download your official PDF copy.",
    date: "2026-08-14 09:00 AM",
    read: true,
    type: "System"
  }
];
