// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import figmaLogo from './assets/tech_logo/figma.png';
import postgreLogo from './assets/tech_logo/postgre.png';
import oracelLogo from './assets/tech_logo/oracle.png';
import numpyLogo from './assets/tech_logo/NumPy.png';
import pandasLogo from './assets/tech_logo/Pandas.png';
import scikitLogo from './assets/tech_logo/scikit-learn.png';
import tensorflowLogo from './assets/tech_logo/TensorFlow.png';
import machinelearningLogo from './assets/tech_logo/machine-learning.png';
import deepLearningLogo from './assets/tech_logo/deep-learning.png';

// Experience Section Logo's
import aciesLogo from './assets/company_logo/acies.png';

// Education Section Logo's
import dpsLogo from './assets/education_logo/dps_logo.png';
import rcoemLogo from './assets/education_logo/rcoem_logo.png';
import dinanathLogo from './assets/education_logo/dinanath_logo.png';

// Project Section Logo's
import forecastingLogo from './assets/work_logo/forecasting.png';
import medileafLogo from './assets/work_logo/medileaf.png';
import movierecLogo from './assets/work_logo/movie_rec.png';
import heartLogo from './assets/work_logo/chest-x-ray.png';
import taskLogo from './assets/work_logo/taskflow.png';
import foodLogo from './assets/work_logo/gofood.png';

export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Material UI', logo: materialuiLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
    ],
  },
  {
    title: 'Database',
    skills: [
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'Firebase', logo: firebaseLogo },
      { name: 'PostgreSQL', logo: postgreLogo },
      { name: 'Oracle', logo: oracelLogo },
    ],
  },
  {
    title: 'Data-Science & AI',
    skills: [
      { name: 'Pandas', logo: pandasLogo },
      { name: 'NumPy', logo: numpyLogo },
      { name: 'scikit-learn', logo: scikitLogo },
      { name: 'TensorFlow', logo: tensorflowLogo },
      { name: 'Machine Learning', logo: machinelearningLogo },
      { name: 'Deep Learning', logo: deepLearningLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'TypeScript', logo: typescriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Figma', logo: figmaLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: aciesLogo,
      role: "Qunatitative Developer",
      company: "Acies LLP",
      date: "August 2025 - Present",
      desc: "Develop and optimize quantitative and financial data-processing systems using Python and Pandas. Build cashflow calculation and reporting workflows, automate critical business processes, and develop reusable components for database connectivity, data retrieval, transformation, and file-based data transfer. Work with large-scale datasets and backend systems using Pandas, Azure, SQL, with a focus on performance, scalability, reliability, and efficient system architecture.",
      skills: [
        "Python",
        "Pandas",
        "SQL",
        "Redis",
        "Azure",
        "Docker",
        "Data Processing",
        "Financial Analytics",
        "Backend Development",
        "System Optimization"
      ],
    },
    {
      id: 1,
      img: aciesLogo,
      role: "Intern",
      company: "Acies LLP",
      date: "Feburary 2025 - July 2025",
      desc: "Developed cashflow and financial reporting workflows while building reusable database and SFTP components for data processing, retrieval, transformation, and file transfer. Improved code reusability and standardized data-processing workflows.",
      skills: [
        "Python",
        "C++",
        "SQL",
        "Git",
        "Pandas",
        "Database Management",
        "Backend Development",
        "Data Processing",
      ],
    },
  ];
  
  export const education = [
    {
      id: 0,
      img: rcoemLogo,
      school: "Shri Ramdeobaba College of Engineering and Management, Nagpur",
      date: "Sept 2021 - July 2025",
      grade: "8.65 CGPA",
      desc: "I have completed my Bachelor of Technology (B.Tech) in Computer Science with a specialization in Data Science from Shri Ramdeobaba College of Engineering and Management, Nagpur. During my undergraduate studies, I developed a strong foundation in programming, data structures and algorithms, database management, software engineering, web development, and machine learning. I gained hands-on experience with Python, C++, SQL, data analysis, and machine learning through academic projects and practical coursework. This experience strengthened my problem-solving abilities and prepared me for building data-driven software solutions.",
      degree: "Bachelor of Technology - B.Tech in Computer Science (Data Science)",
    },
    {
      id: 1,
      img: dinanathLogo,
      school: "Dinanath HIgh School & Junior College, Nagpur",
      date: "Apr 2018 - March 2020",
      grade: "78%",
      desc: "I completed my class 12 education from Dinanath HIgh School & Junior College, Nagpur, under the State board, where I studied Physics, Chemistry, and Mathematics (PCM) with Computer Science.",
      degree: "State Board(XII) - PCM with Computer Science",
    },
    {
      id: 2,
      img: dpsLogo,
      school: "Delhi Public School, Nagpur",
      date: "Apr 2011 - March 2018",
      grade: "80.5%",
      desc: "I completed my class 10 education from Delhi Public School, Nagpur, under the CBSE board, where I studied Science with Computer.",
      degree: "CBSE(X), Science with Computer Application",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "Pharmalytics: Demand Forecasting Model",
      description:
          "Developed a deep learning-based demand forecasting model for pharmaceutical sales to support data-driven inventory planning and supply chain optimization. Performed time-series analysis and evaluated CNN, ANN, ARIMA, RNN, and LSTM models, applying data preprocessing, feature engineering, model training, and performance evaluation to generate reliable demand predictions.",
      image: forecastingLogo,
      tags: ["Deep Learning", "Pyhton", "Tensorflow"],
      github: "https://github.com/Anuragsinha05/Time-Series-Forecasting",
    },
    {
      id: 1,
      title: "MediLeafId: Medicinal Plant Recognition",
      description:
          "Developed an image-based medicinal plant recognition system using Machine Learning and Deep Learning to classify plant species from leaf images. Implemented image preprocessing and background removal using OpenCV, standardized images for model training, and performed a comparative evaluation of supervised ML and deep learning models to identify an effective classification approach. Built an end-to-end pipeline covering image preprocessing, feature preparation, model training, and performance evaluation.",
      image: medileafLogo,
      tags: ["Python", "Machine Learning", "Deep Learning", "Computer Vision", "Image Processing", "OpenCV", "TensorFlow", "Image Classification"],
      github: "https://github.com/Anuragsinha05/Identification-of-Medicinal-Plant",
    },
    {
      id: 2,
      title: "Movie Recommendation App",
      description:
         "Developed a responsive movie and series streaming platform with a dynamic, Netflix-inspired interface for browsing and discovering content. Implemented JavaScript-driven data loading from JSON, real-time movie search, category-based filtering for movies and series, interactive content cards, IMDb ratings, horizontal navigation, and integrated video playback controls. Designed a visually engaging and responsive UI with layered backgrounds, hover effects, animations, and adaptive layouts for different screen sizes.",
      image: movierecLogo,
      tags: ["HTML5", "CSS3", "JavaScript", "JSON", "DOM Manipulation", "Fetch API", "Responsive Design", "Video Streaming", "Bootstrap Icons"],
      github: "https://github.com/Anuragsinha05/movie-website-",
    },
    {
      id: 3,
      title: "Pneumonia Detection from Chest X-Rays",
      description:
          "Developed a deep learning-based medical image classification system to detect pneumonia from chest X-ray images. Built an end-to-end computer vision pipeline involving image preprocessing, data augmentation, class balancing, and model training. Implemented and comparatively evaluated CNN and transfer learning architectures including DenseNet121, InceptionV3, and MobileNetV2, followed by fine-tuning and performance evaluation using accuracy, confusion matrix, and classification metrics.",
      image: heartLogo,
      tags: ["Python", "TensorFlow", "Keras", "Deep Learning", "CNN", "DenseNet121", "InceptionV3", "MobileNetV2", "Transfer Learning", "Image Classification", "Data Augmentation"],
      github: "https://github.com/Anuragsinha05/Heart-Disease",
    },
    {
      id: 4,
      title: "TaskFlow: Project & Task Management System",
      description:
        "Developed a role-based task management system to streamline project planning, task tracking, employee productivity, and progress reporting. Implemented authentication and role-based access for administrators, project managers, and employees, along with project and task CRUD operations, progress tracking, productivity monitoring, and report generation. Built a server-side application using PHP and MySQL with AJAX-driven interactions and a responsive Bootstrap-based dashboard.",
      image: taskLogo,
      tags: ["PHP", "MySQL", "JavaScript", "jQuery", "AJAX", "HTML5", "CSS3", "Bootstrap", "AdminLTE", "CRUD"],
      github: "https://github.com/Anuragsinha05/mini-project-uploading-server-using-PHP",
    },
    {
      id: 5,
      title: "GoFood: Food Ordering Platform",
      description:
        "Developed a full-stack food ordering platform using the MERN stack, enabling users to browse food categories, manage carts, authenticate securely, place orders, and view order history. Implemented RESTful backend APIs with Express and MongoDB, JWT-based authentication with bcrypt password hashing, location-based functionality, and React Context with reducer-based state management for seamless cart and order workflows.",
      image: foodLogo,
      tags: ["React JS", "Node.js", "Express.js", "MongoDB", "JavaScript", "REST API", "React Context", "React Router", "Material UI"],
      github: "https://github.com/Harsh-sinha42/gofood-mern-app",
    },
  ];  