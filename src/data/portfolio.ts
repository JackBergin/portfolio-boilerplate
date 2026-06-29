import {
  About,
  AboutStat,
  Accent,
  Contact,
  NotFound,
  Project,
  Role,
  SkillGroup,
} from '../types';

const ACCENTS: Accent[] = ['a1', 'a2', 'a3', 'a4'];

export const cycleAccent = (i: number): Accent => ACCENTS[i % ACCENTS.length];

export const about: About = {
  name: 'Jack Bergin',
  title: 'Full Stack Software Engineer',
  tagline: 'Full-stack engineer · IoT & data platforms · robotics foundation',
  location: 'Cambridge, MA',
  blurb:
    'Full Stack Software Engineer with experience building customer-facing applications, internal analytics dashboards, data infrastructure, and IoT systems. Strong fit for hands-on startup environments requiring Python, React/NextJS, SQL, direct customer exposure, and ownership across product, backend, deployment, and support.',
};

export const contact: Contact = {
  email: 'jack.christopher.bergin@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jackcbergin/',
  github: 'https://github.com/jackbergin',
};

export const aboutStats: AboutStat[] = [
  {
    label: 'Experience',
    value: '4+ years',
    detail: 'Professional software across Symbotic and Aquatic Labs',
  },
  {
    label: 'Education',
    value: 'B.S. Robotics Engineering',
    detail: 'Worcester Polytechnic Institute · GPA 3.75',
  },
  {
    label: 'Scale target',
    value: '500 sensors',
    detail: 'TimescaleDB architecture for production telemetry scaling',
  },
  {
    label: 'Performance',
    value: '20s → 2s',
    detail: 'Redis caching for high-frequency internal dashboards',
  },
];

export const experience: Role[] = [
  {
    title: 'Full Stack Software Engineer, IoT Systems',
    company: 'Aquatic Labs',
    period: 'Jan 2026 – Present',
    location: 'Cambridge, MA',
    accent: cycleAccent(0),
    points: [
      'Own product features across customer applications, internal dashboards, backend APIs, database schemas, CI/CD, and IoT infrastructure for sensor deployments.',
      'Built a customer-facing sensor platform in React, JavaScript, Python, and Supabase for issue tracking, historical data, real-time data, REST API access, and webhook delivery.',
      'Implemented Redis caching for internal dashboards receiving 10Hz sensor data, reducing 15-minute multi-session view load times from roughly 20 seconds to roughly 2 seconds.',
      'Rebuilt TimescaleDB hypertabled Postgres architecture for sensor readings, aggregate computations, and calibration metrics, targeting scale from roughly 20 sensors to 500 sensors with 2 months of hot storage.',
      'Collaborate directly with internal users, engineering teams, and manufacturing workflows to scope tooling, improve visibility, and reduce manual operational work.',
    ],
  },
  {
    title: 'Software Engineer',
    company: 'Symbotic',
    period: 'Jun 2023 – 2026',
    accent: cycleAccent(1),
    points: [
      'Developed full stack applications supporting robotics testing, resource tracking, predictive analytics, and internal engineering workflows.',
      'Built REST APIs, dashboards, and data pipelines using Python, React/NextJS, Express, Node.js, MongoDB, Postgres, Snowflake, Docker, and Kubernetes.',
      'Created predictive robot-health tools that transformed Snowflake and sensor data into anomaly findings surfaced through NextJS dashboards.',
      'Deployed internal applications using Docker, ProGet, Kubernetes, and CentOS VMs while presenting projects across teams for adoption and knowledge transfer.',
    ],
  },
  {
    title: 'Robotics Engineer',
    company: 'Symbotic',
    period: 'Oct 2022 – Jun 2023',
    accent: cycleAccent(2),
    points: [
      'Developed test frameworks for robot vision, teleoperation, maintenance systems, drive components, and hardware fault-injection workflows.',
      'Reviewed merge requests, maintained testing standards, designed fixtures, and worked across Scrum and Kanban teams supporting robotic system validation.',
    ],
  },
  {
    title: 'Experience Engineer',
    company: 'PTC',
    period: 'May 2020 – Aug 2022',
    accent: cycleAccent(3),
    points: [
      'Completed four internships and one co-op while building AR, IoT, CAD, robotics, and customer demonstration systems for PTC’s Corporate Experience Center.',
      'Presented technical demos to sales teams and prospective customers, including manufacturing and industrial technology audiences.',
    ],
  },
];

export const skills: SkillGroup[] = [
  {
    title: 'Languages',
    accent: cycleAccent(0),
    items: ['Python', 'JavaScript', 'TypeScript', 'C++', 'SQL', 'Bash', 'PowerShell'],
  },
  {
    title: 'Frontend',
    accent: cycleAccent(1),
    items: ['React', 'NextJS', 'Create React App', 'Gatsby', 'HTML', 'CSS'],
  },
  {
    title: 'Backend / Data',
    accent: cycleAccent(2),
    items: [
      'FastAPI',
      'Express',
      'Node.js',
      'Supabase',
      'Postgres',
      'TimescaleDB',
      'Redis',
      'Snowflake',
      'MongoDB',
    ],
  },
  {
    title: 'DevOps / Infra',
    accent: cycleAccent(3),
    items: [
      'GitHub Actions',
      'Self-hosted runners',
      'Docker',
      'Kubernetes',
      'NGINX',
      'AWS',
      'Tailscale',
      'Linux servers',
    ],
  },
  {
    title: 'AI Tools',
    accent: cycleAccent(0),
    items: ['Cursor', 'Claude Code', 'ChatGPT', 'GitHub Copilot', 'OpenAI Codex', 'MCP', 'Agent workflows'],
  },
  {
    title: 'Customer / Product',
    accent: cycleAccent(1),
    items: [
      'Dashboards',
      'Analytics tooling',
      'REST APIs',
      'Webhooks',
      'Technical demos',
      'Customer support',
      'Manufacturing workflows',
    ],
  },
];

export const professionalProjects: Project[] = [
  {
    title: 'Customer-Facing Sensor Data Platform & API',
    company: 'Aquatic Labs',
    period: '2026',
    summary:
      'Rebuilt an early GitHub Pages dashboard into a full stack customer platform for sensor assignment, issue tracking, historical data, real-time data, REST API access, and webhooks.',
    bullets: [
      'Improved customer visibility into sensor performance while reducing manual reporting.',
      'Enabled external users to consume production data directly via REST API and webhook delivery.',
      'Stack: React, JavaScript, Python, Supabase.',
    ],
    tags: ['Featured', 'Full Stack', 'IoT', 'Supabase'],
    accent: cycleAccent(0),
    featured: true,
  },
  {
    title: 'Real-Time Sensor Dashboard + Redis Caching',
    company: 'Aquatic Labs',
    period: '2026',
    summary:
      'Implemented Redis API response caching and broadcast fanout for high-frequency sensor telemetry across multiple internal sessions.',
    bullets: [
      'Reduced dashboard load times from roughly 20 seconds to roughly 2 seconds.',
      'Lowered direct database pressure for 10Hz sensor data across multi-session views.',
    ],
    tags: ['Featured', 'Performance', 'IoT'],
    accent: cycleAccent(1),
    featured: true,
  },
  {
    title: 'TimescaleDB Hypertable Architecture',
    company: 'Aquatic Labs',
    period: '2026',
    summary:
      'Redesigned schemas, indexing, table abstraction, and compression for sensor readings, aggregate computations, and calibration metrics.',
    bullets: [
      'Improved storage and query performance to support planned production scaling across hundreds of deployed sensors.',
      'Targeted scale from roughly 20 sensors to 500 sensors with 2 months of hot storage.',
    ],
    tags: ['Featured', 'Data', 'Postgres'],
    accent: cycleAccent(2),
    featured: true,
  },
  {
    title: 'Agentic Debugging VSCode Extension + MCP',
    company: 'Aquatic Labs',
    period: '2026',
    summary:
      'Built a TypeScript VSCode extension and MCP server that passed call stack, local variables, breakpoints, launch configuration, and file context into agent sessions.',
    bullets: [
      'Enabled Cursor and Copilot-style agents to run launch.json, set breakpoints, and debug poorly documented large codebases with live runtime context.',
    ],
    tags: ['Featured', 'TypeScript', 'AI Tools'],
    accent: cycleAccent(3),
    featured: true,
  },
  {
    title: 'Embedded C++ Alkalinity Algorithm',
    company: 'Aquatic Labs',
    period: '2026',
    summary:
      'Converted a cloud-hosted Python alkalinity algorithm into an embedded C++ implementation for secure on-device execution.',
    bullets: [
      'Optimized memory usage by replacing dynamic vectors and mappings with statically typed arrays.',
      'Validated parity against Python outputs.',
    ],
    tags: ['Embedded', 'C++', 'IoT'],
    accent: cycleAccent(0),
  },
  {
    title: 'Robot Resource Tracker & Predictive Bot Health',
    company: 'Symbotic',
    period: '2023 – 2026',
    summary:
      'Built internal factory and robotics dashboards for resource tracking, reservation, anomaly detection, and hardware degradation visibility.',
    bullets: [
      'Served analytics through REST APIs and customer-style dashboards used by engineering teams.',
      'Transformed Snowflake and sensor data into anomaly findings surfaced through NextJS dashboards.',
    ],
    tags: ['Dashboards', 'Analytics'],
    accent: cycleAccent(1),
  },
  {
    title: 'Bot Tracking Application',
    company: 'Symbotic',
    period: 'Feb 2024',
    summary:
      'Standardized the bot resource tracking process across Symbotic’s testing facility with a centralized MERN application on Kubernetes.',
    bullets: [
      'Replaced inconsistent spreadsheets across teams with a system for reserving, monitoring, and managing bots.',
      'Designed front and back end architecture, DevOps pipeline, and deployment protocol.',
      'Stack: MongoDB, Express, React, Node.js, Kubernetes, Docker.',
    ],
    tags: ['Full Stack', 'Kubernetes'],
    accent: cycleAccent(2),
  },
  {
    title: 'Automated Test Framework',
    company: 'Symbotic',
    period: 'Sep 2023 – Dec 2024',
    summary:
      'Developed an automation system for running regression tests across Symbotic’s robot fleet using routing and state data.',
    bullets: [
      'Integrated with TestRail and Jira to auto-validate results and flag system failures.',
      'Used pytest and custom log parsing tools to improve reliability of multi-software testing.',
      'Stack: Python, pytest, RabbitMQ, Jira, TestRail.',
    ],
    tags: ['Testing', 'Python', 'Automation'],
    accent: cycleAccent(3),
  },
  {
    title: 'Test Data Infrastructure (IBA + InfluxDB)',
    company: 'Symbotic',
    period: 'May 2025',
    summary:
      'Integrated IBA with an InfluxDB backend to collect and persist IoT and PLC test data with Grafana and Next.js visualizations.',
    bullets: [
      'Democratized access to test data, improving reliability tracking and transparency for hardware validation.',
    ],
    tags: ['Data', 'Grafana', 'IoT'],
    accent: cycleAccent(0),
  },
  {
    title: 'System Performance Dashboarding',
    company: 'Symbotic',
    period: 'Dec 2023 – Feb 2024',
    summary:
      'Delivered Kibana and Tableau dashboards to monitor historical system performance trends across Snowflake and Elastic pipelines.',
    bullets: [
      'Created visualizations that isolate performance variables such as inventory state and software updates.',
      'Empowered teams to compare versions under similar conditions for apples-to-apples performance testing.',
      'Stack: Snowflake, ElasticSearch, Kibana, Tableau, ELK Stack.',
    ],
    tags: ['Analytics', 'Data'],
    accent: cycleAccent(1),
  },
];

export const personalProjects: Project[] = [
  {
    title: 'Minerva — Financial Analytics Platform',
    company: 'Personal',
    period: 'Oct 2024',
    summary:
      'Built a full-stack financial analytics platform to ingest market data, build valuation models, and monitor macroeconomic trends.',
    bullets: [
      'Engineered systems to compute models based on cash flow, balance sheets, WACC, and more.',
      'Ingests macroeconomic signals using GCP APIs and social sentiment through LLM-embedded pipelines.',
      'Stack: Next.js, TypeScript, Python, FastAPI, Supabase, Docker, GCP.',
    ],
    tags: ['Full Stack', 'Next.js', 'AI'],
    accent: cycleAccent(0),
  },
  {
    title: 'Lung Ultrasound AR Guidance System',
    company: 'WPI — Major Qualifying Project',
    period: 'Jan 2022 – Oct 2022',
    summary:
      'Designed an AR-assisted training tool for lung ultrasound using 3D projection mapping and DensePose.',
    bullets: [
      'Integrated DensePose via Detectron2 to localize the patient’s chest in 3D from RGB frames.',
      'Combined RealSense depth data and calibrated projection transforms to overlay medical instructions.',
      'Enabled a hands-free and headset-free experience for operators to conduct ultrasound scans.',
      'Stack: Python, Detectron2, DensePose, OpenCV, RealSense SDK.',
    ],
    tags: ['Robotics', 'AR', 'Computer Vision'],
    accent: cycleAccent(1),
  },
  {
    title: 'Smart Thermostat BLE Mesh Network',
    company: 'Personal',
    period: 'Nov 2018 – Sep 2020',
    summary:
      'Built a distributed smart thermostat system to automate temperature control across multiple baseboard heaters.',
    bullets: [
      'Designed and deployed a Bluetooth Low Energy mesh network of Arduino Nanos and temperature sensors.',
      'Mechanically interfaced servo motors with physical heater dials to enable remote, app-based control.',
      'Stack: Arduino Nano, BLE, C++, Servo Motors, LM35 Temp Sensors.',
    ],
    tags: ['IoT', 'Embedded', 'C++'],
    accent: cycleAccent(2),
  },
  {
    title: 'Low-Cost Marina Cleaner',
    company: 'WPI — Sustainability Engineering',
    period: 'Oct 2018 – May 2019',
    summary:
      'Built a floating filtration device to remove plastics and oil from marina waters as an affordable Seabin alternative.',
    bullets: [
      'Designed using recycled materials and custom pumps.',
      'Collaborated with Seaside Sustainability to extend research and real-world deployment.',
    ],
    tags: ['Environmental', 'Prototyping'],
    accent: cycleAccent(3),
  },
  {
    title: 'Autonomous Mapping Robot',
    company: 'WPI — Unified Robotics IV',
    period: 'Oct 2021 – Dec 2021',
    summary:
      'Built an autonomous robot that performed frontier detection and navigated to unexplored regions using LiDAR.',
    bullets: [
      'Implemented OpenCV to identify frontiers and post-process vision data with dilation/erosion filters.',
      'Developed path planning using A* search and path optimization algorithms for efficient exploration.',
      'Stack: OpenCV, Python, LiDAR, A* Algorithm, SLAM.',
    ],
    tags: ['Robotics', 'SLAM', 'OpenCV'],
    accent: cycleAccent(0),
  },
];

export const notFound: NotFound = {
  kicker: 'Error 404',
  headline: 'Coordinates not found on this draft.',
  subtext:
    'The URL you requested does not appear on this sheet — it may have been filed under a different drawing number, or never drafted at all.',
  ctaLabel: 'Return to index',
};

export const collectTags = (projects: Project[]): string[] => {
  const set = new Set<string>();
  projects.forEach((p) => p.tags.forEach((t) => set.add(t)));
  const tags = Array.from(set).sort();
  return tags.sort((a, b) =>
    a === 'Featured' ? -1 : b === 'Featured' ? 1 : a.localeCompare(b)
  );
};
