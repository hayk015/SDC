export interface EventDetail {
  id: string
  order: number
  slug: string
  title: string
  shortTitle: string
  category: 'Ceremony' | 'Competition' | 'Workshop' | 'Seminar'
  badge: string
  dateLabel: string
  tagline: string
  speakersOrLead: string
  affiliation: string
  description: string
  fullStory: string[]
  highlights: string[]
  outcome: string
  resources?: string
  accentColor: {
    bg: string
    border: string
    text: string
    blob: string
    badgeBg: string
    glow: string
  }
  stats: Array<{ label: string; value: string }>
}

export const ORDERED_EVENTS: EventDetail[] = [
  {
    id: 'event-1',
    order: 1,
    slug: 'inauguration',
    title: 'Student Developers Cell Inauguration Event',
    shortTitle: '1. Inauguration',
    category: 'Ceremony',
    badge: 'OFFICIAL LAUNCH // 2026–27',
    dateLabel: 'ACADEMIC YEAR 2026–27',
    tagline: 'Formal Club Launch, Vision Milestone & Board Felicitation',
    speakersOrLead: 'Kasi Viswanathan (Chief Guest, CEO of Yoko Styles)',
    affiliation: 'SDC Faculty Coordinator & Chief Architects',
    description:
      'The Student Developers Cell (SDC), Coimbatore Institute of Technology, officially inaugurated its activities for the academic year 2026–27 to establish the vision, felicitate leadership, and launch a new era of engineering.',
    fullStory: [
      'The Student Developers Cell (SDC), Coimbatore Institute of Technology, officially inaugurated its activities for the academic year 2026–27 through a special inauguration event held to mark the beginning of the new term.',
      'The event was organized to formally launch the club for the academic year, felicitate the newly appointed board members and establish the vision and direction for the upcoming activities of the Student Developers Cell.',
      "The event began with a warm welcome address, followed by a video showcase highlighting the club's previous achievements and milestones. The Chief Guest, Kasi Viswanathan, CEO of Yoko Styles, was formally introduced and felicitated with a memento. The Faculty Coordinator and Chief Architects were also felicitated in recognition of their valuable support and contribution to the club.",
      'The event further featured an inspiring keynote address by the Chief Guest, offering valuable insights and motivation to the newly appointed board members. The newly appointed board was then introduced through a video presentation, followed by the official distribution of appointment letters.',
      "The inauguration event successfully marked the beginning of the Student Developers Cell's new term and provided the newly appointed board members with a clear sense of responsibility and direction. The interaction with the Chief Guest also strengthened the club's connection with industry and provided students with valuable insights and motivation.",
    ],
    highlights: [
      'Formal inauguration of the Student Developers Cell for the academic year 2026–27',
      'Inspiring keynote address by Chief Guest Kasi Viswanathan, CEO of Yoko Styles',
      "Video showcase of the club's previous milestones and achievements",
      'Felicitation of Chief Guest, Faculty Coordinator, and Chief Architects with honorary mementos',
      'Introduction of the newly appointed SDC board members through video presentation',
      'Official distribution of appointment letters to the incoming board members',
      'Commemorative group photograph marking the beginning of the new leadership term',
    ],
    outcome:
      'Successfully marked the beginning of SDC CIT’s new term, providing the board with clear vision, accountability, and strong industry linkages with startup leaders.',
    accentColor: {
      bg: 'bg-[#FFFCEB]',
      border: 'border-ink',
      text: 'text-ink',
      blob: 'blob-magenta',
      badgeBg: 'bg-pink',
      glow: 'shadow-[6px_6px_0px_#FE98F4]',
    },
    stats: [
      { label: 'Term', value: '2026–27' },
      { label: 'Chief Guest', value: 'CEO, Yoko Styles' },
      { label: 'Status', value: 'Official Launch' },
    ],
  },
  {
    id: 'event-2',
    order: 2,
    slug: 'skill-issues',
    title: 'Skill Issues',
    shortTitle: '2. Skill Issues',
    category: 'Competition',
    badge: 'LIVE ARENA // RAPID CONTEST',
    dateLabel: 'COMPETITIVE ARENA',
    tagline: 'Timed Problem-Solving, Debugging & Rapid Aptitude Showdown',
    speakersOrLead: 'Student Developers Cell Technical Team',
    affiliation: 'Coimbatore Institute of Technology',
    description:
      'An energetic, interactive showdown challenging students to confront and overcome their "skill issues" through rapid-fire problem solving, code debugging, and tricky logic under a ticking clock.',
    fullStory: [
      'The Skill Issues event was an energetic, interactive technical and problem-solving competition organized by the Student Developers Cell (SDC), Coimbatore Institute of Technology.',
      'Designed with a fun, engaging premise, the event challenged students to confront and overcome their "skill issues" through rapid-fire problem solving, logical puzzles, code debugging, and aptitude challenges under tight time constraints.',
      'Held in a packed hall with live projected countdown timers (09:15) and collaborative seating, students worked in teams to solve rounds of algorithmic puzzles, predict tricky code outputs, debug broken snippets, and test their quantitative and computational thinking.',
      'The atmosphere was fiercely competitive yet supportive, encouraging participants to test their limits, communicate under pressure, and collaborate effectively to reach optimized answers.',
    ],
    highlights: [
      'High-energy, timed technical problem-solving and aptitude rounds',
      'Live projected countdown timer (09:15) pushing rapid logical deduction and focus',
      'Code debugging, syntax correction, and tricky output prediction challenges',
      'Collaborative team dynamics and peer brainstorming under pressure',
      'Engaging, gamified format that removes fear and anxiety from technical assessments',
      'Active student participation spanning across multiple engineering branches and years',
    ],
    outcome:
      'Successfully demystified technical assessment formats and helped students identify their individual strengths and growth areas in a fun, gamified environment.',
    accentColor: {
      bg: 'bg-[#FFFCEB]',
      border: 'border-ink',
      text: 'text-ink',
      blob: 'blob-navy',
      badgeBg: 'bg-[#ABDAFC]',
      glow: 'shadow-[6px_6px_0px_#ABDAFC]',
    },
    stats: [
      { label: 'Format', value: 'Timed Arena' },
      { label: 'Timer', value: '09:15 Rounds' },
      { label: 'Goal', value: 'Level Up' },
    ],
  },
  {
    id: 'event-3',
    order: 3,
    slug: 'dsa-dusted-workshop',
    title: 'DSA Dusted Workshop',
    shortTitle: '3. DSA Dusted Workshop',
    category: 'Workshop',
    badge: 'CAREER BLUEPRINT // 1000+ LEETCODE',
    dateLabel: 'FOUNDATION & INTERVIEWS',
    tagline: 'Mastering Data Structures & Algorithms from Fundamentals to Placements',
    speakersOrLead: 'Kaviselvan S. J. (Aqfer) & Dhinesh Raj A. (Visa)',
    affiliation: 'Final-Year B.E. CSE, SDC Mentors',
    description:
      'An interactive, career-focused workshop demystifying how effective DSA preparation, consistency, and recognizing algorithmic patterns unlocks top-tier software engineering roles.',
    fullStory: [
      'DSA Dusted was an interactive and career-focused workshop designed to help students build a strong foundation in Data Structures and Algorithms (DSA) and understand how effective DSA preparation can open opportunities in software engineering.',
      'The workshop featured Kaviselvan S. J., a final-year B.E. CSE student and Software Engineering Intern at Aqfer, and Dhinesh Raj A., a final-year B.E. CSE student and Software Development Engineer at Visa. With experience solving 1,000+ LeetCode problems combined, both speakers shared practical insights into DSA preparation, problem-solving strategies, and their personal journeys toward top software engineering roles.',
      'The session covered how to begin learning DSA from first principles, which concepts to prioritize, and how to build a consistent daily practice routine without burning out.',
      'The speakers introduced students to proven online platforms, explained how regular problem solving trains pattern recognition, and offered insider breakdowns of technical assessments and live coding interview rounds.',
      'Through personal anecdotes, the speakers emphasized that mastering DSA is never about memorizing solutions overnight, but about understanding patterns, learning from mistakes, and continuous improvement.',
    ],
    highlights: [
      'How to start learning DSA from the fundamentals with zero fluff',
      'Building an unbreakable daily practice routine and avoiding burnout',
      'Curated platforms and resources for solving coding problems effectively',
      'Understanding common DSA patterns (Two Pointers, Sliding Window, DP, Graphs)',
      'Preparing for online coding assessments (OA) and live technical interviews',
      'Real-world insights into software engineering recruitment processes at tech companies',
      'Learning directly from speakers’ personal interview experiences at Visa and Aqfer',
      'Proven roadmap backed by 1,000+ LeetCode problems solved',
    ],
    outcome:
      'Equipped attendees with an actionable roadmap, confidence to tackle LeetCode problems, and concrete interview preparation strategies from engineers who cracked tier-1 roles.',
    accentColor: {
      bg: 'bg-[#FFFCEB]',
      border: 'border-ink',
      text: 'text-ink',
      blob: 'blob-indigo',
      badgeBg: 'bg-lime',
      glow: 'shadow-[6px_6px_0px_#CFFF5E]',
    },
    stats: [
      { label: 'Solved', value: '1,000+ LeetCode' },
      { label: 'Speakers', value: 'Aqfer & Visa' },
      { label: 'Focus', value: 'Roadmap & Patterns' },
    ],
  },
  {
    id: 'event-4',
    order: 4,
    slug: 'dsa-challenge',
    title: 'DSA Dusted Challenge',
    shortTitle: '4. DSA Challenge',
    category: 'Competition',
    badge: 'PRACTICAL CONTINUATION // CONTEST',
    dateLabel: 'HANDS-ON ASSESSMENT',
    tagline: 'Putting Concepts into Battle-Tested Code & Optimizing Solutions',
    speakersOrLead: 'Student Developers Cell Competitive Programming Wing',
    affiliation: 'Coimbatore Institute of Technology',
    description:
      'The hands-on coding contest follow-up to the DSA Dusted Workshop, giving students the ultimate stage to test their algorithmic rigor, time management, and code optimization independently.',
    fullStory: [
      'DSA Dusted Challenge was conducted as a follow-up challenge to the DSA Dusted Workshop, giving students an opportunity to put their newly gained knowledge into practice and assess their readiness in Data Structures and Algorithms.',
      'The challenge focused on problem-solving, coding, algorithmic thinking and competitive programming skills. Students were given DSA-based coding and problem-solving challenges that encouraged them to apply concepts they had learned and evaluate their ability to solve problems independently.',
      'The activity also emphasized time management, logical thinking, optimization and solution evaluation, helping participants understand their current strengths and identify areas where they needed further practice.',
      'The DSA Dusted Challenge served as a practical continuation of the workshop, transforming the concepts discussed during the session into a hands-on challenge and encouraging students to test their skills, identify gaps, and continue improving through practice.',
    ],
    highlights: [
      'DSA-based coding and algorithmic problem-solving challenges',
      'Practical application of concepts taught during the DSA Dusted Workshop',
      'Rigorous evaluation of independent problem-solving and edge-case handling',
      'Heavy focus on algorithm design, time complexity, and memory optimization',
      'Encouragement of competitive programming speed and clean code submission',
      'Sharpening analytical thinking and debugging under pressure',
      'Developing better time-management skills during live coding evaluations',
      'Personal benchmark identifying gaps for ongoing practice and growth',
    ],
    outcome:
      'Transformed conceptual workshop takeaways into hands-on muscle memory, benchmarking students against competitive programming standards and pinpointing areas for mastery.',
    accentColor: {
      bg: 'bg-[#FFFCEB]',
      border: 'border-ink',
      text: 'text-ink',
      blob: 'blob-magenta',
      badgeBg: 'bg-[#FE98F4]',
      glow: 'shadow-[6px_6px_0px_#FE98F4]',
    },
    stats: [
      { label: 'Type', value: 'Live Code Contest' },
      { label: 'Evaluation', value: 'Optimization & Speed' },
      { label: 'Prerequisite', value: 'DSA Dusted' },
    ],
  },
  {
    id: 'event-5',
    order: 5,
    slug: 'how-to-pitch-without-an-idea',
    title: 'How to Pitch Without an Idea',
    shortTitle: '5. How to Pitch Without an Idea',
    category: 'Seminar',
    badge: 'ENTREPRENEURSHIP // STAGE PRESENCE',
    dateLabel: 'STARTUP COMMUNICATION',
    tagline: 'Art of Effective Pitching, Startup Innovation & Stage Confidence',
    speakersOrLead: 'Praveen Thiyagarajan',
    affiliation: 'CampusX Community, SRM Chennai',
    description:
      'An engaging, eye-opening session breaking down how aspiring student entrepreneurs can communicate value, capture audience attention, and pitch convincingly even with raw or early-stage concepts.',
    fullStory: [
      'The How to Pitch Without an Idea workshop was an engaging and insightful session designed for students who are curious about entrepreneurship, startups, innovation and the art of effective pitching.',
      'The session was conducted by Praveen Thiyagarajan, a speaker from the CampusX community, SRM Chennai, who brought valuable insights and practical perspectives on how students can confidently present their thoughts and ideas on a stage.',
      'The workshop focused on an important challenge faced by many aspiring entrepreneurs — how to communicate an idea clearly and convincingly, even when the idea is still in its early stages or has not been fully developed.',
      'Students were introduced to the fundamentals of pitching, including how to structure their thoughts, identify the value behind an idea, communicate it with confidence, and capture the attention of an audience.',
      'The session also provided guidance for students interested in startups and entrepreneurship, particularly those looking to transform their ideas into meaningful ventures. Participants learned about presenting concepts to potential investors, understanding what makes a pitch compelling, and effectively communicating their vision to the right audience.',
    ],
    highlights: [
      'How to articulate and communicate value even when an idea is in its embryonic stages',
      'Structuring thoughts into a compelling narrative that commands audience attention',
      'Stage presence, voice modulation, and overcoming public speaking fear',
      'Understanding the investor mindset and how backers evaluate early-stage proposals',
      'Transforming raw academic concepts into viable startup opportunities',
      'Interactive Q&A exploring student venture ideas with actionable critique',
      'Practical techniques from the CampusX entrepreneurial ecosystem',
    ],
    outcome:
      'Demystified startup pitching, empowering participants with the confidence to step on stage, articulate their thoughts persuasively, and pitch before investors and judges.',
    accentColor: {
      bg: 'bg-[#FFFCEB]',
      border: 'border-ink',
      text: 'text-ink',
      blob: 'blob-indigo-art',
      badgeBg: 'bg-[#AEADFF]',
      glow: 'shadow-[6px_6px_0px_#6663FD]',
    },
    stats: [
      { label: 'Guest Speaker', value: 'Praveen T.' },
      { label: 'Community', value: 'CampusX, SRM' },
      { label: 'Domain', value: 'Pitching & Startups' },
    ],
  },
  {
    id: 'event-6',
    order: 6,
    slug: 'git-and-production-deployment-workshop',
    title: 'Git & Production Deployment Workshop',
    shortTitle: '6. Git & Production Deployment Workshop',
    category: 'Workshop',
    badge: 'DEV TO CLOUD // HANDS-ON PIPELINE',
    dateLabel: 'DEVOPS & VERSION CONTROL',
    tagline: 'Practical Version Control, GitHub Collaboration & Live Cloud Deployment',
    speakersOrLead: 'Hayakreev V. R & Vijayakanth K.',
    affiliation: 'Technical Consultants, Student Developers Cell (SDC), CIT',
    description:
      'A hands-on, end-to-end masterclass moving students from local git commits and merge resolution all the way to automated production cloud deployment.',
    fullStory: [
      'The Git & Production Deployment Workshop was conducted by the Technical Consultants of the Student Developers Cell (SDC), Coimbatore Institute of Technology — Hayakreev V. R and Vijayakanth K.',
      'The session was designed to introduce students to practical version control and modern software deployment workflows, helping them understand how developers manage code, collaborate on projects and move applications from local development to production.',
      'The workshop covered the fundamentals of Git and GitHub, including repository creation, tracking changes, staging and committing code, connecting local projects to remote repositories and managing branches.',
      'Students were introduced to collaborative development practices such as branching, merging and resolving merge conflicts, along with techniques for maintaining and tracking project history (revert, restore, and stash).',
      'The session further connected Git workflows with production deployment, demonstrating how changes made locally can be committed and pushed to GitHub, detected by a deployment platform and ultimately deployed as a live application.',
      'Participants were provided with a Git Commands Workshop Cheat Sheet to help them revise and implement the commands in their future projects.',
    ],
    highlights: [
      'Git & GitHub fundamentals from repository initialization to remote sync',
      'Version control mental models: Working Directory, Staging Area, and Commit History',
      'Essential daily Git commands: add, commit, push, pull, status, diff, log',
      'Branching workflows, feature branches, pull requests, and resolving merge conflicts',
      'Advanced safety commands: git revert, git restore, and git stash',
      '.gitignore configurations and repository security best practices',
      'GitHub authentication, SSH keys, and personal access tokens',
      'End-to-end Git-to-production deployment lifecycle demonstration',
      'Automated redeployment upon git push, build logs inspection, and troubleshooting',
      'Official Git Commands Workshop Cheat Sheet distributed to all participants',
    ],
    outcome:
      'Students gained end-to-end mastery of professional software development lifecycles, gaining the confidence to manage collaborative codebases and deploy live production web apps.',
    resources: 'SDC Git Commands Workshop Cheat Sheet & Live Deployment Starter Repo',
    accentColor: {
      bg: 'bg-[#FFFCEB]',
      border: 'border-ink',
      text: 'text-ink',
      blob: 'blob-darkblue',
      badgeBg: 'bg-lime',
      glow: 'shadow-[6px_6px_0px_#CFFF5E]',
    },
    stats: [
      { label: 'Instructors', value: 'Hayakreev & Vijayakanth' },
      { label: 'Takeaway', value: 'Commands Cheat Sheet' },
      { label: 'Scope', value: 'Local Git ➔ Cloud Prod' },
    ],
  },
]
