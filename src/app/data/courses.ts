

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
  duration: string;
  students: string;
  rating: number;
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
    title: "Large Simulation",
    description:
      "Simulate and Evaluate telecommunication traffic scenarios in 5G mobile networks using the OMNeT++ simulation framework.",
    longDescription:
    "Simulate and Evaluate telecommunication traffic scenarios in 5G mobile networks using the OMNeT++ simulation framework. The study focuses on a realistic urban environment (Pune city using the Manhattan mobility model) to analyze network behavior under dense user conditions.",
    image:
      "/images/simulation.png",
    instructor: {
      name: "Mr Pankaj & Ms. Neha",
      bio: "Project Engineers",
      image:"/images/cdac-logo.png",   
      },
    duration: "04 weeks",
    students: "2,450",
    rating: 4.9,
    level: "Intermediate",
    //price: "$299",
    moodleLink: "http://10.208.11.173/moodle/",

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
    title: "Optimized Big-Data Pipeline",
    description:
      "Design a Framework to efficiently handle data streams, ensuring seamless ingestion, processing, and storage.",
    longDescription:
      "The primary objective of the Optimized Big Data (OBD) Framework is to efficiently handle data streams, ensuring seamless ingestion, processing, and storage. The framework is designed to support real-time data access for applications requiring instant insights, while also enabling retrieval of historical data from a structured database when necessary.",
    image:
      "/images/dl.png",
    instructor: {
      name: "Mr Aniket & Mr.Adwait",
      bio: "Project Engineers",
      image:"/images/cdac-logo.png",   
      },
    duration: "04 weeks",
    students: "2,450",
    rating: 4.9,
    level: "Intermediate",
    //price: "$299",
    moodleLink: "http://10.208.11.173/moodle/",
    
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
    title: "AI/ML",
    description:
      "Design and develop an AI/ML-based traffic prediction model to accurately forecast network congestion using historical and real-time throughput data.",
    longDescription:
      "The course focuses on developing intelligent models to support real-time, telecom-specific use cases by leveraging live streaming data from the data pipeline, particularly through the data handler layer.",
        image:
      "/images/ai.png",
    instructor: {
      name: "Mr Neetiraj & Ms. Snehal",
      bio: "Project Engineers",
      image:"/images/cdac-logo.png",   
      },
    duration: "04 weeks",
    students: "2,450",
    rating: 4.9,
    level: "Intermediate",
    //price: "$299",
     moodleLink: "http://10.208.11.173/moodle/",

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
    title: "Linear Programming & Genetic Algorithm",
    description:
        "To determine the optimal flow distribution for all commodities that maximizes total throughput from all sources to all destinations, minimizes total transmission cost, and restricts routing exclusively to the K-shortest paths between each source - destination pair.",
    longDescription:
    " ",
    image:
      "/images/lp.png",
    instructor: {
      name: "Mr Pratik & Mr. Akash",
      bio: "Project Engineers",
      image:"/images/cdac-logo.png",   
      },
    duration: "04 weeks",
    students: "2,450",
    rating: 4.9,
    level: "Intermediate",
    //price: "$299",
     moodleLink: "http://10.208.11.173/moodle/",
   
    skills: [
      "Linear Programming Fundamentals",
      "Genetic Algorithm Optimization Techniques",
      "Multi-Commodity Flow Optimization",
      "Network Throughput Maximization",
      "Transmission Cost Minimization",
      "K-Shortest Path Routing Strategies",
      "Mathematical Modeling for Network Systems",
      "Constraint-Based Optimization",
      "Evolutionary Computation Methods",
      "Resource Allocation in Communication Networks",
      "Real-World Traffic Engineering Solutions",
    ],

    requirements: [
      "Basic understanding of mathematics and optimization concepts",
      "Familiarity with algorithms and problem-solving techniques",
      "Knowledge of network routing fundamentals",
      "Understanding of linear programming or operations research is beneficial",
      "Interest in optimization and computational intelligence",
      "Programming experience (Python, MATLAB, or similar) is helpful",
      "Analytical and logical reasoning skills",
    ],

    },

    // course details for MILP:

    milp:
    {
    id: "milp",
    title: "Mixed Integer Linear Programming",
    description:
      "Introduction to  an edge-based Graph Neural Network (GNN) that learns to optimize network traffic routing by mimicking the results of a Mixed Integer Linear Programming (MILP) formulation, aiming to minimize maximum link utilization (MLU) in real time.",
    longDescription:
        "This course introduces an advanced edge-based Graph Neural Network (GNN) framework designed to optimize network traffic routing in real time by approximating the solutions of Mixed Integer Linear Programming (MILP) models. The system leverages graph-based deep learning techniques to analyze dynamic network states, predict optimal routing strategies, and minimize Maximum Link Utilization (MLU) across communication paths. By combining the mathematical precision of MILP with the speed and scalability of GNNs, learners will explore how intelligent routing decisions can be automated for large-scale modern networks.",
    image:
      "/images/milp2.png",
    instructor: {
      name: "Mr Saurav",
      bio: "Project Engineers",
      image:"/images/cdac-logo.png",   
      },
    duration: "04 weeks",
    students: "2,450",
    rating: 4.9,
    level: "Intermediate",
    //price: "$299",
     moodleLink: "http://10.208.11.173/moodle/",
    
    skills: [
      "Mixed Integer Linear Programming (MILP) Fundamentals",
      "Graph Neural Network (GNN) Architecture Design",
      "Edge-based Neural Network Modeling",
      "Real-time Traffic Routing Optimization",
      "Maximum Link Utilization (MLU) Minimization",
      "Network Congestion Prediction",
      "Supervised Learning from MILP Solutions",
      "Traffic Engineering for Communication Networks",
      "Graph-based Data Representation",
      "Deep Learning for Network Systems",
    ],

    requirements: [
      "Basic understanding of linear programming and optimization concepts",
      "Familiarity with machine learning or neural networks",
      "Knowledge of graph theory fundamentals",
      "Python programming experience",
      "Understanding of network routing and traffic systems",
      "Analytical and mathematical problem-solving skills"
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
      bio: "Project Engineers",
      image:"/images/cdac-logo.png",   
      },
    duration: "04 weeks",
    students: "2,450",
    rating: 4.9,
    level: "Intermediate",
    //price: "$299",
    moodleLink: "http://10.208.11.173/moodle/",
    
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