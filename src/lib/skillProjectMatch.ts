import { projects, type Project } from '../data/projects';

export const FILTER_PROJECTS_EVENT = 'portfolio:filter-projects';

const SKILL_ALIASES: Record<string, string[]> = {
  pytorch: ['pytorch', 'pact-hdmr-kd', 'bangla-qa-mt5', 'audio-classification', 'qwen-vlm-alignment'],
  'tensorflow & keras': ['tensorflow', 'keras', 'vit'],
  'hugging face transformers': ['transformers', 'hugging face', 'mt5', 'qwen', 'vit', 'audio'],
  'scikit-learn': ['scikit', 'mlops', 'flyrank', 'pact'],
  'opencv & yolo': ['yolo', 'opencv', 'computer vision', 'object detection'],
  'opencv & yolov5': ['yolo', 'opencv', 'computer vision', 'object detection'],
  'pandas & numpy': ['pandas', 'numpy', 'duckdb', 'flyrank', 'pact'],
  'jupyter notebooks': ['notebook', 'colab', 'ipynb'],
  langchain: ['langchain', 'langgraph', 'multi-agent'],
  'retrieval-augmented generation (rag)': ['langchain', 'research-agents', 'rag'],
  'graphrag pipelines': ['langchain', 'langgraph', 'multi-agent'],
  'fastapi inference services': ['fastapi', 'langgraph'],
  'gradio model demos': ['gradio', 'vit-pets', 'audio-classification'],
  python: ['python', 'pytorch', 'fastapi', 'mlops', 'yolo'],
  docker: ['docker', 'mlops'],
  'mlflow & dvc': ['mlflow', 'mlops'],
  'git & ci/cd': ['ci/cd', 'github', 'mlops'],
};

/** Find projects matching a skill name or free-text tag/query. */
export function matchProjectsByQuery(query: string): Project[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return projects;

  const aliases = SKILL_ALIASES[normalized] ?? [normalized];
  return projects.filter((project) => {
    const haystack = [
      project.slug,
      project.title,
      project.description,
      ...project.tags,
      ...(project.writeup ? [...project.writeup.setup, ...project.writeup.method] : []),
    ]
      .join(' ')
      .toLowerCase();

    return aliases.some((term) => haystack.includes(term));
  });
}

/** Dispatch a global filter request and scroll to the #projects section. */
export function jumpToFilteredProjects(query: string) {
  window.dispatchEvent(new CustomEvent(FILTER_PROJECTS_EVENT, { detail: { query } }));
  const el = document.querySelector('#projects');
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
