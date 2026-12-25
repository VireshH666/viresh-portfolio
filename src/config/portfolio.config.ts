import type { PortfolioData } from "@/types/portfolio.types";

export const portfolioConfig = {
  personalProfile: {
    name: "Viresh Hunasagi",
    title: "Data Science Engineering Student | AI & ML",
    tagline:
      "Building machine learning and deep learning applications for real-world problems.",
    shortBio:
      "Computer Science and Engineering (Data Science) undergraduate graduating in 2027 with hands-on experience in machine learning, deep learning and application development.",
    aboutText:
      "I am a Computer Science and Engineering (Data Science) undergraduate at BLDEA's V P Dr PG Halakatti College of Engineering and Technology, with a CGPA of 8.45/10. My interests include machine learning, deep learning, computer vision and acoustic signal processing. I focus on developing complete machine learning systems, from data preprocessing and model training to performance evaluation and interactive applications.",
    email: "vireshhunasagi134@gmail.com",
  },

  socialLinks: {
    github: "https://github.com/VireshH666",
    linkedin:
      "https://www.linkedin.com/in/viresh-hunasagi-021998314",
    email: "mailto:vireshhunasagi134@gmail.com",
  },

  projects: [
    {
      id: "acoustic-signal-processing",
      projectNumber: "01",
      title: "Sound Event Localization and Detection",
      status: "completed",
      category: "Deep Learning / Audio Signal Processing",

      shortDescription:
        "Deep learning system for detecting 11 sound event classes and estimating their spatial direction from four-channel audio recordings.",

      description:
        "Co-developed a sound event localization and detection system using the TAU Spatial Sound Events 2019 dataset. The architecture integrates CNN, Bi-GRU and Multi-Head Self-Attention to improve sound event detection and direction-of-arrival estimation.",

      workflowSteps: [
        "AUDIO",
        "STFT",
        "CNN",
        "Bi-GRU",
        "ATTENTION",
        "SELD",
      ],

      technologies: [
        "Python",
        "TensorFlow",
        "Keras",
        "Librosa",
        "STFT",
        "CNN",
        "Bi-GRU",
        "Multi-Head Self-Attention",
      ],

      goal:
        "Detect sound events and estimate their spatial direction using multi-channel audio recordings.",

      solution:
        "Enhanced a CNN and Bi-GRU baseline architecture by integrating Multi-Head Self-Attention.",

      architecture:
        "AUDIO → STFT → CNN → Bi-GRU → ATTENTION → SELD",

      technicalDecisions: [
        "Used the TAU Spatial Sound Events 2019 dataset containing four-channel audio recordings.",
        "Applied STFT for time-frequency feature extraction.",
        "Used CNN layers for spatial and spectral feature extraction.",
        "Integrated Bi-GRU for temporal sequence modelling.",
        "Implemented Multi-Head Self-Attention to improve feature representation.",
        "Evaluated model performance against the baseline on the fold-1 test set.",
      ],

      results: [
        "Reduced SELD score by 32.3%, from 0.4209 to 0.2850.",
        "Improved F-score from 0.63 to 0.78.",
        "Reduced direction-of-arrival error from 78.6° to 58.3°.",
      ],
    },

    {
      id: "crop-nutrient-deficiency-detection",
      projectNumber: "02",
      title: "Rice Crop Nutrient Deficiency Detection",
      status: "completed",
      category: "Computer Vision / Machine Learning",

      shortDescription:
        "AI-based classification system for detecting Nitrogen, Phosphorus and Potassium deficiencies in rice leaves.",

      description:
        "Developed an image classification system using 1,156 rice leaf images from Kaggle's Nutrient Deficiency Symptoms in Rice dataset. The system combines traditional machine learning and MobileNetV2 transfer learning for nutrient deficiency classification.",

      workflowSteps: [
        "LEAF",
        "PREPROCESS",
        "MODEL",
        "PREDICTION",
      ],

      technologies: [
        "Python",
        "OpenCV",
        "TensorFlow",
        "Keras",
        "Scikit-learn",
        "MobileNetV2",
        "Random Forest",
        "HSV",
        "GLCM",
        "Tkinter",
      ],

      goal:
        "Identify Nitrogen, Phosphorus and Potassium deficiencies through rice leaf image analysis.",

      solution:
        "Implemented Random Forest classification using HSV colour and GLCM texture features, alongside MobileNetV2 CNN transfer learning.",

      architecture:
        "LEAF → PREPROCESSING → MODEL → NPK CLASSIFICATION",

      technicalDecisions: [
        "Used 1,156 rice leaf images from the Nutrient Deficiency Symptoms in Rice dataset on Kaggle.",
        "Implemented image preprocessing and segmentation using OpenCV.",
        "Extracted HSV colour features and GLCM texture features.",
        "Trained Random Forest and MobileNetV2 classification models.",
        "Developed a Tkinter desktop application for image-based prediction.",
      ],

      results: [
        "Achieved up to 93% validation accuracy.",
        "Developed a working desktop application with prediction confidence visualization.",
      ],
    },

    {
      id: "smart-personal-finance-assistant",
      projectNumber: "03",
      title: "Smart Personal Finance Assistant",
      status: "completed",
      category: "Machine Learning / Regression / Analytics",

      shortDescription:
        "Machine learning-powered application for savings prediction, spending analysis and budgeting recommendations.",

      description:
        "Developed an XGBoost regression system using 20,000 financial records from Kaggle's Indian Personal Finance and Spending Habits dataset. The trained model is integrated into an interactive Streamlit application.",

      workflowSteps: [
        "INPUT",
        "FEATURES",
        "XGBOOST",
        "DASHBOARD",
      ],

      technologies: [
        "Python",
        "XGBoost",
        "Scikit-learn",
        "Pandas",
        "NumPy",
        "Streamlit",
        "Plotly",
      ],

      goal:
        "Estimate savings percentages and analyze financial spending patterns using machine learning.",

      solution:
        "Integrated XGBoost regression with feature engineering, financial analytics and rule-based budgeting recommendations.",

      architecture:
        "INPUT → FEATURE ENGINEERING → XGBOOST → DASHBOARD",

      technicalDecisions: [
        "Used 20,000 records from Kaggle's Indian Personal Finance and Spending Habits dataset.",
        "Developed an XGBoost regression model with 1,200 decision trees.",
        "Used 19 input features and 11 expense categories.",
        "Applied categorical encoding and financial feature engineering.",
        "Developed an interactive Streamlit dashboard using Plotly.",
        "Implemented rule-based recommendations using the 50-30-20 budgeting framework.",
      ],

      results: [
        "Integrated a trained regression model into a working Streamlit application.",
        "Implemented real-time predictions and interactive financial analytics.",
      ],
    },
  ],

skills: [
  // Machine Learning & Deep Learning
  { name: "TensorFlow / Keras", category: "Machine Learning & Deep Learning" },
  { name: "Scikit-learn", category: "Machine Learning & Deep Learning" },
  { name: "XGBoost", category: "Machine Learning & Deep Learning" },
  { name: "Random Forest", category: "Machine Learning & Deep Learning" },
  { name: "CNN & MobileNetV2", category: "Machine Learning & Deep Learning" },
  { name: "Bi-GRU", category: "Machine Learning & Deep Learning" },
  { name: "Multi-Head Self-Attention", category: "Machine Learning & Deep Learning" },
  { name: "Transfer Learning", category: "Machine Learning & Deep Learning" },

  // Programming
  { name: "Python", category: "Programming" },
  { name: "SQL", category: "Programming" },

  // Data & Visualization
  { name: "Pandas", category: "Data & Visualization" },
  { name: "NumPy", category: "Data & Visualization" },
  { name: "Matplotlib", category: "Data & Visualization" },
  { name: "Plotly", category: "Data & Visualization" },
  { name: "Power BI", category: "Data & Visualization" },
  { name: "Tableau", category: "Data & Visualization" },

  // Computer Vision & Audio
  { name: "OpenCV", category: "Computer Vision & Audio" },
  { name: "HSV & GLCM", category: "Computer Vision & Audio" },
  { name: "Librosa", category: "Computer Vision & Audio" },
  { name: "STFT", category: "Computer Vision & Audio" },

  // Application Development
  { name: "Streamlit", category: "Web & Backend" },
  { name: "Tkinter", category: "Web & Backend" },

  // Development Tools
  { name: "Git & GitHub", category: "Tools & Databases" },
  { name: "Google Colab", category: "Tools & Databases" },
  { name: "VS Code", category: "Tools & Databases" },

  // Computer Science Fundamentals
  { name: "DSA", category: "Computer Science Fundamentals" },
  { name: "OOP", category: "Computer Science Fundamentals" },
  { name: "DBMS", category: "Computer Science Fundamentals" },
  { name: "OS", category: "Computer Science Fundamentals" },
],
} satisfies PortfolioData;

export const portfolio = portfolioConfig;
export default portfolioConfig;