/**
 * Portfolio - Dark Terminal Theme
 * GitHub API integration + Dynamic content
 */

// ============================================
// GitHub API Configuration
// ============================================

// ============================================
// Device & Motion Detection
// ============================================

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isDesktop = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const GITHUB_USERNAME = 'vineetkukreti';
const GITHUB_API_BASE = 'https://api.github.com';

// ============================================
// Portfolio Data
// ============================================

const portfolioData = {
  experiences: [
    {
      title: 'AI/ML Engineer',
      company: 'Akhil Systems',
      date: 'Jul 2026 - Present',
      startDate: '2026-07-01',
      description: 'Clinical GenAI for Miracle HIS & Augastam EMR, used by a HIS vendor with 600+ hospital clients.',
      bullets: [
        'Built an AI medical scribe live in 30 hospitals, processing 12,000+ patient visits in 85+ languages into structured EMR sections',
        'Shipped voice dictation, OCR extraction from prescriptions and discharge summaries, and clinical summarisation with doctor review',
        'Designed the multi-tenant AI platform (FastAPI, MCP) on AWS and Azure ML with Langfuse observability and RAGAS/DeepEval evaluation'
      ],
      current: true
    },
    {
      title: 'AI/ML Engineer',
      company: 'South Guild Tech',
      date: 'Feb 2024 - Jul 2026',
      description: 'IIT-alumni-founded AI startup: healthcare and enterprise AI for US and Indian clients.',
      bullets: [
        'Developed NLP-to-Cypher pipeline achieving 98.8% accuracy (88/89 queries) on Neo4j knowledge graph',
        'Designed unified ETL pipelines processing 100K+ biomedical records for cancer research',
        'Deployed scalable microservices using FastAPI and Docker, reducing clinician research time by 60%'
      ]
    },
    {
      title: 'ML / AI Engineer (Full-time)',
      company: 'Teknocrat Services Ltd (UK)',
      date: 'Oct 2023 - Feb 2024',
      description: 'Full-time ML/AI engineering role: worked on model training, LLM experimentation and applied research for a UK-based team.',
      bullets: [
        'Trained and evaluated ML models and built LLM prototypes in Python and LangChain',
        'Wrote technical documentation and structured research write-ups for the team',
        'Became a Kaggle Notebooks Expert during this period'
      ]
    },
    {
      title: 'Subject Matter Expert',
      company: 'Chegg Inc.',
      date: 'Feb 2023 - Apr 2024',
      description: 'Provided expert knowledge and assistance in various subject areas.'
    },
    {
      title: 'Data Scientist (Full-time)',
      company: 'Insignia Consultancy Solutions',
      date: 'Jul - Oct 2023',
      description: 'Full-time data science role: built data analysis and machine learning workflows in Python for client projects.'
    },
    {
      title: 'Teaching Assistant',
      company: 'Coding Ninjas',
      date: 'Feb - Mar 2023',
      description: 'Provided clear explanations and resolved programming doubts for 110+ students, receiving a rating of 4.67/5.'
    },
    {
      title: 'Web Developer',
      company: 'APhO 2022',
      date: 'Dec 2021 - Jun 2022',
      description: 'Created website for the Asian Physics Olympiad 2022, commissioned by the Indian government. Achieved top Google rankings.'
    }
  ],
  education: [
    {
      degree: 'M.Tech in Artificial Intelligence & Machine Learning',
      institution: 'BITS Pilani (Work Integrated Learning Programme)',
      date: 'Sep 2026 - 2028',
      grade: 'In Progress',
      specialization: 'AI & Machine Learning'
    },
    {
      degree: 'B.Tech (Hons.) in Computer Science Engineering',
      institution: 'Graphic Era University, Dehradun',
      date: 'Aug 2020 - Jun 2024',
      grade: '8.5 CGPA',
      specialization: 'Machine Learning & Artificial Intelligence'
    }
  ],
  achievements: [
    { text: 'Published 3 research papers in IEEE International Conferences on AI & Machine Learning', icon: 'fas fa-file-alt' },
    { text: 'Hold 3 patents in AI/ML applications developed during undergraduate research', icon: 'fas fa-lightbulb' },
    { text: 'Awarded PMSS Scholarship (Prime Minister\'s Scholarship Scheme) for academic excellence', icon: 'fas fa-award' },
    { text: 'Vice President, IEEE Student Branch at Graphic Era Hill University', icon: 'fas fa-users' },
    { text: 'Co-founder & Technical Head, Shikar Club — entrepreneurship & innovation community', icon: 'fas fa-rocket' },
    { text: 'Kaggle Notebooks Expert — published notebooks on water potability prediction (91% accuracy), MNIST deep learning, and NLP embeddings', icon: 'fab fa-kaggle' }
  ],
  skills: [
    { name: 'Python', icon: 'fab fa-python', highlight: false },
    { name: 'Machine Learning', icon: 'fas fa-brain', highlight: false },
    { name: 'Deep Learning', icon: 'fas fa-network-wired', highlight: false },
    { name: 'Healthcare AI', icon: 'fas fa-heartbeat', highlight: true },
    { name: 'NLP & LLMs', icon: 'fas fa-language', highlight: false },
    { name: 'RAG', icon: 'fas fa-robot', highlight: true },
    { name: 'Neo4j', icon: 'fas fa-project-diagram', highlight: false },
    { name: 'TensorFlow', icon: 'fab fa-google', highlight: false },
    { name: 'PyTorch', icon: 'fas fa-fire', highlight: false },
    { name: 'Computer Vision', icon: 'fas fa-eye', highlight: false },
    { name: 'Flask / FastAPI', icon: 'fas fa-flask', highlight: false },
    { name: 'Docker', icon: 'fab fa-docker', highlight: false },
    { name: 'PostgreSQL', icon: 'fas fa-database', highlight: false },
    { name: 'OpenAI / Claude', icon: 'fas fa-wand-magic-sparkles', highlight: true },
    { name: 'Kaggle Expert', icon: 'fab fa-kaggle', highlight: true },
    { name: 'LeetCode 300+', icon: 'fas fa-code', highlight: true },
    { name: 'Code360 500+', icon: 'fas fa-laptop-code', highlight: true }
  ],
  // Featured projects (Power Projects — merged for recruiter impact)
  featuredProjects: [
    {
      id: 'kafal-ai',
      category: 'Neural Machine Translation',
      isCurrent: true,
      icon: 'fas fa-language',
      title: 'कafal AI · Garhwali Neural Machine Translation Platform',
      tagline: 'End-to-end NMT research platform fine-tuning Seq2Seq LLMs (mT5, NLLB) for low-resource Himalayan languages.',
      description: 'Research toolkit and full-stack web platform for Garhwali (gbm) ↔ Hindi (hi) neural translation. Features fine-tuned mT5, byT5, and NLLB-600M models via QLoRA, diagnostic linguistic capability tests, Sarvam AI speech integration (STT/TTS), and native speaker human-in-the-loop review.',
      tags: ['PyTorch', 'Hugging Face', 'FastAPI', 'React', 'Azure', 'Sarvam AI', 'mT5 / NLLB'],
      impact: 'Live on Azure | gbm ↔ hi NMT | Zero Leakage Benchmark',
      liveDemoUrl: 'https://kafal-ai.politesea-ecd27702.uksouth.azurecontainerapps.io/',
      fullDescription: [
        'Kafal AI is an end-to-end neural machine translation research platform and production web application engineered for Garhwali (gbm, Devanagari) ↔ Hindi (hi, Devanagari) translation — preserving and digitizing endangered Himalayan linguistic heritage through state-of-the-art AI.',
        'The platform supports multilingual sequence-to-sequence fine-tuning across mT5-small, byT5-small, and NLLB-600M architectures using parameter-efficient QLoRA. Strict evaluation pipelines enforce zero train/test leakage and evaluate performance using SacreBLEU, chrF++, length-ratio filters, and dialect challenge sets (Srinagariya vs. Salani).',
        'Deployed as a full-stack system on Azure Container Apps with a React + TypeScript + Vite frontend and a FastAPI backend. Integrated with Sarvam AI API (Saaras STT & Bulbul TTS) for bidirectional voice translation, backed by a collaborative Human-in-the-Loop (HITL) native speaker elicitation and annotation studio.'
      ],
      impactMetrics: [
        { value: 'gbm ↔ hi', label: 'Language Pair', icon: 'fas fa-language' },
        { value: 'Live', label: 'Azure Deployed', icon: 'fas fa-cloud' },
        { value: '3 Models', label: 'mT5 / byT5 / NLLB', icon: 'fas fa-brain' },
        { value: 'STT & TTS', label: 'Sarvam AI Speech', icon: 'fas fa-microphone-alt' }
      ],
      techStack: [
        { name: 'PyTorch', category: 'Deep Learning' },
        { name: 'Hugging Face', category: 'Transformers' },
        { name: 'FastAPI', category: 'Backend' },
        { name: 'React + TS', category: 'Frontend' },
        { name: 'Azure Apps', category: 'Cloud DevOps' },
        { name: 'Sarvam AI', category: 'Voice & Speech' },
        { name: 'QLoRA', category: 'Fine-Tuning' },
        { name: 'Docker', category: 'Containers' }
      ],
      architectureSteps: [
        { label: 'Chatak Grammar & Lexicons', icon: 'fas fa-book' },
        { label: 'Leakage-Free Splits', icon: 'fas fa-filter' },
        { label: 'Seq2Seq / QLoRA Tuning', icon: 'fas fa-brain' },
        { label: 'FastAPI Engine', icon: 'fas fa-server' },
        { label: 'Sarvam Speech AI', icon: 'fas fa-microphone' },
        { label: 'Interactive Web Playground', icon: 'fas fa-laptop-code' }
      ],
      engineeringHighlights: [
        'Currently active research & development: architected complete data curation, gold validation, and model release pipelines across versions v1 through v4',
        'Fine-tuned multilingual Seq2Seq models (mT5-small, byT5-small, NLLB-600M) with deterministic seeds and zero train/test benchmark leakage',
        'Integrated Sarvam AI acoustic proxy models for automated Hindi/Garhwali Speech-to-Text (Saaras) and Text-to-Speech (Bulbul)',
        'Built full-stack web studio with React, TypeScript, and Vite featuring diagnostic capability slice testing and blind second-review adjudication',
        'Deployed production-ready containerized microservices on Azure Container Apps with automated health probes and uvicorn workers'
      ],
      seniorSignals: [
        { label: 'NLP / NMT Research', icon: 'fas fa-language' },
        { label: 'Deep Learning / PyTorch', icon: 'fas fa-brain' },
        { label: 'Full-Stack Architecture', icon: 'fas fa-cubes' },
        { label: 'Speech AI Integration', icon: 'fas fa-microphone' },
        { label: 'Production Cloud (Azure)', icon: 'fas fa-cloud' }
      ]
    },
    {
      id: 'healthcare-ai',
      category: 'Healthcare AI',
      icon: 'fas fa-heartbeat',
      title: 'Healthcare AI Knowledge Platform',
      tagline: 'LLM + knowledge graph system enabling clinical insights and biomedical research.',
      description: 'End-to-end AI platform that extracts biomedical data from research databases, builds gene-pathway knowledge graphs in Neo4j, processes oncology patient records, and enables AI-powered clinical question answering with cited sources.',
      tags: ['Neo4j', 'RAG', 'LLM', 'Python', 'FastAPI', 'Claude', 'Cohere'],
      impact: '98.8% accuracy (88/89) | 5× faster retrieval',
      fullDescription: [
        'Built an end-to-end, clinician-validated healthcare AI platform that unifies dermatopathology retrieval, oncology data processing, and biomedical knowledge graph construction. The system was validated by clinicians and presented at a medical conference.',
        'Engineered an NLP-to-Cypher pipeline leveraging Cohere, Claude, and OpenAI for Neo4j knowledge graph queries — achieving 98.8% accuracy (88/89) and outperforming baseline LLM-only approaches. Enabled 5× faster clinical insight retrieval, reducing clinician research time by over 60%.',
        'Built unified ETL pipelines integrating heterogeneous biomedical databases to support gastric cancer drug-target discovery, modelling gene-protein-pathway-mutation interactions across 100K+ records. Reduced manual oncology data processing by 80% while improving biomedical data accessibility by 65%.'
      ],
      impactMetrics: [
        { value: '98.8%', label: 'Accuracy (88/89)', icon: 'fas fa-bullseye' },
        { value: '5×', label: 'Faster Retrieval', icon: 'fas fa-bolt' },
        { value: '100K+', label: 'Records Processed', icon: 'fas fa-dna' },
        { value: '80%', label: 'Less Manual Work', icon: 'fas fa-clock' }
      ],
      techStack: [
        { name: 'Python', category: 'Language' },
        { name: 'Neo4j', category: 'Graph DB' },
        { name: 'PostgreSQL', category: 'Database' },
        { name: 'FastAPI', category: 'Backend' },
        { name: 'Claude', category: 'LLM' },
        { name: 'Cohere', category: 'Embeddings' },
        { name: 'LangChain', category: 'Framework' },
        { name: 'Docker', category: 'DevOps' }
      ],
      architectureSteps: [
        { label: 'Biomedical APIs', icon: 'fas fa-database' },
        { label: 'Async ETL Pipeline', icon: 'fas fa-cogs' },
        { label: 'PostgreSQL + Neo4j', icon: 'fas fa-project-diagram' },
        { label: 'Knowledge Graph', icon: 'fas fa-brain' },
        { label: 'LLM Query Engine', icon: 'fas fa-search' },
        { label: 'Clinical Insights', icon: 'fas fa-chart-line' }
      ],
      engineeringHighlights: [
        'Engineered NLP-to-Cypher pipeline leveraging Cohere, Claude, and OpenAI — 98.8% accuracy (88/89), outperforming baseline LLM-only approaches',
        'Enabled 5× faster clinical insight retrieval, reducing clinician research time by over 60%',
        'Built unified ETL pipeline integrating heterogeneous biomedical databases for gastric cancer drug-target discovery across 100K+ records',
        'Modeled end-to-end gene interaction journeys across proteins, pathways, DNA elements, mutations, and regulatory mechanisms',
        'System validated by clinicians and presented at a medical conference; deployed as production microservice architecture'
      ],
      seniorSignals: [
        { label: 'AI Engineering', icon: 'fas fa-robot' },
        { label: 'Data Engineering', icon: 'fas fa-database' },
        { label: 'Knowledge Graphs', icon: 'fas fa-project-diagram' },
        { label: 'Healthcare Domain', icon: 'fas fa-heartbeat' },
        { label: 'System Architecture', icon: 'fas fa-sitemap' }
      ],
      demoVideo: 'assets/medicare_demo.webm'
    },
    {
      id: 'enterprise-rag',
      category: 'Enterprise AI',
      icon: 'fas fa-search',
      title: 'Enterprise RAG Knowledge System',
      tagline: 'Production-grade enterprise AI search platform for internal document intelligence.',
      description: 'Multi-model RAG system that ingests enterprise documents from SharePoint, enforces permission-based access controls, and answers questions using LLMs with real-time streaming responses.',
      tags: ['FastAPI', 'Vector DB', 'OpenAI', 'Reranking', 'SharePoint'],
      impact: 'Hours → seconds | Permission-aware search',
      fullDescription: [
        'Designed and built a production-grade enterprise search platform that transforms how organizations find and use their internal knowledge. The system ingests documents from SharePoint and other enterprise sources, maintaining permission-based access controls throughout the entire retrieval pipeline.',
        'The platform features a multi-model LLM pipeline across 4 AI providers: documents are chunked intelligently, embedded using state-of-the-art models, stored in a vector database, and retrieved using a reranking strategy that dramatically improves relevance over basic vector search.',
        'Reduced document retrieval time from hours to seconds. Real-time streaming responses give users immediate feedback, while permission-aware search ensures employees only access documents they are authorized to view — a critical enterprise compliance requirement.'
      ],
      impactMetrics: [
        { value: 'Hours→Sec', label: 'Retrieval Speed', icon: 'fas fa-bolt' },
        { value: '100%', label: 'Permission-Aware', icon: 'fas fa-shield-alt' },
        { value: '4', label: 'AI Providers', icon: 'fas fa-layer-group' },
        { value: 'Real-time', label: 'Streaming', icon: 'fas fa-stream' }
      ],
      techStack: [
        { name: 'Python', category: 'Language' },
        { name: 'FastAPI', category: 'Backend' },
        { name: 'OpenAI', category: 'LLM' },
        { name: 'Cohere', category: 'Reranking' },
        { name: 'Pinecone', category: 'Vector DB' },
        { name: 'SharePoint', category: 'Source' },
        { name: 'Redis', category: 'Cache' },
        { name: 'Docker', category: 'DevOps' }
      ],
      architectureSteps: [
        { label: 'SharePoint Docs', icon: 'fas fa-file-alt' },
        { label: 'Ingestion Pipeline', icon: 'fas fa-download' },
        { label: 'Chunking + Embed', icon: 'fas fa-cut' },
        { label: 'Vector DB', icon: 'fas fa-database' },
        { label: 'Reranking', icon: 'fas fa-sort-amount-up' },
        { label: 'LLM Generation', icon: 'fas fa-robot' }
      ],
      engineeringHighlights: [
        'Implemented permission-aware vector search — access controls flow from SharePoint through the entire retrieval pipeline',
        'Built multi-model orchestration layer supporting OpenAI, Claude, and open-source models with automatic fallback',
        'Designed intelligent chunking strategy that preserves document structure and cross-references',
        'Created real-time streaming pipeline delivering tokens to the UI as they are generated',
        'Achieved sub-second retrieval across 100K+ document corpus with Cohere reranking'
      ],
      seniorSignals: [
        { label: 'RAG Architecture', icon: 'fas fa-brain' },
        { label: 'LLM Orchestration', icon: 'fas fa-robot' },
        { label: 'Enterprise Systems', icon: 'fas fa-building' },
        { label: 'Search Infrastructure', icon: 'fas fa-search' },
        { label: 'Security & Permissions', icon: 'fas fa-shield-alt' }
      ]
    },
    {
      id: 'data-intelligence',
      category: 'Data Intelligence',
      icon: 'fas fa-chart-bar',
      title: 'AI-Powered Data Intelligence Platform',
      tagline: 'AI-assisted data processing and procurement analytics platform.',
      description: 'Enterprise platform that ingests messy data files, normalizes schemas using AI-powered header detection, and performs real-time analytics with 20+ modules and streaming insights.',
      tags: ['FastAPI', 'PostgreSQL', 'DuckDB', 'Pandas', 'Claude AI'],
      impact: '100MB+ datasets | 70% less manual prep',
      fullDescription: [
        'Built an enterprise data platform that transforms messy, inconsistent data files into clean, analyzable datasets. The system uses AI-powered header detection to automatically identify column types, data formats, and schema structures — eliminating hours of manual data preparation.',
        'The platform supports 20+ analytics modules covering statistical analysis, trend detection, anomaly identification, and predictive modeling. A streaming analytics engine processes data in real-time, delivering insights progressively as they are computed rather than waiting for batch completion.',
        'Processed 100MB+ enterprise datasets from multiple sources with inconsistent formatting. Reduced manual data preparation time by 70% and achieved sub-second analytics queries using DuckDB\'s columnar engine.'
      ],
      impactMetrics: [
        { value: '100MB+', label: 'Dataset Scale', icon: 'fas fa-database' },
        { value: '20+', label: 'Analytics Modules', icon: 'fas fa-chart-pie' },
        { value: '70%', label: 'Less Manual Prep', icon: 'fas fa-magic' },
        { value: 'Sub-sec', label: 'Query Speed', icon: 'fas fa-bolt' }
      ],
      techStack: [
        { name: 'Python', category: 'Language' },
        { name: 'FastAPI', category: 'Backend' },
        { name: 'PostgreSQL', category: 'Database' },
        { name: 'DuckDB', category: 'Analytics' },
        { name: 'Pandas', category: 'Data' },
        { name: 'Claude AI', category: 'LLM' },
        { name: 'Redis', category: 'Queue' },
        { name: 'Docker', category: 'DevOps' }
      ],
      architectureSteps: [
        { label: 'Enterprise Files', icon: 'fas fa-file-upload' },
        { label: 'AI Header Detection', icon: 'fas fa-magic' },
        { label: 'Schema Normalization', icon: 'fas fa-table' },
        { label: 'Data Warehouse', icon: 'fas fa-warehouse' },
        { label: 'Analytics Engine', icon: 'fas fa-calculator' },
        { label: 'Streaming Insights', icon: 'fas fa-chart-line' }
      ],
      engineeringHighlights: [
        'Built AI-powered header detection that correctly identifies column types and schemas from messy enterprise files',
        'Designed schema normalization pipeline that handles 50+ different file formats and encodings',
        'Implemented DuckDB-based analytics engine for in-process analytical queries at columnar speeds',
        'Created streaming insights pipeline — analytics results are delivered progressively as they compute',
        'Achieved 70% reduction in manual data preparation time across enterprise client datasets'
      ],
      seniorSignals: [
        { label: 'Data Engineering', icon: 'fas fa-database' },
        { label: 'Backend Systems', icon: 'fas fa-server' },
        { label: 'Enterprise Automation', icon: 'fas fa-cogs' },
        { label: 'Analytics Infrastructure', icon: 'fas fa-chart-bar' },
        { label: 'AI Integration', icon: 'fas fa-robot' }
      ]
    },
    {
      id: 'forecasting',
      category: 'Machine Learning',
      icon: 'fas fa-chart-line',
      title: 'AI Forecasting & Decision Intelligence',
      tagline: 'ML pipeline for enterprise demand forecasting with automated model optimization.',
      description: 'Forecasting pipeline that trains demand prediction models with automatic hyperparameter tuning, reduces 5,000 models to 50 via intelligent clustering, and integrates with enterprise ERP systems.',
      tags: ['Python', 'statsmodels', 'pmdarima', 'multiprocessing'],
      impact: '75% faster training | 5K → 50 models',
      fullDescription: [
        'Designed and built an ML pipeline that automates enterprise demand forecasting, replacing a manual process that required data scientists to individually tune thousands of time-series models across product-location combinations.',
        'The system uses automatic hyperparameter tuning via pmdarima\'s auto-ARIMA to find optimal model parameters. Parallel model training using Python\'s multiprocessing reduced training time by 75%. Intelligent model clustering reduced the model count from 5,000 to 50 representative models while maintaining >95% forecast accuracy.',
        'Enabled scalable product demand forecasting integrated with enterprise ERP systems. Dramatically reduced infrastructure costs and maintenance overhead through automated retraining triggers and drift detection.'
      ],
      impactMetrics: [
        { value: '75%', label: 'Faster Training', icon: 'fas fa-tachometer-alt' },
        { value: '5K→50', label: 'Model Reduction', icon: 'fas fa-compress-arrows-alt' },
        { value: '>95%', label: 'Accuracy', icon: 'fas fa-check-circle' },
        { value: 'Auto', label: 'Hyperparameter Tuning', icon: 'fas fa-sliders-h' }
      ],
      techStack: [
        { name: 'Python', category: 'Language' },
        { name: 'statsmodels', category: 'ML' },
        { name: 'pmdarima', category: 'AutoML' },
        { name: 'Pandas', category: 'Data' },
        { name: 'multiprocessing', category: 'Compute' },
        { name: 'NumPy', category: 'Math' },
        { name: 'Matplotlib', category: 'Viz' }
      ],
      architectureSteps: [
        { label: 'ERP Data', icon: 'fas fa-database' },
        { label: 'Preprocessing', icon: 'fas fa-filter' },
        { label: 'Auto-ARIMA Training', icon: 'fas fa-brain' },
        { label: 'Model Evaluation', icon: 'fas fa-balance-scale' },
        { label: 'Forecast Generation', icon: 'fas fa-chart-line' },
        { label: 'Business Insights', icon: 'fas fa-file-alt' }
      ],
      engineeringHighlights: [
        'Implemented automatic hyperparameter tuning using pmdarima auto-ARIMA across thousands of time series',
        'Built parallel model training pipeline using Python multiprocessing — 75% faster than sequential approach',
        'Designed intelligent model clustering that reduced 5,000 individual models to 50 representative ones',
        'Created model evaluation framework with automated accuracy benchmarking and drift detection',
        'Deployed production pipeline processing ERP data feeds with automated retraining triggers'
      ],
      seniorSignals: [
        { label: 'ML Engineering', icon: 'fas fa-brain' },
        { label: 'Time-Series Analysis', icon: 'fas fa-chart-line' },
        { label: 'Performance Optimization', icon: 'fas fa-tachometer-alt' },
        { label: 'Enterprise Integration', icon: 'fas fa-plug' },
        { label: 'MLOps', icon: 'fas fa-infinity' }
      ]
    }
  ],
  patents: [
    {
      title: "FIRE RENDER MODEL",
      number: "202211059773 A",
      description: "Real-time forest fire detection system using What Three Words technology for accurate location and swift response.",
      tags: ["AI", "Safety"]
    },
    {
      title: "SUPERB: VISION TOOL",
      number: "202211059770 A",
      description: "Smart glasses with AI technology to provide real-time data and navigation assistance for visually impaired individuals.",
      tags: ["Assistive Tech", "CV"]
    },
    {
      title: "Water Breeze Model",
      number: "202211004912 A",
      description: "Revolutionary system that harnesses condensation to provide a sustainable source of clean drinking water from sea or air.",
      tags: ["Sustainability", "IoT"]
    }
  ],
  // All 9 individual projects (for "See All Projects" view)
  allProjects: [
    {
      title: 'कafal AI · Garhwali Neural Machine Translation',
      category: 'NLP & Research',
      description: 'End-to-end NMT research platform and full-stack application for Garhwali (gbm) ↔ Hindi (hi) fine-tuning mT5, NLLB-600M, and byT5. Integrated with Sarvam AI speech (STT/TTS) and live on Azure.',
      metrics: ['Live on Azure', 'gbm ↔ hi NMT', 'mT5 / NLLB Seq2Seq', 'Active Research'],
      tags: ['PyTorch', 'HuggingFace', 'FastAPI', 'React', 'Azure', 'Sarvam AI'],
      featuredId: 'kafal-ai'
    },
    {
      title: 'PathAssist / DermaPath',
      category: 'Healthcare AI',
      description: 'AI dermatopathology knowledge system using LLMs + Neo4j knowledge graph. Achieved 98.8% accuracy, 5x faster retrieval for clinicians.',
      metrics: ['98.8% Accuracy', '5x Faster', '60% Less Research Time'],
      tags: ['Neo4j', 'Claude', 'FastAPI', 'Cohere'],
      featuredId: 'healthcare-ai'
    },
    {
      title: 'Navya Medical AI Pipeline',
      category: 'Healthcare AI',
      description: 'AI system extracting and structuring oncology patient data from clinical reports. Reduced manual processing by 80%, automated 100+ clinical fields.',
      metrics: ['80% Less Manual Work', '100+ Fields Extracted'],
      tags: ['Claude AI', 'MongoDB', 'Neo4j', 'Pandas']
    },
    {
      title: 'Target Discovery Biomedical ETL',
      category: 'Healthcare AI',
      description: 'High-scale ETL system building a biomedical knowledge graph for cancer research. Integrated 5+ databases, processed 100K+ records with 96%+ success rate.',
      metrics: ['100K+ Records', '96%+ Success', '5+ Databases'],
      tags: ['asyncio', 'PostgreSQL', 'Neo4j']
    },
    {
      title: 'SharePoint Enterprise RAG System',
      category: 'Enterprise AI',
      description: 'Enterprise AI assistant answering questions from internal documents with permission-aware vector search and real-time streaming.',
      metrics: ['Hours \u2192 Seconds', 'Permission-Aware'],
      tags: ['FastAPI', 'Vector DB', 'OpenAI', 'Reranking'],
      featuredId: 'enterprise-rag'
    },
    {
      title: 'MAB Intelligence Analytics',
      category: 'Data Engineering',
      description: 'AI-powered procurement analytics processing 100MB+ datasets. Sub-second queries via Parquet streaming, 20+ analytics modules.',
      metrics: ['100MB+ Datasets', '20+ Analytics Modules', '60-70% Less Prep'],
      tags: ['DuckDB', 'FastAPI', 'Claude AI'],
      featuredId: 'data-intelligence'
    },
    {
      title: 'Asian Pacific Excel Automation',
      category: 'Data Engineering',
      description: 'Enterprise tool converting complex financial Excel master sheets into 16 bank-specific formats. Hours to seconds processing time.',
      metrics: ['16 Bank Formats', '20+ Sheet Master'],
      tags: ['Pandas', 'OpenPyXL', 'FastAPI']
    },
    {
      title: 'MediCareAI Healthcare Platform',
      category: 'Enterprise AI',
      description: 'Full-stack AI healthcare system with medical chat, report analysis, and health insights. 60+ APIs, 12 backend modules, Apple Health integration.',
      metrics: ['60+ APIs', '12 Modules', 'Real-time Streaming'],
      tags: ['Qdrant', 'Gemini', 'FastAPI', 'Cohere']
    },
    {
      title: 'ARIMA Product Forecasting',
      category: 'ML Systems',
      description: 'ML system forecasting product demand using time series models. Reduced training time 75%, model count from 5000 to 50 with >95% accuracy.',
      metrics: ['75% Faster Training', '5K \u2192 50 Models', '>95% Accuracy'],
      tags: ['statsmodels', 'pmdarima', 'multiprocessing'],
      featuredId: 'forecasting'
    }
  ]
};

// ============================================
// GitHub API Functions
// ============================================

async function fetchGitHubProfile() {
  try {
    const response = await fetch(`${GITHUB_API_BASE}/users/${GITHUB_USERNAME}`);
    if (!response.ok) throw new Error('GitHub API error');
    const data = await response.json();

    document.getElementById('gh-repos').textContent = data.public_repos;

    const viewAllBtn = document.querySelector('.github-repos-link');
    if (viewAllBtn) {
      viewAllBtn.innerHTML = `<i class="fab fa-github"></i> View All ${data.public_repos} Repositories <i class="fas fa-arrow-right"></i>`;
    }

    return data;
  } catch (error) {
    console.error('Failed to fetch GitHub profile:', error);
    document.getElementById('gh-repos').textContent = '74';
  }
}

// ============================================
// Interactive Terminal Effect
// ============================================

function interactiveTerminal() {
  const body = document.getElementById('terminal-body');
  if (!body) return;

  const commands = [
    { cmd: 'vineet --role', response: 'AI/ML Engineer' },
    { cmd: 'vineet --current-build', response: 'कafal AI: Garhwali MT (mT5 / NLLB Seq2Seq)' },
    { cmd: 'vineet --impact', response: '98.8% accuracy · 3 patents · 100K+ records' },
    { cmd: 'vineet --domains', response: 'Neural MT · Healthcare AI · Knowledge Graphs' }
  ];

  let cmdIndex = 0;

  function typeCommand(text, container, callback) {
    let i = 0;
    const span = document.createElement('span');
    span.className = 'terminal-typed';
    container.appendChild(span);
    function next() {
      if (i < text.length) {
        span.textContent += text[i];
        i++;
        setTimeout(next, 60);
      } else {
        callback();
      }
    }
    next();
  }

  function showResponse(text, callback) {
    const line = document.createElement('div');
    line.className = 'terminal-response';
    line.textContent = text;
    body.appendChild(line);
    setTimeout(callback, 800);
  }

  function runCommand() {
    if (cmdIndex >= commands.length) {
      // Add blinking cursor at end and restart after delay
      const cursorLine = document.createElement('div');
      cursorLine.className = 'terminal-line';
      cursorLine.innerHTML = '<span class="terminal-prompt">> </span><span class="terminal-cursor">|</span>';
      body.appendChild(cursorLine);
      setTimeout(() => {
        body.innerHTML = '';
        cmdIndex = 0;
        runCommand();
      }, 4000);
      return;
    }

    const { cmd, response } = commands[cmdIndex];
    const line = document.createElement('div');
    line.className = 'terminal-line';
    const prompt = document.createElement('span');
    prompt.className = 'terminal-prompt';
    prompt.textContent = '> ';
    line.appendChild(prompt);
    body.appendChild(line);

    typeCommand(cmd, line, () => {
      setTimeout(() => {
        showResponse(response, () => {
          cmdIndex++;
          runCommand();
        });
      }, 300);
    });
  }

  runCommand();
}

// ============================================
// Animated Counters
// ============================================

function animateCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseFloat(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        const isDecimal = target % 1 !== 0;
        const duration = 1500;
        const startTime = performance.now();

        function update(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = eased * target;
          el.textContent = (isDecimal ? current.toFixed(1) : Math.round(current)) + suffix;
          if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

// ============================================
// Populate Skills
// ============================================

function populateSkills() {
  const skillsContainer = document.getElementById('skills-grid');
  if (!skillsContainer) return;

  const mid = Math.ceil(portfolioData.skills.length / 2);
  const row1 = portfolioData.skills.slice(0, mid);
  const row2 = portfolioData.skills.slice(mid);

  skillsContainer.innerHTML = `
    <div class="skills-row">
      ${row1.map(skill => `
        <div class="skill-pill${skill.highlight ? ' highlight' : ''}">
          <i class="${skill.icon}"></i>
          <span class="skill-name">${skill.name}</span>
        </div>
      `).join('')}
    </div>
    <div class="skills-row">
      ${row2.map(skill => `
        <div class="skill-pill${skill.highlight ? ' highlight' : ''}">
          <i class="${skill.icon}"></i>
          <span class="skill-name">${skill.name}</span>
        </div>
      `).join('')}
    </div>
  `;
}

// ============================================
// Populate Featured Projects
// ============================================

function populateFeaturedProjects() {
  const container = document.getElementById('featured-grid');
  if (!container) return;

  container.innerHTML = portfolioData.featuredProjects.map((project, i) => `
    <div class="featured-card${project.isCurrent ? ' is-flagship' : ''}" data-project="${project.id}" role="button" tabindex="0" aria-label="View details for ${project.title}">
      <div class="featured-card-header">
        <span class="featured-category">
          <i class="${project.icon}"></i> ${project.category}
        </span>
        ${project.isCurrent ? `
          <span class="featured-status-badge">
            <span class="badge-dot pulse"></span> CURRENT RESEARCH
          </span>
        ` : ''}
        <span class="featured-number">0${i + 1}</span>
      </div>
      <h3 class="featured-card-title">${project.title}</h3>
      <p class="featured-card-desc">${project.tagline}</p>
      <div class="featured-card-impact-row">
        ${project.impactMetrics.slice(0, project.isCurrent ? 4 : 2).map(m => `
          <span class="featured-metric"><i class="${m.icon}"></i> ${m.value} ${m.label}</span>
        `).join('')}
      </div>
      <div class="featured-card-tags">
        ${project.tags.slice(0, project.isCurrent ? 7 : 5).map(tag => `<span class="tag">${tag}</span>`).join('')}
      </div>
      <div class="featured-card-footer">
        <span class="featured-view-hint">View Case Study <i class="fas fa-arrow-right"></i></span>
        ${project.liveDemoUrl ? `
          <a href="${project.liveDemoUrl}" target="_blank" rel="noopener noreferrer" class="card-demo-btn" data-track-demo="${project.id}" onclick="event.stopPropagation();">
            <i class="fas fa-external-link-alt"></i> Live Platform
          </a>
        ` : ''}
      </div>
    </div>
  `).join('');

  container.querySelectorAll('.featured-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      const project = portfolioData.featuredProjects.find(p => p.id === card.dataset.project);
      if (project) openProjectModal(project);
    });
    card.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('a')) {
        e.preventDefault();
        const project = portfolioData.featuredProjects.find(p => p.id === card.dataset.project);
        if (project) openProjectModal(project);
      }
    });
  });
}

// ============================================
// Project Detail Modal
// ============================================

function openProjectModal(project) {
  const modal = document.getElementById('project-modal');
  if (!modal) return;

  populateModal(project);
  modal.classList.remove('hidden');
  document.body.classList.add('body-no-scroll');
  history.pushState({ modal: true }, '', `#project-${project.id}`);
}

function closeProjectModal() {
  const modal = document.getElementById('project-modal');
  if (!modal || modal.classList.contains('hidden')) return;

  modal.classList.add('hidden');
  document.body.classList.remove('body-no-scroll');

  if (history.state && history.state.modal) {
    history.back();
  }
}

function populateModal(project) {
  document.getElementById('modal-category').innerHTML =
    `<i class="${project.icon}"></i> ${project.category}${project.isCurrent ? ' · <span class="badge-dot pulse" style="vertical-align:middle;margin:0 4px;"></span> Currently Active' : ''}`;
  document.getElementById('modal-title').textContent = project.title;

  document.getElementById('modal-metrics').innerHTML = project.impactMetrics.map(m => `
    <div class="metric-card">
      <i class="${m.icon}"></i>
      <span class="metric-value">${m.value}</span>
      <span class="metric-label">${m.label}</span>
    </div>
  `).join('');

  document.getElementById('modal-description').innerHTML =
    project.fullDescription.map(p => `<p>${p}</p>`).join('');

  document.getElementById('modal-tech').innerHTML = project.techStack.map(t => `
    <span class="tech-pill">
      <span class="tech-name">${t.name}</span>
      <span class="tech-category">${t.category}</span>
    </span>
  `).join('');

  document.getElementById('modal-architecture').innerHTML = project.architectureSteps.map((step, i) => `
    <div class="arch-step">
      <div class="arch-icon"><i class="${step.icon}"></i></div>
      <span class="arch-label">${step.label}</span>
    </div>
    ${i < project.architectureSteps.length - 1 ? '<div class="arch-arrow"><i class="fas fa-chevron-right"></i></div>' : ''}
  `).join('');

  document.getElementById('modal-highlights').innerHTML = project.engineeringHighlights.map(h => `
    <div class="highlight-item">
      <span class="highlight-marker">></span>
      <span>${h}</span>
    </div>
  `).join('');

  document.getElementById('modal-signals').innerHTML = project.seniorSignals.map(s => `
    <span class="signal-pill">
      <i class="${s.icon}"></i>
      <span>${s.label}</span>
    </span>
  `).join('');

  // Handle demo video or live platform demo section
  const demoSection = document.getElementById('modal-demo-section');
  const demoContainer = document.getElementById('modal-demo');
  if (project.demoVideo) {
    demoSection.classList.remove('hidden');
    demoContainer.innerHTML = `
      <video class="demo-video" controls preload="metadata">
        <source src="${project.demoVideo}" type="video/webm">
        Your browser does not support the video tag.
      </video>
    `;
  } else if (project.liveDemoUrl) {
    demoSection.classList.remove('hidden');
    demoContainer.innerHTML = `
      <div class="demo-live-launch">
        <p class="demo-live-text">The interactive model playground, speech interface (Sarvam AI STT & TTS), and native-speaker annotation studio are live in production:</p>
        <a href="${project.liveDemoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-launch-demo" data-track-demo="${project.id}">
          <i class="fas fa-external-link-alt"></i> Launch Live Kafal AI Platform
        </a>
      </div>
    `;
  } else {
    demoSection.classList.add('hidden');
    demoContainer.innerHTML = '';
  }
}

function setupProjectModal() {
  const modal = document.getElementById('project-modal');
  if (!modal) return;

  document.getElementById('modal-close').addEventListener('click', closeProjectModal);
  document.getElementById('modal-overlay').addEventListener('click', closeProjectModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProjectModal();
  });

  window.addEventListener('popstate', () => {
    if (!modal.classList.contains('hidden')) {
      modal.classList.add('hidden');
      document.body.classList.remove('body-no-scroll');
    }
  });
}

// ============================================
// All Projects View
// ============================================

function populateAllProjects(filter = 'all') {
  const grid = document.getElementById('all-projects-grid');
  if (!grid) return;

  const projects = filter === 'all'
    ? portfolioData.allProjects
    : portfolioData.allProjects.filter(p => p.category === filter);

  grid.innerHTML = projects.map((project, i) => {
    const num = String(portfolioData.allProjects.indexOf(project) + 1).padStart(2, '0');
    const clickable = project.featuredId ? ` data-featured="${project.featuredId}"` : '';
    return `
      <div class="all-project-card${project.featuredId ? ' clickable' : ''}" data-category="${project.category}"${clickable}>
        <div class="all-project-card-header">
          <span class="featured-category"><i class="fas fa-folder"></i> ${project.category}</span>
          <span class="all-project-card-number">${num}</span>
        </div>
        <h3 class="all-project-card-title">${project.title}</h3>
        <p class="all-project-card-desc">${project.description}</p>
        <div class="all-project-card-metrics">
          ${project.metrics.map(m => `<span class="all-project-metric">${m}</span>`).join('')}
        </div>
        <div class="all-project-card-tags">
          ${project.tags.map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
        ${project.featuredId ? '<div class="all-project-card-footer"><span class="featured-view-hint">View Case Study <i class="fas fa-arrow-right"></i></span></div>' : ''}
      </div>
    `;
  }).join('');

  // Wire clickable cards to open featured project modals
  grid.querySelectorAll('.all-project-card[data-featured]').forEach(card => {
    card.addEventListener('click', () => {
      const featured = portfolioData.featuredProjects.find(p => p.id === card.dataset.featured);
      if (featured) {
        closeAllProjects();
        setTimeout(() => openProjectModal(featured), 350);
      }
    });
  });
}

function openAllProjects() {
  const view = document.getElementById('all-projects-view');
  if (!view) return;

  populateAllProjects('all');
  view.classList.remove('hidden');
  document.body.classList.add('body-no-scroll');
  history.pushState({ allProjects: true }, '', '#all-projects');
}

function closeAllProjects() {
  const view = document.getElementById('all-projects-view');
  if (!view || view.classList.contains('hidden')) return;

  view.classList.add('hidden');
  document.body.classList.remove('body-no-scroll');

  if (history.state && history.state.allProjects) {
    history.back();
  }
}

function setupAllProjects() {
  const openBtn = document.getElementById('see-all-projects-btn');
  const closeBtn = document.getElementById('all-projects-close');
  const contactBtn = document.getElementById('all-projects-contact');
  const filtersContainer = document.getElementById('all-projects-filters');

  if (openBtn) openBtn.addEventListener('click', openAllProjects);
  if (closeBtn) closeBtn.addEventListener('click', closeAllProjects);
  if (contactBtn) contactBtn.addEventListener('click', closeAllProjects);

  if (filtersContainer) {
    filtersContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;

      filtersContainer.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      populateAllProjects(btn.dataset.filter);
    });
  }

  // Handle popstate for browser back
  window.addEventListener('popstate', () => {
    const view = document.getElementById('all-projects-view');
    if (view && !view.classList.contains('hidden')) {
      view.classList.add('hidden');
      document.body.classList.remove('body-no-scroll');
    }
  });

  // Escape key
  document.addEventListener('keydown', (e) => {
    const view = document.getElementById('all-projects-view');
    if (e.key === 'Escape' && view && !view.classList.contains('hidden')) {
      closeAllProjects();
    }
  });
}

// ============================================
// Populate Experience
// ============================================

function calculateDuration(startDateStr) {
  const start = new Date(startDateStr);
  const now = new Date();
  const totalMonths = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  if (years > 0 && months > 0) return `${years} yr${years > 1 ? 's' : ''} ${months} mo${months > 1 ? 's' : ''}`;
  if (years > 0) return `${years} yr${years > 1 ? 's' : ''}`;
  return `${months} mo${months > 1 ? 's' : ''}`;
}

function updateHeroExperience() {
  const heroExpEl = document.getElementById('hero-exp-years');
  if (!heroExpEl) return;
  const start = new Date(2023, 9, 1); // Oct 2023 (first ML role)
  const now = new Date();
  const totalMonths = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
  const years = totalMonths / 12;
  const rounded = (Math.floor(years * 2) / 2).toFixed(1);
  heroExpEl.textContent = `${rounded}+`;
}

function populateExperience() {
  const experienceContainer = document.getElementById('experience-list');
  if (!experienceContainer) return;

  experienceContainer.innerHTML = portfolioData.experiences.map(exp => {
    const duration = (exp.startDate && exp.current) ? calculateDuration(exp.startDate) : null;
    return `
    <div class="experience-item${exp.current ? ' experience-current' : ''}">
      <div class="experience-left">
        <div class="experience-date">
          ${exp.date}${duration ? `<span class="experience-duration"> · ${duration}</span>` : ''}
          ${exp.current ? '<span class="experience-current-badge">CURRENT</span>' : ''}
        </div>
        <div class="experience-company">${exp.company}</div>
      </div>
      <div class="experience-right">
        <h3 class="experience-title">${exp.title}</h3>
        <p class="experience-description">${exp.description}</p>
        ${exp.bullets ? `
          <ul class="experience-bullets">
            ${exp.bullets.map(b => `<li>${b}</li>`).join('')}
          </ul>
        ` : ''}
      </div>
    </div>
  `;
  }).join('');
}

// ============================================
// Populate Patents
// ============================================

function populatePatents() {
  const patentsContainer = document.getElementById('patents-grid');
  if (!patentsContainer) return;

  patentsContainer.innerHTML = portfolioData.patents.map(patent => `
    <div class="patent-card">
      <div class="patent-badge">
        <span>Patent Pending</span>
      </div>
      <h3 class="patent-title">${patent.title}</h3>
      <p class="patent-description">${patent.description}</p>
      <span class="patent-number">${patent.number}</span>
    </div>
  `).join('');
}

// ============================================
// Populate Education & Achievements
// ============================================

function populateEducation() {
  const container = document.getElementById('education-content');
  if (!container) return;

  const edu = portfolioData.education;
  const achievements = portfolioData.achievements;

  container.innerHTML = `
    ${edu.map(e => `
    <div class="education-card">
      <div class="edu-icon"><i class="fas fa-graduation-cap"></i></div>
      <div class="edu-details">
        <h3 class="edu-degree">${e.degree}</h3>
        <p class="edu-institution">${e.institution}</p>
        <div class="edu-meta">
          <span class="edu-date"><i class="fas fa-calendar"></i> ${e.date}</span>
          <span class="edu-grade"><i class="fas fa-star"></i> ${e.grade}</span>
        </div>
        <span class="edu-specialization">${e.specialization}</span>
      </div>
    </div>`).join('')}
    <div class="achievements-grid">
      ${achievements.map(a => `
        <div class="achievement-item">
          <div class="achievement-icon"><i class="${a.icon}"></i></div>
          <span>${a.text}</span>
        </div>
      `).join('')}
    </div>
  `;
}

// ============================================
// Smooth Scroll
// ============================================

function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ============================================
// Mobile Menu
// ============================================

function setupMobileMenu() {
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const closeMenuOverlay = document.getElementById('close-menu');
  const closeMenuBtn = document.getElementById('close-menu-btn');

  const closeMenu = () => {
    mobileMenu?.classList.add('hidden');
  };

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      mobileMenu.classList.remove('hidden');
    });
  }

  if (closeMenuOverlay) {
    closeMenuOverlay.addEventListener('click', closeMenu);
  }

  if (closeMenuBtn) {
    closeMenuBtn.addEventListener('click', closeMenu);
  }

  mobileMenu?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

// ============================================
// Contact Form Handler (EmailJS)
// ============================================

function setupContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    track('contact_submit');

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;

    const templateParams = {
      from_name: form.querySelector('input[type="text"]').value,
      from_email: form.querySelector('input[type="email"]').value,
      message: form.querySelector('textarea').value,
      to_name: 'Vineet'
    };

    emailjs.send('service_04j55t8', 'template_iwfx0dp', templateParams)
      .then(function () {
        track('contact_result', { status: 'success' });
        submitBtn.innerHTML = '<i class="fas fa-check"></i> Sent Successfully!';
        submitBtn.classList.add('btn-success');
        form.reset();

        setTimeout(() => {
          submitBtn.innerHTML = originalText;
          submitBtn.disabled = false;
          submitBtn.classList.remove('btn-success', 'btn-error');
        }, 3000);
      }, function (error) {
        track('contact_result', { status: 'error' });
        console.error('FAILED...', error);
        submitBtn.innerHTML = '<i class="fas fa-exclamation-circle"></i> Failed to Send';
        submitBtn.classList.add('btn-error');

        alert('Failed to send message. Please try again later or contact me directly at vineetkukreti34@gmail.com');

        setTimeout(() => {
          submitBtn.innerHTML = originalText;
          submitBtn.disabled = false;
          submitBtn.classList.remove('btn-success', 'btn-error');
        }, 3000);
      });
  });
}

// ============================================
// Theme Switcher
// ============================================

function setupThemeSwitcher() {
  const toggle = document.getElementById('theme-toggle');
  const dropdown = document.getElementById('theme-dropdown');
  if (!toggle || !dropdown) return;

  // Load saved theme
  const saved = localStorage.getItem('portfolio-theme');
  if (saved) {
    document.body.setAttribute('data-theme', saved);
    dropdown.querySelectorAll('.theme-swatch').forEach(s => {
      s.classList.toggle('active', s.dataset.theme === saved);
    });
  }

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.classList.toggle('hidden');
  });

  dropdown.addEventListener('click', (e) => {
    const swatch = e.target.closest('.theme-swatch');
    if (!swatch) return;

    const theme = swatch.dataset.theme;
    if (theme === 'cyan') {
      document.body.removeAttribute('data-theme');
      localStorage.removeItem('portfolio-theme');
    } else {
      document.body.setAttribute('data-theme', theme);
      localStorage.setItem('portfolio-theme', theme);
    }

    window.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme } }));

    dropdown.querySelectorAll('.theme-swatch').forEach(s => s.classList.remove('active'));
    swatch.classList.add('active');
    dropdown.classList.add('hidden');
  });

  document.addEventListener('click', () => {
    dropdown.classList.add('hidden');
  });
}

// ============================================
// Scroll Spy (Active Nav State)
// ============================================

function setupScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, {
    rootMargin: '-20% 0px -60% 0px',
    threshold: 0
  });

  sections.forEach(section => observer.observe(section));
}

// ============================================
// Back to Top Button
// ============================================

function setupBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ============================================
// Scroll Progress Bar
// ============================================

function setupScrollProgress() {
  if (prefersReducedMotion) return;

  const bar = document.getElementById('scroll-progress');
  if (!bar) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = (docHeight > 0 ? (scrollTop / docHeight) * 100 : 0) + '%';
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

// ============================================
// Cursor Glow Spotlight
// ============================================

function setupCursorGlow() {
  if (!isDesktop || prefersReducedMotion) return;

  const glow = document.getElementById('cursor-glow');
  if (!glow) return;

  let rafId = null;
  document.addEventListener('mousemove', (e) => {
    if (rafId) return;
    rafId = requestAnimationFrame(() => {
      glow.style.setProperty('--glow-x', e.clientX + 'px');
      glow.style.setProperty('--glow-y', e.clientY + 'px');
      if (!glow.classList.contains('active')) glow.classList.add('active');
      rafId = null;
    });
  }, { passive: true });

  document.addEventListener('mouseleave', () => glow.classList.remove('active'));
}

// ============================================
// 3D Tilt Cards
// ============================================

function setupTiltCards() {
  if (!isDesktop || prefersReducedMotion) return;

  const cards = document.querySelectorAll('.featured-card');
  const MAX_TILT = 5;

  cards.forEach(card => {
    card.addEventListener('mouseenter', () => card.classList.add('tilting'));

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -MAX_TILT;
      const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * MAX_TILT;
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.classList.remove('tilting');
      card.style.transform = '';
    });
  });
}

// ============================================
// Magnetic Hover Buttons
// ============================================

function setupMagneticButtons() {
  if (!isDesktop || prefersReducedMotion) return;

  const MAX_DIST = 40;
  const MAX_MOVE = 4;

  document.addEventListener('mousemove', (e) => {
    const btn = e.target.closest('.btn-primary');
    if (!btn) return;

    const rect = btn.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < MAX_DIST) {
      const strength = 1 - dist / MAX_DIST;
      btn.style.transform = `translate(${dx * strength * MAX_MOVE / MAX_DIST}px, ${dy * strength * MAX_MOVE / MAX_DIST - 2}px)`;
      btn.classList.add('magnetic-active');
    }
  }, { passive: true });

  document.addEventListener('mouseleave', (e) => {
    const btn = e.target.closest('.btn-primary');
    if (btn) {
      btn.style.transform = '';
      btn.classList.remove('magnetic-active');
    }
  }, true);

  // Reset on mouseout from buttons
  document.addEventListener('mouseout', (e) => {
    const btn = e.target.closest('.btn-primary');
    if (btn && !btn.contains(e.relatedTarget)) {
      btn.style.transform = '';
      btn.classList.remove('magnetic-active');
    }
  }, { passive: true });
}

// ============================================
// Text Scramble on Section Titles
// ============================================

function setupTextScramble() {
  if (prefersReducedMotion) return;

  const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';

  function scramble(el) {
    const original = el.getAttribute('data-scramble');
    if (!original) return;
    const len = original.length;
    const totalFrames = Math.min(len, 24);
    let frame = 0;

    function tick() {
      let out = '';
      const resolved = Math.floor((frame / totalFrames) * len);
      for (let i = 0; i < len; i++) {
        if (i < resolved) out += original[i];
        else if (original[i] === ' ') out += ' ';
        else out += CHARS[Math.floor(Math.random() * CHARS.length)];
      }
      el.textContent = out;
      frame++;
      if (frame <= totalFrames) requestAnimationFrame(tick);
      else el.textContent = original;
    }
    requestAnimationFrame(tick);
  }

  const titles = document.querySelectorAll('.section-title');
  titles.forEach(t => {
    const text = t.textContent.trim();
    t.setAttribute('data-scramble', text);
    t.setAttribute('aria-label', text);
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        scramble(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2, rootMargin: '0px 0px -40px 0px' });

  titles.forEach(t => observer.observe(t));
}

// ============================================
// Scroll Animations (Intersection Observer) + Stagger
// ============================================

function setupScrollAnimations() {
  if (prefersReducedMotion) return;

  const STAGGER_MS = 80;

  // Apply stagger delays to items within containers
  [
    { container: '.featured-grid', items: '.featured-card' },
    { container: '.skills-row', items: '.skill-pill' },
    { container: '.patents-grid', items: '.patent-card' },
    { container: '.achievements-grid', items: '.achievement-item' },
    { container: '.experience-list', items: '.experience-item' }
  ].forEach(({ container, items }) => {
    document.querySelectorAll(container).forEach(parent => {
      parent.querySelectorAll(items).forEach((el, i) => {
        el.style.setProperty('--stagger-delay', `${i * STAGGER_MS}ms`);
      });
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.section-title, .section-description, .featured-card, .experience-item, .patent-card, .bento-item, .skill-pill, .education-card, .achievement-item').forEach(el => {
    el.classList.add('fade-in-up');
    observer.observe(el);
  });
}

// ============================================
// Floating Project Announcement Toast
// ============================================

function setupToastNotification() {
  const toast = document.getElementById('floating-project-toast');
  const closeBtn = document.getElementById('toast-close');
  if (!toast || !closeBtn) return;

  if (sessionStorage.getItem('kafal_toast_dismissed') === 'true') return;

  setTimeout(() => {
    toast.classList.add('toast-visible');
  }, 1200);

  closeBtn.addEventListener('click', () => {
    toast.classList.remove('toast-visible');
    sessionStorage.setItem('kafal_toast_dismissed', 'true');
  });
}

// ============================================
// Interactive Neural Knowledge Graph Background
// ============================================

function setupNeuralCanvas() {
  const canvas = document.getElementById('neural-canvas');
  const hero = document.querySelector('.hero-simple');
  const burstBtn = document.getElementById('hud-burst-btn');
  if (!canvas || !hero) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let animationFrameId = null;
  let isVisible = true;
  let mouse = { x: -1000, y: -1000, active: false };
  let heroRect = hero.getBoundingClientRect();

  function getThemeColors() {
    // Read from document.body to support theme variants
    const computed = getComputedStyle(document.body);
    let accentHex = computed.getPropertyValue('--accent').trim() || '#38BDF8';
    
    let r = 56, g = 189, b = 248;
    if (accentHex.startsWith('#')) {
      if (accentHex.length === 7) {
        r = parseInt(accentHex.slice(1, 3), 16);
        g = parseInt(accentHex.slice(3, 5), 16);
        b = parseInt(accentHex.slice(5, 7), 16);
      } else if (accentHex.length === 4) {
        r = parseInt(accentHex[1] + accentHex[1], 16);
        g = parseInt(accentHex[2] + accentHex[2], 16);
        b = parseInt(accentHex[3] + accentHex[3], 16);
      }
    }
    return { r, g, b, hex: accentHex };
  }

  let theme = getThemeColors();
  window.addEventListener('themeChanged', () => {
    theme = getThemeColors();
    if (prefersReducedMotion) renderStatic();
  });

  const HUB_LABELS = [
    'Neo4j (Graph)',
    'NLP-Cypher 98.8%',
    'Seq2Seq mT5',
    'NLLB-600M',
    'PyTorch',
    'FastAPI',
    'Clinical RAG',
    'BioMed ETL',
    'Oncology KG',
    'Sarvam STT',
    'Docker'
  ];

  let nodes = [];
  let hubNodes = [];
  let packets = [];
  let shockwaves = [];

  function updateHeroRect() {
    heroRect = hero.getBoundingClientRect();
  }

  function resize() {
    updateHeroRect();
    width = heroRect.width;
    height = heroRect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    initNodes();
  }

  function initNodes() {
    nodes = [];
    packets = [];
    if (width <= 0 || height <= 0) return;

    const isMobile = width < 768;
    const hubCount = isMobile ? 6 : HUB_LABELS.length;
    const particleCount = isMobile ? 18 : 42;

    // Hub Nodes
    for (let i = 0; i < hubCount; i++) {
      nodes.push({
        x: Math.random() * (width - 120) + 60,
        y: Math.random() * (height - 120) + 60,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: isMobile ? 3.5 : 4.5,
        baseRadius: isMobile ? 3.5 : 4.5,
        isHub: true,
        label: HUB_LABELS[i % HUB_LABELS.length],
        pulse: Math.random() * Math.PI * 2,
        haloRadius: 18,
        glowEnergy: 0
      });
    }

    // Secondary Synapse Nodes
    for (let i = 0; i < particleCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 1.5 + 1.2,
        baseRadius: Math.random() * 1.5 + 1.2,
        isHub: false,
        pulse: Math.random() * Math.PI * 2,
        glowEnergy: 0
      });
    }

    hubNodes = nodes.filter(n => n.isHub);
  }

  function firePacket(nodeA, nodeB) {
    packets.push({
      from: nodeA,
      to: nodeB,
      progress: 0,
      speed: Math.random() * 0.015 + 0.012,
      size: Math.random() * 1.5 + 1.5
    });
  }

  function triggerBurst(originX, originY) {
    const x = originX !== undefined ? originX : width * 0.5;
    const y = originY !== undefined ? originY : height * 0.4;

    shockwaves.push({
      x,
      y,
      radius: 0,
      maxRadius: Math.max(width, height) * 0.75,
      speed: 12,
      opacity: 0.8
    });

    nodes.forEach(node => {
      const dx = node.x - x;
      const dy = node.y - y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 400) {
        node.glowEnergy = 1.0;
        node.vx += (dx / (dist || 1)) * 1.5;
        node.vy += (dy / (dist || 1)) * 1.5;
      }
    });

    for (let i = 0; i < 15; i++) {
      const n1 = nodes[Math.floor(Math.random() * nodes.length)];
      const n2 = nodes[Math.floor(Math.random() * nodes.length)];
      if (n1 && n2 && n1 !== n2) firePacket(n1, n2);
    }
  }

  hero.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX - heroRect.left;
    mouse.y = e.clientY - heroRect.top;
    mouse.active = true;
  }, { passive: true });

  hero.addEventListener('mouseleave', () => {
    mouse.active = false;
  });

  hero.addEventListener('click', (e) => {
    if (e.target.closest('a, button, input, textarea')) return;
    triggerBurst(e.clientX - heroRect.left, e.clientY - heroRect.top);
  });

  if (burstBtn) {
    burstBtn.addEventListener('click', (e) => {
      e.preventDefault();
      triggerBurst(width * 0.5, height * 0.4);
    });
  }

  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(resize, 150);
  });

  window.addEventListener('scroll', updateHeroRect, { passive: true });

  const visibilityObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      isVisible = entry.isIntersecting;
      if (isVisible && !animationFrameId && !prefersReducedMotion) {
        render();
      }
    });
  }, { threshold: 0.05 });
  visibilityObserver.observe(hero);

  let lastTime = performance.now();
  let packetSpawnTimer = 0;

  function renderStatic() {
    ctx.clearRect(0, 0, width, height);
    const { r, g, b } = theme;
    const connectionDist = width < 768 ? 95 : 135;
    const connectionDistSq = connectionDist * connectionDist;

    for (let i = 0; i < nodes.length; i++) {
      const n1 = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const n2 = nodes[j];
        const dx = n2.x - n1.x;
        const dy = n2.y - n1.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < connectionDistSq) {
          const dist = Math.sqrt(distSq);
          ctx.beginPath();
          ctx.moveTo(n1.x, n1.y);
          ctx.lineTo(n2.x, n2.y);
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(1 - dist / connectionDist) * 0.18})`;
          ctx.stroke();
        }
      }

      ctx.beginPath();
      ctx.arc(n1.x, n1.y, n1.radius, 0, Math.PI * 2);
      ctx.fillStyle = n1.isHub ? `rgba(${r}, ${g}, ${b}, 0.9)` : `rgba(${r}, ${g}, ${b}, 0.5)`;
      ctx.fill();

      if (n1.isHub && width >= 600) {
        ctx.font = '500 10px "JetBrains Mono", monospace';
        ctx.fillStyle = 'rgba(226, 232, 240, 0.65)';
        ctx.fillText(n1.label, n1.x + 8, n1.y);
      }
    }
  }

  function render(time = performance.now()) {
    if (!isVisible) {
      animationFrameId = null;
      return;
    }

    const dt = Math.min((time - lastTime) / 1000, 0.1);
    const dt60 = dt * 60;
    lastTime = time;

    ctx.clearRect(0, 0, width, height);

    const { r, g, b } = theme;
    const connectionDist = width < 768 ? 95 : 135;
    const connectionDistSq = connectionDist * connectionDist;

    packetSpawnTimer += dt;
    if (packetSpawnTimer > 0.18 && packets.length < 25 && hubNodes.length >= 2) {
      packetSpawnTimer = 0;
      const n1 = hubNodes[Math.floor(Math.random() * hubNodes.length)];
      const n2 = nodes[Math.floor(Math.random() * nodes.length)];
      const dx = n2.x - n1.x;
      const dy = n2.y - n1.y;
      if (dx * dx + dy * dy < connectionDistSq * 2) {
        firePacket(n1, n2);
      }
    }

    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const sw = shockwaves[i];
      sw.radius += sw.speed * dt60;
      sw.opacity = Math.max(0, 0.8 * (1 - sw.radius / sw.maxRadius));

      ctx.beginPath();
      ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${sw.opacity * 0.4})`;
      ctx.lineWidth = 2;
      ctx.stroke();

      if (sw.radius >= sw.maxRadius || sw.opacity <= 0) {
        shockwaves.splice(i, 1);
      }
    }

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx * dt60;
      n.y += n.vy * dt60;

      if (n.x < 10) { n.x = 10; n.vx = Math.abs(n.vx); }
      if (n.x > width - 10) { n.x = width - 10; n.vx = -Math.abs(n.vx); }
      if (n.y < 10) { n.y = 10; n.vy = Math.abs(n.vy); }
      if (n.y > height - 10) { n.y = height - 10; n.vy = -Math.abs(n.vy); }

      if (mouse.active) {
        const dx = mouse.x - n.x;
        const dy = mouse.y - n.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 32400 && distSq > 25) { // 180^2
          const dist = Math.sqrt(distSq);
          const force = (1 - dist / 180) * 0.25;
          n.vx += (dx / dist) * force;
          n.vy += (dy / dist) * force;
        }
      }

      n.vx *= 0.99;
      n.vy *= 0.99;

      if (n.glowEnergy > 0) {
        n.glowEnergy = Math.max(0, n.glowEnergy - dt * 1.5);
      }

      n.pulse += dt * 1.5;
    }

    ctx.lineWidth = 1;
    for (let i = 0; i < nodes.length; i++) {
      const n1 = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const n2 = nodes[j];
        const dx = n2.x - n1.x;
        const dy = n2.y - n1.y;
        const distSq = dx * dx + dy * dy;

        if (distSq < connectionDistSq) {
          const dist = Math.sqrt(distSq);
          const alpha = (1 - dist / connectionDist) * 0.22;
          ctx.beginPath();
          ctx.moveTo(n1.x, n1.y);
          ctx.lineTo(n2.x, n2.y);
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
          ctx.stroke();
        }
      }

      if (mouse.active) {
        const dx = mouse.x - n1.x;
        const dy = mouse.y - n1.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 22500) { // 150^2
          const dist = Math.sqrt(distSq);
          const alpha = (1 - dist / 150) * 0.45;
          ctx.beginPath();
          ctx.moveTo(n1.x, n1.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }
    }

    for (let i = packets.length - 1; i >= 0; i--) {
      const p = packets[i];
      p.progress += p.speed * dt60;

      if (p.progress >= 1) {
        p.to.glowEnergy = 0.8;
        packets.splice(i, 1);
        continue;
      }

      const px = p.from.x + (p.to.x - p.from.x) * p.progress;
      const py = p.from.y + (p.to.y - p.from.y) * p.progress;

      // Fast hardware-accelerated packet glow without shadowBlur
      ctx.beginPath();
      ctx.arc(px, py, p.size * 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.25)`;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(px, py, p.size, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
      ctx.fill();
    }

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const haloScale = 1 + Math.sin(n.pulse) * 0.15 + n.glowEnergy * 0.5;

      if (n.isHub) {
        const haloR = n.haloRadius * haloScale;
        const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, haloR);
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${0.25 + n.glowEnergy * 0.3})`);
        grad.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, ${0.08 + n.glowEnergy * 0.15})`);
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
        ctx.beginPath();
        ctx.arc(n.x, n.y, haloR, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius + 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.4)`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.fill();

        if (width >= 600) {
          ctx.font = '500 10px "JetBrains Mono", monospace';
          ctx.fillStyle = `rgba(226, 232, 240, ${0.5 + n.glowEnergy * 0.5})`;
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(n.label, n.x + 8, n.y);
        }
      } else {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${0.5 + Math.sin(n.pulse) * 0.2 + n.glowEnergy * 0.4})`;
        ctx.fill();
      }
    }

    animationFrameId = requestAnimationFrame(render);
  }

  resize();
  if (prefersReducedMotion) {
    renderStatic();
  } else {
    render();
  }
}

// ============================================
// Production AI Architecture & Motion Graph Visualizer
// ============================================

function setupArchitectureVisualizer() {
  const container = document.getElementById('pipeline-nodes-container');
  const svg = document.getElementById('pipeline-circuit-svg');
  const tabs = document.querySelectorAll('.pipeline-tab');
  const playBtn = document.getElementById('pipeline-play-btn');
  const playText = document.getElementById('pipeline-play-text');
  const stepBtn = document.getElementById('pipeline-step-btn');
  const speedBtns = document.querySelectorAll('.speed-btn');
  const statusText = document.getElementById('pipeline-status-text');
  const metricSummary = document.getElementById('pipeline-metric-summary');
  const streamBody = document.getElementById('pipeline-stream-body');

  const inspBadge = document.getElementById('inspector-badge');
  const inspTitle = document.getElementById('inspector-title');
  const inspStatus = document.getElementById('inspector-status');
  const inspDesc = document.getElementById('inspector-desc');
  const inspAccuracy = document.getElementById('insp-accuracy');
  const inspLatency = document.getElementById('insp-latency');
  const inspTensor = document.getElementById('insp-tensor');
  const inspFramework = document.getElementById('insp-framework');
  const inspCode = document.getElementById('inspector-code');
  const codeLang = document.getElementById('code-box-lang');

  if (!container || !tabs.length) return;

  const pipelines = {
    'healthcare-kg': {
      title: 'Healthcare Knowledge Graph & Clinical RAG',
      status: 'FLOW: ACTIVE [Neo4j v5.x + FastAPI]',
      metricSummary: 'LATENCY: <strong>14.2ms</strong> · ACCURACY: <strong>98.8%</strong>',
      codeLang: 'Cypher / Python',
      streamTags: ['NEO4J', 'NLP', 'RAG'],
      nodes: [
        {
          num: '01',
          icon: 'fas fa-notes-medical',
          title: 'Clinical Free Text',
          subtitle: 'Unstructured pathology & diagnostic inquiry',
          tensor: '[1, 1024] Tokens',
          state: 'ONLINE',
          badge: 'STAGE 01 / 05',
          statusText: 'INGESTION READY',
          accuracy: '100% Ingest',
          latency: '2.1ms',
          framework: 'FastAPI Stream',
          desc: 'Processes clinician notes, dermatopathology biopsies, and diagnostic queries in real time with schema validation.',
          code: 'POST /v1/clinical/query\nContent-Type: application/json\n{\n  "query": "Identify high-risk dermatofibroma cases with CD34 negative staining and recurrent recurrence patterns"\n}',
          streamMsg: 'Ingested clinical query: "Dermatofibroma vs DFSP differential with CD34 staining"'
        },
        {
          num: '02',
          icon: 'fas fa-brain',
          title: 'Bio-Entity Parser',
          subtitle: 'Named entity extraction & ontology mapping',
          tensor: '[1, 512, 768] Embeddings',
          state: 'PARSING',
          badge: 'STAGE 02 / 05',
          statusText: 'F1: 99.2%',
          accuracy: '99.2% F1',
          latency: '12.4ms',
          framework: 'Hugging Face / PyTorch',
          desc: 'Extracts clinical entities (diseases, genes, immunohistochemical markers) and grounds them against UMLS and HGNC ontologies.',
          code: 'entities = entity_extractor(query)\n# Extracted: [Entity(Disease="Dermatofibroma"), Entity(Marker="CD34", status="Negative")]\n# Mapped to UMLS:C0011636 and HGNC:1662',
          streamMsg: 'Entity extraction completed: 2 disease entities, 1 biomarker entity grounded to UMLS'
        },
        {
          num: '03',
          icon: 'fas fa-code-branch',
          title: 'NLP-to-Cypher Engine',
          subtitle: 'Schema-grounded translation engine',
          tensor: 'Cypher Query AST',
          state: 'TRANSLATING',
          badge: 'STAGE 03 / 05',
          statusText: 'VERIFIED IN PROD',
          accuracy: '98.8% (88/89)',
          latency: '18.4ms',
          framework: 'Neo4j / Custom Engine',
          desc: 'Engineered an NLP-to-Cypher translation pipeline achieving 98.8% verified accuracy (88/89 benchmark queries) on production medical schemas.',
          code: 'MATCH (d:Lesion {type: "Dermatofibroma"})\nWHERE d.cd34_marker = "Negative"\nMATCH (d)-[r:CORRELATES_WITH]->(p:PathologyPath)\nRETURN d, r, p ORDER BY r.recurrence_score DESC LIMIT 10;',
          streamMsg: 'Cypher generation accuracy 98.8% (88/89 benchmark queries verified)'
        },
        {
          num: '04',
          icon: 'fas fa-project-diagram',
          title: 'Neo4j Graph Traversal',
          subtitle: 'Multi-hop cancer relationship reasoning',
          tensor: '4,120 Graph Nodes',
          state: 'TRAVERSING',
          badge: 'STAGE 04 / 05',
          statusText: '100K+ ENTITIES',
          accuracy: '100% Graph Traversal',
          latency: '14.8ms',
          framework: 'Neo4j Enterprise Graph',
          desc: 'Traverses multi-hop relationships across cancer pathology, gene interactions, and clinical outcomes at ultra-low latency.',
          code: 'GraphTraversalResult: 4,120 nodes analyzed\n- Direct connections: 38 nodes\n- 2-hop clinical associations: 412 nodes\n- Execution runtime: 14.8ms',
          streamMsg: 'Neo4j query executed in 14.8ms; traversed 4,120 medical nodes with 0 query degradation'
        },
        {
          num: '05',
          icon: 'fas fa-stethoscope',
          title: 'Clinician Decision Support',
          subtitle: 'Grounded RAG synthesis & verified differential',
          tensor: '[1, 256] Context Tokens',
          state: 'DELIVERED',
          badge: 'STAGE 05 / 05',
          statusText: '-60% TIME SAVED',
          accuracy: '98.8% Grounding',
          latency: '32.1ms',
          framework: 'RAG LLM + Docker',
          desc: 'Synthesizes knowledge graph traversal facts into an explainable, cited clinical differential diagnosis, cutting clinician search time by 60%.',
          code: '{\n  "verdict": "Atypical Dermatofibroma vs DFSP differential",\n  "grounded_evidence": ["Neo4j Path #882: CD34 negative favors DF over DFSP"],\n  "confidence": 0.988\n}',
          streamMsg: 'Clinical decision synthesis complete: generated cited differential diagnosis (-60% search time)'
        }
      ]
    },
    'kafal-nmt': {
      title: 'कafal AI: Low-Resource Neural Machine Translation',
      status: 'FLOW: LIVE [Azure Container Apps]',
      metricSummary: 'MODELS: <strong>mT5 & NLLB-600M</strong> · ZERO DATA LEAKAGE',
      codeLang: 'PyTorch / Python',
      streamTags: ['SARVAM', 'TOKENIZER', 'SEQ2SEQ'],
      nodes: [
        {
          num: '01',
          icon: 'fas fa-microphone-alt',
          title: 'Multimodal Input',
          subtitle: 'Garhwali text or Sarvam STT speech stream',
          tensor: '16kHz Audio / UTF-8',
          state: 'INGESTING',
          badge: 'STAGE 01 / 05',
          statusText: 'SARVAM AI READY',
          accuracy: '99.4% Script Fidelity',
          latency: '42ms (Audio)',
          framework: 'Sarvam AI Speech API',
          desc: 'Accepts spoken or typed Garhwali in native Devanagari script, passing audio through Sarvam AI speech-to-text.',
          code: 'payload = {"audio_bytes": audio_stream, "source_lang": "gbm-Deva"}\ntranscript = sarvam_stt.transcribe(payload)\n# Transcript: "हमर पहाड़ मा बर्फ गिरणी च"',
          streamMsg: 'Sarvam AI Speech API stream decoded: "हमर पहाड़ मा बर्फ गिरणी च"'
        },
        {
          num: '02',
          icon: 'fas fa-layer-group',
          title: 'Sub-Word Tokenizer',
          subtitle: 'Himalayan language sentencepiece vocab',
          tensor: '[1, 28] Token IDs',
          state: 'TOKENIZING',
          badge: 'STAGE 02 / 05',
          statusText: '250K VOCAB',
          accuracy: 'Zero OOV Tokens',
          latency: '4.2ms',
          framework: 'Hugging Face Tokenizers',
          desc: 'Specialized tokenization preserving morpho-syntactic nuances of low-resource Himalayan hill dialects without vocabulary out-of-bounds.',
          code: 'tokens = tokenizer.encode(text, return_tensors="pt")\n# Tensor shape: torch.Size([1, 28])\n# Vocab IDs: [102, 48201, 9934, 1288, 302, 1]',
          streamMsg: 'Sub-word tokenization: 28 tokens encoded across Himalayan SentencePiece vocabulary'
        },
        {
          num: '03',
          icon: 'fas fa-network-wired',
          title: 'Fine-Tuned Seq2Seq Core',
          subtitle: 'mT5 / NLLB-600M with QLoRA adapters',
          tensor: '[1, 28, 1024] Hidden State',
          state: 'INFERENCE',
          badge: 'STAGE 03 / 05',
          statusText: 'QLoRA FINE-TUNED',
          accuracy: 'SOTA BLEU',
          latency: '78.5ms',
          framework: 'PyTorch / PEFT / QLoRA',
          desc: 'Fine-tuned multilingual Seq2Seq architecture with parameter-efficient Low-Rank Adaptation (LoRA), trained with strict train/val/test zero leakage.',
          code: 'with torch.no_grad():\n  outputs = model.generate(\n    input_ids=tokens["input_ids"],\n    max_length=64,\n    num_beams=4,\n    early_stopping=True\n  )',
          streamMsg: 'Seq2Seq forward pass executed via QLoRA adapters on Azure Container Apps'
        },
        {
          num: '04',
          icon: 'fas fa-spell-check',
          title: 'Linguistic Diagnostics',
          subtitle: 'Grammar agreement & capability suite',
          tensor: 'Test Matrix [1, 16]',
          state: 'EVALUATING',
          badge: 'STAGE 04 / 05',
          statusText: '100% SUITE PASS',
          accuracy: '100% Tense Match',
          latency: '6.8ms',
          framework: 'Custom Diagnostic Suite',
          desc: 'Automated diagnostic linguistic test suite checking case marking, tense agreement, and negation fidelity.',
          code: 'diag = evaluate_linguistic_phenomena(source, pred)\nassert diag.tense_consistency == True\nassert diag.negation_preserved == True',
          streamMsg: 'Linguistic capability checks passed: tense agreement 100%, negation fidelity 100%'
        },
        {
          num: '05',
          icon: 'fas fa-volume-up',
          title: 'Hindi Synthesis & Audio TTS',
          subtitle: 'Target Hindi text + Sarvam neural voice',
          tensor: 'Target Text + WAV',
          state: 'DELIVERED',
          badge: 'STAGE 05 / 05',
          statusText: 'LIVE ON AZURE',
          accuracy: '38.6 BLEU Score',
          latency: '62ms',
          framework: 'FastAPI / React / Azure',
          desc: 'Delivers real-time translated Hindi text with optional high-fidelity text-to-speech voice playback for native language preservation.',
          code: '{\n  "translated_hindi": "हमारे पहाड़ों में बर्फ गिर रही है।",\n  "audio_url": "https://kafal-ai.../tts/stream-98.wav",\n  "benchmark_bleu": 38.6\n}',
          streamMsg: 'Translation synthesized: "हमारे पहाड़ों में बर्फ गिर रही है।" with Sarvam TTS audio'
        }
      ]
    },
    'cancer-etl': {
      title: 'Biomedical Drug-Target Discovery Pipeline',
      status: 'FLOW: BATCH STREAM [FastAPI + Docker]',
      metricSummary: 'THROUGHPUT: <strong>100K+ RECORDS</strong> · 60% TIME SAVED',
      codeLang: 'Python / PyTorch Geometric',
      streamTags: ['ETL', 'DISAMBIGUATION', 'GRAPH'],
      nodes: [
        {
          num: '01',
          icon: 'fas fa-database',
          title: 'Unstructured BioMed Corpus',
          subtitle: '100K+ PubMed abstracts & clinical records',
          tensor: '100,000+ Records',
          state: 'PARALLEL INGEST',
          badge: 'STAGE 01 / 05',
          statusText: '100K+ RECORDS',
          accuracy: '100% Corpus Coverage',
          latency: 'Parallel Async',
          framework: 'Async Ingest Microservice',
          desc: 'Processes massive corpora of unstructured clinical oncology literature, genomic databases, and clinical trial records.',
          code: 'async def ingest_biomed_corpus(records_stream):\n  async for batch in chunk_stream(records_stream, size=5000):\n    await pipeline_queue.put(batch)',
          streamMsg: 'Ingested batch stream: 5,000 oncology trial abstracts queued for ETL'
        },
        {
          num: '02',
          icon: 'fas fa-filter',
          title: 'Unified ETL & Cleanse',
          subtitle: 'Distributed parsing & standardization',
          tensor: 'DataFrame [100K, 24]',
          state: 'CLEANSING',
          badge: 'STAGE 02 / 05',
          statusText: '99.98% YIELD',
          accuracy: '99.98% Cleanse Yield',
          latency: 'Parallel Stream',
          framework: 'FastAPI + Pandas + Docker',
          desc: 'Engineered unified high-throughput ETL microservices containerized in Docker, cleaning noisy medical text.',
          code: 'cleaned_records = clean_and_normalize(batch)\n# Standardize HGNC gene symbols & MeSH disease terms',
          streamMsg: 'Unified ETL parsed 5,000 biomedical records; normalized clinical identifiers'
        },
        {
          num: '03',
          icon: 'fas fa-compress-arrows-alt',
          title: 'Entity Disambiguation',
          subtitle: 'UMLS & HGNC clinical ontology grounding',
          tensor: 'Embeddings [N, 768]',
          state: 'DISAMBIGUATING',
          badge: 'STAGE 03 / 05',
          statusText: 'ZERO AMBIGUITY',
          accuracy: '100% Mapping Fidelity',
          latency: '15.6ms / batch',
          framework: 'BioLinkBERT / PyTorch',
          desc: 'Resolves polymorphic medical synonyms and abbreviations (e.g. EGFR vs ERBB1) to universal clinical identifiers.',
          code: 'resolved_entities = disambiguate_to_umls(entities)\n# Resolved: "HER2" -> UMLS:C0069515 (ERBB2)',
          streamMsg: 'Bio-entity grounding resolved 4,820 polymorphic medical synonyms to UMLS concepts'
        },
        {
          num: '04',
          icon: 'fas fa-project-diagram',
          title: 'Graph Link Prediction',
          subtitle: 'Heterogeneous oncology GNN embeddings',
          tensor: 'Edge Tensor [E, 2]',
          state: 'PREDICTING',
          badge: 'STAGE 04 / 05',
          statusText: '0.94 ROC-AUC',
          accuracy: '0.94 ROC-AUC',
          latency: '24.2ms',
          framework: 'PyTorch Geometric',
          desc: 'Applies relational graph neural networks to predict hidden connections between oncological mutations and therapeutic drugs.',
          code: 'edge_probs = model.predict_link(gene_idx, drug_idx)\n# Predicted novel interaction score: 0.942',
          streamMsg: 'Graph neural network completed link prediction; identified 14 candidate drug targets'
        },
        {
          num: '05',
          icon: 'fas fa-trophy',
          title: 'Prioritized Target Ranking',
          subtitle: 'Validated candidate drug targets for oncology',
          tensor: 'Ranked Candidate List',
          state: 'DELIVERED',
          badge: 'STAGE 05 / 05',
          statusText: '60% FASTER DISCOVERY',
          accuracy: 'High Confidence',
          latency: 'Real-time API',
          framework: 'Interactive REST API',
          desc: 'Outputs ranked, evidence-backed drug target candidates directly into clinician and researcher dashboards.',
          code: '[\n  {"target": "KRAS G12C", "candidate_inhibitor": "Adagrasib", "confidence": 0.96},\n  {"target": "BRAF V600E", "candidate_inhibitor": "Dabrafenib", "confidence": 0.94}\n]',
          streamMsg: 'Prioritized drug target candidates delivered to oncology research dashboard (-60% research time)'
        }
      ]
    }
  };

  let currentKey = 'healthcare-kg';
  let activeStageIdx = 2;
  let isPlaying = true;
  let playSpeed = 1;
  let pulseTimer = null;

  function renderNodes() {
    const pipeline = pipelines[currentKey];
    container.innerHTML = '';

    pipeline.nodes.forEach((node, idx) => {
      const card = document.createElement('div');
      card.className = `pipeline-node ${idx === activeStageIdx ? 'selected' : ''}`;
      card.dataset.stageIdx = idx;
      card.innerHTML = `
        <div class="node-header">
          <span class="node-num-badge">${node.num}</span>
          <div class="node-icon-wrap"><i class="${node.icon}"></i></div>
        </div>
        <h4 class="node-title">${node.title}</h4>
        <p class="node-subtitle">${node.subtitle}</p>
        <div class="node-footer">
          <span class="node-tensor">${node.tensor}</span>
          <span class="node-state-pill"><span class="badge-dot pulse"></span> ${node.state}</span>
        </div>
      `;

      card.addEventListener('click', () => {
        selectStage(idx);
        track('pipeline_node_click', { pipeline: currentKey, stage: node.num, title: node.title });
      });

      container.appendChild(card);
    });

    drawCircuitWires();
  }

  function drawCircuitWires() {
    const nodeEls = container.querySelectorAll('.pipeline-node');
    if (nodeEls.length < 2) return;

    const svgRect = svg.getBoundingClientRect();
    let pathsHtml = '';

    for (let i = 0; i < nodeEls.length - 1; i++) {
      const r1 = nodeEls[i].getBoundingClientRect();
      const r2 = nodeEls[i + 1].getBoundingClientRect();

      const x1 = (r1.right - svgRect.left);
      const y1 = (r1.top + r1.height / 2 - svgRect.top);
      const x2 = (r2.left - svgRect.left);
      const y2 = (r2.top + r2.height / 2 - svgRect.top);

      const isActive = i === activeStageIdx || (i + 1) === activeStageIdx;
      pathsHtml += `
        <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="pipeline-circuit-wire ${isActive ? 'active-wire' : ''}" />
        <circle cx="${x1}" cy="${y1}" r="3.5" class="circuit-pulse-point ${isActive ? 'active-point' : ''}" />
        <circle cx="${x2}" cy="${y2}" r="3.5" class="circuit-pulse-point ${isActive ? 'active-point' : ''}" />
      `;
    }

    svg.innerHTML = pathsHtml;
  }

  function selectStage(idx) {
    activeStageIdx = idx;
    const pipeline = pipelines[currentKey];
    const node = pipeline.nodes[idx];
    if (!node) return;

    container.querySelectorAll('.pipeline-node').forEach((el, i) => {
      el.classList.toggle('selected', i === idx);
    });

    drawCircuitWires();

    const activeNodeEl = container.children[idx];
    if (activeNodeEl && window.innerWidth < 1024) {
      activeNodeEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }

    if (inspBadge) inspBadge.textContent = node.badge;
    if (inspTitle) inspTitle.textContent = node.title;
    if (inspStatus) inspStatus.innerHTML = `<i class="fas fa-check-circle"></i> ${node.statusText}`;
    if (inspDesc) inspDesc.textContent = node.desc;
    if (inspAccuracy) inspAccuracy.textContent = node.accuracy;
    if (inspLatency) inspLatency.textContent = node.latency;
    if (inspTensor) inspTensor.textContent = node.tensor;
    if (inspFramework) inspFramework.textContent = node.framework;
    if (inspCode) inspCode.textContent = node.code;
    if (codeLang) codeLang.textContent = pipeline.codeLang;

    appendStreamLog(node.streamMsg, pipeline.streamTags[idx % pipeline.streamTags.length]);
  }

  function seedInitialLogs(key) {
    if (!streamBody) return;
    streamBody.innerHTML = '';
    const bootLogs = {
      'healthcare-kg': [
        { tag: 'SYSTEM', msg: 'Tensor telemetry streaming socket initialized at 60Hz' },
        { tag: 'NEO4J', msg: 'Connected to Neo4j graph cluster (v5.x Enterprise) · 100K+ clinical entities' },
        { tag: 'RAG', msg: 'Clinical RAG knowledge grounding engine online' },
        { tag: 'NLP', msg: 'Cypher generation benchmark verified at 98.8% accuracy (88/89)' }
      ],
      'kafal-nmt': [
        { tag: 'SYSTEM', msg: 'Kafal AI neural translation runtime online on Azure Container Apps' },
        { tag: 'SARVAM', msg: 'Sarvam AI speech-to-text API socket authenticated' },
        { tag: 'TOKENIZER', msg: 'SentencePiece Himalayan hill dialect tokenizer initialized (250K vocab)' },
        { tag: 'SEQ2SEQ', msg: 'mT5 / NLLB-600M QLoRA adapters loaded with zero data leakage' }
      ],
      'cancer-etl': [
        { tag: 'SYSTEM', msg: 'Distributed oncology data ingestion pipeline initialized' },
        { tag: 'ETL', msg: 'Unified ETL microservices running in Docker container cluster' },
        { tag: 'DISAMBIGUATION', msg: 'UMLS & HGNC clinical ontology embeddings loaded (N=768)' },
        { tag: 'GRAPH', msg: 'Relational Graph Neural Network ready for link prediction (ROC-AUC 0.94)' }
      ]
    };

    const logs = bootLogs[key] || bootLogs['healthcare-kg'];
    logs.forEach(l => appendStreamLog(l.msg, l.tag));
  }

  function appendStreamLog(msg, tag) {
    if (!streamBody) return;

    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}.${String(Math.floor(now.getMilliseconds() / 10)).padStart(2, '0')}`;

    const line = document.createElement('div');
    line.className = 'stream-line';

    const cleanTag = (tag || 'SYS').toLowerCase();
    const tagClass = `tag-${cleanTag}`;

    line.innerHTML = `
      <span class="stream-time">[${timeStr}]</span>
      <span class="stream-tag ${tagClass}">[${tag || 'SYSTEM'}]</span>
      <span class="stream-msg">${msg}</span>
    `;

    streamBody.appendChild(line);

    while (streamBody.children.length > 25) {
      streamBody.removeChild(streamBody.firstChild);
    }

    streamBody.scrollTop = streamBody.scrollHeight;
  }

  function stepNextStage() {
    const pipeline = pipelines[currentKey];
    const nextIdx = (activeStageIdx + 1) % pipeline.nodes.length;

    const currentNodeEl = container.children[activeStageIdx];
    if (currentNodeEl) {
      currentNodeEl.classList.add('processing');
      setTimeout(() => currentNodeEl.classList.remove('processing'), 500);
    }

    selectStage(nextIdx);
  }

  function startPulseLoop() {
    stopPulseLoop();
    if (!isPlaying || prefersReducedMotion) return;

    const interval = (2800 / playSpeed);
    pulseTimer = setInterval(() => {
      stepNextStage();
    }, interval);
  }

  function stopPulseLoop() {
    if (pulseTimer) {
      clearInterval(pulseTimer);
      pulseTimer = null;
    }
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      currentKey = tab.dataset.pipeline;
      activeStageIdx = 0;

      const pipeline = pipelines[currentKey];
      if (statusText) statusText.innerHTML = pipeline.status;
      if (metricSummary) metricSummary.innerHTML = pipeline.metricSummary;

      renderNodes();
      seedInitialLogs(currentKey);
      selectStage(0);

      if (isPlaying && !prefersReducedMotion) startPulseLoop();

      track('pipeline_tab_switch', { pipeline: currentKey });
    });
  });

  if (playBtn) {
    playBtn.addEventListener('click', () => {
      isPlaying = !isPlaying;
      if (isPlaying) {
        if (playText) playText.textContent = 'Pause Stream';
        const icon = playBtn.querySelector('i');
        if (icon) icon.className = 'fas fa-pause';
        startPulseLoop();
      } else {
        if (playText) playText.textContent = 'Pulse Stream';
        const icon = playBtn.querySelector('i');
        if (icon) icon.className = 'fas fa-play';
        stopPulseLoop();
      }
    });
  }

  if (stepBtn) {
    stepBtn.addEventListener('click', () => {
      stepNextStage();
    });
  }

  speedBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      speedBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      playSpeed = parseFloat(btn.dataset.speed) || 1;
      if (isPlaying && !prefersReducedMotion) startPulseLoop();
    });
  });

  window.addEventListener('resize', () => {
    drawCircuitWires();
  });

  if (window.ResizeObserver) {
    const ro = new ResizeObserver(() => drawCircuitWires());
    ro.observe(container);
  }

  renderNodes();
  seedInitialLogs(currentKey);
  selectStage(activeStageIdx);

  if (prefersReducedMotion) {
    isPlaying = false;
    if (playText) playText.textContent = 'Pulse Stream';
    if (playBtn) {
      const icon = playBtn.querySelector('i');
      if (icon) icon.className = 'fas fa-play';
    }
  } else if (isPlaying) {
    if (playText) playText.textContent = 'Pause Stream';
    if (playBtn) {
      const icon = playBtn.querySelector('i');
      if (icon) icon.className = 'fas fa-pause';
    }
    startPulseLoop();
  }
}

// ============================================
// Initialize
// ============================================

document.addEventListener('DOMContentLoaded', async () => {
  interactiveTerminal();
  animateCounters();
  populateSkills();
  populateFeaturedProjects();
  populateExperience();
  populateEducation();
  populatePatents();
  updateHeroExperience();
  setupSmoothScroll();
  setupMobileMenu();
  setupContactForm();
  setupProjectModal();
  setupAllProjects();
  setupThemeSwitcher();
  setupScrollSpy();
  setupBackToTop();
  setupScrollProgress();
  setupCursorGlow();
  setupTiltCards();
  setupMagneticButtons();
  setupToastNotification();
  setupNeuralCanvas();
  setupArchitectureVisualizer();
  setupAnalytics();

  // Fetch GitHub profile stats for hero card
  await fetchGitHubProfile();

  // Setup scroll animations after content is loaded
  setupScrollAnimations();
  setupTextScramble();

  console.log('Portfolio Loaded!');
});

// ============================================
// Google Analytics 4 (GA4) Custom Event Tracking
// All visitor engagement metrics route 100% privately to your GA4 account (G-3G64TBSX28).
// ============================================

function track(name, params = {}) {
  if (typeof gtag !== 'function') return;
  gtag('event', name, params);
}

function setupAnalytics() {
  const OUTBOUND = {
    'github.com': 'github',
    'linkedin.com': 'linkedin',
    'kaggle.com': 'kaggle'
  };

  document.addEventListener('click', (e) => {
    // Live platform / external demo clicks (Kafal AI and project demos)
    const demoLink = e.target.closest('[data-track-demo]');
    if (demoLink) {
      track('live_demo_click', {
        project: demoLink.dataset.trackDemo,
        url: demoLink.href,
        source: demoLink.closest('#project-modal') ? 'modal' : 'featured_card'
      });
      track('outbound_click', {
        network: 'kafal_ai_platform',
        url: demoLink.href
      });
      return;
    }

    // Resume downloads — tracks which button CTA drove the download
    const resume = e.target.closest('[data-track-resume]');
    if (resume) {
      track('resume_download', { location: resume.dataset.trackResume });
      return;
    }

    // Project case studies (featured grid and all-projects view)
    const card = e.target.closest('[data-project], [data-featured]');
    if (card) {
      track('project_open', {
        project: card.dataset.project || card.dataset.featured,
        source: card.dataset.project ? 'featured_grid' : 'all_projects'
      });
      return;
    }

    // Outbound profile links
    const link = e.target.closest('a[href^="http"]');
    if (link) {
      try {
        const host = new URL(link.href).hostname.replace(/^www\./, '');
        const network = OUTBOUND[host];
        if (network) track('outbound_click', { network, url: link.href });
      } catch (err) {}
      return;
    }

    // Accent theme picker
    const swatch = e.target.closest('.theme-swatch');
    if (swatch) track('theme_change', { theme: swatch.dataset.theme });
  });

  const allProjectsBtn = document.getElementById('all-projects-view');
  if (allProjectsBtn) {
    allProjectsBtn.addEventListener('click', () => track('all_projects_open'));
  }

  // Which sections visitors reach (scroll attention)
  const sections = document.querySelectorAll('section[id]');
  if (sections.length && 'IntersectionObserver' in window) {
    const seen = new Set();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting || seen.has(entry.target.id)) return;
        seen.add(entry.target.id);
        track('section_view', { section: entry.target.id });
      });
    }, { threshold: 0.4 });
    sections.forEach(s => observer.observe(s));
  }

  // Scroll depth milestones (25%, 50%, 75%, 100%)
  const milestones = [25, 50, 75, 100];
  const hit = new Set();
  window.addEventListener('scroll', () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollable <= 0) return;
    const pct = (window.scrollY / scrollable) * 100;
    milestones.forEach(m => {
      if (pct >= m && !hit.has(m)) {
        hit.add(m);
        track('scroll_depth', { percent: m });
      }
    });
  }, { passive: true });

  // Engaged time on page, sent when user leaves
  const started = Date.now();
  let reported = false;
  const reportTime = () => {
    if (reported) return;
    reported = true;
    track('time_on_page', { seconds: Math.round((Date.now() - started) / 1000) });
  };
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') reportTime();
  });
  window.addEventListener('pagehide', reportTime);
}

