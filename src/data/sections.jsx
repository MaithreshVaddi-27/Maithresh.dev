import { EMAIL_ADDRESS, GITHUB } from './content.js'

export const AUTOMATIONS = [
  {
    status: 'Live',
    live: true,
    title: 'AI Podcast Generator — PodEase Pro',
    href: 'https://podease-pro.lovable.app',
    body: 'Idea → finished audio file (one of the 10 n8n workflows below, paired with a live frontend). A Lovable app hits a webhook into n8n, routing the topic through Gemini for script generation and Murf AI for text-to-speech, returning audio in the response.',
    stack: ['n8n', 'Gemini API', 'Murf AI', 'Webhooks'],
  },
  {
    status: '10 workflows',
    title: 'n8n Workflow Suite',
    href: 'https://github.com/MaithreshVaddi-27/Ai-Workflow-Automations/tree/main/n8n',
    body: 'The n8n half of the suite: Internship Applier, LinkedIn Job Tracker, News Summarizer, a Telegram Shopping Assistant (Groq Whisper voice input + Redis per-chat memory), Weather Planner, a Learning Path agent that writes study blocks to Google Calendar, and Historical Content Publisher. Chosen over Make.com for branching, code nodes, and LLM agent control.',
    stack: ['n8n', 'Gemini', 'Groq', 'Redis', 'Webhooks'],
  },
  {
    status: '2 workflows',
    title: 'Make.com Automation Suite',
    href: 'https://github.com/MaithreshVaddi-27/Ai-Workflow-Automations/tree/main/make.com',
    body: 'A Google Sheets → Gemini pipeline fanning each article out to LinkedIn, Facebook, and Telegram via a Router module every 15 minutes — built as the Make.com counterpart to the n8n social flow for direct platform comparison — plus a Telegram-triggered AI resume evaluator.',
    stack: ['Make.com', 'Gemini', 'Sheets', 'Telegram'],
  },
  {
    status: 'RPA',
    title: 'Automated Email Reminder Bot',
    href: 'https://github.com/MaithreshVaddi-27/Ai-Workflow-Automations/tree/main/automation-anywhere/email-notification-system',
    body: 'Reads row-by-row from Excel, applies date-diff rules to identify due reminders, sends emails, and writes status back inside a Try-Catch loop so malformed rows never halt the batch. Includes a PDF writeup and demo recording in the repo.',
    stack: ['Automation Anywhere', 'Excel', 'Email'],
  },
]

export const GROUP_PROJECTS = [
  {
    title: 'CrimeSleuth',
    href: 'https://github.com/MaithreshVaddi-27/CrimeSleuth',
    tag: 'team of 4 · forensic case management',
    body: 'Investigators open a case, upload evidence, and get computer-vision analysis plus an LLM chat surface over the case record.',
    scope: <><b>My scope:</b> wired PyTorch (<code>openai/clip-vit-base-patch16</code>) scene-description matching and YOLO (<code>yolov8n.pt</code>) object detection on evidence images, passing analysis results into Gemini prompts to generate investigation reports. (Resume also notes a Colab 14-class <code>.pth</code> classifier; notebook and weights are not committed in this repo.)</>,
    stack: ['React', 'Flask', 'MongoDB', 'CLIP · YOLO', 'Gemini API'],
  },
  {
    title: 'SignatureSense',
    href: 'https://github.com/MaithreshVaddi-27/SignatureSense',
    tag: 'team of 4 · frontend contribution',
    secondary: true,
    body: 'React + Vite, Node.js/Express, MongoDB, and a Flask ML inference service for signature verification.',
    scope: (
      <>
        <b>My scope:</b> frontend UI work in React + Vite (components, API wiring, and interface
        fixes). ML model training and backend service ownership sat with teammates.
      </>
    ),
    stack: ['React · Vite', 'Axios', 'REST Integration'],
  },
]

export const CERTS = [
  {
    title: 'NxtWave — GenAI, LLM Apps, Automations & Full-Stack Foundations',
    body: 'Structured track covering Transformer & attention foundations, RAG (chunking, embeddings, hybrid search across Chroma, Pinecone & Weaviate), LangChain/LCEL/LangGraph agents, context engineering & memory, MCP (Cursor IDE, n8n & custom tool servers), CrewAI multi-agent workflows, local Ollama/LM Studio execution, LoRA/RLHF fundamentals, Gradio/Streamlit demos, Python, Advanced JS, DSA, Bootstrap, and MySQL/SQLite (schema design, joins, BCNF).',
    stack: ['RAG & Context Eng.', 'LangGraph · CrewAI · MCP', 'n8n Automations', 'LoRA / RLHF Basics', 'Python · Adv. JS · DSA', 'MySQL / SQLite'],
  },
  {
    title: 'Outskill — Generative AI Mastermind (Cohort C144)',
    body: 'Four-module applied program covering AI foundations, Custom GPTs & AI assistants, Claude Artifacts, Vibe Coding website prototypes, and AI image & video generation workflows.',
    stack: ['Custom GPTs', 'Claude Artifacts', 'Vibe Coding', 'AI Image & Video'],
  },
]

export const WORKSHOPS = [
  {
    title: 'AI 2.0 Mega Workshop (NxtWave) — Product & Prompting',
    body: 'RACEF and Chain-of-Thought prompting applied to HMW problem framing, TAM/SAM/SOM market sizing, competitive analysis, personas, branding, customer-driven MVP scoping, and storytelling — produced the PocketVerse pitch deck concept and Budget-Quest prototype deck.',
    stack: ['RACEF / CoT', 'MVP Scoping', 'TAM / SAM / SOM', 'PocketVerse Pitch Deck'],
  },
  {
    title: 'StudyComrade Workshop — Data Analytics',
    body: '23-cell Colab exploratory data analysis on an Amazon e-commerce dataset (amazon.csv): discount-string cleaning, missing-value handling, category aggregations, top-rated product queries, and discount-vs-rating visualizations.',
    stack: ['Python', 'NumPy · Pandas', 'Matplotlib', 'Colab EDA'],
  },
  {
    title: 'Figma UX Design Workshop (NxtWave) — Ola Case Study',
    body: 'Discover → Define → Design process across Uber, Ola, and Rapido: problem framing, user journey mapping, information architecture, personas (Rahul & Suhani), and low- to high-fidelity ride-booking wireframes.',
    stack: ['Figma', 'Competitor Audit', 'User Journeys', 'Lo/Hi-Fi Wireframes'],
  },
]

export const CONTACT_LINKS = [
  [`mailto:${EMAIL_ADDRESS}?subject=Full-time%20%2F%20Internship%20opportunity%20—%20via%20maithresh.pages.dev`, EMAIL_ADDRESS],
  ['https://www.linkedin.com/in/maithreshvaddi/', 'LinkedIn'],
  [GITHUB, 'GitHub'],
  ['https://leetcode.com/u/MaithreshV/', 'LeetCode'],
  ['https://www.hackerrank.com/profile/maithreshvaddi16', 'HackerRank'],
]

