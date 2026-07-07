import { Project, TimelineEntry, SkillCategory, StatItem } from './types';

export const personalInfo = {
  name: 'HARSHITHA P J',
  title: 'AI & ML Enthusiast | MCA Student | Java Developer | Python Programmer',
  shortIntro: 'I am an MCA student passionate about Artificial Intelligence, Machine Learning, Software Development, and Networking. I enjoy building intelligent applications that solve real-world problems while continuously learning emerging technologies.',
  email: 'harshithapj16@gmail.com',
  phone: '7795929823',
  location: 'Bangalore, Karnataka',
  linkedin: 'https://linkedin.com/in/harshithapj', // Formatted for direct link
  github: 'https://github.com', // fallback
  aboutText: [
    'I am currently pursuing my Master of Computer Applications (MCA) at KGISL Institute of Information Management.',
    'I completed my Bachelor of Computer Applications (BCA) from Jnana Jyothi Degree College with an outstanding CGPA of 8.72 under Bangalore City University.',
    'I enjoy developing AI-powered applications, core Java projects, and mastering modern software technologies.',
    'I am passionate about solving complex real-world challenges by combining Artificial Intelligence and Machine Learning with robust software engineering and computer networks.'
  ]
};

export const skillCategories: SkillCategory[] = [
  {
    category: 'Programming',
    skills: [
      { name: 'Java', level: 85, iconName: 'Coffee' },
      { name: 'Python', level: 90, iconName: 'Terminal' },
      { name: 'C++', level: 75, iconName: 'Cpu' }
    ]
  },
  {
    category: 'Web Technologies',
    skills: [
      { name: 'HTML', level: 85, iconName: 'Code2' },
      { name: 'CSS', level: 80, iconName: 'Palette' }
    ]
  },
  {
    category: 'Database',
    skills: [
      { name: 'SQL', level: 80, iconName: 'Database' }
    ]
  },
  {
    category: 'Networking',
    skills: [
      { name: 'Computer Networking', level: 85, iconName: 'Network' },
      { name: 'LAN', level: 90, iconName: 'Shuffle' },
      { name: 'Routers', level: 80, iconName: 'GitCommit' },
      { name: 'Switches', level: 80, iconName: 'Server' },
      { name: 'IP Addressing', level: 85, iconName: 'Globe' }
    ]
  },
  {
    category: 'Operating System',
    skills: [
      { name: 'Windows', level: 95, iconName: 'Layout' }
    ]
  },
  {
    category: 'Soft Skills',
    skills: [
      { name: 'Problem Solving', level: 90, iconName: 'Lightbulb' },
      { name: 'Teamwork', level: 92, iconName: 'Users' },
      { name: 'Communication', level: 88, iconName: 'MessageSquare' },
      { name: 'Quick Learner', level: 95, iconName: 'Sparkles' }
    ]
  }
];

export const educationHistory: TimelineEntry[] = [
  {
    id: 'edu-mca',
    title: 'Master of Computer Applications (MCA)',
    institution: 'KGISL Institute of Information Management',
    subtitle: 'Coimbatore, Tamil Nadu',
    period: '2025 - Present',
    description: 'Currently pursuing postgraduate studies, specializing in Advanced Computer Science, Data Structures, AI, and enterprise application development.'
  },
  {
    id: 'edu-bca',
    title: 'Bachelor of Computer Applications (BCA)',
    institution: 'Jnana Jyothi Degree College',
    subtitle: 'Bangalore City University',
    period: '2022 - 2025',
    grade: 'CGPA: 8.72',
    description: 'Completed undergraduate curriculum focusing on software engineering, database management, mathematics, and programming frameworks.'
  },
  {
    id: 'edu-puc',
    title: 'Pre-University Course (PUC)',
    institution: 'Sheshadripuram PU College',
    subtitle: 'Bangalore, Karnataka',
    period: '2020 - 2022',
    grade: 'Percentage: 71.83%',
    description: 'Specialized in Computer Science, Mathematics, Physics, and Chemistry, building early foundation in programming logic.'
  }
];

export const internshipHistory: TimelineEntry[] = [
  {
    id: 'intern-lt',
    title: 'Networking Intern',
    institution: 'Larsen & Toubro (L&T)',
    subtitle: 'L&T Technical & Project Services',
    period: 'Summer Internship',
    responsibilities: [
      'Learned fundamental computer networking architectures and OSI layers.',
      'Configured IP Addressing subnets (IPv4, CIDR block allocations).',
      'Worked with physical and logical routers & switches to build local area networks.',
      'Developed diagnostic skills in connectivity troubleshooting, packet tracer modeling, and LAN communications.'
    ]
  },
  {
    id: 'intern-extravagant',
    title: 'AI & Machine Learning Intern',
    institution: 'Extravagant LLP Tech Solutions',
    subtitle: 'AI Research division',
    period: 'ML Training & Internship',
    responsibilities: [
      'Performed data preprocessing, missing value imputation, and feature engineering for analysis datasets.',
      'Gained deep familiarity with core ML Python packages including NumPy, Pandas, and Scikit-learn.',
      'Implemented Supervised Machine Learning algorithms, specifically Linear Regression and Decision Trees.',
      'Designed and validated prediction models to evaluate accuracy scores and performance metrics.'
    ]
  }
];

export const projectsList: Project[] = [
  {
    id: 'proj-face-rec',
    title: 'Face Recognition System using AI & Machine Learning',
    description: 'Intelligent real-time biometric tracking system capable of detecting faces and validating student/employee identities with high accuracy.',
    longDescription: 'This advanced system utilizes deep features from OpenCV cascading algorithms and pre-trained classification models to identify multiple individuals concurrently in video streams. It logs attendance, manages entry times, and includes an interactive control panel for administrators.',
    features: [
      'Real-time Face Detection in continuous video streams',
      'Accurate Face Recognition matching against trained dataset',
      'Dynamic face database enrollment through the live web camera',
      'Automated attendance tracking and local database logging'
    ],
    techStack: ['Python', 'OpenCV', 'Machine Learning', 'NumPy'],
    category: 'ai-ml'
  },
  {
    id: 'proj-cyber-threat',
    title: 'Cyber Threat Detection System',
    description: 'Machine Learning-powered network intrusion detection pipeline that classifies data packets and flags potential network security anomalies.',
    longDescription: 'Developed to detect DDoS attacks, spoofing attempts, and port scanning sequences, this project applies advanced classification trees to network traffic datasets. It evaluates flow characteristics to proactively flag malicious activity with interactive logs.',
    features: [
      'AI-based anomalous packet and flow analysis',
      'Classification of threats (DDoS, Brute force, Port scans)',
      'High-throughput analysis with Pandas and automated Scikit-learn feature scaling',
      'Visual attack reports and vulnerability dashboard widgets'
    ],
    techStack: ['Python', 'Machine Learning', 'Pandas', 'Scikit-learn', 'Network Security'],
    category: 'network-security'
  },
  {
    id: 'proj-bank-mgmt',
    title: 'Bank Management System',
    description: 'Robust desktop console application for banking operators offering secure transaction management, credit/debit facilities, and relational tables.',
    longDescription: 'A multi-threaded core banking simulator utilizing transactional safety rules (ACID properties). Connected to an SQL database, it provides operations for account openings, direct cash transfers, balance audits, and ledger statement creation.',
    features: [
      'Secure Customer & Multi-Account Association management',
      'Robust transaction tracking (credit, debit, and transfer logs)',
      'Structured relational storage using relational SQL queries',
      'Operator session terminal and receipt summaries'
    ],
    techStack: ['Java', 'SQL', 'JDBC', 'Database Design'],
    category: 'java-sql'
  }
];

export const statItems: StatItem[] = [
  {
    label: 'Projects Completed',
    value: 8,
    suffix: '+',
    description: 'Academic & Self-guided',
    iconName: 'FolderCode'
  },
  {
    label: 'Internships Completed',
    value: 2,
    description: 'L&T & Extravagant LLP',
    iconName: 'Briefcase'
  },
  {
    label: 'Technologies Learned',
    value: 12,
    suffix: '+',
    description: 'AI, Networking, Java, Python',
    iconName: 'Laptop'
  },
  {
    label: 'Academic CGPA',
    value: 8.72,
    description: 'Outstanding BCA Score',
    iconName: 'GraduationCap'
  },
  {
    label: 'Certifications',
    value: 5,
    suffix: '+',
    description: 'AI, Python, Cisco and ML',
    iconName: 'Award'
  }
];
