export const PROFILE = {
  brand: 'DEVDATTA',
  greeting: '</Hello, I\'m>',
  name: 'Devdatta Thorat',
  bgText: 'DATA ENGINEER',
  title: 'Data Engineer | Big Data Analytics | Applied AI',
  description:
    'A Data Engineer & Big Data Analytics enthusiast transforming raw data into scalable cloud pipelines, interactive BI dashboards, and applied AI solutions.',
  location: 'Mumbai, India',
  email: 'devdatta1429@gmail.com',
  resumeUrl: 'https://drive.google.com/drive/folders/1l3yiT5YZNvjW57t0wvYdIqqve1brBFVb?usp=drive_link',
  avatar: '/brand-logo.jpg',
  socials: {
    github: 'https://github.com/devdatta1429',
    linkedin: 'https://www.linkedin.com/in/devdatta29/',
    leetcode: 'https://leetcode.com/u/devdatta1429/',
    instagram: 'https://www.instagram.com/devdatta_29/',
  },
};

export const ABOUT = {
  paragraphs: [
    'Hi, I\'m Devdatta Thorat — a Data Engineer and Information Technology graduate with a PG Certificate in Big Data Analytics from CDAC Mumbai. I love designing end-to-end data pipelines, medallion architectures, and AI-powered applications that turn complex datasets into actionable insights.',
    'Across 20+ public repositories, I\'ve built serverless ETL workflows on AWS (Glue, Lambda, Step Functions, S3), Azure Data Factory pipelines, dbt + Neon Postgres transformations, interactive Power BI dashboards, and full-stack AI/ML systems using Python, FastAPI, Flask, and Streamlit.',
  ],
  stats: [
    { number: '20+', label: 'PUBLIC REPOS' },
    { number: '18+', label: 'TECHNOLOGIES' },
    // { number: '68%', label: 'PG-CP BDA SCORE' },
    { number: '∞', label: 'IDEAS' },
  ],
};

export const EXPERIENCE = [
  {
    title: 'Data Engineering & Analytics Trainee',
    type: 'Internship',
    company: 'QSpiders',
    location: 'Mumbai, India',
    duration: 'Aug 2025 - Jan 2026',
    bullets: [
      'Completed a 6-month intensive program in Python, SQL, HTML, CSS, and JavaScript, building backend and database modules across 5+ applications.',
      'Performed data extraction, transformation, and exploratory analysis using Python and SQL.',
      'Designed 15+ interactive dashboards and analytical reports using Power BI for business KPI tracking.',
    ],
    technologies: ['Python', 'SQL', 'Power BI', 'HTML', 'CSS', 'JavaScript'],
  },
];

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons';

export const SKILL_CATEGORIES = [
  {
    title: 'Data Engineering & Big Data',
    skills: [
      { name: 'Python', level: 'advanced', icon: `${DEVICON}/python/python-original.svg` },
      { name: 'SQL', level: 'advanced', icon: `${DEVICON}/postgresql/postgresql-original.svg` },
      { name: 'NumPy', level: 'advanced', icon: `${DEVICON}/numpy/numpy-original.svg` },
      { name: 'Pandas', level: 'advanced', icon: `${DEVICON}/pandas/pandas-original.svg` },
      { name: 'PySpark', level: 'intermediate', icon: `${DEVICON}/apachespark/apachespark-original.svg` },
      { name: 'Kafka', level: 'intermediate', icon: '/icons/kafka.svg' },
      { name: 'dbt', level: 'intermediate', icon: '/icons/dbt.svg' },
      { name: 'Airflow', level: 'intermediate', icon: `${DEVICON}/apacheairflow/apacheairflow-original.svg` },
      { name: 'Databricks', level: 'intermediate', icon: '/icons/databricks.svg' },
      { name: 'Excel', level: 'advanced', icon: '/icons/excel.svg' },
    ],
  },
  {
    title: 'Cloud, Analytics & Databases',
    skills: [
      { name: 'AWS', level: 'intermediate', icon: '/icons/aws.svg' },
      { name: 'Power BI', level: 'advanced', icon: '/icons/powerbi.svg' },
      { name: 'PostgreSQL', level: 'intermediate', icon: `${DEVICON}/postgresql/postgresql-original.svg` },
      { name: 'MySQL', level: 'advanced', icon: `${DEVICON}/mysql/mysql-original.svg` },
      { name: 'Firebase', level: 'intermediate', icon: `${DEVICON}/firebase/firebase-original.svg` },
    ],
  },
  {
    title: 'AI / ML & Backend',
    skills: [
      { name: 'FastAPI', level: 'intermediate', icon: `${DEVICON}/fastapi/fastapi-original.svg` },
      { name: 'Flask', level: 'intermediate', icon: `${DEVICON}/flask/flask-original.svg` },
      { name: 'Streamlit', level: 'intermediate', icon: `${DEVICON}/streamlit/streamlit-original.svg` },
      { name: 'scikit-learn', level: 'intermediate', icon: `${DEVICON}/scikitlearn/scikitlearn-original.svg` },
    ],
  },
  {
    title: 'Web, Mobile & Languages',
    skills: [
      { name: 'HTML5', level: 'advanced', icon: `${DEVICON}/html5/html5-original.svg` },
      { name: 'CSS3', level: 'advanced', icon: `${DEVICON}/css3/css3-original.svg` },
      { name: 'JavaScript', level: 'intermediate', icon: `${DEVICON}/javascript/javascript-original.svg` },
      { name: 'Flutter', level: 'intermediate', icon: `${DEVICON}/flutter/flutter-original.svg` },
      { name: 'C++', level: 'intermediate', icon: `${DEVICON}/cplusplus/cplusplus-original.svg` },
    ],
  },
  {
    title: 'Tools & Platforms',
    skills: [
      { name: 'Linux', level: 'intermediate', icon: `${DEVICON}/linux/linux-original.svg` },
      { name: 'Antigravity', level: 'advanced', icon: '/icons/antigravity.svg' },
      { name: 'Git', level: 'advanced', icon: `${DEVICON}/git/git-original.svg` },
      { name: 'GitHub', level: 'advanced', icon: `${DEVICON}/github/github-original.svg` },
      { name: 'VS Code', level: 'advanced', icon: `${DEVICON}/vscode/vscode-original.svg` },
    ],
  },
];

export const DE_PROJECTS = [
  {
    badge: 'Data Engineering (DE)',
    title: 'YouTube AWS Medallion Pipeline',
    description:
      'Built a 3-layer AWS Medallion pipeline (Bronze, Silver, Gold) processing 20K+ trending videos into Parquet. Automated ingestion, data quality checks, and orchestration using S3, Lambda, Glue, and Step Functions.',
    image: '/images/DE/youtube-data-piepline/Screenshot 2026-08-18 224737.png',
    fallbackImage: '/project/fallback_ui.png',
    technologies: ['Python', 'PySpark', 'SQL', 'AWS S3', 'Glue', 'IAM', "Redshift", 'Lambda', 'Athena', 'Step Functions'],
    metrics: ['Serverless AWS Pipeline', '20K+ Records Processed'],
    github: 'https://github.com/devdatta1429/youtube-data-piepline',
  },
  {
    badge: 'Data Engineering (DE)',
    title: 'Walmart Retail Data Pipeline',
    description:
      'Engineered an end-to-end retail ELT pipeline ingesting Walmart datasets into Neon serverless Postgres. Modeled clean analytics tables with modular dbt transformations and Python workflow automation.',
    image: '/images/DE/Walmart/Data Project Architecture Pipeline.png',
    fallbackImage: '/project/fallback_ui.png',
    technologies: ['Python', 'SQL', 'Databricks', 'dbt', 'Airflow', 'DeltaLake', 'Neon Postgres'],
    metrics: ['Modular dbt Models', 'Cloud Postgres'],
    github: 'https://github.com/devdatta1429/Walmart',
  },
  {
    badge: 'Data Engineering (DE)',
    title: 'AudioDub (NaturalDub-AI Studio)',
    description:
      'Created an autonomous video localization and zero-shot voice cloning studio for multi-language dubbing. Integrated Demucs audio separation, Faster-Whisper transcription, translation, and FFmpeg mixing.',
    image: '/images/DE/Dubbing_Artist/naturaldub-ai.png',
    fallbackImage: '/project/fallback_ui.png',
    technologies: ['Python', 'FastAPI', 'Streamlit', 'Coqui XTTS-v2', 'Faster-Whisper', 'Demucs', 'FFmpeg'],
    metrics: ['92% Transcription Accuracy', 'End-to-End Media Pipeline'],
    github: 'https://github.com/devdatta1429/Dubbing_Artist',
  },
];

export const DA_PROJECTS = [
  {
    badge: 'Data Analytics (DA)',
    title: 'Esports Industry Analytics Dashboard',
    description:
      'Built an interactive Power BI dashboard tracking $1.89B+ in prize money across 666 games (1981–2025). Analyzed 67K tournaments and 166K players with dynamic genre, release year, and LAN vs. online splits.',
    image: '/images/DA/Esports_industry_analytics_dashboard/Esports_dashboard.png',
    fallbackImage: '/project/fallback_ui.png',
    technologies: ['PowerBI', 'DAX', 'Data Modeling', 'Excel'],
    metrics: ['$1.89B+ Prize Pool', '666 Games · 67K Tournaments'],
    github: 'https://github.com/devdatta1429/Esports_industry_analytics_dashboard',
  },
  {
    badge: 'Data Analytics (DA)',
    title: 'E-Commerce Transaction EDA',
    description:
      'Analyzed ~2.03M Indian e-commerce transactions (2022–2024) using Medallion & Star Schema workflows. Uncovered return drivers, regional sales trends, customer LTV segments, and seasonal patterns.',
    image: '/images/DA/E-Commerce_Transaction_EDA/dashboard_cover.png',
    fallbackImage: '/project/fallback_ui.png',
    technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Jupyter'],
    metrics: ['Customer Segmentation', 'Revenue & Cohort Insights'],
    github: 'https://github.com/devdatta1429/E-Commerce_Transaction_EDA',
  },
  {
    badge: 'Data Analytics (DA)',
    title: 'FinSight EDA — Credit Risk Analytics',
    description:
      'Performed end-to-end credit risk EDA on FinSight Bank’s 2M-record relational loan dataset (9 tables). Engineered 12 risk features with Parquet optimization, hypothesis testing, and 12 executive charts.',
    image: '/images/DA/FinSight_EDA_Data_Analyst/dashboard_cover.png',
    fallbackImage: '/project/fallback_ui.png',
    technologies: ['Python', 'Pandas', 'Parquet', 'Matplotlib', 'Seaborn'],
    metrics: ['Financial KPI Analysis', 'Anomaly Detection'],
    github: 'https://github.com/devdatta1429/FinSight_EDA_Data_Analyst',
  },
];

export const PROJECTS = [
  {
    number: '01',
    category: 'Healthcare ML',
    title: 'MamaMetrics — Maternal Health AI',
    description:
      'Built a Flask and MySQL web app predicting maternal risk level, delivery type, NICU, preterm, and jaundice risks. Includes user authentication, patient history dashboard, and record management.',
    image: '/images/other/mamametrics/Screenshot 2026-05-21 122349.png',
    fallbackImage: '/project/fallback_ui.png',
    technologies: ['Python', 'Flask', 'MySQL', 'HTML', 'CSS'],
    github: 'https://github.com/devdatta1429/mamametrics',
    // live: 'https://mamametrics-ai.vercel.app',
  },
  {
    number: '02',
    category: 'Mobile & Analytics',
    title: 'NextHome Doodle',
    description:
      'Developed a cross-platform Flutter property and villa booking application backed by Firebase. Paired with Jupyter exploratory data analysis notebooks to uncover pricing and booking insights.',
    image: '/images/other/nexthome-doodle/nexthome-archi.png',
    fallbackImage: '/project/fallback_ui.png',
    technologies: ['Flutter', 'Dart', 'Firebase', 'Python', 'Jupyter Notebook', 'Android Studio'],
    github: 'https://github.com/devdatta1429/nexthome-doodle',
    live: null,
  },
  {
    number: '03',
    category: 'IoT & Web',
    title: 'Smart Irrigation System',
    description:
      'Engineered an IoT farm monitoring system with NodeMCU ESP8266, soil moisture, and DHT11 sensors. Streams live telemetry to Firebase Realtime DB with automated and manual web pump controls.',
    image: '/images/other/smart_irrigation_sys/Gemini_Generated_Image_fd04e1e257b4c1d6.png',
    fallbackImage: '/project/fallback_ui.png',
    technologies: ['NodeMCU ESP8266', 'C++', 'Firebase', 'JavaScript', 'Arduino IDE', 'Android Studio', 'Excel'],
    github: 'https://github.com/devdatta1429/smart_irrigation_sys',
    live: null,
  },
];

export const EDUCATION = [
  {
    title: 'PG Certificate Programme in Big Data Analytics (PG-CP BDA)',
    institution: 'Centre for Development of Advanced Computing (CDAC)',
    duration: 'Feb 2026 - Aug 2026',
    location: 'Mumbai, India',
    gpa: '68%',
    gpaLabel: 'Aggregate',
    description:
      'Specialized in Big Data Analytics with hands-on data engineering projects covering PySpark, Hadoop, Kafka, AWS, SQL, Statistics, and Data Visualization.',
  },
  {
    title: 'Bachelor of Engineering in Information Technology',
    institution: "Vasantdada Patil Pratishthan's College of Engineering",
    duration: '2021 - 2025',
    location: 'Mumbai, India',
    gpa: '7.18 / 10.0',
    gpaLabel: 'CGPA',
    description:
      'Built strong foundations in Database Management Systems, Data Structures, Python, SQL, Computer Networks, and Software Engineering.',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Get Started with Databricks for Data Engineering',
    institution: 'Databricks',
    duration: 'Issued Dec 2026',
    location: 'Online',
    gpa: '205348567',
    gpaLabel: 'Credential ID',
    credentialUrl: 'https://credentials.databricks.com/4a83fc08-a709-4d14-9962-cbd723544ac9',
    description: 'Databricks Workspace, Databricks Incremental Load, and lakehouse data engineering workflows.',
  },
  {
    title: 'Get Started with SQL Analytics and BI on Databricks',
    institution: 'Databricks',
    duration: 'Issued Dec 2026',
    location: 'Online',
    gpa: '205340583',
    gpaLabel: 'Credential ID',
    credentialUrl: 'https://credentials.databricks.com/eec9af42-62bd-41ca-a13a-3f59e330c82d',
    description: 'Databricks Workspace, Databricks SQL, dashboards, and BI analytics.',
  },
  {
    title: 'Academy Accreditation - Databricks Fundamentals',
    institution: 'Databricks',
    duration: 'Issued Dec 2026',
    location: 'Online',
    gpa: 'c0481b7a-bb55-48cb-a166-abae75405c2d',
    gpaLabel: 'Credential ID',
    credentialUrl: 'https://credentials.databricks.com/c0481b7a-bb55-48cb-a166-abae75405c2d',
    description: 'Core Lakehouse architecture, Delta Lake, and Databricks platform fundamentals.',
  },
  {
    title: 'AWS Academy Graduate - Generative AI Foundations',
    institution: 'Amazon Web Services (AWS)',
    duration: 'Issued Oct 2026',
    location: 'Online',
    gpa: 'Verified',
    gpaLabel: 'Badge',
    credentialUrl: 'https://www.credly.com/badges/429cd5d8-c1db-492a-900b-40eb1fc6c636/linked_in_profile',
    description: 'Foundational generative AI concepts, foundation models, and AWS AI services.',
  },
  {
    title: 'AWS Academy Graduate - Data Engineering',
    institution: 'Amazon Web Services (AWS)',
    duration: 'Issued Oct 2026',
    location: 'Online',
    gpa: 'f0974f51-7871-4076-8d41-c0f7c7528005',
    gpaLabel: 'Credential ID',
    credentialUrl: 'https://www.credly.com/badges/f0974f51-7871-4076-8d41-c0f7c7528005/linked_in_profile',
    description: 'Data ingestion, transformation, orchestration, and analytics pipelines on AWS.',
  },
  {
    title: 'AWS Academy Graduate - Cloud Foundations',
    institution: 'Amazon Web Services (AWS)',
    duration: 'Issued May 2026',
    location: 'Online',
    gpa: 'ffe6cd89-df63-4abf-85fa-501695862169',
    gpaLabel: 'Credential ID',
    credentialUrl: 'https://www.credly.com/badges/ffe6cd89-df63-4abf-85fa-501695862169/linked_in_profile',
    description: 'Core AWS compute, storage (S3), networking, security, and cloud architecture.',
  },
];
