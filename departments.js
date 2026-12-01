// departments.js

// DOM Elements
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const deptTabBtns = document.querySelectorAll('.dept-tab-btn');
const deptTabContents = document.querySelectorAll('.dept-tab-content');
const programDetailBtns = document.querySelectorAll('.program-details-btn');
const modal = document.getElementById('program-modal');
const closeModal = document.querySelector('.close-modal');

// Program data (in a real application, this would come from a database)
const programData = {
    // Science programs
    'bsc-physics': {
        title: 'Bachelor of Science in Physics',
        department: 'Faculty of Sciences',
        description: 'Our B.Sc. Physics program provides a strong foundation in classical and modern physics, with opportunities for research and specialization in areas like astrophysics, quantum mechanics, and condensed matter physics.',
        curriculum: [
            'Year 1: Classical Mechanics, Mathematical Physics, Electricity and Magnetism',
            'Year 2: Quantum Mechanics, Thermodynamics, Optics, Electronics',
            'Year 3: Statistical Mechanics, Nuclear Physics, Advanced Laboratory, Project Work'
        ],
        careers: [
            'Research Scientist',
            'Physics Teacher/Professor',
            'Data Analyst',
            'Engineering Roles',
            'Technical Writer'
        ],
        grading: [
            { grade: 'A+', range: '90-100%', points: 4.0 },
            { grade: 'A', range: '80-89%', points: 3.7 },
            { grade: 'B+', range: '75-79%', points: 3.3 },
            { grade: 'B', range: '70-74%', points: 3.0 },
            { grade: 'C+', range: '65-69%', points: 2.7 },
            { grade: 'C', range: '60-64%', points: 2.3 },
            { grade: 'D', range: '50-59%', points: 2.0 },
            { grade: 'F', range: 'Below 50%', points: 0.0 }
        ]
    },
    'bsc-chemistry': {
        title: 'Bachelor of Science in Chemistry',
        department: 'Faculty of Sciences',
        description: 'The B.Sc. Chemistry program offers comprehensive training in organic, inorganic, physical, and analytical chemistry, preparing students for careers in research, industry, and education.',
        curriculum: [
            'Year 1: General Chemistry, Organic Chemistry I, Mathematics for Chemistry',
            'Year 2: Physical Chemistry, Inorganic Chemistry, Analytical Chemistry',
            'Year 3: Advanced Organic Chemistry, Spectroscopy, Research Project'
        ],
        careers: [
            'Chemical Analyst',
            'Quality Control Chemist',
            'Research Scientist',
            'Pharmaceutical Sales',
            'Environmental Consultant'
        ],
        grading: [
            { grade: 'A+', range: '90-100%', points: 4.0 },
            { grade: 'A', range: '80-89%', points: 3.7 },
            { grade: 'B+', range: '75-79%', points: 3.3 },
            { grade: 'B', range: '70-74%', points: 3.0 },
            { grade: 'C+', range: '65-69%', points: 2.7 },
            { grade: 'C', range: '60-64%', points: 2.3 },
            { grade: 'D', range: '50-59%', points: 2.0 },
            { grade: 'F', range: 'Below 50%', points: 0.0 }
        ]
    },
    'bsc-biology': {
        title: 'Bachelor of Science in Biology',
        department: 'Faculty of Sciences',
        description: 'The B.Sc. Biology program provides a comprehensive understanding of living organisms, from molecular and cellular biology to ecology and evolution.',
        curriculum: [
            'Year 1: General Biology, Cell Biology, Genetics, Chemistry for Biologists',
            'Year 2: Microbiology, Biochemistry, Ecology, Evolutionary Biology',
            'Year 3: Molecular Biology, Immunology, Research Project, Specialized Electives'
        ],
        careers: [
            'Research Biologist',
            'Healthcare Professional',
            'Environmental Consultant',
            'Biotech Specialist',
            'Science Educator'
        ],
        grading: [
            { grade: 'A+', range: '90-100%', points: 4.0 },
            { grade: 'A', range: '80-89%', points: 3.7 },
            { grade: 'B+', range: '75-79%', points: 3.3 },
            { grade: 'B', range: '70-74%', points: 3.0 },
            { grade: 'C+', range: '65-69%', points: 2.7 },
            { grade: 'C', range: '60-64%', points: 2.3 },
            { grade: 'D', range: '50-59%', points: 2.0 },
            { grade: 'F', range: 'Below 50%', points: 0.0 }
        ]
    },
    'bsc-mathematics': {
        title: 'Bachelor of Science in Mathematics',
        department: 'Faculty of Sciences',
        description: 'The B.Sc. Mathematics program develops strong analytical and problem-solving skills through the study of pure and applied mathematics.',
        curriculum: [
            'Year 1: Calculus, Linear Algebra, Discrete Mathematics, Statistics',
            'Year 2: Differential Equations, Abstract Algebra, Real Analysis, Numerical Methods',
            'Year 3: Complex Analysis, Topology, Mathematical Modeling, Research Project'
        ],
        careers: [
            'Data Analyst',
            'Actuary',
            'Mathematician',
            'Operations Research Analyst',
            'Software Developer'
        ],
        grading: [
            { grade: 'A+', range: '90-100%', points: 4.0 },
            { grade: 'A', range: '80-89%', points: 3.7 },
            { grade: 'B+', range: '75-79%', points: 3.3 },
            { grade: 'B', range: '70-74%', points: 3.0 },
            { grade: 'C+', range: '65-69%', points: 2.7 },
            { grade: 'C', range: '60-64%', points: 2.3 },
            { grade: 'D', range: '50-59%', points: 2.0 },
            { grade: 'F', range: 'Below 50%', points: 0.0 }
        ]
    },
    'bsc-computer': {
        title: 'Bachelor of Science in Computer Science',
        department: 'Faculty of Sciences',
        description: 'The B.Sc. Computer Science program provides a solid foundation in computer science principles, programming, algorithms, and software development.',
        curriculum: [
            'Year 1: Programming Fundamentals, Data Structures, Discrete Mathematics',
            'Year 2: Algorithms, Database Systems, Computer Networks, Web Development',
            'Year 3: Software Engineering, Artificial Intelligence, Capstone Project, Electives'
        ],
        careers: [
            'Software Developer',
            'Data Scientist',
            'Systems Analyst',
            'Web Developer',
            'IT Consultant'
        ],
        grading: [
            { grade: 'A+', range: '90-100%', points: 4.0 },
            { grade: 'A', range: '80-89%', points: 3.7 },
            { grade: 'B+', range: '75-79%', points: 3.3 },
            { grade: 'B', range: '70-74%', points: 3.0 },
            { grade: 'C+', range: '65-69%', points: 2.7 },
            { grade: 'C', range: '60-64%', points: 2.3 },
            { grade: 'D', range: '50-59%', points: 2.0 },
            { grade: 'F', range: 'Below 50%', points: 0.0 }
        ]
    },
    'msc-physics': {
        title: 'Master of Science in Physics',
        department: 'Faculty of Sciences',
        description: 'The M.Sc. Physics program offers advanced study and research opportunities in specialized areas of physics, preparing students for careers in research and academia.',
        curriculum: [
            'Semester 1: Advanced Quantum Mechanics, Statistical Physics, Electrodynamics',
            'Semester 2: Condensed Matter Physics, Nuclear and Particle Physics, Research Methodology',
            'Semester 3-4: Specialized Electives, Thesis Research'
        ],
        careers: [
            'Research Scientist',
            'University Professor',
            'Medical Physicist',
            'Data Scientist',
            'R&D Specialist'
        ],
        grading: [
            { grade: 'A+', range: '90-100%', points: 4.0 },
            { grade: 'A', range: '80-89%', points: 3.7 },
            { grade: 'B+', range: '75-79%', points: 3.3 },
            { grade: 'B', range: '70-74%', points: 3.0 },
            { grade: 'C+', range: '65-69%', points: 2.7 },
            { grade: 'C', range: '60-64%', points: 2.3 },
            { grade: 'D', range: '50-59%', points: 2.0 },
            { grade: 'F', range: 'Below 50%', points: 0.0 }
        ]
    },
    'msc-chemistry': {
        title: 'Master of Science in Chemistry',
        department: 'Faculty of Sciences',
        description: 'The M.Sc. Chemistry program provides advanced training in chemical research and specialized areas of chemistry, preparing students for careers in industry, research, and academia.',
        curriculum: [
            'Semester 1: Advanced Organic Chemistry, Advanced Physical Chemistry, Spectroscopy',
            'Semester 2: Advanced Inorganic Chemistry, Analytical Techniques, Research Methodology',
            'Semester 3-4: Specialized Electives, Thesis Research'
        ],
        careers: [
            'Research Chemist',
            'Pharmaceutical Researcher',
            'Quality Control Manager',
            'University Professor',
            'Chemical Analyst'
        ],
        grading: [
            { grade: 'A+', range: '90-100%', points: 4.0 },
            { grade: 'A', range: '80-89%', points: 3.7 },
            { grade: 'B+', range: '75-79%', points: 3.3 },
            { grade: 'B', range: '70-74%', points: 3.0 },
            { grade: 'C+', range: '65-69%', points: 2.7 },
            { grade: 'C', range: '60-64%', points: 2.3 },
            { grade: 'D', range: '50-59%', points: 2.0 },
            { grade: 'F', range: 'Below 50%', points: 0.0 }
        ]
    },
    'msc-biology': {
        title: 'Master of Science in Biology',
        department: 'Faculty of Sciences',
        description: 'The M.Sc. Biology program offers advanced study and research opportunities in specialized areas of biological sciences, preparing students for careers in research, healthcare, and environmental management.',
        curriculum: [
            'Semester 1: Advanced Cell Biology, Molecular Genetics, Research Methodology',
            'Semester 2: Specialized Topics in Biology, Biostatistics, Electives',
            'Semester 3-4: Thesis Research, Seminar Presentation'
        ],
        careers: [
            'Research Biologist',
            'Biotechnology Specialist',
            'Environmental Consultant',
            'Healthcare Researcher',
            'Academic Professor'
        ],
        grading: [
            { grade: 'A+', range: '90-100%', points: 4.0 },
            { grade: 'A', range: '80-89%', points: 3.7 },
            { grade: 'B+', range: '75-79%', points: 3.3 },
            { grade: 'B', range: '70-74%', points: 3.0 },
            { grade: 'C+', range: '65-69%', points: 2.7 },
            { grade: 'C', range: '60-64%', points: 2.3 },
            { grade: 'D', range: '50-59%', points: 2.0 },
            { grade: 'F', range: 'Below 50%', points: 0.0 }
        ]
    },
    'mtech-cs': {
        title: 'Master of Technology in Computer Science',
        department: 'Faculty of Sciences',
        description: 'The M.Tech Computer Science program provides advanced training in computer science and engineering, with opportunities for specialization in areas like AI, data science, and cybersecurity.',
        curriculum: [
            'Semester 1: Advanced Algorithms, Machine Learning, Distributed Systems',
            'Semester 2: Cloud Computing, Big Data Analytics, Electives',
            'Semester 3-4: Thesis Research, Internship'
        ],
        careers: [
            'Software Architect',
            'Data Scientist',
            'AI Engineer',
            'Research Scientist',
            'IT Manager'
        ],
        grading: [
            { grade: 'A+', range: '90-100%', points: 4.0 },
            { grade: 'A', range: '80-89%', points: 3.7 },
            { grade: 'B+', range: '75-79%', points: 3.3 },
            { grade: 'B', range: '70-74%', points: 3.0 },
            { grade: 'C+', range: '65-69%', points: 2.7 },
            { grade: 'C', range: '60-64%', points: 2.3 },
            { grade: 'D', range: '50-59%', points: 2.0 },
            { grade: 'F', range: 'Below 50%', points: 0.0 }
        ]
    },
    // Commerce programs
    'bcom': {
        title: 'Bachelor of Commerce',
        department: 'Faculty of Commerce',
        description: 'The B.Com program provides a strong foundation in business principles, accounting, economics, and finance, preparing students for diverse careers in the business world.',
        curriculum: [
            'Year 1: Financial Accounting, Business Mathematics, Business Economics',
            'Year 2: Cost Accounting, Business Law, Business Statistics',
            'Year 3: Income Tax, Auditing, Management Accounting, Business Communication'
        ],
        careers: [
            'Accountant',
            'Financial Analyst',
            'Tax Consultant',
            'Auditor',
            'Business Development Executive'
        ],
        grading: [
            { grade: 'A+', range: '90-100%', points: 4.0 },
            { grade: 'A', range: '80-89%', points: 3.7 },
            { grade: 'B+', range: '75-79%', points: 3.3 },
            { grade: 'B', range: '70-74%', points: 3.0 },
            { grade: 'C+', range: '65-69%', points: 2.7 },
            { grade: 'C', range: '60-64%', points: 2.3 },
            { grade: 'D', range: '50-59%', points: 2.0 },
            { grade: 'F', range: 'Below 50%', points: 0.0 }
        ]
    },
    'bcom-hons': {
        title: 'Bachelor of Commerce (Honors)',
        department: 'Faculty of Commerce',
        description: 'The B.Com (Hons) program offers an in-depth study of commerce with specialized focus on advanced accounting, finance, and business management concepts.',
        curriculum: [
            'Year 1: Financial Accounting, Business Economics, Business Mathematics',
            'Year 2: Corporate Accounting, Business Law, Financial Management',
            'Year 3: Advanced Accounting, Strategic Management, Research Project'
        ],
        careers: [
            'Chartered Accountant',
            'Financial Controller',
            'Investment Banker',
            'Management Consultant',
            'Financial Planner'
        ],
        grading: [
            { grade: 'A+', range: '90-100%', points: 4.0 },
            { grade: 'A', range: '80-89%', points: 3.7 },
            { grade: 'B+', range: '75-79%', points: 3.3 },
            { grade: 'B', range: '70-74%', points: 3.0 },
            { grade: 'C+', range: '65-69%', points: 2.7 },
            { grade: 'C', range: '60-64%', points: 2.3 },
            { grade: 'D', range: '50-59%', points: 2.0 },
            { grade: 'F', range: 'Below 50%', points: 0.0 }
        ]
    },
    'bba': {
        title: 'Bachelor of Business Administration',
        department: 'Faculty of Commerce',
        description: 'The BBA program provides comprehensive business education with focus on management principles, marketing, human resources, and entrepreneurship.',
        curriculum: [
            'Year 1: Principles of Management, Business Communication, Microeconomics',
            'Year 2: Marketing Management, Organizational Behavior, Financial Management',
            'Year 3: Strategic Management, Business Ethics, Entrepreneurship, Internship'
        ],
        careers: [
            'Business Analyst',
            'Marketing Executive',
            'HR Specialist',
            'Operations Manager',
            'Entrepreneur'
        ],
        grading: [
            { grade: 'A+', range: '90-100%', points: 4.0 },
            { grade: 'A', range: '80-89%', points: 3.7 },
            { grade: 'B+', range: '75-79%', points: 3.3 },
            { grade: 'B', range: '70-74%', points: 3.0 },
            { grade: 'C+', range: '65-69%', points: 2.7 },
            { grade: 'C', range: '60-64%', points: 2.3 },
            { grade: 'D', range: '50-59%', points: 2.0 },
            { grade: 'F', range: 'Below 50%', points: 0.0 }
        ]
    },
    'baf': {
        title: 'Bachelor of Accounting and Finance',
        department: 'Faculty of Commerce',
        description: 'The BAF program specializes in accounting and finance, preparing students for careers in accounting firms, financial institutions, and corporate finance departments.',
        curriculum: [
            'Year 1: Financial Accounting, Business Mathematics, Economics',
            'Year 2: Cost Accounting, Financial Management, Business Law',
            'Year 3: Advanced Accounting, Taxation, Auditing, Financial Analysis'
        ],
        careers: [
            'Accountant',
            'Financial Analyst',
            'Tax Consultant',
            'Auditor',
            'Finance Manager'
        ],
        grading: [
            { grade: 'A+', range: '90-100%', points: 4.0 },
            { grade: 'A', range: '80-89%', points: 3.7 },
            { grade: 'B+', range: '75-79%', points: 3.3 },
            { grade: 'B', range: '70-74%', points: 3.0 },
            { grade: 'C+', range: '65-69%', points: 2.7 },
            { grade: 'C', range: '60-64%', points: 2.3 },
            { grade: 'D', range: '50-59%', points: 2.0 },
            { grade: 'F', range: 'Below 50%', points: 0.0 }
        ]
    },
    'mcom': {
        title: 'Master of Commerce',
        department: 'Faculty of Commerce',
        description: 'The M.Com program offers advanced study in commerce, accounting, and finance, preparing students for leadership roles in business, academia, and research.',
        curriculum: [
            'Semester 1: Advanced Accounting, Research Methodology, Business Economics',
            'Semester 2: Financial Management, Business Policy, Electives',
            'Semester 3-4: Thesis Research, Seminar Presentation'
        ],
        careers: [
            'Financial Controller',
            'University Professor',
            'Research Analyst',
            'Financial Consultant',
            'Policy Analyst'
        ],
        grading: [
            { grade: 'A+', range: '90-100%', points: 4.0 },
            { grade: 'A', range: '80-89%', points: 3.7 },
            { grade: 'B+', range: '75-79%', points: 3.3 },
            { grade: 'B', range: '70-74%', points: 3.0 },
            { grade: 'C+', range: '65-69%', points: 2.7 },
            { grade: 'C', range: '60-64%', points: 2.3 },
            { grade: 'D', range: '50-59%', points: 2.0 },
            { grade: 'F', range: 'Below 50%', points: 0.0 }
        ]
    },
    'mba': {
        title: 'Master of Business Administration',
        department: 'Faculty of Commerce',
        description: 'The MBA program develops business leadership skills with focus on strategic thinking, decision-making, and management across various business functions.',
        curriculum: [
            'Year 1: Core Courses in Management, Marketing, Finance, Operations',
            'Year 2: Specialization Courses, Electives, Capstone Project, Internship'
        ],
        careers: [
            'Business Consultant',
            'Marketing Manager',
            'Operations Director',
            'Entrepreneur',
            'Corporate Executive'
        ],
        grading: [
            { grade: 'A+', range: '90-100%', points: 4.0 },
            { grade: 'A', range: '80-89%', points: 3.7 },
            { grade: 'B+', range: '75-79%', points: 3.3 },
            { grade: 'B', range: '70-74%', points: 3.0 },
            { grade: 'C+', range: '65-69%', points: 2.7 },
            { grade: 'C', range: '60-64%', points: 2.3 },
            { grade: 'D', range: '50-59%', points: 2.0 },
            { grade: 'F', range: 'Below 50%', points: 0.0 }
        ]
    },
    'mfin': {
        title: 'Master of Finance',
        department: 'Faculty of Commerce',
        description: 'The M.Fin program provides specialized training in finance, investment analysis, risk management, and financial markets, preparing students for careers in the finance industry.',
        curriculum: [
            'Semester 1: Corporate Finance, Investment Analysis, Financial Markets',
            'Semester 2: Risk Management, Derivatives, Financial Modeling, Electives',
            'Semester 3-4: Thesis Research, Internship'
        ],
        careers: [
            'Investment Banker',
            'Financial Analyst',
            'Risk Manager',
            'Portfolio Manager',
            'Financial Consultant'
        ],
        grading: [
            { grade: 'A+', range: '90-100%', points: 4.0 },
            { grade: 'A', range: '80-89%', points: 3.7 },
            { grade: 'B+', range: '75-79%', points: 3.3 },
            { grade: 'B', range: '70-74%', points: 3.0 },
            { grade: 'C+', range: '65-69%', points: 2.7 },
            { grade: 'C', range: '60-64%', points: 2.3 },
            { grade: 'D', range: '50-59%', points: 2.0 },
            { grade: 'F', range: 'Below 50%', points: 0.0 }
        ]
    },
    // Arts programs
    'ba-english': {
        title: 'Bachelor of Arts in English',
        department: 'Faculty of Arts',
        description: 'The B.A. English program explores literature from various periods and cultures, developing critical thinking, analytical, and communication skills valuable in many professions.',
        curriculum: [
            'Year 1: Introduction to Literature, Composition, World Literature',
            'Year 2: British Literature, American Literature, Literary Theory',
            'Year 3: Shakespeare, Modern Literature, Specialized Electives, Research Project'
        ],
        careers: [
            'Writer/Editor',
            'Content Developer',
            'Teacher/Professor',
            'Public Relations Specialist',
            'Communications Officer'
        ],
        grading: [
            { grade: 'A+', range: '90-100%', points: 4.0 },
            { grade: 'A', range: '80-89%', points: 3.7 },
            { grade: 'B+', range: '75-79%', points: 3.3 },
            { grade: 'B', range: '70-74%', points: 3.0 },
            { grade: 'C+', range: '65-69%', points: 2.7 },
            { grade: 'C', range: '60-64%', points: 2.3 },
            { grade: 'D', range: '50-59%', points: 2.0 },
            { grade: 'F', range: 'Below 50%', points: 0.0 }
        ]
    },
    'ba-history': {
        title: 'Bachelor of Arts in History',
        department: 'Faculty of Arts',
        description: 'The B.A. History program examines historical events, movements, and cultures, developing research, analysis, and interpretation skills applicable to various careers.',
        curriculum: [
            'Year 1: World History, Historical Methods, Ancient Civilizations',
            'Year 2: Medieval History, Modern History, Regional History',
            'Year 3: Specialized Topics, Historiography, Research Project'
        ],
        careers: [
            'Historian',
            'Museum Curator',
            'Archivist',
            'Teacher/Professor',
            'Cultural Resource Manager'
        ],
        grading: [
            { grade: 'A+', range: '90-100%', points: 4.0 },
            { grade: 'A', range: '80-89%', points: 3.7 },
            { grade: 'B+', range: '75-79%', points: 3.3 },
            { grade: 'B', range: '70-74%', points: 3.0 },
            { grade: 'C+', range: '65-69%', points: 2.7 },
            { grade: 'C', range: '60-64%', points: 2.3 },
            { grade: 'D', range: '50-59%', points: 2.0 },
            { grade: 'F', range: 'Below 50%', points: 0.0 }
        ]
    },
    'ba-psychology': {
        title: 'Bachelor of Arts in Psychology',
        department: 'Faculty of Arts',
        description: 'The B.A. Psychology program explores human behavior, mental processes, and psychological principles, preparing students for careers in various helping professions.',
        curriculum: [
            'Year 1: Introduction to Psychology, Research Methods, Biological Psychology',
            'Year 2: Developmental Psychology, Social Psychology, Cognitive Psychology',
            'Year 3: Abnormal Psychology, Counseling Techniques, Research Project'
        ],
        careers: [
            'Counselor',
            'Human Resources Specialist',
            'Social Services Worker',
            'Market Researcher',
            'Case Manager'
        ],
        grading: [
            { grade: 'A+', range: '90-100%', points: 4.0 },
            { grade: 'A', range: '80-89%', points: 3.7 },
            { grade: 'B+', range: '75-79%', points: 3.3 },
            { grade: 'B', range: '70-74%', points: 3.0 },
            { grade: 'C+', range: '65-69%', points: 2.7 },
            { grade: 'C', range: '60-64%', points: 2.3 },
            { grade: 'D', range: '50-59%', points: 2.0 },
            { grade: 'F', range: 'Below 50%', points: 0.0 }
        ]
    },
    'ba-sociology': {
        title: 'Bachelor of Arts in Sociology',
        department: 'Faculty of Arts',
        description: 'The B.A. Sociology program examines social structures, institutions, and relationships, developing understanding of social issues and cultural diversity.',
        curriculum: [
            'Year 1: Introduction to Sociology, Social Theory, Research Methods',
            'Year 2: Social Institutions, Social Stratification, Cultural Sociology',
            'Year 3: Specialized Topics, Social Policy, Research Project'
        ],
        careers: [
            'Social Researcher',
            'Community Development Worker',
            'Policy Analyst',
            'Social Services Coordinator',
            'Diversity Officer'
        ],
        grading: [
            { grade: 'A+', range: '90-100%', points: 4.0 },
            { grade: 'A', range: '80-89%', points: 3.7 },
            { grade: 'B+', range: '75-79%', points: 3.3 },
            { grade: 'B', range: '70-74%', points: 3.0 },
            { grade: 'C+', range: '65-69%', points: 2.7 },
            { grade: 'C', range: '60-64%', points: 2.3 },
            { grade: 'D', range: '50-59%', points: 2.0 },
            { grade: 'F', range: 'Below 50%', points: 0.0 }
        ]
    },
    'ba-economics': {
        title: 'Bachelor of Arts in Economics',
        department: 'Faculty of Arts',
        description: 'The B.A. Economics program analyzes economic systems, policies, and behaviors, developing analytical and quantitative skills applicable to various sectors.',
        curriculum: [
            'Year 1: Principles of Economics, Mathematics for Economics, Economic History',
            'Year 2: Microeconomics, Macroeconomics, Statistics for Economics',
            'Year 3: Econometrics, International Economics, Public Economics, Research Project'
        ],
        careers: [
            'Economic Analyst',
            'Policy Advisor',
            'Financial Analyst',
            'Market Researcher',
            'Data Analyst'
        ],
        grading: [
            { grade: 'A+', range: '90-100%', points: 4.0 },
            { grade: 'A', range: '80-89%', points: 3.7 },
            { grade: 'B+', range: '75-79%', points: 3.3 },
            { grade: 'B', range: '70-74%', points: 3.0 },
            { grade: 'C+', range: '65-69%', points: 2.7 },
            { grade: 'C', range: '60-64%', points: 2.3 },
            { grade: 'D', range: '50-59%', points: 2.0 },
            { grade: 'F', range: 'Below 50%', points: 0.0 }
        ]
    },
    'ma-english': {
        title: 'Master of Arts in English',
        department: 'Faculty of Arts',
        description: 'The M.A. English program offers advanced study of literature, critical theory, and cultural studies, preparing students for careers in academia, writing, and cultural industries.',
        curriculum: [
            'Semester 1: Literary Theory, Advanced Research Methods, Specialized Literature',
            'Semester 2: Critical Approaches, Cultural Studies, Electives',
            'Semester 3-4: Thesis Research, Seminar Presentation'
        ],
        careers: [
            'University Professor',
            'Editor/Publisher',
            'Writer/Critic',
            'Cultural Program Manager',
            'Communications Director'
        ],
        grading: [
            { grade: 'A+', range: '90-100%', points: 4.0 },
            { grade: 'A', range: '80-89%', points: 3.7 },
            { grade: 'B+', range: '75-79%', points: 3.3 },
            { grade: 'B', range: '70-74%', points: 3.0 },
            { grade: 'C+', range: '65-69%', points: 2.7 },
            { grade: 'C', range: '60-64%', points: 2.3 },
            { grade: 'D', range: '50-59%', points: 2.0 },
            { grade: 'F', range: 'Below 50%', points: 0.0 }
        ]
    },
    'ma-history': {
        title: 'Master of Arts in History',
        department: 'Faculty of Arts',
        description: 'The M.A. History program offers specialized study in historical periods, themes, or regions, developing advanced research and analytical skills.',
        curriculum: [
            'Semester 1: Historiography, Research Methods, Specialized Historical Period',
            'Semester 2: Advanced Historical Analysis, Electives, Seminar',
            'Semester 3-4: Thesis Research, Archives Work'
        ],
        careers: [
            'Historian',
            'Museum Curator',
            'Archivist',
            'Heritage Manager',
            'University Professor'
        ],
        grading: [
            { grade: 'A+', range: '90-100%', points: 4.0 },
            { grade: 'A', range: '80-89%', points: 3.7 },
            { grade: 'B+', range: '75-79%', points: 3.3 },
            { grade: 'B', range: '70-74%', points: 3.0 },
            { grade: 'C+', range: '65-69%', points: 2.7 },
            { grade: 'C', range: '60-64%', points: 2.3 },
            { grade: 'D', range: '50-59%', points: 2.0 },
            { grade: 'F', range: 'Below 50%', points: 0.0 }
        ]
    },
    'ma-psychology': {
        title: 'Master of Arts in Psychology',
        department: 'Faculty of Arts',
        description: 'The M.A. Psychology program offers advanced study in psychological theories, research methods, and applied psychology, preparing students for clinical, counseling, or research careers.',
        curriculum: [
            'Semester 1: Advanced Psychological Theories, Research Methodology, Statistics',
            'Semester 2: Specialized Areas (Clinical, Counseling, Organizational), Assessment Techniques',
            'Semester 3-4: Practicum/Internship, Thesis Research'
        ],
        careers: [
            'Clinical Psychologist',
            'Counselor',
            'Organizational Psychologist',
            'Researcher',
            'Human Resources Manager'
        ],
        grading: [
            { grade: 'A+', range: '90-100%', points: 4.0 },
            { grade: 'A', range: '80-89%', points: 3.7 },
            { grade: 'B+', range: '75-79%', points: 3.3 },
            { grade: 'B', range: '70-74%', points: 3.0 },
            { grade: 'C+', range: '65-69%', points: 2.7 },
            { grade: 'C', range: '60-64%', points: 2.3 },
            { grade: 'D', range: '50-59%', points: 2.0 },
            { grade: 'F', range: 'Below 50%', points: 0.0 }
        ]
    },
    'ma-sociology': {
        title: 'Master of Arts in Sociology',
        department: 'Faculty of Arts',
        description: 'The M.A. Sociology program offers advanced study of social theories, research methods, and specialized sociological areas, preparing students for research, policy, and academic careers.',
        curriculum: [
            'Semester 1: Advanced Social Theory, Research Methodology, Quantitative Analysis',
            'Semester 2: Specialized Sociological Areas, Qualitative Methods, Electives',
            'Semester 3-4: Thesis Research, Field Work'
        ],
        careers: [
            'Sociological Researcher',
            'Policy Analyst',
            'Community Development Director',
            'University Professor',
            'Social Policy Advisor'
        ],
        grading: [
            { grade: 'A+', range: '90-100%', points: 4.0 },
            { grade: 'A', range: '80-89%', points: 3.7 },
            { grade: 'B+', range: '75-79%', points: 3.3 },
            { grade: 'B', range: '70-74%', points: 3.0 },
            { grade: 'C+', range: '65-69%', points: 2.7 },
            { grade: 'C', range: '60-64%', points: 2.3 },
            { grade: 'D', range: '50-59%', points: 2.0 },
            { grade: 'F', range: 'Below 50%', points: 0.0 }
        ]
    }
};

// Toggle Mobile Menu
function toggleMenu() {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
}

// Department Tab Switching Function
function switchDeptTab(e) {
    // Remove active class from all buttons
    deptTabBtns.forEach(btn => btn.classList.remove('active'));
    
    // Add active class to clicked button
    e.target.classList.add('active');
    
    // Hide all tab contents
    deptTabContents.forEach(content => content.classList.remove('active'));
    
    // Show the selected tab content
    const tabId = e.target.getAttribute('data-tab');
    document.getElementById(tabId).classList.add('active');
}

// Open Program Details Modal
function openProgramModal(e) {
    const programId = e.target.closest('.program-card').getAttribute('data-program');
    const program = programData[programId];
    
    if (program) {
        document.getElementById('modal-program-title').textContent = program.title;
        document.getElementById('modal-program-dept').textContent = program.department;
        document.getElementById('modal-program-desc').textContent = program.description;
        
        // Set curriculum
        const curriculumElement = document.getElementById('modal-curriculum');
        curriculumElement.innerHTML = '';
        program.curriculum.forEach(item => {
            const p = document.createElement('p');
            p.textContent = item;
            curriculumElement.appendChild(p);
        });
        
        // Set careers
        const careersElement = document.getElementById('modal-careers');
        careersElement.innerHTML = '';
        program.careers.forEach(career => {
            const li = document.createElement('li');
            li.textContent = career;
            careersElement.appendChild(li);
        });
        
        // Set grading
        const gradingElement = document.getElementById('modal-grading');
        gradingElement.innerHTML = '';
        program.grading.forEach(grade => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${grade.grade}</td>
                <td>${grade.range}</td>
                <td>${grade.points}</td>
            `;
            gradingElement.appendChild(tr);
        });
        
        // Show modal
        modal.style.display = 'block';
    } else {
        // Fallback for programs without data
        document.getElementById('modal-program-title').textContent = 'Program Details';
        document.getElementById('modal-program-dept').textContent = 'Department';
        document.getElementById('modal-program-desc').textContent = 'Detailed information about this program is coming soon.';
        
        const curriculumElement = document.getElementById('modal-curriculum');
        curriculumElement.innerHTML = '<p>Curriculum details will be available soon.</p>';
        
        const careersElement = document.getElementById('modal-careers');
        careersElement.innerHTML = '<li>Career information will be available soon.</li>';
        
        // Set default grading
        const gradingElement = document.getElementById('modal-grading');
        gradingElement.innerHTML = '';
        const defaultGrading = [
            { grade: 'A+', range: '90-100%', points: 4.0 },
            { grade: 'A', range: '80-89%', points: 3.7 },
            { grade: 'B+', range: '75-79%', points: 3.3 },
            { grade: 'B', range: '70-74%', points: 3.0 },
            { grade: 'C+', range: '65-69%', points: 2.7 },
            { grade: 'C', range: '60-64%', points: 2.3 },
            { grade: 'D', range: '50-59%', points: 2.0 },
            { grade: 'F', range: 'Below 50%', points: 0.0 }
        ];
        
        defaultGrading.forEach(grade => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${grade.grade}</td>
                <td>${grade.range}</td>
                <td>${grade.points}</td>
            `;
            gradingElement.appendChild(tr);
        });
        
        // Show modal
        modal.style.display = 'block';
    }
}

// Close Modal
function closeModalFunc() {
    modal.style.display = 'none';
}

// Close modal if clicked outside
window.addEventListener('click', function(e) {
    if (e.target === modal) {
        closeModalFunc();
    }
});

// Event Listeners
hamburger.addEventListener('click', toggleMenu);

// Close mobile menu when clicking on a nav link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Department tab button event listeners
deptTabBtns.forEach(btn => {
    btn.addEventListener('click', switchDeptTab);
});

// Program detail button event listeners
programDetailBtns.forEach(btn => {
    btn.addEventListener('click', openProgramModal);
});

// Close modal event listener
closeModal.addEventListener('click', closeModalFunc);

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    });
});

// Sticky navbar on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    } else {
        navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        navbar.style.background = 'white';
    }
});

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Set current year in footer
    const yearElement = document.querySelector('.footer-bottom p');
    if (yearElement) {
        const currentYear = new Date().getFullYear();
        yearElement.innerHTML = yearElement.innerHTML.replace('2023', currentYear);
    }
});