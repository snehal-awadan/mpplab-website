export interface Course {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  instructor: {
    name: string;
    bio: string;
    image: string;
  };
  // duration: string;
  // students: string;
  // rating: number;
  level: string;

  //price: string;
  moodleLink: string;
  // curriculum: {
  //   module: string;
  //   lessons: string[];
  // }[];

  skills: string[];
  requirements: string[];
}
export const courses: Record<string, Course> = {

//course details for Simulation:

    simulation:
    {
    id: "simulation",
    title: "5G Network Simulation and Performance Evaluation in an Urban Environment",
    description:
      "Simulate and Evaluate telecommunication traffic scenarios in 5G mobile networks using the OMNeT++ simulation framework.",
    longDescription:
    "Simulate and Evaluate telecommunication traffic scenarios in 5G mobile networks using the OMNeT++ simulation framework. The study focuses on a realistic urban environment (Pune city using the Manhattan mobility model) to analyze network behavior under dense user conditions.",
    image:
      "/images/simulation.png",
    instructor: {
      name: "Mr Pankaj & Ms. Neha",
      bio: "Module Contributors",
      image:"/images/cdac-logo.png",   
      },
    // duration: "04 weeks",
    // students: "2,450",
    // rating: 4.9,
    level: "Basics",
    //price: "$299",
    moodleLink: "http://10.208.11.173/moodle/login/index.php",

    // Sample of Corriculum added into course as tab:

    // curriculum: [
    //   {
    //     module: "Module 1: Python Fundamentals",
    //     lessons: [
    //       "Introduction to Python",
    //       "Variables and Data Types",
    //       "Control Flow and Loops",
    //       "Functions and Modules",
    //     ],
    //   },
    //   {
    //     module: "Module 2: Data Manipulation with Pandas",
    //     lessons: [
    //       "Introduction to Pandas",
    //       "DataFrames and Series",
    //       "Data Cleaning Techniques",
    //       "Merging and Joining Data",
    //     ],
    //   },
    //   {
    //     module: "Module 3: Data Visualization",
    //     lessons: [
    //       "Matplotlib Basics",
    //       "Advanced Plotting Techniques",
    //       "Seaborn for Statistical Graphics",
    //       "Interactive Visualizations",
    //     ],
    //   },
    //   {
    //     module: "Module 4: Statistical Analysis",
    //     lessons: [
    //       "Descriptive Statistics",
    //       "Probability Distributions",
    //       "Hypothesis Testing",
    //       "Correlation and Regression",
    //     ],
    //   },
    //   {
    //     module: "Module 5: Machine Learning Basics",
    //     lessons: [
    //       "Introduction to ML",
    //       "Supervised Learning",
    //       "Unsupervised Learning",
    //       "Model Evaluation",
    //     ],
    //   },
    //   {
    //     module: "Module 6: Final Project",
    //     lessons: [
    //       "Project Planning",
    //       "Data Collection and Preparation",
    //       "Analysis and Modeling",
    //       "Presentation and Deployment",
    //     ],
    //   },
    // ],
    skills: [
          "5G Network Fundamentals",
          "OMNeT++ Simulation",
          "Telecommunication Traffic Analysis",
          "Urban Mobility Modeling",
          "Manhattan Mobility Framework",
          "Network Performance Evaluation",
          "Dense User Scenario Testing",
          "Real-world Smart City Simulation",
          "Latency & Throughput Analysis",
          "Wireless Infrastructure Optimization",
          "Simulation-Based Problem Solving",
          "Practical Telecom Research",
    ],
    requirements: [
      "Basic understanding of networking concepts",
      "Familiarity with computer systems and simulations",
      "OMNeT++ installation and setup capability",
      "Computer with adequate processing power",
      "Analytical and problem-solving mindset"
    ],

    },


    //course details for DataHandler:

    datahandler:
    {
    id: "dataHandler",
    title: "HPC-Based Distributed Data Pipeline",
    description:
      "Design a Framework to efficiently handle data streams, ensuring seamless ingestion, processing, and storage.",
    longDescription:
      "The primary objective of the Optimized Big Data (OBD) Framework is to efficiently handle data streams, ensuring seamless ingestion, processing, and storage. The framework is designed to support real-time data access for applications requiring instant insights, while also enabling retrieval of historical data from a structured database when necessary.",
    image:
      "/images/dl.png",
    instructor: {
      name: "Mr Aniket & Mr.Adwait",
      bio: "Module Contributors",
      image:"/images/cdac-logo.png",   
      },
    // duration: "02 weeks",
    // students: "2,450",
    // rating: 4.9,
    level: "Basics",
    //price: "$299",
    moodleLink: "http://10.208.11.173/moodle/login/index.php",
    
    skills: [
      "Big Data Architecture Fundamentals",
      "Real-Time Data Stream Processing",
      "Efficient Data Ingestion Pipelines",
      "Scalable Data Storage Solutions",
      "Structured Database Integration",
      "Data Processing Optimization",
      "Analytics Workflow Design",
      "Infrastructure Performance Tuning",
      "High-Volume Data Handling",
    ],

    requirements: [
    "Basic understanding of data systems and databases",
    "Familiarity with programming fundamentals",
    "Interest in large-scale data engineering",
    "Analytical and problem-solving mindset",
    ],

    },
    

// Course details for aiml:

    aiml:
    {
    id: "aiml",
    title: "AI/ML-Based Congestion Prediction and Anomaly Detection in Telecom Networks",
    description:
      //"Design and develop an AI/ML-based traffic prediction model to accurately forecast network congestion using historical and real-time throughput data.",
      "The course explores AI/ML techniques to improve telecom network monitoring through network congestion prediction and anomaly detection. It uses historical network traffic data to forecast congestion patterns and unsupervised learning models to identify unusual network behaviour that may indicate potential threats or disruptions.",
    longDescription:
      "The course focuses on developing intelligent models to support real-time, telecom-specific use cases by leveraging live streaming data from the data pipeline, particularly through the data handler layer.",
        image:
      "/images/ai-ml.png",
    instructor: {
      name: "Mr Neetiraj & Ms. Snehal",
      bio: "Module Contributors",
      image:"/images/cdac-logo.png",   
      },
    // duration: "02 weeks",
    // students: "2,450",
    // rating: 4.9,
    level: "Basics",
    //price: "$299",
     moodleLink: "http://10.208.11.173/moodle/login/index.php",
    
    skills: [
      "AI/ML Model Development for Traffic Prediction",
      "Network Congestion Forecasting",
      "Historical Throughput Data Analysis",
      "Data Preprocessing and Feature Engineering",
      "Model Evaluation and Performance Optimization",
      "Traffic Pattern Recognition",
      "Scalable AI Deployment Strategies",
    ],
    requirements: [
      "Basic understanding of Artificial Intelligence and Machine Learning concepts",
      "Knowledge of Python programming",
      "Familiarity with data analysis and preprocessing",
      "Understanding of networking or telecommunication fundamentals",
      "Experience with ML libraries such as TensorFlow, Scikit-learn, or PyTorch (preferred)",
      "Analytical thinking and problem-solving skills",
    ],

    },

// course details for LP-GA:

    lpga:
    {
    id: "lpga",
    title: "Multicommodity Network Flow Optimization",
    description:
        "The study of the Multicommodity Flow Problem solved by using variants of the Multi-Objective Genetic Algorithm (MOGA) approach rather than the conventional linear programming.",
    longDescription:
    "This course explores the Multicommodity Flow Problem using Multi-Objective Genetic Algorithms (MOGA) as an alternative to conventional Linear Programming approaches. It introduces different strategies for population initialization and crossover operations to obtain feasible solutions based on network topology and traffic demands between source-destination pairs. The course also examines parallel implementation of genetic algorithms, highlighting their computational efficiency and scalability for solving large-scale network optimization problems.",
    image:
      "/images/Moga.png",
    instructor: {
      name: "Mr. Akash & Mr Pratik",
      bio: "Module Contributors",
      image:"/images/cdac-logo.png",   
      },
    // duration: "02 weeks",
    // students: "2,450",
    // rating: 4.9,
    level: "Basics",
    //price: "$299",
     moodleLink: "http://10.208.11.173/moodle/login/index.php",
   
    skills: [
    "Understand the Multicommodity Flow Problem and its applications in network optimization.",
    "Explore Multi-Objective Genetic Algorithm approaches as alternatives to conventional Linear Programming.",
    "Learn different strategies for generating initial populations and designing crossover operations.",
    "Develop feasible flow solutions based on network topology and source-destination traffic demands.",
    "Understand how parallel computing accelerates genetic algorithm execution.",
    "Explore scalability and parallel implementation of MOGA for large-scale network optimization."
    ],

    requirements: [
   "Basic understanding of graph theory and network concepts.",
   "Familiarity with optimization techniques and mathematical programming.",
   "Basic knowledge of Genetic Algorithms is beneficial but not mandatory.",
   "Fundamental programming knowledge is recommended.",
   "An introductory understanding of parallel computing is helpful."
    ],

    },

    // course details for MILP:

    milp:
    {
    id: "milp",
    title: "NSM-MPPLab HPC System Architecture",
    description:
        "An introductory course that familiarizes learners with the NSM-MPPLab High-Performance Computing (HPC) environment, its computing resources.",
    longDescription:
        "This course introduces learners to the NSM-MPPLab HPC environment and helps them understand how its computing resources work together to support high-performance scientific and computational workloads. Learners will explore the fundamentals of CPU and GPU computing, parallel processing, storage, and system connectivity. The course also provides an understanding of how computing resources are organized and utilized to execute computational tasks efficiently, building a foundation for working with HPC systems.",
    image:
      "/images/our-platform.png",
    instructor: {
      name: "Mr Pratik",
      bio: "Module Contributors",
      image:"/images/cdac-logo.png",   
      },
    // duration: "02 weeks",
    // students: "2,450",
    // rating: 4.9,
    level: "Basics",
    //price: "$299",
     moodleLink: "http://10.208.11.173/moodle/login/index.php",
    
    skills: [
      "Understand the fundamentals and purpose of High-Performance Computing.",
      "Identify the key components of the NSM-MPPLab HPC environment.",
      "Understand the roles of CPU and GPU computing.",
      "Learn the basics of parallel and distributed computing.",
      "Understand how computing resources, memory, and storage work together.",
      "Gain an overview of how computational workloads are executed on HPC systems.",
    ],

    requirements: [
      "Basic understanding of HPC",
      "Familiarity with CPU and GPU"
    ],

    },


// course details for ATRC:
    atrc:
    {
    id: "ats",
    title: "Acceptance Test Readiness Criteria",
    description:
      "To verify that the system complies with all functional, performance, and safety requirements to ensure readiness for operational deployment.",
    longDescription:
      "This course focuses on Acceptance Test Readiness Criteria (ATRC), a critical framework used to verify that systems meet all functional, performance, safety, and compliance requirements before operational deployment. Learners will gain practical knowledge in designing validation strategies, executing comprehensive test plans, and assessing system readiness under real-world operational conditions. The course emphasizes structured quality assurance processes, risk mitigation, and deployment certification to ensure reliable, secure, and high-performance system delivery. Through this program, participants will develop expertise in evaluating deployment readiness for complex software and infrastructure systems while ensuring adherence to industry and organizational standards.",
    image:
      "/images/ats.png",
    instructor: {
      name: "Mr Pratik, Mr. Aniket & Mr. Adwait",
      bio: "Module Contributors",
      image:"/images/cdac-logo.png",   
      },
    // duration: "02 weeks",
    // students: "2,450",
    // rating: 4.9,
    level: "Basics",
    //price: "$299",
    moodleLink: "http://10.208.11.173/moodle/login/index.php",
    
    skills: [
      "Acceptance Test Planning and Execution",
      "System Validation Methodologies",
      "Functional Requirement Verification",
      "Performance Testing Strategies",
      "Safety Compliance Assessment",
      "Operational Readiness Evaluation",
      "Quality Assurance Processes",
      "Test Case Design and Documentation",
      "Risk Identification and Mitigation",
      "System Reliability Analysis",
      "Deployment Readiness Certification",
      "Software and Infrastructure Compliance Testing",

    ],
    requirements: [
      "Basic understanding of software or system testing concepts",
      "Knowledge of quality assurance principles",
      "Familiarity with functional and performance testing",
      "Attention to detail and analytical thinking",
      "Understanding of safety and compliance standards is beneficial",
      "Problem-solving and documentation skills",
      "Interest in deployment validation and operational systems",

    ],

    },
  };