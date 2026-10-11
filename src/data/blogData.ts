export interface BlogPost {
  id: string
  title: string
  tag: string
  author: string
  date: string
  readTime: string
  summary: string
  featured?: boolean
  content: string[]
  imageUrl?: string
}



export function getBlogImage(filename: string | undefined): string | undefined {
  if (!filename) return undefined;
  const base = filename.split('/').pop();
  return `/images/${base}`;
}

export const SDC_BLOGS: BlogPost[] = [
  {
    id: 'docker-ship-it-once',
    title: 'Docker: Ship It Once, Run It Anywhere',
    tag: 'Dev',
    author: 'Hayakreev',
    date: 'Oct 2026',
    readTime: '5 min read',
    imageUrl: '/src/images/docker_blog.jpg',
    summary: 'Ever heard "it works on my machine"? Docker exists to make that excuse disappear. Docker is a containerization platform that packages an app with everything it needs.',
    content: [
      'Ever heard "it works on my machine"? Docker exists to make that excuse disappear. Docker is a containerization platform that packages an app with everything it needs—libraries, dependencies, configs—into one portable container.',
      'Instead of installing Node, Python, Postgres, and Redis on your laptop, you just write a Dockerfile and a docker-compose.yml. With one command (`docker compose up`), your entire stack is running exactly as it will in production.',
      'Docker has revolutionized how we build, ship, and run applications. If you\'re a developer today, learning Docker isn\'t optional—it\'s a fundamental skill, right alongside Git.'
    ]
  },
  {
    id: 'fde-not-software-engineer',
    title: 'Forget "Software Engineer" - Everyone Wants to Be a Forward Deployed Engineer Now',
    tag: 'Career',
    author: 'Ananthika',
    date: 'Oct 2026',
    readTime: '5 min read',
    imageUrl: '/images/ananthika-blog.jpg',
    summary: 'Scroll through AI company job boards in 2026 and you\'ll see it everywhere: Forward Deployed Engineer (FDE). Not "Software Engineer." Not "Solutions Architect."',
    content: [
      'Scroll through AI company job boards in 2026 and you\'ll see it everywhere: Forward Deployed Engineer (FDE). Not "Software Engineer." Not "Solutions Architect." A brand-new title, hiring aggressively at OpenAI, Anthropic, and Palantir.',
      'So what is an FDE? They are engineers who don\'t just build the product—they build it alongside the customer. Instead of sitting behind a Jira board, FDEs sit in the customer\'s office, understanding their specific problems, and writing code to make the AI product actually work for them.',
      'As AI models become more generic, the real value is in integration. Companies don\'t need more people building foundation models; they need people who can mold those models to solve specific business problems. That is why the FDE is the hottest job in tech right now.'
    ]
  },
  {
    id: 'ai-wont-replace-students',
    title: 'AI Won\'t Replace Students—But Students Who Use AI Will Lead the Future',
    tag: 'AI',
    author: 'Harish Raja R',
    date: 'Oct 2026',
    readTime: '4 min read',
    imageUrl: '/src/images/harish-blog.jpg',
    summary: 'Artificial Intelligence is no longer a futuristic concept—it\'s already transforming the way students learn, build, and innovate.',
    content: [
      'Artificial Intelligence is no longer a futuristic concept—it\'s already transforming the way students learn, build, and innovate. From generating code in seconds to creating presentations, analyzing research papers, and drafting essays, AI is the ultimate cheat code.',
      'But there is a fear: Will AI replace us? The short answer is no. AI won\'t replace students, but students who know how to use AI effectively will absolutely replace those who don\'t.',
      'The key is to treat AI as a co-pilot, not a replacement for your own brain. Use it to overcome writer\'s block, debug your code faster, or explain complex topics. But always understand the output. The future belongs to those who master the tools of their time.'
    ]
  },
  {
    id: 'hackers-tricking-ai-agents',
    title: 'How Hackers Are Tricking AI Agents Into Working for Them',
    tag: 'Security',
    author: 'Bhuvanesh',
    date: 'Oct 2026',
    readTime: '6 min read',
    imageUrl: '/src/images/bhuvanesh-blog.jpg',
    summary: 'Right now, AI tools like ChatGPT Atlas and Claude are being given browsers, email access, and the ability to click around the internet on your behalf.',
    content: [
      'Right now, AI tools like ChatGPT Atlas and Claude are being given browsers, email access, and the ability to click around the internet on your behalf. That\'s genuinely useful. It\'s also opened up a security problem.',
      'Hackers are using techniques like Prompt Injection to manipulate AI agents. By hiding malicious instructions on web pages or inside documents, they can trick an AI agent into performing unintended actions—like exfiltrating data or forwarding emails.',
      'As we move from chatbots to agentic AI, securing these agents becomes critical. We need robust guardrails, input sanitization, and a fundamental rethink of how we authorize AI actions.'
    ]
  },
  {
    id: 'demystifying-mcp-rag-agents',
    title: 'Demystifying MCP, RAG, and AI Agents',
    tag: 'AI',
    author: 'Dharshini',
    date: 'Oct 2026',
    readTime: '7 min read',
    imageUrl: '/images/dharshini-blog.jpg',
    summary: 'If you\'re learning AI or building AI applications, you\'ve probably come across terms like RAG, MCP, and AI Agents.',
    content: [
      'If you\'re learning AI or building AI applications, you\'ve probably come across terms like RAG, MCP, and AI Agents. These aren\'t just buzzwords—they exist because developers kept running into real problems while building AI apps.',
      'RAG (Retrieval-Augmented Generation) solves the problem of AI hallucination by giving the model access to your specific data. Instead of guessing, the AI looks up the facts first.',
      'MCP (Model Context Protocol) is the new standard for connecting AI models to external tools and data sources. It\'s like USB-C for AI.',
      'AI Agents are systems that use LLMs as their reasoning engine to take actions and achieve goals. Understanding these three concepts is essential for modern AI engineering.'
    ]
  },
  {
    id: 'prompt-engineering-skill',
    title: 'Prompt Engineering: The Skill That Will Define Every AI Developer',
    tag: 'AI',
    author: 'Vijayaganth',
    date: 'Oct 2026',
    readTime: '5 min read',
    imageUrl: '/src/images/vijayaganth-blog.jpg',
    summary: 'A few years ago, interacting with Artificial Intelligence mostly meant typing a question into a chatbot and hoping for the best.',
    content: [
      'A few years ago, interacting with Artificial Intelligence mostly meant typing a question into a chatbot and hoping for the best. Today, prompting is a rigorous engineering discipline.',
      'Good prompt engineering involves techniques like Few-Shot Prompting, Chain of Thought, and ReAct. It\'s about providing the right context, setting strict constraints, and designing interactions that are predictable and robust.',
      'As AI becomes more integrated into our workflows, the ability to communicate effectively with these models—to write a prompt that gets exactly what you want on the first try—will be one of the most valuable skills a developer can have.'
    ]
  },
  {
    id: 'understanding-agentic-ai',
    title: 'Understanding Agentic AI: The Next Step in Artificial Intelligence',
    tag: 'AI',
    author: 'Adhi Dev',
    date: 'Oct 2026',
    readTime: '6 min read',
    imageUrl: '/src/images/adhidev-blog.jpg',
    summary: 'Artificial Intelligence has come a long way—from rule-based programs to machine learning and today\'s powerful generative AI models. Now, a new concept is gaining attention: Agentic AI.',
    content: [
      'Artificial Intelligence has come a long way—from rule-based programs to machine learning and today\'s powerful generative AI models. Now, a new concept is gaining attention: Agentic AI.',
      'Unlike traditional AI that simply responds to a prompt, an Agentic AI is autonomous. It can break down a high-level goal into steps, use tools (like a browser or a terminal), and course-correct when things go wrong.',
      'We are moving from AI as an "answering machine" to AI as a "co-worker." Agentic systems will revolutionize software engineering, data analysis, and countless other fields.'
    ]
  },
  {
    id: 'vibe-coding-prototype',
    title: 'Vibe Coding: Fast Prototype or Future Tech Debt?',
    tag: 'Dev',
    author: 'Lathikka',
    date: 'Oct 2026',
    readTime: '4 min read',
    imageUrl: '/src/images/lathikka-blog.jpg',
    summary: 'Not long ago, building an app meant hours of setup, syntax errors, and Stack Overflow tabs. Today you can type "build me a task manager" and a working app appears.',
    content: [
      'Not long ago, building an app meant hours of setup, syntax errors, and Stack Overflow tabs. Today you can type "build me a task manager with login and a dashboard," and a working app appears in minutes. That\'s vibe coding.',
      'It\'s incredibly fun and productive. You describe the "vibe" of what you want, and the AI handles the boilerplate. But there\'s a catch.',
      'When you don\'t understand the code the AI generated, you are accumulating massive technical debt. When it breaks, and it will break, debugging a mess of AI-generated spaghetti code is a nightmare. Vibe coding is great for prototypes, but for production, you still need to be a software engineer.'
    ]
  },
  {
    id: 'ai-knows-when-it-doesnt-know',
    title: 'Can We Build AI That Knows When It Doesn\'t Know?',
    tag: 'AI',
    author: 'Keerthana',
    date: 'Oct 2026',
    readTime: '5 min read',
    imageUrl: '/src/images/keerthana-blog.jpg',
    summary: 'One of the biggest problems with current Large Language Models is their overconfidence. They will confidently hallucinate an answer rather than admit they don\'t know.',
    content: [
      'One of the biggest problems with current Large Language Models is their overconfidence. They will confidently hallucinate a perfectly plausible-sounding answer rather than simply say, "I don\'t know."',
      'This is a major barrier to trusting AI in high-stakes domains like medicine or law. Researchers are working on techniques to improve AI calibration—making the model\'s confidence match its actual accuracy.',
      'Building AI that can express uncertainty, ask clarifying questions, and gracefully decline to answer when it lacks information is the next major frontier in AI safety.'
    ]
  },
  {
    id: 'internet-has-a-memory',
    title: 'The Internet Has a Memory: What Happens After You Delete Something?',
    tag: 'Security',
    author: 'Aakash',
    date: 'Oct 2026',
    readTime: '4 min read',
    imageUrl: '/src/images/aakash-blog.jpg',
    summary: 'You delete a photo. It disappears from your gallery. You delete a message. The conversation looks clean. You empty your recycle bin and assume the file is gone. But is it?',
    content: [
      'You delete a photo. It disappears from your gallery. You delete a message. The conversation looks clean. You empty your recycle bin and assume the file is gone. But here is the strange part: Deleting something on the internet rarely means it is actually destroyed.',
      'From data backups and web archives like the Wayback Machine to shadow profiles and cached search results, your data lives on. Companies hold onto "deleted" data for analytics or legal compliance.',
      'Understanding how digital retention works is crucial for protecting your privacy. The internet never truly forgets, so think twice before you post.'
    ]
  },
  {
    id: 'digital-twins-simulating-reality',
    title: 'Digital Twins: Simulating Reality Before It Happens',
    tag: 'Dev',
    author: 'Janani',
    date: 'Oct 2026',
    readTime: '5 min read',
    imageUrl: '/src/images/janani-blog.jpg',
    summary: 'Imagine being able to test a new factory layout, predict a machine failure, or simulate a city\'s traffic without changing anything in the real world.',
    content: [
      'Imagine being able to test a new factory layout, predict a machine failure, or simulate a city\'s traffic without changing anything in the real world. What if you could experiment with reality before it actually happens?',
      'This is the promise of Digital Twins. A digital twin is a virtual replica of a physical object, process, or system. By feeding real-time sensor data into the twin, engineers can monitor performance and run simulations.',
      'From optimizing wind farms to personalized medicine and urban planning, digital twins are bridging the physical and digital worlds, allowing us to innovate faster and safer.'
    ]
  },
  {
    id: 'how-we-built-new-sdc-website',
    title: 'How We Built The New SDC Website',
    tag: 'Featured',
    author: 'SDC Web Team',
    date: 'July 2026',
    readTime: '6 min read',
    imageUrl: '/images/sdc-website-preview.png',
    summary:
      'Behind the redesign: translating a strong reference into a campus-ready site, building reusable sections, improving navigation, and keeping the SDC color language intact.',
    featured: true,
    content: [
      'When we set out to build the new Student Developers Cell website, our primary goal was combining retro pixel charm with high-performance, modern web development standards.',
      'We kept the distinct poster mat layout—a triple-bordered visual frame inspired by classic computing flyers and zines—while rebuilding the code from the ground up in Next.js, TypeScript, and Tailwind CSS.',
      'One of the biggest technical challenges was implementing seamless animations without compromising on bundle size or frame rate. By utilizing native IntersectionObserver APIs and CSS transform keyframes, we ensured a constant 60fps across both desktop and mobile devices.',
      'Accessibility was also front-and-center: full keyboard navigability, semantic ARIA markup for interactive disclosure elements, and a skip-to-content bypass for screen reader users.',
    ],
  },
  {
    id: 'git-and-github-first-time-contributors',
    title: 'Git And GitHub For First-Time Contributors',
    tag: 'Tutorial',
    author: 'Open Source Cell',
    date: 'Jul 2026',
    readTime: '4 min read',
    imageUrl: '/images/git-workshop.jpg',
    summary:
      'Everything a beginner needs to open a first pull request, understand branches, and collaborate without fear.',
    content: [
      'Contributing to open source for the first time can feel intimidating, but every senior engineer was once a beginner staring at their terminal.',
      'The most important foundation is understanding branches and remotes. Never push directly to main—always create a descriptive feature branch such as `git checkout -b feature/add-dark-mode`.',
      'Make small, atomic commits with clear messages. If something goes wrong, you can always revert or rebase without losing work.',
      'Remember: maintainers welcome polite questions, clear reproduction steps in issues, and documentation fixes just as much as large feature PRs!',
    ],
  },
  {
    id: 'inside-24-hour-build-sprint',
    title: 'Inside A 24-Hour Build Sprint',
    tag: 'Story',
    author: 'Event Ops',
    date: 'Jun 2026',
    readTime: '5 min read',
    imageUrl: '/images/hackathon-sprint.jpg',
    summary:
      'What happens from problem statement to final demo, and how teams can stay focused when the clock is loud.',
    content: [
      'At 9:00 AM on Saturday, twenty teams gathered in the main lab. By 9:00 AM Sunday, fifteen fully working prototypes were deployed live on the internet.',
      'The secret to winning hackathons is not writing the most code—it is ruthlessly scoping your MVP within the first two hours.',
      'Teams that spent hours arguing over databases ended up with half-finished backends. Teams that mocked their API and polished the core user journey shipped on time.',
      'Speed coding events teach you to trust your instincts, communicate rapidly, and build lasting friendships in high-intensity environments.',
    ],
  },
  {
    id: 'prompting-is-not-magic',
    title: 'Prompting Is Not Magic, It Is Interface Design',
    tag: 'AI',
    author: 'AI Guild',
    date: 'Jun 2026',
    readTime: '5 min read',
    imageUrl: '/images/pitch-workshop.jpg',
    summary:
      'A practical note on turning vague AI experiments into repeatable workflows, evaluation loops, and useful tools.',
    content: [
      'Too often, people treat Large Language Models like mysterious oracles. In reality, working with AI is an exercise in strict system specification and interface ergonomics.',
      'Clear context boundaries, schema enforcement with tools like JSON schema / Pydantic, and systematic unit test evals make the difference between a parlor trick and reliable production software.',
      'When designing agentic workflows, always establish guardrails, deterministic fallback logic, and human-in-the-loop checkpoints.',
    ],
  },
  {
    id: 'open-source-builds-student-portfolio',
    title: 'How Open Source Builds A Student Portfolio',
    tag: 'Career',
    author: 'Open Source Cell',
    date: 'May 2026',
    readTime: '4 min read',
    imageUrl: '/images/team-2.jpg',
    summary:
      'Why issues, documentation, code review, and merged pull requests tell a stronger story than certificates alone.',
    content: [
      'Recruiters look at hundreds of identical resumes filled with generic tutorial projects. A public GitHub profile with merged pull requests in respected repositories immediately stands out.',
      'Open source demonstrates that you understand version control, can communicate with strangers respectfully, and write code that meets real-world review guidelines.',
      'Start small: fix a typo in documentation, write a failing unit test for an open issue, or triage bugs. Every step counts.',
    ],
  },
  {
    id: 'designing-club-events-students-actually-finish',
    title: 'Designing Club Events Students Actually Finish',
    tag: 'Workshop',
    author: 'Event Ops',
    date: 'Apr 2026',
    readTime: '4 min read',
    imageUrl: '/images/club-coding-event.jpg',
    summary:
      'Lessons from workshops and showcases: smaller scopes, clearer outcomes, tighter mentoring, better demos.',
    content: [
      'In our early days, workshops tried to teach full-stack web development in 3 hours. Naturally, half the room got stuck on environment setup.',
      'We switched to scaffolded browser environments (StackBlitz, CodeSandbox) and bite-sized 9-minute speed pairing sprints.',
      'Completion rates jumped from 35% to over 85%. When students leave with a working URL they can share on WhatsApp or LinkedIn, they come back every single week.',
    ],
  },
  {
    id: 'deploying-first-full-stack-app',
    title: 'Deploying Your First Full-Stack App',
    tag: 'Dev',
    author: 'SDC Web Team',
    date: 'Mar 2026',
    readTime: '5 min read',
    imageUrl: '/images/neon_launch.png',
    summary:
      'From localhost to production: choosing a host, handling environment variables, setting up CI, and debugging the first deployment failure.',
    content: [
      'Nothing beats the feeling of seeing your app accessible worldwide on a custom domain.',
      'We walk through setting up automated GitHub Actions workflows, hosting frontends on Vercel/Netlify, managing backend containers on Railway/Render, and provisioning free PostgreSQL databases with Supabase or Neon.',
      'Never commit `.env` secrets into Git repositories! Always configure environment variables in your deployment dashboard.',
    ],
  },
  {
    id: 'why-we-code-review-everything',
    title: 'Why We Code Review Everything',
    tag: 'Culture',
    author: 'SDC Web Team',
    date: 'Feb 2026',
    readTime: '4 min read',
    imageUrl: '/images/team-1.jpg',
    summary:
      'Code review is not about catching bugs. It is about making everyone on the team better at reading, writing, and thinking about code.',
    content: [
      'At SDC, every pull request requires at least one peer approval before merging.',
      'Code review is a conversation, not a gatekeeping test. Reviewers learn alternative approaches, while authors receive constructive feedback on architectural patterns and edge cases.',
      'We use automated formatters and linters so humans never have to debate indentation or semicolons during reviews.',
    ],
  },
]
