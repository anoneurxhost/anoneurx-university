import type { DrawingName } from "@/components/ChalkDrawing";

export interface Course {
  id: string;
  title: string;
  category: string;
  duration: string;
  level: string;
  drawing: DrawingName;
  /** One line for search results and share images. */
  summary?: string;
  instructor?: string;
  /** Listed, but has no page yet. */
  soon?: boolean;
}

export const courses: Course[] = [
  { id: 'blood-language', title: 'Blood Programming Language', category: 'Programming', duration: 'Self-paced', level: 'Beginner', drawing: 'drop', summary: "Syntax, tested code, exercises and a full project. Free, for beginners." },
  { id: 'neural-networks', title: 'Advanced Neural Networks', category: 'AI', duration: '12 Weeks', instructor: 'Dr. Sarah Chen', level: 'Advanced', drawing: 'network', summary: "Design, train and deploy convolutional, recurrent and transformer networks." },
  { id: 'robotics-kinematics', title: 'Robotics Kinematics', category: 'Robotics', duration: '10 Weeks', instructor: 'Prof. James Mitchell', level: 'Intermediate', drawing: 'arm', summary: "Forward and inverse kinematics, trajectory planning and motion control." },
  { id: 'kernel-development', title: 'Secure Kernel Development', category: 'OS', duration: '15 Weeks', instructor: 'Dr. Anton Volkov', level: 'Advanced', drawing: 'rings', summary: "Build a secure operating system kernel, from memory management to hardening." },
  { id: 'blockchain-infra', title: 'Blockchain Infrastructure', category: 'Blockchain', duration: '8 Weeks', instructor: 'Prof. Liam Torres', level: 'Intermediate', drawing: 'blocks', summary: "Blockchain internals, consensus, smart contracts and decentralised apps." },
  { id: 'aerospace-101', title: 'Aerospace Engineering 101', category: 'Space Tech', duration: '12 Weeks', instructor: 'Dr. Amara Okafor', level: 'Beginner', drawing: 'wing', summary: "Aerodynamics, propulsion, orbital mechanics and spacecraft design." },
  { id: 'quantum-fundamentals', title: 'Quantum Computing Fundamentals', category: 'Physics', duration: '14 Weeks', instructor: 'Prof. Elena Ricci', level: 'Advanced', drawing: 'qubit', summary: "Qubits, quantum gates, entanglement and quantum algorithms." },
  { id: 'cybersecurity-ops', title: 'Cybersecurity Operations', category: 'Cybersecurity', duration: '10 Weeks', instructor: 'Dr. Maya Patel', level: 'Intermediate', drawing: 'lock', summary: "Penetration testing, threat analysis, incident response and secure design." },
  { id: 'data-science-ml', title: 'Data Science & Machine Learning', category: 'Data Science', duration: '16 Weeks', instructor: 'Prof. David Kim', level: 'Intermediate', drawing: 'fit', summary: "Statistics, machine learning and data visualisation with Python." },
  { id: 'cloud-architecture', title: 'Cloud Architecture & DevOps', category: 'Cloud', duration: '10 Weeks', instructor: 'Dr. Rachel Foster', level: 'Intermediate', drawing: 'servers', summary: "Scalable cloud systems with AWS, Docker, Kubernetes and CI/CD." },
  { id: 'computer-vision', title: 'Computer Vision & Image Processing', category: 'AI', duration: '11 Weeks', instructor: 'Dr. Sarah Chen', level: 'Advanced', drawing: 'pixels', summary: "Classify images, detect objects and segment scenes with PyTorch and OpenCV." },
  { id: 'embedded-systems', title: 'Embedded Systems & IoT', category: 'Robotics', duration: '12 Weeks', instructor: 'Prof. James Mitchell', level: 'Intermediate', drawing: 'chip', summary: "Program ARM microcontrollers, sensors, real-time systems and wireless devices." },
  { id: 'nlp-transformers', title: 'NLP & Transformer Models', category: 'AI', duration: '10 Weeks', instructor: 'Dr. Aisha Rahman', level: 'Advanced', drawing: 'attention', summary: "From tokenisation to large language models, with hands-on fine-tuning." },
  { id: 'smart-contracts', soon: true, title: 'Advanced Smart Contracts', category: 'Blockchain', duration: '10 Weeks', instructor: 'Prof. Liam Torres', level: 'Advanced', drawing: 'consensus' },
  { id: 'satellite-systems', soon: true, title: 'Satellite Systems Engineering', category: 'Space Tech', duration: '14 Weeks', instructor: 'Dr. Amara Okafor', level: 'Advanced', drawing: 'dish' },
  { id: 'crypto-primitives', soon: true, title: 'Cryptographic Primitives', category: 'Cybersecurity', duration: '8 Weeks', instructor: 'Dr. Maya Patel', level: 'Advanced', drawing: 'curve' },
  { id: 'generative-ai', soon: true, title: 'Generative AI Applications', category: 'AI', duration: '12 Weeks', instructor: 'Dr. Sarah Chen', level: 'Intermediate', drawing: 'denoise' },
];

export const categories = [...new Set(courses.map((course) => course.category))];

/** The share image of a course page. Run `npm run og` after changing a title, summary or drawing. */
export const shareImage = (id: string) => `/og-images/courses/${id}.jpg`;
