import { supabase, uploadImageFile, uploadResumeFile } from '../config/supabase.js';

const STORAGE_KEY = 'portfolio_profile_settings';

export const DEFAULT_PROFILE = {
  profilePhoto: '/profile.jpg',
  resumeUrl: '/jayanth-resume.pdf',
  heroSubtitle:
    'AI Engineer building production-ready AI Agents, RAG pipelines, LLM-powered applications, and end-to-end Generative AI systems.',
  aboutQuote:
    "Good AI systems feel invisible\u2014fast retrieval, reliable tool execution, and clear boundaries where models shouldn\u2019t guess.",
  aboutMetaQuote:
    'Focused on agentic workflows, hybrid RAG, and production LLM evaluations.',
  aboutBio1:
    "I'm Jayanth T R, an AI Engineer based in Bengaluru with 1.6+ years of hands-on experience building production AI applications from prototype to deployment.",
  aboutBio2:
    'My work focuses on AI Agents, Advanced RAG, and Prompt Engineering\u2014designing systems that dynamically select tools, combine dense semantic search with sparse keyword matching via Hybrid Search, and ground LLM responses using ChromaDB, Python, and FastAPI.',
  role: 'AI Engineer',
  location: 'Bengaluru, India',
  experience: '1.6+ Years',
  email: 'jayanthtr67@gmail.com',
  phone: '+91 93421 60653',
};

function readLocal() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...DEFAULT_PROFILE, ...JSON.parse(raw) } : { ...DEFAULT_PROFILE };
  } catch {
    return { ...DEFAULT_PROFILE };
  }
}

function writeLocal(profile) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore quota errors
  }
}

export const profileService = {
  async getProfile() {
    const local = readLocal();
    try {
      const { data, error } = await supabase
        .from('site_settings')
        .select('data')
        .eq('id', 'profile')
        .maybeSingle();

      if (!error && data?.data) {
        const merged = { ...DEFAULT_PROFILE, ...data.data };
        writeLocal(merged);
        return merged;
      }
    } catch {
      // Table may not exist yet; use localStorage fallback
    }
    return local;
  },

  async saveProfile(updates) {
    const current = readLocal();
    const next = { ...current, ...updates };
    writeLocal(next);

    try {
      await supabase
        .from('site_settings')
        .upsert({ id: 'profile', data: next, updated_at: new Date().toISOString() });
    } catch {
      // Saved locally even if Supabase table isn't provisioned
    }
    return next;
  },

  async uploadPhoto(file) {
    return uploadImageFile(file);
  },

  async uploadResume(file) {
    return uploadResumeFile(file);
  },
};

export default profileService;
