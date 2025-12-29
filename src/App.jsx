import React from 'react';

export default function App() {
  return (
    <div className="scroll-smooth">
      {/* ---- NAVBAR ---- */}
      <nav className="fixed w-full bg-black bg-opacity-60 backdrop-blur-md text-white px-6 py-4 flex gap-6 z-50">
        <a href="#home" className="hover:text-cyan-300">Home</a>
        <a href="#projects" className="hover:text-cyan-300">Projects</a>
        <a href="#publications" className="hover:text-cyan-300">Publications</a>
        <a href="#skills" className="hover:text-cyan-300">Skills</a>
        <a href="#resume" className="hover:text-cyan-300">Resume</a>
        <a href="#contact" className="hover:text-cyan-300">Contact</a>

        {/* Social links */}
        <a 
          href="https://linkedin.com/in/shajjad-shaikh-058371396" 
          target="_blank" 
          className="ml-auto hover:text-cyan-300"
        >
          LinkedIn
        </a>
        <a 
          href="https://github.com/shajjadshaikh" 
          target="_blank" 
          className="hover:text-cyan-300"
        >
          GitHub
        </a>
      </nav>


      {/* ---- HERO ---- */}
      <section id="home" className="min-h-screen flex items-center justify-center">
        <h1 className="text-5xl font-bold text-cyan-400 text-center px-4">
          Hi, I'm Shajjad — Agentic AI Engineer<br/>
          I build multi-agent, RAG & autonomous AI systems.
        </h1>
      </section>


      {/* ---- PROJECTS ---- */}
      <section id="projects" className="min-h-screen p-10">
        <h2 className="text-4xl font-semibold mb-4">Projects</h2>
        <p>More coming soon: Agentic RAG engine, VLM workflow agents, prompt testing harness...</p>
      </section>


      {/* ---- PUBLICATIONS ---- */}
      <section id="publications" className="min-h-screen p-10 bg-gray-800">
        <h2 className="text-4xl font-semibold mb-4">Publications</h2>
        <ul className="list-disc ml-6 space-y-2">

          <li>
            <a 
              href="https://ieeexplore.ieee.org/document/10392621"
              target="_blank"
              className="text-cyan-400 hover:text-cyan-200"
            >
              Hybrid CNN-LSTM Intrusion Detection for IoT Networks — IEEE ICICV 2024
            </a>
          </li>

          <li>
            <a 
              href="https://ieeexplore.ieee.org/document/10307047"
              target="_blank"
              className="text-cyan-400 hover:text-cyan-200"
            >
              Real-Time Object Detection for Autonomous Vehicles — IEEE ICESC 2023
            </a>
          </li>

        </ul>
      </section>


      {/* ---- SKILLS ---- */}
      <section id="skills" className="min-h-screen p-10">
        <h2 className="text-4xl font-semibold mb-4">Skills</h2>
        <p>
          Python, PyTorch, RAG, LangChain, Vector DBs (Pinecone / FAISS / Chroma),
          Azure OpenAI, Docker, FastAPI, LangGraph, HuggingFace Transformers,
          CI/CD, Prompt Engineering, Multi-Agent systems
        </p>
      </section>


      {/* ---- RESUME ---- */}
      <section id="resume" className="min-h-screen p-10 bg-gray-800">
        <h2 className="text-4xl font-semibold mb-4">Resume</h2>
        
        <a 
          href="/resume.pdf" 
          download 
          className="px-6 py-3 bg-cyan-500 rounded-md hover:bg-cyan-400 transition-all">
          Download Resume
        </a>
      </section>


      {/* ---- CONTACT ---- */}
      <section id="contact" className="min-h-screen p-10">
        <h2 className="text-4xl font-semibold mb-4">Contact</h2>

        <p>Email: <span className="text-cyan-300">shajjadshaikh16@gmail.com</span></p>
        <p className="mt-2">
          LinkedIn:{" "}
          <a 
            href="https://linkedin.com/in/shajjad-shaikh-058371396"
            className="text-cyan-400 hover:text-cyan-200"
            target="_blank"
          >
            linkedin.com/in/shajjad-shaikh-058371396
          </a>
        </p>

        <p className="mt-2">
          GitHub:{" "}
          <a 
            href="https://github.com/shajjadshaikh"
            className="text-cyan-400 hover:text-cyan-200"
            target="_blank"
          >
            github.com/shajjadshaikh
          </a>
        </p>
      </section>
    </div>
  );
}
