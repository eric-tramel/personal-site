import { workUrl } from '../components/archive/catalog';

const work = (label: string, id: string) => ({ label, href: workUrl(id) });

export const introduction = "I've spent nearly two decades working at the frontier of technology and applied science. I'm a builder and an explorer at heart, driven mostly by curiosity and the occasional question I can't quite leave alone. What fascinates me most is taking a wildly experimental idea and figuring out how to put it into practice.";

// Keep the most recent role first. The blog byline and site summary use it too.
export const positions = [
  {
    company: 'Arcee AI',
    logo: 'arcee.svg',
    title: 'Member of Technical Staff (SFT Lead)',
    years: '2026–Present',
    location: 'Remote',
    description: [
      'For Arcee’s next generation of large-scale, open-weight mixture-of-experts models, I generate and curate SFT data, engineer the data plane, and design training recipes and data mixtures. I build evaluation frameworks, optimize training performance, design chat templates, and lead SFT hero runs. I also train specialist models, including User and Decision Models.',
    ],
  },
  {
    company: 'NVIDIA',
    logo: 'nvidia.png',
    title: 'Principal Research Scientist',
    years: '2025–2026',
    location: 'Remote',
    description: [
      'I was part of the core team that open-sourced ', work('NeMo Data Designer', 'nemo-data-designer'),
      '. I built and maintained its synthetic data infrastructure across thousands of GPUs. Dozens of NVIDIA teams used it for language model training, speech recognition, vision-language models, translation, and Nemotron Personas. External partners used it to build the ViDoRe 3 benchmark. I contributed to all models in the ',
      work('Nemotron 3', 'nemotron-3-overview'),
      ' generation. I built and ablated pretraining and midtraining datasets, developed and maintained our checkpoint merging framework and service, and organized synthetic data workshops across teams.',
    ],
  },
  {
    company: 'Gretel.ai',
    logo: 'gretel.png',
    title: 'Staff Research Scientist',
    years: '2024–2025',
    location: 'Remote',
    description: [
      'I was one of the main developers of Data Designer. I implemented secure server-side template rendering, structured data handling, and tools to turn text into synthetic data generators. My research with Data Designer ranged from ',
      work('hallucination detection', 'generating-zero-shot-hard-case-hallucinations-databricks'),
      ' to reinforcement learning for emotional intelligence. Data Designer was one of the core products behind NVIDIA’s acquisition of Gretel.',
    ],
  },
  {
    company: 'Unlearn.ai',
    logo: 'unlearn.png',
    title: 'ML Technical Lead & Manager',
    years: '2022–2024',
    location: 'Cambridge, MA & Remote',
    description: [
      'I led research and engineering teams on Unlearn’s ', work('Digital Twin Generator', 'digital-twin-generators-for-disease-modeling-08'),
      ' platform. I shipped generative models for five new therapeutic areas, developed metrics for synthetic data quality, and combined Neural Boltzmann Machines with language models for zero-shot modeling of disease progression.',
    ],
  },
  {
    company: 'Amazon Alexa',
    logo: 'alexa.svg',
    title: 'Senior Applied Scientist',
    years: '2021–2022',
    location: 'Cambridge, MA',
    description: [
      'On the Alexa Invocation team, I worked on ', work('keyword spotting', 'semi-supervised-federated-learning-for-keyword-spo-09'),
      ' and built an on-device federated learning system for privacy-preserving personalization. I maintained production ML systems and shipped models to millions of Alexa devices.',
    ],
  },
  {
    company: 'Owkin',
    logo: 'owkin.png',
    title: 'R&D Team Leader',
    years: '2017–2021',
    location: 'Paris, France',
    description: [
      'I joined Owkin as one of its first ten employees. I built and led a team of scientists and engineers working on ',
      work('federated learning for medical data', 'siloed-federated-learning-for-multi-centric-histop-02'),
      '. I developed algorithms and software alongside the team and mentored four Ph.D. and master’s interns.',
    ],
  },
  {
    company: 'Inria Paris',
    logo: 'inria.svg',
    title: 'Research Engineer, Team DYOGENE',
    years: '2016–2017',
    location: 'Paris, France',
    description: [
      'I worked with Prof. Marc Lelarge on machine learning methods for mobility prediction.',
    ],
  },
  {
    company: 'École Normale Supérieure',
    logo: 'ens.png',
    title: 'Postdoctoral Researcher',
    years: '2013–2016',
    location: 'Paris, France',
    description: [
      'In Prof. Florent Krzakala’s SPHINX group at the Laboratoire de Physique Statistique, I applied statistical physics to compressed sensing and machine learning. I presented our work on ',
      work('approximate message passing', 'mtk2015'),
      ' at ICML and co-edited ', work('Statistical Physics, Optimization, Inference, and Message-Passing Algorithms', 'krz2016'), '.',
    ],
  },
  {
    company: 'Mississippi State University',
    logo: 'msu.svg',
    title: 'Instructor',
    years: '2012–2013',
    location: 'Starkville, MS',
    description: [
      'I taught Signals & Systems and Microprocessors I Lab for two semesters in the Department of Electrical and Computer Engineering.',
    ],
  },
  {
    company: 'Canon USA',
    logo: 'canon.svg',
    title: 'Research Intern',
    years: '2011',
    location: 'San Jose, CA',
    description: [
      'I worked with Dr. Axel Becker-Lakus on optimization and compressive sampling of light fields. I co-invented a ',
      work('patented light-field acquisition system', 'mtt2015'), ' that reconstructs a light field from a series of coded exposures.',
    ],
  },
];

export const currentRole = positions[0];

export const academicBio = [
  'I earned my B.S. (2007) and Ph.D. (2012) in computer engineering at Mississippi State University, both with distinction. For my ',
  work('dissertation', 'tra2012'),
  ', I worked with Prof. James E. Fowler on recovering video from compressed measurements and classifying hyperspectral imagery. My research also covered multiview video and light-field imaging. I was a visiting researcher at ESPCI Paris.',
];
