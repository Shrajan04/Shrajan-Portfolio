import "./reload";
import Typewriter from "./Typewriter";
import React, { useEffect, useState, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import skills from "./skills.json";
import projects from "./projects.json";
import About from "./About";
import Art from "./Art";
import logo from "./logo.svg";
import "./style.css";
import "./hero.css";

const Work = lazy(() => import("./Work"));
const email = "biruvashrajan@gmail.com";
const urls = {
  GitHub: "https://github.com/Shrajan04",
  LinkedIn: "https://www.linkedin.com/in/shrajankotian/",
  Email: "mailto:" + email,
  Instagram: "https://www.instagram.com/shrajannnn/",
  WhatsApp: "https://wa.me/916362052650",
};
const sections = ["Home", "About", "Skills", "Projects", "Contact"];
function Social({ hero = false }) {
  return (
    <div className={hero ? "social" : "links"}>
      {Object.entries(urls)
        .filter(([name]) => hero || name !== "Email")
        .map(([name, url]) => (
          <a
            key={name}
            href={url}
            title={name === "WhatsApp" ? "Chat on WhatsApp" : name}
            aria-label={name}
            target="_blank"
            rel="noopener noreferrer"
          >
            {hero ? (
              name
            ) : (
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                {name === "Instagram" ? (
                  <>
                    <g fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="2" width="20" height="20" rx="6" />
                      <circle cx="12" cy="12" r="4.5" />
                    </g>
                    <circle cx="18" cy="6" r="1.3" />
                  </>
                ) : name === "WhatsApp" ? (
                  <>
                    <path
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      d="M3.55 17.2a10 10 0 1 1 3.5 3.45L2 22z"
                    />
                    <path d="M8 6.6q-.6 0-1.1.7c-2.7 3.6 5.1 11.4 9.3 9.9 1.1-.4 1.7-1.4 1.6-2.5l-3.1-1.5-1.4 1.6q-2.5-1-4-3.8l1.2-1.5-1.2-2.9z" />
                  </>
                ) : name === "GitHub" ? (
                  <path d="M12 1a11 11 0 0 0-3.5 21.44v-2.8c-3 .65-3.7-1.3-3.7-1.3-.6-1.6-1.7-1.9-1.7-1.9 1.5-.6 2.6.9 2.6.9 1 1.6 2.6 1.1 2.9.9.1-.7.4-1.3.8-1.6-5-.6-6.5-5.6-3.6-8.7-.3-.8-.3-2 .1-3 1.3-.1 2.9.9 3.3 1.2a12 12 0 0 1 5.6 0C16 5.4 17 5 18.1 5c.4 1 .4 2.2.1 3 3 3.1 1.4 8.1-3.6 8.7.7.6.9 1.3.9 2.4v3.34A11 11 0 0 0 12 1" />
                ) : (
                  <>
                    <path d="M2 8h4v14H2zm7 0h4v2q2-3 5-2 4 0 4 6v8h-4v-8q0-3-2.5-3T13 14v8H9Z" />
                    <circle cx="4" cy="4" r="2.3" />
                  </>
                )}
              </svg>
            )}
          </a>
        ))}
    </div>
  );
}
function Header() {
  const [open, toggle] = useState(false),
    [active, set] = useState("Home");
  useEffect(() => {
    function scroll() {
      set(
        scrollY + innerHeight >= document.documentElement.scrollHeight - 2
          ? "Contact"
          : sections
              .filter(
                (id) =>
                  document.getElementById(id).getBoundingClientRect().top <=
                  innerHeight * 0.38,
              )
              .pop() || "Home",
      );
    }
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          toggle(false);
          document.getElementById("menu").focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
      }}
    >
      <a className="brand" href="#Home" onClick={() => toggle(false)}>
        <img src={logo} alt="" width="34" height="34" />
        Shrajan
      </a>
      <button
        id="menu"
        aria-label="Navigation menu"
        aria-expanded={open}
        aria-controls="navigation"
        onClick={() => toggle(!open)}
      >
        {open ? "×" : "☰"}
      </button>
      <nav id="navigation" className={open ? "open" : ""}>
        {sections.map((id) => (
          <a
            key={id}
            href={"#" + id}
            className={active === id ? "active" : ""}
            aria-current={active === id ? "location" : undefined}
            onClick={() => toggle(false)}
          >
            {id}
          </a>
        ))}
      </nav>
      <a className="btn" href="#Contact" onClick={() => toggle(false)}>
        Let's Talk
      </a>
    </header>
  );
}
import Intro from "./Intro";
import Cursor from "./Cursor";

function Hero({ opening }) {
  return (
    <section id="Home">
      <div className="intro">
        <small>Hello, I'm</small>
        <h1>
          Shrajan<em>.</em>
        </h1>
        <Typewriter speed={70} firstLine paused={opening}>
          <div className="role">Software Developer &amp; AI Engineer</div>
          <p>
            I build intelligent applications using Generative AI,
            Retrieval-Augmented Generation, Agentic AI and full-stack
            development.
          </p>
        </Typewriter>
        <div className="row">
          <a className="btn fill" href="#Projects">
            Explore Projects
          </a>
          <a className="btn" href="#Contact">
            Get in Touch
          </a>
        </div>
        <Social hero />
      </div>
      <Art opening={opening} />
    </section>
  );
}
const inks = ["#ff5062", "#ffa08e", "#ff849c", "#ff6e49", "#ffc5ac", "#ff627b"];
const skillIcons = {
  "Python": "python",
  "C": "c",
  "C++": "cplusplus",
  "Java": "java",
  "JavaScript": "javascript",
  "SQL": "database",
  "Data Structures and Algorithms": "tree",
  "Object-Oriented Programming": "cube",
  "Problem-solving": "idea",
  "Artificial Intelligence and Machine Learning": "chip",
  "Large Language Models": "chat",
  "Retrieval-Augmented Generation": "file",
  "LangChain": "langchain",
  "LangGraph": "langgraph",
  "Agentic AI": "bot",
  "Hybrid Search using BM25 and Vector Search": "search",
  "Vector Embeddings": "vector",
  "LLM Evaluation": "chart",
  "Natural Language Processing": "speech",
  "Computer Vision": "eye",
  "YOLOv8": "yolo",
  "OpenCV": "opencv",
  "ChromaDB": "chroma",
  "Node.js": "nodejs-icon",
  "Express.js": "express",
  "FastAPI": "fastapi-icon",
  "REST APIs": "api",
  "JWT Authentication": "jwt-icon",
  "React": "react",
  "Vite": "vitejs",
  "MongoDB": "mongodb-icon",
  "MySQL": "mysql-icon",
  "PostgreSQL": "postgresql",
  "AWS": "aws",
  "Docker": "docker-icon",
  "Docker Compose": "docker-icon",
  "Git": "git",
  "GitHub": "github",
  "GitHub Actions": "github-actions",
  "Postman": "postman-icon",
  "Selenium IDE": "selenium",
  "pytest": "pytest",
  "API Testing": "apiTest",
  "Functional Testing": "test"
};

function Skills() {
  const [category, select] = useState(Object.keys(skills)[0]);
  return (
    <div className="split">
      <aside aria-label="Skill categories">
        {Object.keys(skills).map((name) => (
          <button
            key={name}
            className={category === name ? "active" : ""}
            aria-pressed={category === name}
            onClick={() => select(name)}
          >
            {name}
          </button>
        ))}
      </aside>
      <div
        id="tiles"
        aria-live="polite"
        className={skills[category].length > 8 ? "long" : ""}
      >
        {skills[category].map((s) => (
          <div key={category + s} className="tile">
            <svg className="skill-icon" aria-hidden="true">
              <use href={`/skills.svg#${skillIcons[s] || "cube"}`} />
            </svg>
            <span>{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
function Contact() {
  const [status, set] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      set("Copied");
    } catch {
      const range = document.createRange();
      range.selectNodeContents(document.getElementById("mail"));
      getSelection().removeAllRanges();
      getSelection().addRange(range);
      set("Email selected. Use Copy.");
    }
    setTimeout(() => set(""), 3000);
  }
  return (
    <>
      <p>
        I'm always open to discussing interesting projects, software
        development, AI and new opportunities.
      </p>
      <div className="row">
        <a id="mail" href={urls.Email}>
          {email}
        </a>
        <button
          id="copy"
          aria-label="Copy email"
          title="Copy email"
          onClick={copy}
        >
          ⧉
        </button>
      </div>
      <div role="status">{status}</div>
      <Social />
    </>
  );
}
function Wave() {
  return (
    <svg
      className="wave"
      viewBox="0 0 2400 160"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <g id="wave-period">
        {Array.from({ length: 40 }, (_, i) => (
          <path
            key={i}
            stroke={i < 22 ? "#ff223d" : "#ff8592"}
            strokeOpacity=".15"
            fill="none"
            d={`M0 ${65 + i} C130 ${155 - i} 220 ${-65 + 3 * i} 400 76
             S660 ${160 - 3 * i} 790 78 S1070 ${-25 + 3 * i} 1200 ${65 + i}`}
          />
        ))}
      </g>
      <use href="#wave-period" x="1200" />
    </svg>
  );
}
function Heading({ label, children }) {
  return (
    <>
      <small>{label}</small>
      <h2>
        {children}
        <em>.</em>
      </h2>
    </>
  );
}
function App() {
  const [revealing, setRevealing] = useState(false);
  const [opening, setOpening] = useState(
    () =>
      !location.hash &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches &&
      performance.getEntriesByType("navigation")[0]?.type !== "back_forward",
  );
  useEffect(() => {
    if (performance.getEntriesByType("navigation")[0]?.type === "navigate") {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({
        behavior: "instant",
      });
    }
  }, []);

  return (
    <>
      {opening && <Intro finish={setOpening} reveal={setRevealing} />}
      <Cursor />
      <div className="portfolio" inert={opening}>
        <div className="particle-sky" aria-hidden="true" />
        <Header />
        <main>
          <Hero opening={opening && !revealing} />
          <section id="About">
            <div>
              <Heading label="01 / Profile">About Me</Heading>
            </div>
            <About />
            <Wave />
          </section>
          <section id="Skills">
            <Heading label="02 / Expertise">Technical Skills</Heading>
            <Skills />
          </section>
          <section id="Projects">
            <Heading label="03 / Selected work">Featured Projects</Heading>
            <Suspense fallback={null}>
              <Work projects={projects} inks={inks} />
            </Suspense>
          </section>
          <section id="Contact">
            <Heading label="04 / Contact">Let's Connect</Heading>
            <Contact />
          </section>
        </main>
        <footer>
          © {new Date().getFullYear()} Shrajan
          <a href="#Home">Back to top ↑</a>
        </footer>
      </div>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
