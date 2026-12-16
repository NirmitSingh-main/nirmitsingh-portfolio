export type VisualKind =
  | "xenon-qai"
  | "synaps"
  | "conflux"
  | "astroguard"
  | "iqoo"
  | "medibot";

export interface ProjectCaseStudy {
  number: string;
  slug: string;
  name: string;
  subtitle: string;
  category: string;
  year: string;
  status: string;
  featured: boolean;
  shortDescription: string;
  problemContext: string;
  architectureSummary: string;
  technologies: string[];
  contributions: string[];
  measurableResult?: string;
  resultNote?: string;
  achievement?: string;
  githubUrl?: string;
  repoStatusLabel: string;
  accentColor: string;
  visualKind: VisualKind;
}

export interface ResearchInterest {
  id: string;
  index: string;
  title: string;
  shortTag: string;
  summary: string;
  questions: string[];
  methods: string[];
  accent: string;
}

export interface ExperienceItem {
  id: string;
  year: string;
  title: string;
  organization: string;
  kind: "Award" | "Selection" | "Leadership" | "Participation";
  detail: string;
}

export interface SkillCategory {
  id: string;
  category: string;
  leadNote: string;
  primary: string[];
  secondary: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  detail: string;
  year?: string;
}

export const profileData = {
  identity: {
    name: "Nirmit Singh",
    monogram: "NS.",
    role: "Computer Science & Engineering Undergraduate",
    institution: "VIT-AP University",
    location: "Amaravati & Lucknow, India",
    targetNote:
      "Computer Science & Engineering · VIT-AP University · ML, SciML & Quantum Computing",
    positioning:
      "An engineer exploring the intersection of intelligent systems, scientific computing and computational discovery.",
    heroHeadline: "Building at the intersection of computation and discovery.",
    heroSupporting: "Engineering intelligent systems. Exploring scientific frontiers.",
    email: "singhnirmit25@gmail.com",
    github: "https://github.com/NirmitSingh-main",
    linkedin: "https://www.linkedin.com/in/nirmitsingh25/",
    // Set to a public path like "/cv/Nirmit_Singh_CV.pdf" ONLY after placing a redacted public CV inside public/cv/
    publicCvPath: null as string | null,
  },

  about: {
    eyebrow: "01 / Academic Profile",
    headline:
      "Bridging machine learning architectures, physical models, and high-throughput computation.",
    paragraphs: [
      "I am a third-year B.Tech Computer Science and Engineering undergraduate at VIT-AP University (2024–2028). My work sits where statistical learning meets physical systems—building reproducible pipelines that extract structure from noisy experimental waveforms, telemetry streams, and optical observations.",
      "Rather than treating neural networks as black boxes, I focus on pairing domain-informed representations—wavelets, spectral transforms, geometric kinematics, and variational quantum circuits—with clean classical baselines and rigorous evaluation.",
      "My broader focus spans research engineering, open-source scientific tooling, and applied machine learning systems—exploring how rigorous computation can accelerate discovery across physics, aerospace, and edge perception.",
    ],
    principles: [
      {
        label: "Hypothesis-First Engineering",
        detail: "Benchmark strong classical baselines before claiming gains from complex or quantum architectures.",
      },
      {
        label: "Multimodal Physical Grounding",
        detail: "Fuse raw sensor waveforms, spatial imagery, and domain physics rather than relying on single-signal heuristics.",
      },
      {
        label: "Reproducible Pipelines",
        detail: "Deterministic preprocessing, HDF5 data layouts, and transparent failure diagnostics.",
      },
    ],
  },

  researchInterests: [
    {
      id: "machine-learning",
      index: "01",
      title: "Machine Learning & Deep Learning",
      shortTag: "Sequence, Multimodal & Representation Learning",
      summary:
        "Designing multimodal neural architectures—1D-CNNs, Transformers, GRUs, and ensemble baselines—for structured scientific time series and high-noise classification.",
      questions: [
        "How do attention mechanisms and convolutional inductive biases compare on raw physical waveforms?",
        "How can confidence calibration flag out-of-distribution or unknown signals reliably?",
      ],
      methods: ["PyTorch", "Transformers", "1D-CNNs", "XGBoost", "Calibrated Confidence"],
      accent: "#FF5638",
    },
    {
      id: "visual-computing",
      index: "02",
      title: "Computer Vision & Visual Computing",
      shortTag: "Motion, Pose Geometry & Thermal Perception",
      summary:
        "Extracting geometric and kinematic signals from visual streams—ranging from inter-frame asteroid motion tracking to on-device human pose state machines and thermal anomaly detection.",
      questions: [
        "How do we keep real-time perception lightweight enough for edge and mobile hardware?",
        "How can optical aberration and infrared patterns complement scalar telemetry?",
      ],
      methods: ["OpenCV", "ML Kit Pose", "Inter-frame Kinematics", "Thermal Patterning"],
      accent: "#7757E8",
    },
    {
      id: "scientific-ml",
      index: "03",
      title: "Scientific Machine Learning",
      shortTag: "Physics-Informed & Signal-First Pipelines",
      summary:
        "Integrating digital signal processing, wavelet decomposition, orbital conjunction geometry, and physics-derived features directly into learning pipelines for dark matter and space-mission data.",
      questions: [
        "Which domain-derived observables stabilize learning under scarce or imbalanced scientific labels?",
        "How do deterministic physics checks interact with learned anomaly detectors?",
      ],
      methods: ["FFT / PSD", "PyWavelets", "HDF5 Pipelines", "Physics Features"],
      accent: "#C6E86B",
    },
    {
      id: "quantum-computing",
      index: "04",
      title: "Quantum Computing & Quantum ML",
      shortTag: "Variational Circuits & Fair Classical Benchmarks",
      summary:
        "Investigating PennyLane and Qiskit variational quantum classifiers on scientific event classification tasks, rigorously evaluated against parameter-matched classical networks.",
      questions: [
        "Where do parameterized quantum circuits offer expressive advantages or hit barren-plateau limits?",
        "How should hybrid quantum-classical pipelines be benchmarked fairly on near-term simulators?",
      ],
      methods: ["PennyLane", "Qiskit", "Variational Quantum Classifiers", "Hybrid QNN"],
      accent: "#7757E8",
    },
    {
      id: "hpc",
      index: "05",
      title: "High-Performance Computing",
      shortTag: "GPU Parallelism, CUDA & On-Device Throughput",
      summary:
        "Exploring parallel execution patterns, CUDA fundamentals, vectorized NumPy/SciPy transforms, and cascaded on-device inference to minimize latency and thermal overhead.",
      questions: [
        "How can memory layout and operator batching accelerate large HDF5 and signal corpora?",
        "How do we route multi-model inference on constrained edge and mobile compute?",
      ],
      methods: ["CUDA Fundamentals", "Vectorized DSP", "TFLite / ONNX Runtime", "Linux"],
      accent: "#FF5638",
    },
  ] as ResearchInterest[],

  projects: [
    {
      number: "01",
      slug: "xenon-qai",
      name: "XENON-QAI",
      subtitle: "Quantum AI for Dark Matter Detection",
      category: "Flagship Research · Scientific ML & Quantum ML",
      year: "2026 — Ongoing",
      status: "Ongoing Research",
      featured: true,
      shortDescription:
        "Multimodal AI framework fusing S1/S2 scintillation waveforms, 248-channel PMT hit patterns, and physics-derived features for 12-class dark matter event classification.",
      problemContext:
        "Liquid-xenon time projection chambers record rich dual-phase scintillation (S1) and ionization (S2) signals across 248 photomultiplier tubes (PMTs). Disentangling rare nuclear-recoil signals from background interactions requires combining raw temporal waveforms, spatial PMT topologies, and physics-derived observables.",
      architectureSummary:
        "Built reproducible HDF5 preprocessing and evaluation pipelines across datasets of up to 22,099 events. Benchmarked classical MLPs, 1D-CNNs, Transformers, GRUs, and gradient-boosted baselines alongside PennyLane hybrid quantum-classical variational classifiers under parameter-matched comparisons.",
      technologies: [
        "Python",
        "PyTorch",
        "PennyLane",
        "Scikit-learn",
        "XGBoost",
        "NumPy",
        "SciPy",
        "HDF5",
      ],
      contributions: [
        "Designed a multimodal fusion pipeline uniting S1/S2 waveforms, 248-channel PMT spatial hit patterns, and physics-derived features for 12-class event classification.",
        "Benchmarked classical ML and deep learning families (MLPs, 1D-CNNs, Transformers, GRUs) under uniform evaluation splits.",
        "Developed hybrid quantum-classical pipelines in PennyLane, systematically comparing variational quantum classifiers against parameter-matched classical models.",
        "Engineered reproducible HDF5 data ingestion and ROC-AUC evaluation scripts handling up to 22,099 detector events.",
      ],
      measurableResult: "87.06% ROC-AUC across up to 22,099 events",
      resultNote:
        "Note on attribution: The 87.06% ROC-AUC benchmark was achieved by the classical multimodal CNN pipeline, not the variational quantum model.",
      repoStatusLabel: "Active Research (Private Repository)",
      accentColor: "#7757E8",
      visualKind: "xenon-qai",
    },
    {
      number: "02",
      slug: "synaps",
      name: "SYNAPS",
      subtitle: "Signal Intelligence & Analysis System",
      category: "Signal Processing & Deep Learning",
      year: "2026",
      status: "Completed Prototype",
      featured: true,
      shortDescription:
        "End-to-end .IQ and .WAV signal intelligence platform pairing automated DSP parameter extraction with a PyTorch Transformer modulation classifier and bitstream recovery.",
      problemContext:
        "Raw RF and acoustic captures (.IQ / .WAV) require rapid estimation of spectral occupancy, carrier offsets, and modulation scheme before demodulation can succeed—especially when unknown or low-SNR transmissions appear.",
      architectureSummary:
        "Separated deterministic DSP modules (FFT/PSD estimation, SNR, carrier frequency offset, constellation geometry) from a PyTorch Transformer classifier recognizing BPSK, QPSK, FSK, and 16-QAM with confidence calibration and unknown-signal rejection, served through a FastAPI–React inspection dashboard.",
      technologies: [
        "Python",
        "PyTorch",
        "Transformers",
        "NumPy",
        "SciPy",
        "FastAPI",
        "React",
      ],
      contributions: [
        "Built automated DSP pipelines for .IQ and .WAV ingestion, FFT/PSD spectral estimation, SNR measurement, carrier frequency offset correction, and I/Q constellation analysis.",
        "Trained a PyTorch Transformer classifier for BPSK, QPSK, FSK, and 16-QAM modulation recognition with confidence estimation and unknown-signal detection.",
        "Integrated downstream demodulation and bitstream recovery into an interactive FastAPI and React analysis workspace.",
      ],
      achievement: "Cleared Smart India Hackathon (SIH) 2026 College Internal Round as Team Lead",
      githubUrl: "https://github.com/NirmitSingh-main/SYNAPS",
      repoStatusLabel: "Public on GitHub",
      accentColor: "#FF5638",
      visualKind: "synaps",
    },
    {
      number: "03",
      slug: "conflux",
      name: "CONFLUX",
      subtitle: "Multimodal AI for Real-Time Space Mission Intelligence",
      category: "Space Systems & Multimodal Fusion",
      year: "2026",
      status: "Completed Platform",
      featured: true,
      shortDescription:
        "Unified space mission decision-support platform fusing spacecraft telemetry, infrared imagery, wavefront aberrations, orbital conjunction risk, and space-weather data with offline RAG.",
      problemContext:
        "Subtle anomalies across spacecraft subsystems rarely trigger single-channel alarms in isolation—correlated shifts in thermal hotspots, electrical telemetry, wavefront distortion, and solar weather can compound into critical mission risk.",
      architectureSummary:
        "Combined an Isolation Forest telemetry anomaly detector, OpenCV infrared thermal pattern analysis, PyWavelets wavefront aberration features, linear closest-approach orbital conjunction checks, and a local offline RAG knowledge base behind a FastAPI + SQLAlchemy backend and React/TypeScript frontend.",
      technologies: [
        "Python",
        "FastAPI",
        "React",
        "TypeScript",
        "PyTorch",
        "scikit-learn",
        "OpenCV",
        "PyWavelets",
        "SQLAlchemy",
      ],
      contributions: [
        "Engineered a five-modality fusion pipeline correlating telemetry time series, infrared thermal anomalies, wavefront signals, orbital geometry, and space weather.",
        "Implemented wavelet-based signal processing (PyWavelets), ML anomaly detection, and physics-based orbital closest-approach risk checks.",
        "Built a local, offline RAG knowledge base for evidence-grounded technical operator insights within a React/TypeScript mission dashboard.",
      ],
      achievement: "Built as part of the IBM SkillsBuild AI Builders Challenge ecosystem",
      githubUrl: "https://github.com/NirmitSingh-main/CONFLUX-",
      repoStatusLabel: "Public on GitHub",
      accentColor: "#C6E86B",
      visualKind: "conflux",
    },
    {
      number: "04",
      slug: "astroguard",
      name: "AstroGuard",
      subtitle: "Near-Earth Object Detection & Orbital Simulation",
      category: "Computer Vision & Orbital Mechanics",
      year: "2026",
      status: "Awarded Prototype",
      featured: true,
      shortDescription:
        "OpenCV-based moving-object detection and inter-frame velocity estimation integrated with NASA NEO API telemetry and interactive 2D HTML5 Canvas orbital simulations.",
      problemContext:
        "Tracking near-Earth objects bridges optical frame analysis—identifying faint moving targets across sequential imagery—with real-time ephemeris feeds for hazard context.",
      architectureSummary:
        "Paired a Python FastAPI + OpenCV frame-differencing and velocity-estimation pipeline with live NASA NEO API ingestion and a custom HTML5 Canvas 2D orbital visualizer for trajectory inspection and alert generation.",
      technologies: ["Python", "FastAPI", "OpenCV", "JavaScript", "HTML5 Canvas", "NASA NEO API"],
      contributions: [
        "Implemented OpenCV motion detection and inter-frame velocity estimation across optical video sequences.",
        "Integrated NASA's Near-Earth Object (NEO) API for hazardous asteroid monitoring and automated alerts.",
        "Built an interactive 2D orbital trajectory simulator using HTML5 Canvas served via FastAPI.",
      ],
      achievement: "2nd Place — Andhra Pradesh SpaceTech Summit Ideathon, 2026",
      githubUrl: "https://github.com/NirmitSingh-main/AstroG",
      repoStatusLabel: "Public on GitHub",
      accentColor: "#FF5638",
      visualKind: "astroguard",
    },
    {
      number: "05",
      slug: "iqoo-wellness-ai",
      name: "iQOO Wellness AI Engine",
      subtitle: "On-Device Camera Intelligence & Pose Engine",
      category: "Edge AI & Mobile Computer Vision",
      year: "2026",
      status: "Android Prototype",
      featured: false,
      shortDescription:
        "Local-first Android camera perception platform combining CameraX, TensorFlow Lite, ONNX Runtime, ML Kit Pose Detection, and SQLite personalization with zero cloud frame upload.",
      problemContext:
        "Running nutrition recognition and multi-joint exercise form feedback simultaneously on mobile hardware drains battery and induces thermal throttling unless inference is cascaded and strictly local.",
      architectureSummary:
        "Built a decoupled Kotlin/Android engine using a lightweight scene router to dispatch CameraX frames to either food classification (backed by local SQLite/Room portion retrieval) or ML Kit / TFLite / ONNX pose state machines, alongside an isolated AIDL blueprint for OEM camera integration.",
      technologies: [
        "Kotlin",
        "Android SDK",
        "CameraX",
        "TensorFlow Lite",
        "ONNX Runtime",
        "ML Kit Pose Detection",
        "SQLite",
      ],
      contributions: [
        "Integrated CameraX live capture with cascaded on-device TensorFlow Lite, ONNX Runtime, and ML Kit Pose Detection pipelines.",
        "Implemented landmark-based joint-angle kinematics and repetition-counting state machines for real-time exercise posture feedback.",
        "Designed local SQLite/Room persistence for personalized portion memory and privacy-first rolling storage.",
      ],
      githubUrl: "https://github.com/NirmitSingh-main/IQOO-hackathon",
      repoStatusLabel: "Public on GitHub",
      accentColor: "#7757E8",
      visualKind: "iqoo",
    },
    {
      number: "06",
      slug: "medibot",
      name: "MediBot",
      subtitle: "ESP32 Voice-Assisted Smart Medicine Dispenser",
      category: "Embedded Systems & IoT (Secondary)",
      year: "2025",
      status: "Hardware Prototype",
      featured: false,
      shortDescription:
        "ESP32-based smart dispensing prototype integrating MFRC522 RFID (SPI) authentication, Bluetooth voice control, 4× SG90 servo compartments, OLED feedback, and an AI medication-triage layer separating OTC dispensing from doctor-approval cases.",
      problemContext:
        "Manual medicine distribution in high-volume clinics and low-resource settings introduces delays, dispensing errors, and accessibility barriers for elderly or visually impaired patients. MediBot pairs contactless UID verification and voice-triggered actuation with a safety triage gate between basic over-the-counter (OTC) relief and medications requiring physician sign-off.",
      architectureSummary:
        "Built on an ESP32 microcontroller coordinating an MFRC522 RFID reader over SPI (GPIO 21/22/18/19/23), classic Bluetooth Serial voice command parsing (5–10 m range) for four compartments (Dolo, Pantop, Cetrizine, Multivitamin), four SG90 micro-servos (GPIO 13/14/27/26) driving pusher-gear brackets through a 0°→180°→0° sweep, a 128×64 SSD1306 OLED over I2C (0x3C, GPIO 32/33), and an AI recommendation module that suggests basic non-prescription medicines while flagging higher-risk/prescription requests for mandatory doctor approval.",
      technologies: [
        "ESP32",
        "C++ / Arduino",
        "MFRC522 RFID (SPI)",
        "BluetoothSerial",
        "SG90 Servos",
        "SSD1306 OLED (I2C)",
        "AI Triage Logic",
      ],
      contributions: [
        "Led the software and firmware coding—implementing MFRC522 SPI UID verification, case-insensitive Bluetooth voice-command matching, and sequential 4-servo actuation on ESP32.",
        "Implemented the AI-assisted medication recommendation and safety-gating workflow: allowing basic OTC recommendations without doctor intervention while routing stronger or restricted medications to require doctor approval.",
        "Built synchronized dual-channel status feedback across Bluetooth Serial (`APP_OUTLN`) and a 128×64 I2C OLED display, verified across controlled bench trials (4–5 s cycle, 5–10 m BT range, ~250–300 mA draw).",
      ],
      measurableResult: "4–5 s cycle · 5–10 m BT range · ~250–300 mA draw",
      resultNote:
        "Controlled bench measurements from the VIT-AP undergraduate hardware team prototype (six-member team under Dr. Ganesh Reddy Karri).",
      repoStatusLabel: "Hardware / Embedded Prototype",
      accentColor: "#382344",
      visualKind: "medibot",
    },
  ] as ProjectCaseStudy[],

  experience: [
    {
      id: "spacetech",
      year: "2026",
      title: "2nd Place — Andhra Pradesh SpaceTech Summit Ideathon",
      organization: "AstroGuard · SpaceTech Summit",
      kind: "Award",
      detail:
        "Awarded 2nd place for AstroGuard, combining OpenCV inter-frame motion estimation, NASA NEO monitoring, and 2D orbital trajectory simulation.",
    },
    {
      id: "sih",
      year: "2026",
      title: "Smart India Hackathon (SIH) — College Internal Round Selection",
      organization: "Team Lead · SYNAPS",
      kind: "Selection",
      detail:
        "Led team through the VIT-AP internal selection round with SYNAPS, an end-to-end .IQ/.WAV DSP and PyTorch Transformer signal intelligence platform.",
    },
    {
      id: "seds",
      year: "2025 — Present",
      title: "AI/ML Lead — Technical Team",
      organization: "SEDS VIT-AP (Students for the Exploration and Development of Space)",
      kind: "Leadership",
      detail:
        "Directing applied machine learning and computational aerospace projects within the university chapter's technical division.",
    },
    {
      id: "isro-bah",
      year: "2026",
      title: "Participant — Bharatiya Antariksh Hackathon 2026",
      organization: "Indian Space Research Organisation (ISRO) · Powered by Hack2skill",
      kind: "Participation",
      detail:
        "Submitted space-technology solution proposal under ISRO's national space hackathon (Certificate ID: 2026H2S06BAH-P14197).",
    },
    {
      id: "adobe",
      year: "2026",
      title: "Participant — Adobe University Hackathon",
      organization: "Adobe",
      kind: "Participation",
      detail:
        "Competed in Adobe's university engineering and problem-solving hackathon track.",
    },
    {
      id: "energy",
      year: "2026",
      title: "Participant — Energy Conservation Week 24-Hour Hackathon",
      organization: "VIT-AP University",
      kind: "Participation",
      detail:
        "Built rapid energy-systems prototype during a 24-hour campus engineering sprint.",
    },
    {
      id: "hackathon-x",
      year: "2025",
      title: "Participant — Hackathon-X",
      organization: "National Cyber Security Research Council (NCSRC)",
      kind: "Participation",
      detail:
        "Participated in security and applied software systems competition.",
    },
  ] as ExperienceItem[],

  education: {
    degree: "B.Tech — Computer Science and Engineering",
    institution: "Vellore Institute of Technology, AP (VIT-AP University)",
    period: "August 2024 – August 2028",
    cgpa: "8.73 / 10.0",
    cgpaNote: "As stated in October 2026 academic CV",
    coursework: [
      "Machine Learning",
      "Deep Learning",
      "Artificial Intelligence",
      "Computer Vision",
      "Natural Language Processing (NLP)",
      "Operating Systems",
      "Data Structures & Algorithms",
    ],
    priorEducation: [
      {
        level: "Senior Secondary (Class XII, CBSE)",
        school: "Delhi Public School — Gomti Nagar Extension",
        period: "2022 – 2023",
        score: "81% · Physics, Chemistry, Mathematics, Informatics Practices",
      },
      {
        level: "High School (Class X, CBSE)",
        school: "Delhi Public School — Gomti Nagar Extension",
        period: "2020 – 2021",
        score: "95%",
      },
    ],
  },

  skills: [
    {
      id: "ml-ds",
      category: "ML & Data Science",
      leadNote: "Primary modeling, tensor workflows, and scientific signal processing",
      primary: ["PyTorch", "Scikit-learn", "NumPy", "SciPy", "Pandas"],
      secondary: ["TensorFlow", "Librosa", "Matplotlib"],
    },
    {
      id: "quantum",
      category: "Quantum Computing",
      leadNote: "Variational circuits and fair hybrid quantum-classical evaluation",
      primary: ["PennyLane", "Qiskit", "Hybrid Quantum-Classical ML"],
      secondary: ["Variational Quantum Classifiers"],
    },
    {
      id: "programming",
      category: "Programming",
      leadNote: "Systems, scientific scripting, and application runtimes",
      primary: ["Python", "C++", "C", "Java", "JavaScript"],
      secondary: ["SQL", "R", "Kotlin (basics)"],
    },
    {
      id: "cv",
      category: "Computer Vision",
      leadNote: "Motion estimation, object detection, and thermal/pose analysis",
      primary: ["OpenCV", "YOLO"],
      secondary: ["Inter-frame Kinematics"],
    },
    {
      id: "web-backend",
      category: "Web & Backend",
      leadNote: "Interactive research dashboards and typed service APIs",
      primary: ["FastAPI", "React", "REST APIs"],
      secondary: ["Node.js", "Express.js"],
    },
    {
      id: "cloud-systems",
      category: "Cloud & Systems",
      leadNote: "Execution environments, containers, and parallel compute fundamentals",
      primary: ["Linux", "Docker", "CUDA"],
      secondary: ["AWS Solution Architecture Fundamentals"],
    },
    {
      id: "databases",
      category: "Databases",
      leadNote: "Relational, embedded, and document persistence",
      primary: ["PostgreSQL", "SQLite", "MySQL"],
      secondary: ["MongoDB"],
    },
  ] as SkillCategory[],

  certifications: [
    {
      title: "Machine Learning Specialization",
      issuer: "Coursera · Andrew Ng",
      detail: "Supervised learning, neural networks, decision trees, and unsupervised methods.",
    },
    {
      title: "Survey of Quantum Technologies and Applications",
      issuer: "VIT-AP University",
      detail: "30-hour intensive course on quantum information principles and applications.",
      year: "2026",
    },
    {
      title: "AI Builders Challenge: Advance Space Exploration with AI",
      issuer: "IBM SkillsBuild",
      detail: "Applied AI workflows for space exploration and mission decision support (20 hrs).",
      year: "2026",
    },
    {
      title: "MATLAB Onramp",
      issuer: "MathWorks",
      detail: "Foundational scientific computing and matrix operations in MATLAB.",
    },
    {
      title: "Image Processing Onramp",
      issuer: "MathWorks",
      detail: "Image segmentation, filtering, and spatial feature extraction workflows.",
      year: "2026",
    },
  ] as CertificationItem[],
} as const;
