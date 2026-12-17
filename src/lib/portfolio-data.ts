export const portfolioProfile = {
  name: "Kirubakaran M.",
  role: "Android Developer",
  specialization: "Kotlin & Java",
  location: "Erode, India",
  email: "iamkiruba43@gmail.com",
  emailHref: "mailto:iamkiruba43@gmail.com",
  linkedIn: "https://www.linkedin.com/in/m-kirubakaran-4b53b1216",
  linkedInLabel: "linkedin.com/in/m-kirubakaran-4b53b1216",
  resumeHref: "/downloads/Kirubakaran_M_Resume.pdf",
  resumeDownload: "Kirubakaran_M_Resume.pdf",
  summary:
    "3 years 11 months building and optimizing production Android apps with Kotlin, Java, Android APIs, REST, Room, and reliable background processing.",
  supportingExperience: [
    "React Native development",
    "iOS application releases",
    "1 year of professional Generative AI development",
  ],
} as const;

export const navigation = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Technical skills" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
] as const;

export const skillGroups = [
  {
    label: "Android development",
    skills: [
      "Kotlin",
      "Java",
      "Android SDK",
      "Jetpack Compose",
      "XML",
      "ViewBinding",
      "MVVM",
      "MVP",
      "MVI",
      "Room Database",
      "WorkManager",
      "Dagger Hilt",
      "Coroutines",
      "Flow",
      "Retrofit",
    ],
  },
  {
    label: "Additional mobile",
    skills: [
      "React Native",
      "iOS",
      "Swift",
      "Redux",
      "React Navigation",
      "TestFlight",
      "Google Play releases",
      "App Store releases",
    ],
  },
  {
    label: "Generative AI",
    skills: [
      "Python",
      "FastAPI",
      "LLMs",
      "RAG",
      "Agentic AI",
      "LangChain",
      "LangGraph",
      "Vector databases",
      "Prompt engineering",
    ],
  },
  {
    label: "Engineering toolkit",
    skills: [
      "REST APIs",
      "Firebase",
      "SQLite",
      "Mockito",
      "MockK",
      "Robolectric",
      "GitHub",
      "Bitrise",
      "CI/CD",
      "AWS EC2",
      "AWS S3",
    ],
  },
] as const;

export const experience = {
  role: "Android Developer",
  organization: "App Innovation Technologies Private Limited",
  dates: "2023 – 2026",
  location: "Erode, India",
  highlights: [
    "Built and maintained client Android apps with Kotlin, Java, REST APIs, third-party SDKs, Room, and SQLite.",
    "Investigated production crashes, ANRs, and device-specific issues using Firebase Crashlytics; supported testing and releases.",
    "Built background services and asynchronous workflows for resource use and Android-version compatibility.",
    "Migrated legacy Java components to Kotlin with Coroutines and Flow.",
    "Supported releases and beta distribution through Google Play Console, TestFlight, and App Store Connect.",
  ],
} as const;

export const featuredProject = {
  name: "RemoteCom Scout",
  role: "Android Developer",
  summary: "A background-service app for device activity monitoring and data collection.",
  metrics: [
    {
      value: "28 → 10 MB",
      label: "App size",
      detail: "Reduced through code optimization and ProGuard.",
    },
    {
      value: "~10%",
      label: "Battery efficiency",
      detail: "Improved battery efficiency; fixed device heating, crashes, and ANRs.",
    },
  ],
  details: [
    "SMS, MMS, and RCS handling, plus call-history retrieval across Android versions.",
    "Room and REST API synchronization with retry mechanisms and FCM push notifications.",
    "Background services and asynchronous processing with Coroutines and Flow.",
  ],
  technologies: [
    "Kotlin",
    "Accessibility Service",
    "Background Services",
    "Room",
    "REST APIs",
    "Coroutines",
    "Flow",
    "FCM",
    "ProGuard",
  ],
} as const;

export const additionalProjects = [
  {
    name: "Qliq1",
    role: "Android Developer",
    technologies: ["Java", "Kotlin", "MVP", "ZegoCloud", "FCM", "Firebase Crashlytics"],
    highlights: [
      "Turned Figma designs into working Java and Kotlin screens; contributed to MVP groundwork.",
      "Integrated ZegoCloud audio/video calling and FCM; migrated legacy Java to Kotlin.",
      "Contributed to an approximately 8% app-size reduction.",
    ],
  },
  {
    name: "Tele Medix",
    role: "React Native Developer",
    technologies: ["React Native", "Redux", "React Navigation", "REST APIs", "Firebase"],
    highlights: [
      "Built a telemedicine app with appointment booking and doctor consultation.",
      "Implemented login, registration, doctor search, slot booking, and video/chat consultations.",
      "Managed app state with Redux and built responsive interfaces across device sizes.",
    ],
  },
] as const;

export const generativeAiExperience = {
  duration: "1 year of professional experience",
  technologies: [
    "Python",
    "FastAPI",
    "LLMs",
    "RAG",
    "LangChain",
    "LangGraph",
    "Agentic AI",
    "Vector databases",
    "AWS EC2",
    "AWS S3",
  ],
  highlights: [
    "Developed context-aware AI chatbot solutions with Python, FastAPI, and LLMs.",
    "Designed document-ingestion, retrieval, and question-answering pipelines using RAG.",
    "Built LLM workflows and Agentic AI applications with LangChain and LangGraph.",
    "Used embeddings, vector databases, semantic search, and prompt engineering to improve retrieval relevance.",
  ],
} as const;

export const education = {
  qualification: "B.Tech – Chemical Engineering",
  institution: "Erode Sengunthar Engineering College",
  dates: "2018 – 2022",
  result: "CGPA 8/10",
} as const;