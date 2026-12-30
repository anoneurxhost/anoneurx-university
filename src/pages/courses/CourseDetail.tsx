import { Link, useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ChalkDrawing } from "@/components/ChalkDrawing";
import BreadcrumbTrail from "@/components/site/BreadcrumbTrail";
import Page, { Section, primaryButton, quietLink } from "@/components/site/Page";
import { courses } from "@/data/courses";

const coursesData: Record<string, {
  title: string; category: string; duration: string;
  instructor: string; level: string; description: string;
  prerequisites: string[];
  modules: { title: string; lessons: number; duration: string }[];
  outcomes: string[];
}> = {
  'neural-networks': {
    title: 'Advanced Neural Networks', category: 'AI', duration: '12 Weeks',
    instructor: 'Dr. Sarah Chen', level: 'Advanced',
    description: 'Dive deep into convolutional, recurrent, and transformer architectures. Learn to design, train, and deploy neural networks for real-world applications in computer vision, natural language processing, and generative AI.',
    prerequisites: ['Linear Algebra & Calculus', 'Python Programming', 'Machine Learning Fundamentals'],
    modules: [
      { title: 'Foundations of Deep Learning', lessons: 8, duration: '2 weeks' },
      { title: 'Convolutional Neural Networks', lessons: 10, duration: '2 weeks' },
      { title: 'Recurrent Networks & LSTMs', lessons: 8, duration: '2 weeks' },
      { title: 'Transformer Architecture', lessons: 12, duration: '2 weeks' },
      { title: 'Generative Models (GANs & VAEs)', lessons: 8, duration: '2 weeks' },
      { title: 'Deployment & Optimization', lessons: 6, duration: '2 weeks' },
    ],
    outcomes: ['Design custom neural network architectures', 'Train models on large-scale datasets', 'Deploy models to production environments', 'Understand attention mechanisms and transformers'],
  },
  'robotics-kinematics': {
    title: 'Robotics Kinematics', category: 'Robotics', duration: '10 Weeks',
    instructor: 'Prof. James Mitchell', level: 'Intermediate',
    description: 'Master forward and inverse kinematics, trajectory planning, and motion control for robotic manipulators and mobile robots.',
    prerequisites: ['Physics (Mechanics)', 'Linear Algebra', 'Basic Programming'],
    modules: [
      { title: 'Robot Geometry & Frames', lessons: 6, duration: '2 weeks' },
      { title: 'Forward Kinematics', lessons: 8, duration: '2 weeks' },
      { title: 'Inverse Kinematics', lessons: 8, duration: '2 weeks' },
      { title: 'Trajectory Planning', lessons: 6, duration: '2 weeks' },
      { title: 'Motion Control & Dynamics', lessons: 8, duration: '2 weeks' },
    ],
    outcomes: ['Solve kinematic equations for robotic arms', 'Implement trajectory planners', 'Understand Jacobian-based control', 'Design motion profiles for smooth operation'],
  },
  'kernel-development': {
    title: 'Secure Kernel Development', category: 'OS', duration: '15 Weeks',
    instructor: 'Dr. Anton Volkov', level: 'Advanced',
    description: 'Build secure operating system kernels from scratch. Learn memory management, process scheduling, file systems, and security hardening techniques.',
    prerequisites: ['C Programming', 'Computer Architecture', 'Operating Systems Basics'],
    modules: [
      { title: 'Boot Process & Initialization', lessons: 6, duration: '2 weeks' },
      { title: 'Memory Management', lessons: 10, duration: '3 weeks' },
      { title: 'Process Scheduling', lessons: 8, duration: '2 weeks' },
      { title: 'File Systems', lessons: 8, duration: '2 weeks' },
      { title: 'Inter-Process Communication', lessons: 6, duration: '2 weeks' },
      { title: 'Security & Hardening', lessons: 10, duration: '2 weeks' },
      { title: 'Device Drivers', lessons: 6, duration: '2 weeks' },
    ],
    outcomes: ['Write a minimal OS kernel in C', 'Implement virtual memory', 'Design secure IPC mechanisms', 'Harden kernels against common exploits'],
  },
  'blockchain-infra': {
    title: 'Blockchain Infrastructure', category: 'Blockchain', duration: '8 Weeks',
    instructor: 'Prof. Liam Torres', level: 'Intermediate',
    description: 'Understand blockchain internals, consensus mechanisms, smart contract development, and decentralized application architecture.',
    prerequisites: ['Data Structures', 'Cryptography Basics', 'JavaScript or Solidity'],
    modules: [
      { title: 'Blockchain Fundamentals', lessons: 6, duration: '1 week' },
      { title: 'Consensus Mechanisms', lessons: 8, duration: '2 weeks' },
      { title: 'Smart Contract Development', lessons: 10, duration: '2 weeks' },
      { title: 'DApp Architecture', lessons: 8, duration: '2 weeks' },
      { title: 'Security & Auditing', lessons: 6, duration: '1 week' },
    ],
    outcomes: ['Build and deploy smart contracts', 'Understand PoW, PoS, and BFT', 'Design decentralized applications', 'Audit contracts for vulnerabilities'],
  },
  'aerospace-101': {
    title: 'Aerospace Engineering 101', category: 'Space Tech', duration: '12 Weeks',
    instructor: 'Dr. Amara Okafor', level: 'Beginner',
    description: 'Introduction to aerospace engineering covering aerodynamics, propulsion, orbital mechanics, and spacecraft design fundamentals.',
    prerequisites: ['High School Physics', 'Basic Mathematics'],
    modules: [
      { title: 'Introduction to Flight', lessons: 6, duration: '2 weeks' },
      { title: 'Aerodynamics', lessons: 8, duration: '2 weeks' },
      { title: 'Propulsion Systems', lessons: 8, duration: '2 weeks' },
      { title: 'Orbital Mechanics', lessons: 8, duration: '2 weeks' },
      { title: 'Spacecraft Design', lessons: 6, duration: '2 weeks' },
      { title: 'Mission Planning', lessons: 6, duration: '2 weeks' },
    ],
    outcomes: ['Understand lift, drag, and thrust principles', 'Calculate orbital parameters', 'Design basic spacecraft subsystems', 'Plan a simple space mission'],
  },
  'quantum-fundamentals': {
    title: 'Quantum Computing Fundamentals', category: 'Physics', duration: '14 Weeks',
    instructor: 'Prof. Elena Ricci', level: 'Advanced',
    description: 'Explore quantum bits, quantum gates, entanglement, and quantum algorithms. Hands-on with simulators and real quantum hardware.',
    prerequisites: ['Linear Algebra', 'Complex Numbers', 'Basic Quantum Physics'],
    modules: [
      { title: 'Quantum Mechanics Review', lessons: 6, duration: '2 weeks' },
      { title: 'Qubits & Quantum States', lessons: 8, duration: '2 weeks' },
      { title: 'Quantum Gates & Circuits', lessons: 8, duration: '2 weeks' },
      { title: 'Entanglement & Teleportation', lessons: 6, duration: '2 weeks' },
      { title: 'Quantum Algorithms', lessons: 10, duration: '3 weeks' },
      { title: 'Quantum Error Correction', lessons: 6, duration: '1 week' },
      { title: 'Hands-on with Quantum Hardware', lessons: 6, duration: '2 weeks' },
    ],
    outcomes: ['Manipulate quantum states mathematically', "Implement Shor's and Grover's algorithms", 'Use quantum simulators', 'Understand quantum error correction codes'],
  },
  'cybersecurity-ops': {
    title: 'Cybersecurity Operations', category: 'Cybersecurity', duration: '10 Weeks',
    instructor: 'Dr. Maya Patel', level: 'Intermediate',
    description: 'Master penetration testing, threat analysis, incident response, and security architecture. Learn to defend systems against modern cyber threats using industry-standard tools and frameworks.',
    prerequisites: ['Networking Fundamentals (TCP/IP)', 'Linux Command Line', 'Basic Programming (Python preferred)'],
    modules: [
      { title: 'Security Fundamentals & Threat Landscape', lessons: 8, duration: '1.5 weeks' },
      { title: 'Network Security & Firewalls', lessons: 10, duration: '2 weeks' },
      { title: 'Penetration Testing & Ethical Hacking', lessons: 12, duration: '2.5 weeks' },
      { title: 'Cryptography in Practice', lessons: 6, duration: '1 week' },
      { title: 'Incident Response & Forensics', lessons: 8, duration: '1.5 weeks' },
      { title: 'Security Architecture & Zero Trust', lessons: 8, duration: '1.5 weeks' },
    ],
    outcomes: ['Conduct penetration tests on web applications', 'Analyze and respond to security incidents', 'Implement zero-trust architecture', 'Use tools like Burp Suite, Metasploit, and Wireshark'],
  },
  'data-science-ml': {
    title: 'Data Science & Machine Learning', category: 'Data Science', duration: '16 Weeks',
    instructor: 'Prof. David Kim', level: 'Intermediate',
    description: 'From data wrangling to model deployment. Master statistical analysis, machine learning algorithms, and data visualization using Python, Pandas, and Scikit-learn.',
    prerequisites: ['Statistics & Probability', 'Python Programming', 'Basic Linear Algebra'],
    modules: [
      { title: 'Data Wrangling with Pandas', lessons: 8, duration: '2 weeks' },
      { title: 'Exploratory Data Analysis & Visualization', lessons: 10, duration: '2 weeks' },
      { title: 'Statistical Inference & Hypothesis Testing', lessons: 8, duration: '2 weeks' },
      { title: 'Supervised Learning (Regression & Classification)', lessons: 12, duration: '3 weeks' },
      { title: 'Unsupervised Learning & Clustering', lessons: 8, duration: '2 weeks' },
      { title: 'Feature Engineering & Model Selection', lessons: 8, duration: '2 weeks' },
      { title: 'Model Deployment & MLOps', lessons: 8, duration: '2 weeks' },
      { title: 'Capstone Project', lessons: 4, duration: '1 week' },
    ],
    outcomes: ['Clean and transform raw datasets', 'Build predictive models with Scikit-learn', 'Create interactive dashboards and visualizations', 'Deploy ML models using Flask and Docker'],
  },
  'cloud-architecture': {
    title: 'Cloud Architecture & DevOps', category: 'Cloud', duration: '10 Weeks',
    instructor: 'Dr. Rachel Foster', level: 'Intermediate',
    description: 'Design scalable cloud infrastructure using AWS, Docker, and Kubernetes. Learn CI/CD pipelines, infrastructure-as-code, and monitoring for production systems.',
    prerequisites: ['Linux Administration', 'Networking Basics', 'Version Control (Git)'],
    modules: [
      { title: 'Cloud Computing Concepts', lessons: 6, duration: '1 week' },
      { title: 'AWS Core Services (EC2, S3, RDS, Lambda)', lessons: 10, duration: '2 weeks' },
      { title: 'Docker & Containerization', lessons: 8, duration: '2 weeks' },
      { title: 'Kubernetes Orchestration', lessons: 10, duration: '2 weeks' },
      { title: 'CI/CD Pipelines (GitHub Actions, Jenkins)', lessons: 6, duration: '1 week' },
      { title: 'Infrastructure as Code (Terraform)', lessons: 8, duration: '2 weeks' },
    ],
    outcomes: ['Architect highly available cloud systems', 'Containerize and orchestrate microservices', 'Automate deployments with CI/CD', 'Manage infrastructure with Terraform'],
  },
  'computer-vision': {
    title: 'Computer Vision & Image Processing', category: 'AI', duration: '11 Weeks',
    instructor: 'Dr. Sarah Chen', level: 'Advanced',
    description: 'Explore image classification, object detection, segmentation, and generative vision models. Build real-world CV applications using PyTorch and OpenCV.',
    prerequisites: ['Python Programming', 'Neural Networks Basics', 'Linear Algebra'],
    modules: [
      { title: 'Image Processing Fundamentals', lessons: 8, duration: '2 weeks' },
      { title: 'CNNs for Image Classification', lessons: 8, duration: '2 weeks' },
      { title: 'Object Detection (YOLO, SSD)', lessons: 10, duration: '2 weeks' },
      { title: 'Semantic & Instance Segmentation', lessons: 8, duration: '2 weeks' },
      { title: 'Video Analysis & Tracking', lessons: 6, duration: '1.5 weeks' },
      { title: 'Generative Vision (Diffusion Models)', lessons: 6, duration: '1.5 weeks' },
    ],
    outcomes: ['Build image classification pipelines', 'Implement real-time object detection', 'Train segmentation models for medical imaging', 'Generate images using diffusion models'],
  },
  'embedded-systems': {
    title: 'Embedded Systems & IoT', category: 'Robotics', duration: '12 Weeks',
    instructor: 'Prof. James Mitchell', level: 'Intermediate',
    description: 'Design and program embedded systems using ARM microcontrollers. Build IoT solutions with sensor networks, RTOS, and wireless communication protocols.',
    prerequisites: ['C Programming', 'Basic Electronics', 'Digital Logic'],
    modules: [
      { title: 'Microcontroller Architecture (ARM Cortex)', lessons: 8, duration: '2 weeks' },
      { title: 'Peripheral Interfaces (GPIO, UART, SPI, I2C)', lessons: 10, duration: '2 weeks' },
      { title: 'Real-Time Operating Systems (FreeRTOS)', lessons: 8, duration: '2 weeks' },
      { title: 'Sensor Integration & Signal Processing', lessons: 8, duration: '2 weeks' },
      { title: 'Wireless Protocols (BLE, LoRa, MQTT)', lessons: 8, duration: '2 weeks' },
      { title: 'IoT Platform & Cloud Integration', lessons: 6, duration: '2 weeks' },
    ],
    outcomes: ['Program ARM Cortex-M microcontrollers', 'Build real-time embedded applications', 'Design IoT sensor networks', 'Implement wireless communication protocols'],
  },
  'nlp-transformers': {
    title: 'NLP & Transformer Models', category: 'AI', duration: '10 Weeks',
    instructor: 'Dr. Aisha Rahman', level: 'Advanced',
    description: 'Master natural language processing from tokenization to large language models. Fine-tune transformers for text classification, summarization, translation, and question answering.',
    prerequisites: ['Python Programming', 'Deep Learning Basics', 'Linear Algebra'],
    modules: [
      { title: 'Text Preprocessing & Tokenization', lessons: 6, duration: '1.5 weeks' },
      { title: 'Word Embeddings (Word2Vec, GloVe)', lessons: 8, duration: '1.5 weeks' },
      { title: 'Sequence Models (RNN, LSTM, GRU)', lessons: 8, duration: '2 weeks' },
      { title: 'Attention & Transformer Architecture', lessons: 10, duration: '2 weeks' },
      { title: 'Fine-Tuning LLMs (BERT, GPT)', lessons: 8, duration: '1.5 weeks' },
      { title: 'RAG & Prompt Engineering', lessons: 6, duration: '1.5 weeks' },
    ],
    outcomes: ['Build text classification and NER pipelines', 'Fine-tune BERT and GPT models', 'Implement retrieval-augmented generation', 'Design production NLP systems'],
  },
};

const CourseDetail = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const course = courseId ? coursesData[courseId] : undefined;

  if (!course) {
    return (
      <Page className="grid items-center gap-10 pt-14 md:grid-cols-2">
        <div className="space-y-6">
          <h1 className="text-5xl tracking-tight">We don't have this course</h1>
          <p className="max-w-[48ch] text-xl leading-relaxed">Its outline may not be published yet, or the address may be wrong.</p>
          <Link to="/courses" className={primaryButton}>See all courses</Link>
        </div>
        <ChalkDrawing name="dish" className="w-full max-w-md" />
      </Page>
    );
  }

  const drawing = courses.find(({ id }) => id === courseId)?.drawing;
  const facts = [
    ["Subject", course.category],
    ["Level", course.level],
    ["Length", `${course.duration.toLowerCase()}, ${course.modules.reduce((sum, { lessons }) => sum + lessons, 0)} lessons`],
    ["Teacher", course.instructor],
  ];

  return (
    <Page className="space-y-16 pt-10">
      <header className="space-y-8">
        <BreadcrumbTrail items={[{ name: "Courses", to: "/courses" }, { name: course.title }]} />
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-16">
          <div className="space-y-7">
            <h1 className="text-balance text-4xl tracking-tight sm:text-6xl">{course.title}</h1>
            <p className="max-w-[60ch] text-xl leading-relaxed">{course.description}</p>
            <dl className="grid max-w-2xl grid-cols-2 gap-x-10 gap-y-5">
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-[#bcb9cb]">{label}</dt>
                  <dd className="text-lg font-medium text-white">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          {drawing && <ChalkDrawing name={drawing} className="mx-auto w-full max-w-md lg:max-w-none" />}
        </div>
      </header>

      <Section title="What you will learn">
        <ul className="list-disc space-y-3 pl-5 text-lg marker:text-primary">
          {course.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
        </ul>
      </Section>

      <Section title="Course outline">
        <ol className="divide-y divide-[#dddce6]/15">
          {course.modules.map(({ title, lessons, duration }, i) => (
            <li key={title} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 py-4 first:pt-0 sm:grid-cols-[2rem_minmax(0,1fr)_auto]">
              <span className="text-lg font-semibold tabular-nums text-primary">{i + 1}</span>
              <span className="text-lg font-medium text-white">{title}</span>
              <span className="col-start-2 text-[#bcb9cb] sm:col-start-3">{lessons} lessons, {duration}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Before you start">
        <p className="mb-4 text-lg">You should already know:</p>
        <ul className="list-disc space-y-3 pl-5 text-lg marker:text-primary">
          {course.prerequisites.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </Section>

      <Section title="Applying">
        <p className="max-w-[56ch] text-lg leading-relaxed">Applications are not open yet. We will publish the date of the first intake on our home page. Until then, you can take the free Blood programming course.</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-5">
          <Link to="/courses/blood-language" className={primaryButton}>Start the Blood course <ArrowRight className="h-4 w-4" /></Link>
          <Link to="/university/contact" className={quietLink}>Ask a question</Link>
        </div>
      </Section>
    </Page>
  );
};

export default CourseDetail;
