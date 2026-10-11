"use client";
import { useState } from 'react'
import clsx from 'clsx'
import {
  Bot,
  Layers,
  Server,
  Terminal,
  ArrowRight,
  Code2,
  CheckCircle,
  Copy,
  Check,
} from 'lucide-react'

const DOMAINS = [
  {
    id: 'ai-systems',
    title: 'AI Systems & Agents',
    subtitle: 'Autonomous Agents, LLMs & Neural Architectures',
    color: 'bg-pink',
    textColor: 'text-ink',
    icon: Bot,
    badge: 'CORE AI',
    technologies: ['PyTorch', 'Transformers', 'LangChain', 'Ollama', 'Vector DBs', 'Python', 'FastAPI'],
    whatWeBuild:
      'Autonomous AI coding agents, retrieval-augmented intelligence (RAG) engines, local LLM inference pipelines, and neural developer copilot systems that automate repetitive engineering.',
    sampleCode: `# SDC Autonomous AI Agent Pipeline
from sdc_ai import AutonomousAgent, VectorStore
from transformers import AutoModelForCausalLM

agent = AutonomousAgent(
    brain=AutoModelForCausalLM.from_pretrained("sdc/neural-coder-v2"),
    memory=VectorStore(embeddings="bge-large-en"),
    capabilities=["ast_parsing", "pr_review", "test_synthesis"]
)

# Execute continuous agentic code analysis loop
telemetry = agent.execute_sprint_review(repo="cit-sdc/platform")
print(f"[AI AGENT] Verified {telemetry.passed_checks} modules with zero regressions.")`,
    terminalCmd: 'python -m sdc.agent --model="neural-coder-v2" --task="pr-review"',
    habitFocus: 'Do not just prompt models; build intelligent systems and fine-tuned pipelines around them.',
  },
  {
    id: 'fullstack',
    title: 'Full-Stack Engineering',
    subtitle: 'React 18, Node.js & Production Web Systems',
    color: 'bg-lime',
    textColor: 'text-ink',
    icon: Layers,
    badge: 'WEB TECH',
    technologies: ['React 18', 'Node.js', 'TypeScript', 'Next.js', 'Express', 'Tailwind CSS', 'PostgreSQL'],
    whatWeBuild:
      'High-throughput web applications, real-time speed coding matchmaker platforms, campus event systems, and reactive dashboards built with React hooks, context, and Node.js microservices.',
    sampleCode: `// SDC React + Node.js Full-Stack Architecture
import { useState, useEffect } from 'react';

export function SdcSprintTracker() {
  const [activeMakers, setActiveMakers] = useState(128);
  const [liveNodes, setLiveNodes] = useState(['React 18', 'Node.js 20']);

  // Connects to Node.js backend WebSocket server
  useEffect(() => {
    const socket = new WebSocket('wss://api.sdc-cit.org/stream');
    socket.onmessage = (event) => setLiveNodes(JSON.parse(event.data));
    return () => socket.close();
  }, []);

  return <div className="sdc-node-cluster">{liveNodes.join(' ⚡ ')}</div>;
}`,
    terminalCmd: 'node --watch server.js && vite --host',
    habitFocus: 'Turn wireframes into reactive, deployed web software before the sprint ends.',
  },
  {
    id: 'cloud',
    title: 'Cloud & Scalable Systems',
    subtitle: 'Distributed Architectures, Microservices & High-Throughput APIs',
    color: 'bg-sky',
    textColor: 'text-ink',
    icon: Server,
    badge: 'SYSTEMS ARCH',
    technologies: ['Node.js', 'Go', 'Docker', 'Kubernetes', 'Redis', 'PostgreSQL', 'GraphQL', 'AWS'],
    whatWeBuild:
      'Fault-tolerant backend clusters, distributed pub/sub event streams, high-speed Redis caching layers, and containerized microservice deployments engineered for high concurrency.',
    sampleCode: `// SDC Distributed Cloud Microservice & Cache Engine
import express from 'express';
import { createClient } from 'redis';

const app = express();
const redis = createClient({ url: process.env.REDIS_CLUSTER_URL });

app.get('/api/sprints/active', async (req, res) => {
  const cached = await redis.get('active_sprints_cluster');
  if (cached) return res.json({ source: 'edge-cache', data: JSON.parse(cached) });

  const fresh = await queryPostgresCluster();
  await redis.setEx('active_sprints_cluster', 60, JSON.stringify(fresh));
  return res.json({ source: 'primary-node', data: fresh });
});`,
    terminalCmd: 'docker compose -f docker-compose.prod.yml up --build -d',
    habitFocus: 'Architect systems that do not just work on localhost, but scale under high real-world concurrency.',
  },
  {
    id: 'tooling',
    title: 'AI & Developer Tooling',
    subtitle: 'Developer CLIs, AI Toolchains & Open Source Libraries',
    color: 'bg-peri',
    textColor: 'text-cream',
    icon: Terminal,
    badge: 'DEV PLATFORM',
    technologies: ['Rust', 'Node.js', 'TypeScript', 'WebAssembly', 'Git', 'GitHub Actions', 'Cargo'],
    whatWeBuild:
      'Next-generation developer productivity CLIs, automated code transformers, AI-assisted Git workflow tooling, and open-source packages published for the global developer community.',
    sampleCode: `// SDC High-Performance Developer CLI & Tooling Engine
use std::process::Command;

pub fn execute_sdc_build() -> Result<(), Box<dyn std::error::Error>> {
    println!("⚡ Building SDC developer toolchain in release mode...");
    let status = Command::new("cargo")
        .args(["build", "--release"])
        .status()?;
    if status.success() {
        println!("🚀 Binaries shipped to /usr/local/bin/sdc-engine");
    }
    Ok(())
} `,
    terminalCmd: 'cargo run --release -- --build-target=production',
    habitFocus: 'Build the tools you wish existed. Ship open source code that multiplies every developer\'s speed.',
  },
]

export function DomainMatrixExplorer() {
  const [selectedDomain, setSelectedDomain] = useState(0)
  const [copied, setCopied] = useState(false)

  const active = DOMAINS[selectedDomain]

  const handleCopy = () => {
    navigator.clipboard.writeText(active.sampleCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="w-full space-y-8">
      {/* 4 Domain Selector Tabs */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {DOMAINS.map((d, idx) => {
          const isSelected = selectedDomain === idx
          return (
            <button
              key={d.id}
              type="button"
              onClick={() => setSelectedDomain(idx)}
              className={clsx(
                'group flex flex-col justify-between rounded-[24px] border-2 border-ink p-5 text-left transition-all duration-200 shadow-hard-soft hover:-translate-y-1',
                isSelected
                  ? `${d.color} ${d.textColor} ring-2 ring-ink ring-offset-2 scale-[1.02]`
                  : 'bg-cream hover:bg-white text-ink'
              )}
            >
              <div className="flex items-center justify-between">
                <span className="pixel text-[8px] font-black tracking-wider opacity-80">
                  {d.badge}
                </span>
                <d.icon
                  size={20}
                  className="transition-transform group-hover:scale-125"
                />
              </div>

              <div className="mt-4">
                <h4 className="font-display text-base font-black uppercase leading-tight">
                  {d.title}
                </h4>
                <p className="mt-1 font-mono text-[11px] opacity-80">
                  {d.subtitle}
                </p>
              </div>

              <div className="mt-4 flex items-center gap-1.5 text-xs font-bold">
                <span>Explore Stack</span>
                <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
              </div>
            </button>
          )
        })}
      </div>

      {/* Selected Domain Deep Dive Terminal & Code Showcase */}
      <div className="rounded-[36px] border-[3px] border-ink bg-creamDeep p-6 shadow-hard md:p-8">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="day-chip text-xs">
                <Code2 size={14} className="text-peri" />
                <span className="font-bold">{active.title}</span>
              </span>
              <span className="rounded-full border border-ink bg-white px-3 py-1 font-mono text-xs font-bold text-ink">
                SDC Domain #{selectedDomain + 1}
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-black uppercase text-ink md:text-3xl">
              {active.subtitle}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-inkSoft md:text-base font-medium">
              {active.whatWeBuild}
            </p>

            {/* Technologies Badges (including React & Node.js highlight) */}
            <div className="mt-5">
              <span className="pixel text-[9px] text-inkSoft block mb-2">
                CORE TECH STACK // POWERED BY REACT &amp; NODE
              </span>
              <div className="flex flex-wrap gap-2">
                {active.technologies.map((tech) => (
                  <span
                    key={tech}
                    className={clsx(
                      'rounded-xl border-2 border-ink px-3 py-1 font-mono text-xs font-extrabold shadow-[2px_2px_0_#000]',
                      tech.includes('React') || tech.includes('Node')
                        ? 'bg-lime text-ink'
                        : 'bg-white text-ink'
                    )}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Habit Callout Banner */}
            <div className="mt-6 rounded-2xl border-2 border-ink bg-sky/30 p-4 shadow-hard-soft">
              <span className="pixel text-[8px] text-ink font-bold block mb-1">
                THE SDC HABIT
              </span>
              <p className="font-mono text-xs font-bold text-ink">
                &ldquo;{active.habitFocus}&rdquo;
              </p>
            </div>
          </div>

          {/* Interactive Code Window */}
          <div className="overflow-hidden rounded-[24px] border-2 border-ink bg-[#0D0B33] text-cream font-mono text-xs shadow-hard flex flex-col justify-between">
            <div>
              {/* Window Title Bar */}
              <div className="flex items-center justify-between border-b border-white/20 bg-ink/50 px-4 py-3 text-[10px]">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-pink inline-block" />
                    <span className="h-2.5 w-2.5 rounded-full bg-lime inline-block" />
                    <span className="h-2.5 w-2.5 rounded-full bg-sky inline-block" />
                  </div>
                  <span className="text-[#AEADFF] font-bold">sdc-domain-demo</span>
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex items-center gap-1 text-cream/70 hover:text-lime transition"
                >
                  {copied ? (
                    <>
                      <Check size={12} className="text-lime" />
                      <span className="text-lime">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Code Contents */}
              <div className="p-4">
                <pre className="overflow-x-auto text-[11px] leading-relaxed text-[#DCDAFF]">
                  <code>{active.sampleCode}</code>
                </pre>
              </div>
            </div>

            {/* Terminal Runner Footer */}
            <div className="border-t border-white/20 bg-ink/70 p-3.5 text-[11px]">
              <div className="flex items-center justify-between text-[#85FFA8]">
                <span>$ {active.terminalCmd}</span>
                <span className="text-lime flex items-center gap-1 text-[10px]">
                  <CheckCircle size={12} /> Live
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* The Golden Habit Banner */}
      <div className="rounded-[28px] border-[3px] border-ink bg-lime p-6 text-center shadow-hard md:p-8 card-hover">
        <span className="pixel text-[10px] text-ink font-bold uppercase tracking-wider">
          THE GOLDEN SDC AXIOM
        </span>
        <blockquote className="mt-3 font-display text-xl font-black uppercase tracking-tight text-ink sm:text-2xl md:text-3xl max-w-4xl mx-auto">
          &ldquo;The domain doesn&apos;t matter as much as the habit: pick a problem, solve it with code, show your work.&rdquo;
        </blockquote>
        <p className="mt-3 font-mono text-xs font-bold text-inkSoft uppercase tracking-widest">
          Continuous Execution • SDC CIT Chapter
        </p>
      </div>
    </div>
  )
}
