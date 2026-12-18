export type Track = 'research' | 'engineering';

/** A row in the results table. `null` means the run never recorded it. */
export interface ResultRow {
  label: string;
  value: string | null;
}

export interface Writeup {
  /** The research question the run was trying to answer. */
  question: string;
  status: 'artifacts-published' | 'metrics-pending';
  setup: string[];
  method: string[];
  results: ResultRow[];
  resultsNote?: string;
  failureAnalysis: string;
  limitations: string[];
  nextSteps: string[];
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  track: Track;
  /** When true, shown in the full /projects archive without crowding the homepage grid. */
  archiveOnly?: boolean;
  /** Public artifacts only. `null` means nothing is published yet. */
  github: string | null;
  demo: string | null;
  /** Label for the primary artifact link, e.g. 'Model card', 'Live app'. */
  demoLabel?: string;
  writeup?: Writeup;
}

export const projects: Project[] = [
  {
    slug: 'pact-hdmr-kd',
    title: 'PACT: Polynomial ANOVA Certified Transfer (XAI)',
    description:
      'Distills frozen black-box teachers (MLP/GBM) into analytically decomposable PCE–HDMR students with closed-form Sobol’ sensitivity indices and certified importance bounds.',
    image: '/projects/pact-hdmr-kd.jpg',
    tags: ['Explainable AI', 'Knowledge Distillation', 'PCE-HDMR', 'Python'],
    track: 'research',
    github: 'https://github.com/MDrakib-uddin/pact-hdmr-kd',
    demo: 'https://github.com/MDrakib-uddin/pact-hdmr-kd/blob/main/notebooks/PACT_single_file.ipynb',
    demoLabel: 'Colab notebook',
    writeup: {
      question:
        'Can a black-box neural or tree teacher be distilled into an ANOVA-decomposable student whose global Sobol’ explanations carry a quantitative fidelity certificate?',
      status: 'artifacts-published',
      setup: [
        'Datasets: bank-marketing, credit-default, gas-drift, and musk v2 (OpenML benchmarks with quantile transforms).',
        'Teachers: Frozen 50-epoch MLP and GBM models evaluated against GAS-PCE, Soft Decision Tree, and GA2M students.',
        'Comparison: Monte-Carlo (Jansen) reference Sobol’ indices alongside KernelSHAP and permutation importance.',
      ],
      method: [
        'Constructed an orthonormal Legendre polynomial chaos expansion (PCE) over a screened hyperbolic index set.',
        'Trained GAS-PCE via ANOVA-group-lasso FISTA against a ρ-mixture (ρ = 0.5) of real and marginal-product queries.',
        'Extracted closed-form Sobol’ sensitivity indices from student coefficients and verified Theorem 1 bounds numerically.',
      ],
      results: [
        { label: 'bank-marketing — Top-1 agreement (GAS-PCE)', value: '0.980 ± 0.002' },
        { label: 'bank-marketing — Certified bound η_μ / holds', value: '0.079 ± 0.013 (1.00)' },
        { label: 'credit-default — Top-1 agreement (GAS-PCE)', value: '0.972 ± 0.007' },
        { label: 'musk v2 — Certified bound η_μ / holds', value: '0.117 ± 0.013 (1.00)' },
        { label: 'gas-drift — Top-1 agreement (GAS-PCE)', value: '0.797 ± 0.014' },
      ],
      resultsNote:
        'Measurements are from the MLP-teacher operating point (ρ = 0.5) reported in results/tab_fidelity.tex and results/tab_certificate.tex.',
      failureAnalysis:
        'Distilling solely on correlated real observations leaves the product-measure fidelity η_μ uncertified. Mixing marginal-product queries closes this gap, though high-dimensional datasets like gas-drift increase the certified error floor.',
      limitations: [
        'Hyperbolic basis screening trades off higher-order interaction capacity as feature dimensionality grows.',
        'Reference teacher Sobol’ indices rely on Monte-Carlo estimation, introducing a measurable sampling floor.',
      ],
      nextSteps: [
        'Extend certified ANOVA distillation to vision and multimodal representation bottlenecks.',
        'Benchmark tighter adaptive basis pruning on high-dimensional tabular and embedding spaces.',
      ],
    },
  },
  {
    slug: 'qwen-vlm-alignment',
    title: 'Vision-Language Model Alignment & LoRA Fine-Tuning',
    description:
      'Fine-tuned Qwen2.5-VL-3B-Instruct with TRL MPO/RLAIF-V preference optimization and Qwen2-VL with LoRA for multilingual multimodal evaluation on PangeaBench.',
    image: '/projects/qwen-vlm-alignment.jpg',
    tags: ['VLMs', 'Qwen2.5-VL', 'RLAIF-V', 'LoRA'],
    track: 'research',
    github: 'https://huggingface.co/rakib730/Qwen2.5-VL-3B-Instruct-trl-mpo-rlaif-v',
    demo: 'https://huggingface.co/rakib730/pangeabench-qwen2vl-lora',
    demoLabel: 'PangeaBench LoRA',
    writeup: {
      question:
        'How effectively can compact 3B-scale Vision-Language Models be aligned and adapted with preference optimization and LoRA under constrained compute?',
      status: 'artifacts-published',
      setup: [
        'Base models: Qwen2.5-VL-3B-Instruct and Qwen2-VL.',
        'Adaptation methods: Mixed Preference Optimization (MPO) via TRL on RLAIF-V preferences, and LoRA adapters targeting PangeaBench.',
        'Artifacts: Public model weights and adapter checkpoints hosted on Hugging Face.',
      ],
      method: [
        'Applied TRL preference-optimization training (MPO / RLAIF-V) to improve multimodal response grounding on Qwen2.5-VL-3B-Instruct.',
        'Trained parameter-efficient LoRA adapters on Qwen2-VL for cross-lingual multimodal evaluation on PangeaBench.',
        'Published both checkpoints on Hugging Face for reproducible downstream evaluation.',
      ],
      results: [
        { label: 'Qwen2.5-VL-3B MPO checkpoint', value: 'Published on HF' },
        { label: 'PangeaBench Qwen2-VL LoRA adapter', value: 'Published on HF' },
        { label: 'Comparative hallucination / VQA delta', value: null },
      ],
      resultsNote:
        'Model checkpoints are live on Hugging Face; controlled multi-benchmark ablation tables are pending standardized evaluation logging.',
      failureAnalysis:
        'Small 3B VLMs remain sensitive to OCR density, spatial count queries, and low-resource language prompts unless visual-text alignment is explicitly regularized.',
      limitations: [
        'Standardized head-to-head evaluation scores against base checkpoints are not yet tabulated.',
        'LoRA rank and preference-beta sensitivity sweeps were limited by single-GPU budgets.',
      ],
      nextSteps: [
        'Run full PangeaBench and spatial-reasoning eval suites comparing base vs. MPO vs. LoRA checkpoints.',
        'Publish evaluation scripts alongside failure case visualizations.',
      ],
    },
  },
  {
    slug: 'flyrank-search-intelligence',
    title: 'Applied Search Intelligence & Content Opportunity Scoring',
    description:
      'End-to-end leakage-aware ML pipeline on anonymized search-performance data (~30k pages & ~79M warehouse rows), published as a deployed research paper.',
    image: '/projects/flyrank-search-intelligence.jpg',
    tags: ['Applied ML', 'Leakage Audit', 'DuckDB', 'Research Paper'],
    track: 'research',
    github: 'https://github.com/MDrakib-uddin/flyrank-ml-internship',
    demo: 'https://mdrakib-uddin.github.io/flyrank-ml-internship/',
    demoLabel: 'Read paper',
    writeup: {
      question:
        'How can content refresh opportunities be ranked reliably from search-performance logs without target leakage or false causal claims?',
      status: 'artifacts-published',
      setup: [
        'Data: Anonymized FlyRank search-performance slice (~30k pages) and DuckDB warehouse release (~79M rows across 44 columns).',
        'Pipeline: Modular Python scripts (prepare → baseline → train → evaluate → report) and reproducible Colab notebooks.',
      ],
      method: [
        'Built leakage-aware features from search visibility, clicks, traffic, engagement, content freshness, and trend slopes.',
        'Performed strict temporal/data validation, leakage audits, error analysis, and feature interpretation.',
        'Generated ranked content-review queues framed with explicit non-causal claims and deployed the paper via GitHub Pages.',
      ],
      results: [
        { label: 'Deployed research paper', value: 'Live (GitHub Pages)' },
        { label: 'End-to-end reproducible scripts', value: 'Published (01–05 + notebooks)' },
        { label: 'Leakage audit & data contract', value: 'Documented' },
      ],
      failureAnalysis:
        'Naive lag or post-period engagement signals leak future ranking shifts into training features. Enforcing strict cutoff contracts removes inflated offline gains.',
      limitations: [
        'Observational search telemetry supports prioritization rather than causal uplift guarantees.',
        'Full 79M-row DuckDB warehouse requires gated dataset access.',
      ],
      nextSteps: [
        'Evaluate offline rank stability across seasonal search shifts.',
      ],
    },
  },
  {
    slug: 'bangla-qa-mt5',
    title: 'Bangla Question-Answering Language Model (mT5)',
    description:
      'Fine-tuned google/mt5-small on a Bengali QA dataset with modular preprocessing, training, inference, and Hugging Face Hub publishing scripts.',
    image: '/projects/bangla-qa-mt5.jpg',
    tags: ['NLP', 'Bangla QA', 'mT5-small', 'PyTorch'],
    track: 'research',
    github: 'https://github.com/MDrakib-uddin/Bangla-Question-answer-Language-Model',
    demo: null,
    writeup: {
      question:
        'How well does a lightweight multilingual encoder-decoder (mt5-small) adapt to extractive and generative Bengali question answering?',
      status: 'artifacts-published',
      setup: [
        'Model: google/mt5-small sequence-to-sequence architecture.',
        'Pipeline: Modular Python codebase (config.py, data.py, train.py, predict.py, upload_to_hub.py) plus notebook workflow.',
      ],
      method: [
        'Tokenized and formatted Bengali context–question–answer pairs into seq2seq input/target sequences.',
        'Fine-tuned mt5-small with modular config management and reproducible inference scripts.',
      ],
      results: [
        { label: 'Exact Match (EM) on test split', value: null },
        { label: 'Token F1 on Bengali QA', value: null },
      ],
      resultsNote:
        'Training and inference scripts are published; formal EM/F1 benchmark tables against larger mT5/BanglaT5 baselines are pending.',
      failureAnalysis:
        'Lightweight multilingual seq2seq models often underperform on morphologically rich Bengali inflections and long-context multi-hop spans without domain pretraining.',
      limitations: [
        'Single model scale (mt5-small) without BanglaT5 comparison.',
        'Quantitative EM/F1 metrics not yet logged in the repository.',
      ],
      nextSteps: [
        'Benchmark against BanglaT5 and report EM/F1 across question types.',
      ],
    },
  },
  {
    slug: 'vit-pets',
    title: 'Fine-tuned Vision Transformer for Pet Classification',
    description:
      'Fine-tuned a Vision Transformer (ViT-base) on the 37-breed Oxford-IIIT Pets dataset and published the model card plus an interactive Gradio Space.',
    image: 'https://media.istockphoto.com/id/480412341/photo/portrait-pomeranian-dog.jpg?s=612x612&w=0&k=20&c=E0rSqNXQF_z6k44g0GiPtXrA9ZzdgBdh-jnYR3PokvI=',
    tags: ['Computer Vision', 'Vision Transformers', 'TensorFlow', 'Gradio'],
    track: 'research',
    github: 'https://huggingface.co/rakib730/vit-base-oxford-iiit-pets',
    demo: 'https://huggingface.co/spaces/rakib730/ImageClassification',
    demoLabel: 'Open demo',
    writeup: {
      question:
        'How far can a pretrained Vision Transformer be pushed on a small, fine-grained image dataset before frozen-probe baselines suffice?',
      status: 'artifacts-published',
      setup: [
        'Data: Oxford-IIIT Pets — 37 cat and dog breeds with the standard train/validation split.',
        'Model: ViT-base checkpoint initialised from pretrained weights.',
        'Environment: TensorFlow/Keras training loop, published to Hugging Face and wrapped in Gradio.',
      ],
      method: [
        'Replaced the classification head for 37 classes and fine-tuned the encoder end to end.',
        'Published the checkpoint as a model card and deployed a live Gradio space for interactive inspection.',
      ],
      results: [
        { label: 'Top-1 accuracy, fine-tuned', value: null },
        { label: 'Top-1 accuracy, frozen encoder', value: null },
        { label: 'Macro F1 across 37 breeds', value: null },
      ],
      resultsNote:
        'The checkpoint and Gradio demo are published; comparable multi-seed tables were not logged in the original notebook.',
      failureAnalysis:
        'Fine-grained breeds with similar head shapes are the expected failure mode without per-breed error breakdowns.',
      limitations: [
        'Single split, single seed — no variance estimate.',
        'No comparison against a frozen-encoder linear probe.',
      ],
      nextSteps: [
        'Log three seeds and add Grad-CAM / attention rollout XAI visualizations.',
      ],
    },
  },
  {
    slug: 'audio-classification',
    title: 'Fine-tuned Audio Classification Model (GTZAN)',
    description:
      'Adapted a pretrained audio encoder on GTZAN sound-event clips using PyTorch and Librosa, deployed as an interactive Gradio Space.',
    image: '/projects/audio-classification.jpg',
    tags: ['PyTorch', 'Librosa', 'Transformers', 'Audio'],
    track: 'research',
    github: 'https://github.com/MDrakib-uddin/Hugging-face-fintuned/blob/main/Fine_tuning_audio_model.ipynb',
    demo: 'https://huggingface.co/spaces/rakib730/PartyMusicAgent',
    demoLabel: 'Open demo',
    writeup: {
      question:
        'How much does a pretrained audio encoder improve accuracy on small sound-event datasets compared with training from scratch?',
      status: 'artifacts-published',
      setup: [
        'Data: GTZAN audio clips and custom sound-event samples.',
        'Model: Pretrained audio transformer fine-tuned in PyTorch with Hugging Face (rakib730/finetuned-gtzan).',
      ],
      method: [
        'Extracted audio features and fine-tuned the pretrained encoder on labelled clips.',
        'Deployed the resulting checkpoint to a Gradio Space for live audio inference.',
      ],
      results: [
        { label: 'Hugging Face model card', value: 'rakib730/finetuned-gtzan' },
        { label: 'Macro F1 vs. from-scratch control', value: null },
      ],
      resultsNote:
        'Notebook, checkpoint, and Space are live; controlled augmentation ablation rows remain unlogged.',
      failureAnalysis:
        'Domain shift between pretraining audio and custom clip recording conditions degrades per-class recall on minority classes.',
      limitations: [
        'No systematic spectrogram augmentation ablation logged.',
      ],
      nextSteps: [
        'Report per-class recall and augmentation sensitivity under identical splits.',
      ],
    },
  },
  {
    slug: 'yolo11-beach-waste',
    title: "Cox's Bazar Beach Plastic Waste Detection (YOLO11)",
    description:
      'Trained a 14-class YOLO11 object detector on COCO-annotated Cox’s Bazar coastal plastic-waste imagery with automated dataset conversion and CLI inference.',
    image: '/projects/yolo11-beach-waste.jpg',
    tags: ['YOLO11', 'Computer Vision', 'Object Detection', 'Python'],
    track: 'engineering',
    github: 'https://github.com/MDrakib-uddin/Cox_s-Bazar-Sea-Beach-Waste-Detection-using-YOLO11',
    demo: 'https://github.com/MDrakib-uddin/Cox_s-Bazar-Sea-Beach-Waste-Detection-using-YOLO11/blob/main/train_yolo.py',
    demoLabel: 'Training pipeline',
  },
  {
    slug: 'langgraph-travel-planner',
    title: 'Multi-Agent AI Travel Planner (LangGraph & MCP)',
    description:
      'Multi-agent travel planning platform ("চলো বহুদূর") built with FastAPI, LangGraph, MCP tools, PostgreSQL checkpointing, and Groq LLM for real-time flights, hotels, and weather.',
    image: '/projects/langgraph-travel-planner.jpg',
    tags: ['LangGraph', 'FastAPI', 'MCP Tools', 'PostgreSQL'],
    track: 'engineering',
    github: 'https://github.com/MDrakib-uddin/A-Multi-Agent-Travel-Planner-with-LangGraph',
    demo: null,
  },
  {
    slug: 'langchain-research-agents',
    title: 'Multi-Agent Research System (LangChain & Tavily)',
    description:
      'Coordinated four-agent pipeline (Search, Reader, Writer, and Critic agents) built with LangChain, Groq LLM, and Tavily Search API to synthesize structured research reports.',
    image: '/projects/langchain-research-agents.jpg',
    tags: ['LangChain', 'Multi-Agent', 'Groq LLM', 'Tavily API'],
    track: 'engineering',
    github: 'https://github.com/MDrakib-uddin/Multi-Agent-Research-System-using-Langchain',
    demo: null,
  },
  {
    slug: 'mlops-car-price',
    title: 'End-to-End MLOps Pipeline (MLflow, Docker & CI/CD)',
    description:
      'Production ML pipeline covering preprocessing, training, experiment tracking with MLflow, Docker containerization, and automated CI/CD deployment.',
    image: '/projects/mlops-car-price.jpg',
    tags: ['MLOps', 'Docker', 'MLflow', 'CI/CD', 'AWS'],
    track: 'engineering',
    github: 'https://github.com/MDrakib-uddin/MLOPS-project1',
    demo: 'https://github.com/MDrakib-uddin/MLOPS-Capstone',
    demoLabel: 'MLOps Capstone',
  },
  {
    slug: 'foodfox-delivery',
    title: 'FoodFox — Multi-Vendor Food Delivery Platform',
    description:
      'Full-stack multi-vendor food ordering and delivery ecosystem with a Next.js App Router + Prisma/PostgreSQL backend, Super Admin Portal, and three Flutter apps for Customers, Sellers, and Riders.',
    image: '/projects/foodfox-delivery.jpg',
    tags: ['Flutter', 'Next.js', 'PostgreSQL', 'Prisma'],
    track: 'engineering',
    archiveOnly: true,
    github: 'https://github.com/MDrakib-uddin/FoodFox-Multi-Vendor-Food-Delivery-Platform',
    demo: null,
  },
  {
    slug: 'quiz-app-flutter',
    title: 'Quiz App — Flutter & Next.js Full-Stack Platform',
    description:
      'Full-stack Bengali quiz platform featuring a Flutter student app with shuffled questions and instant answer review, backed by a Next.js + Prisma + PostgreSQL admin portal and JWT REST API.',
    image: '/projects/quiz-app-flutter.jpg',
    tags: ['Flutter', 'Next.js', 'Prisma', 'PostgreSQL'],
    track: 'engineering',
    archiveOnly: true,
    github: 'https://github.com/MDrakib-uddin/Quiz-App-using-Flutter',
    demo: null,
  },
  {
    slug: 'vacation-rental-booking',
    title: 'Vacation Rental — Hotel Booking System',
    description:
      'PHP and MySQL hotel and vacation rental booking platform with room availability search, OTP email verification via PHPMailer, payment confirmation flow, and an admin management dashboard.',
    image: '/projects/vacation-rental-booking.jpg',
    tags: ['PHP', 'MySQL', 'PDO', 'Bootstrap'],
    track: 'engineering',
    archiveOnly: true,
    github: 'https://github.com/MDrakib-uddin/Vacation-Rental-A-Hotel-Booking-System',
    demo: null,
  },
];

export const featuredProjects = projects.filter((project) => !project.archiveOnly);
export const researchProjects = projects.filter((project) => project.track === 'research');
export const engineeringProjects = projects.filter((project) => project.track === 'engineering');

export const findProject = (slug: string) =>
  projects.find((project) => project.slug === slug);
