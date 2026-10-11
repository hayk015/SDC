export interface MemberProject {
  title: string
  tag: string
  description: string
}

export interface TeamMember {
  id: string
  slug: string
  name: string
  role: string
  program: string
  division: string
  avatar: string
  socials: Array<{ label: string; href: string }>
  projects?: MemberProject[]
  noIdCard?: boolean
}

// Vite eager glob to bundle all local images from src/images


const localImageSlugs = new Set(["aakash-balasubramani","aakash-blog","adhidev-blog","adhidev-s","adhiya-rangaraj","ananthika-blog","ananthika-c","ashwanth-s","ashwina-jayakrishnan","bhuvanesh-a","bhuvanesh-blog","charan-sekar","dharshini-blog","dharshini-s","docker_blog","dr-d-k-kavitha","dr-k-e-hemapriya","dr-r-sudha-muthusamy","harish-blog","harish-raja-r","hayakreev-raja","janani-blog","janani-sree","jeydarsana-j","kalaiselvan-k","keerthana-blog","keerthana-venkatachalam","lakshana-ramesh","lathikka-blog","lathikka-ma","madhumitha-n","nesika-saravanan","nikhil-s-s","nithish-venkat","rithika-m","rochana-r","saadhia-h","samiksha-muthukumar","sdc-3d-flow-ribbon","shane-israel","shri-sundaram","team-1","team-2","theebikasri-jagadees","vijayaganth-blog","vijayaganth-kathiresan"]);

export function getMemberAvatar(slug: string, fallbackUrl?: string): string {
  if (localImageSlugs.has(slug)) {
    return `/images/${slug}.jpg`;
  }
  return fallbackUrl || '';
}

export function isFacultyMember(member: TeamMember): boolean {
  return (
    member.division === 'Faculty' ||
    member.division === 'Staff Advisors' ||
    Boolean(member.noIdCard)
  )
}

export function getMemberProjects(member: TeamMember): MemberProject[] {
  // Faculty never have projects
  if (isFacultyMember(member)) {
    return []
  }
  if (member.projects && member.projects.length > 0) {
    return member.projects
  }

  const d = member.division.toLowerCase()
  if (d.includes('executive') || d.includes('treasurer')) {
    return [
      {
        title: 'Speed Coding 2026 Engine',
        tag: 'Initiative',
        description: 'Engineered the 9-minute pairing match algorithm and campus-wide event coordination framework.',
      },
      {
        title: 'CIT Campus Tech Ecosystem',
        tag: 'Strategy',
        description: 'Fostered inter-departmental collaborations with 200+ active student developers across CIT.',
      },
    ]
  }

  if (d.includes('technical') || d.includes('architect')) {
    return [
      {
        title: 'SDC Core Platform',
        tag: 'Full-Stack',
        description: 'Architected real-time terminal challenge runner and pairing queues using TypeScript & Vite.',
      },
      {
        title: 'CIT Open Source Scaffold',
        tag: 'DevOps',
        description: 'Automated CI/CD pipelines, containerized sandbox testing, and template repositories for new joiners.',
      },
    ]
  }

  if (d.includes('design')) {
    return [
      {
        title: 'SDC Design System 2.0',
        tag: 'Design System',
        description: 'Crafted the neo-brutalist poster aesthetic, custom pixel art blueprints, and typography guidelines.',
      },
      {
        title: 'Interactive Zine & Social Assets',
        tag: 'UI/UX',
        description: 'Produced retro terminal sticker packs, event countdown visuals, and member showcase badges.',
      },
    ]
  }

  if (d.includes('public relations') || d.includes('external')) {
    return [
      {
        title: 'Build in Public Dispatch',
        tag: 'Campaign',
        description: 'Spotlighting member projects, hackathon victories, and community build stories on LinkedIn & GitHub.',
      },
      {
        title: 'Industry Speaker Keynotes',
        tag: 'Outreach',
        description: 'Curated technical talk series featuring alumni engineers from top tech companies.',
      },
    ]
  }

  if (d.includes('program')) {
    return [
      {
        title: '24-Hour Build Sprint Logistics',
        tag: 'Hackathon',
        description: 'Structured hackathon problem tracks, live mentor matching, and submission review pipelines.',
      },
      {
        title: 'Speed Pairing Tournament Tracker',
        tag: 'Operations',
        description: 'Live scoreboard and schedule management tool used during Friday night sessions.',
      },
    ]
  }

  return [
    {
      title: 'Community Open Source Sprint',
      tag: 'Ship',
      description: 'Coordinated weekly sprint review sessions and shared peer debugging workspaces.',
    },
  ]
}

// Ordered strictly according to original sdc-portfolio (001 to 032)
export const SDC_TEAM: TeamMember[] = [
  {
    id: 'SDC-25-26-001',
    slug: 'theebikasri-jagadees',
    name: 'Theebikasri Jagadees',
    role: 'Executive Director',
    program: 'MSc AI&ML, 3rd Yr',
    division: 'Executive Directors',
    avatar: getMemberAvatar('theebikasri-jagadees', 'https://lh3.googleusercontent.com/d/11ptnl9KQ8kYWt69IprD6NfToQKdeZ_GH=w1000'),
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/theebikasri-jagadees-b6b597321' },
      { label: 'Instagram', href: 'https://www.instagram.com/theebikasri.j' },
    ],
  },
  {
    id: 'SDC-25-26-002',
    slug: 'shane-israel',
    name: 'Shane Israel',
    role: 'Executive Director',
    program: 'MSc AI&ML, 3rd Yr',
    division: 'Executive Directors',
    avatar: getMemberAvatar('shane-israel', 'https://lh3.googleusercontent.com/d/1Zxk0cJxMs5nx4L-NeNB0uwBBj7QYjOPJ=w1000'),
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shane-israel/' },
      { label: 'Instagram', href: 'https://www.instagram.com/_shane__israel_lh44_/' },
    ],
  },
  {
    id: 'SDC-25-26-003',
    slug: 'madhumitha-n',
    name: 'Madhumitha N',
    role: 'Chief Architect',
    program: 'MSc AI&ML, 4th Yr',
    division: 'Chief Architects',
    avatar: getMemberAvatar('madhumitha-n', 'https://sdccit.vercel.app/assets/img/members25-26/MADHUMITHA.jpg'),
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/madhumitha-n-2526362a6' },
      { label: 'Instagram', href: 'https://www.instagram.com/_.madhu._n' },
    ],
  },
  {
    id: 'SDC-25-26-004',
    slug: 'nikhil-s-s',
    name: 'Nikhil S S',
    role: 'Chief Architect',
    program: 'BE ECE, 4th Yr',
    division: 'Chief Architects',
    avatar: getMemberAvatar('nikhil-s-s', 'https://sdccit.vercel.app/assets/img/members25-26/Nikhil.jpg'),
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nikhil-s-s-2005official' },
      { label: 'Instagram', href: 'https://www.instagram.com/nikhil._.s.s' },
    ],
  },
  {
    id: 'SDC-25-26-005',
    slug: 'jeydarsana-j',
    name: 'Jeydarsana J',
    role: 'Associate Director',
    program: 'MSc DCS, 3rd Yr',
    division: 'Associate Directors',
    avatar: getMemberAvatar('jeydarsana-j', 'https://lh3.googleusercontent.com/d/1vjGPIeSZOl4Q-APdAbkQxSS5vo5obCCt=w1000'),
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jeydarsana-j-994505329' },
      { label: 'Instagram', href: 'https://www.instagram.com/__jd___06' },
    ],
  },
  {
    id: 'SDC-25-26-006',
    slug: 'kalaiselvan-k',
    name: 'Kalaiselvan K',
    role: 'Associate Director',
    program: 'MSc AI&ML, 3rd Yr',
    division: 'Associate Directors',
    avatar: getMemberAvatar('kalaiselvan-k', 'https://lh3.googleusercontent.com/d/1WjcNKoYHHGtD-7sY2mNrpzCAdSEiq-Hh=w1000'),
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kalaiselvan-k-3871912a7' },
      { label: 'Instagram', href: 'https://www.instagram.com/k_kalaiselvan_' },
    ],
  },
  {
    id: 'SDC-25-26-007',
    slug: 'nesika-saravanan',
    name: 'Nesika Saravanan',
    role: 'Treasurer',
    program: 'MSc SS, 3rd Yr',
    division: 'Treasurers',
    avatar: getMemberAvatar('nesika-saravanan', 'https://lh3.googleusercontent.com/d/133GGALqIbZOwcjSMJbjkg9IfQ90Ovdaz=w1000'),
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nesika-saravanan-261981339' },
      { label: 'Instagram', href: 'https://www.instagram.com/__.nesika.__' },
    ],
  },
  {
    id: 'SDC-25-26-008',
    slug: 'nithish-venkat',
    name: 'Nithish Venkat',
    role: 'Treasurer',
    program: 'MSc AI&ML, 3rd Yr',
    division: 'Treasurers',
    avatar: getMemberAvatar('nithish-venkat', 'https://lh3.googleusercontent.com/d/1kGRbGLHTDO1W3hxIXILfNOxIrqcgnArf=w1000'),
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nithish-venkat-4756442b4' },
      { label: 'Instagram', href: 'https://www.instagram.com/freak.nx4' },
    ],
  },
  {
    id: 'SDC-25-26-009',
    slug: 'lakshana-ramesh',
    name: 'Lakshana Ramesh',
    role: 'External Affairs',
    program: 'MSc AI&ML, 3rd Yr',
    division: 'External Affairs Lead',
    avatar: getMemberAvatar('lakshana-ramesh', 'https://lh3.googleusercontent.com/d/1nYLQjlJe4Tev3ciy22j-lvFMfFtCmOKy=w1000'),
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/lakshana-ramesh-04b84b320' },
      { label: 'Instagram', href: 'https://www.instagram.com/_lakshana_ramesh06' },
    ],
  },
  {
    id: 'SDC-25-26-010',
    slug: 'ananthika-c',
    name: 'Ananthika C.',
    role: 'Technical Management Lead',
    program: 'MSc AI&ML, 3rd Yr',
    division: 'Heads of Technical Management',
    avatar: getMemberAvatar('ananthika-c', 'https://lh3.googleusercontent.com/d/10W1kn1dg0gd0nG1Kt34gooKj73gPZ_vh=w1000'),
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ananthika-c-7996a3320' },
      { label: 'Instagram', href: 'https://www.instagram.com/antarcticx._' },
    ],
  },
  {
    id: 'SDC-25-26-011',
    slug: 'harish-raja-r',
    name: 'Harish Raja R',
    role: 'Technical Management Lead',
    program: 'MSc AI&ML, 3rd Yr',
    division: 'Heads of Technical Management',
    avatar: getMemberAvatar('harish-raja-r', 'https://lh3.googleusercontent.com/d/1ym0614ueasHHI-2fLJVYgEbVZ-GTTJ0A=w1000'),
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/harish-raja-r' },
      { label: 'Instagram', href: 'https://www.instagram.com/harish.weirdo' },
    ],
  },
  {
    id: 'SDC-25-26-012',
    slug: 'vijayaganth-kathiresan',
    name: 'Vijayaganth Kathiresan',
    role: 'Technical Consultant',
    program: 'MSc AI&ML, 2nd Yr',
    division: 'Technical Consultants',
    avatar: getMemberAvatar('vijayaganth-kathiresan', 'https://lh3.googleusercontent.com/d/1PEvoFauuIN8v5thTEoVx6WFyhBrfq7z7=w1000'),
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/vijayaganth-k-verified-b20406375' },
      { label: 'Instagram', href: 'https://www.instagram.com/sdc_cit/' },
    ],
  },
  {
    id: 'SDC-25-26-013',
    slug: 'shri-sundaram',
    name: 'Shri Sundaram',
    role: 'Technical Consultant',
    program: 'BE ECE, 2nd Yr',
    division: 'Technical Consultants',
    avatar: getMemberAvatar('shri-sundaram', 'https://lh3.googleusercontent.com/d/1zQ34kIGpXhiesWgD989lNm35Q4VVHnAZ=w1000'),
    socials: [
      { label: 'LinkedIn', href: 'https://linkedin.com/in/shri-sundaram-2b2bb5383' },
      { label: 'Instagram', href: 'https://www.instagram.com/sdc_cit/' },
    ],
  },
  {
    id: 'SDC-25-26-014',
    slug: 'hayakreev-raja',
    name: 'Hayakreev Raja',
    role: 'Technical Consultant',
    program: 'MSc AI&ML, 2nd Yr',
    division: 'Technical Consultants',
    avatar: getMemberAvatar('hayakreev-raja', 'https://lh3.googleusercontent.com/d/16XWeK4HalQzaU8A6aExqSRB-sg8yN41i=w1000'),
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/hayakreev-raja-a54508395' },
      { label: 'Instagram', href: 'https://www.instagram.com/hayak_015' },
    ],
  },
  {
    id: 'SDC-25-26-015',
    slug: 'adhidev-s',
    name: 'Adhidev S',
    role: 'Technical Consultant',
    program: 'MSc SS, 2nd Yr',
    division: 'Technical Consultants',
    avatar: getMemberAvatar('adhidev-s', 'https://lh3.googleusercontent.com/d/1jZu6GHYhguXZRFwET-uI9ld02Ujc9pfE=w1000'),
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/company/sdc-cit/' },
      { label: 'Instagram', href: 'https://www.instagram.com/adhidev_02' },
    ],
  },
  {
    id: 'SDC-25-26-016',
    slug: 'bhuvanesh-a',
    name: 'Bhuvanesh A',
    role: 'Technical Consultant',
    program: 'MSc AI&ML, 2nd Yr',
    division: 'Technical Consultants',
    avatar: getMemberAvatar('bhuvanesh-a', 'https://lh3.googleusercontent.com/d/11aJ_Z7gMlL-7bvqR8NnS_X98-YxKiLSH=w1000'),
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/bhuvanesh-a-16321b320' },
      { label: 'Instagram', href: 'https://www.instagram.com/_.bhuvanesh._10_' },
    ],
  },
  {
    id: 'SDC-25-26-017',
    slug: 'dharshini-s',
    name: 'Dharshini S',
    role: 'Technical Consultant',
    program: 'MSc AI&ML, 2nd Yr',
    division: 'Technical Consultants',
    avatar: getMemberAvatar('dharshini-s', 'https://lh3.googleusercontent.com/d/1GIZzw-tqlZETR2hxdCWJ9fF8_xt-QuAV=w1000'),
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dharshini-s-526a52375' },
      { label: 'Instagram', href: 'https://www.instagram.com/_d.h.a.r.s.h.in.i_' },
    ],
  },
  {
    id: 'SDC-25-26-018',
    slug: 'adhiya-rangaraj',
    name: 'Adhiya Rangaraj',
    role: 'Head of Public Relations',
    program: 'MSc AI&ML, 3rd Yr',
    division: 'Head of Public Relations',
    avatar: getMemberAvatar('adhiya-rangaraj', 'https://lh3.googleusercontent.com/d/1zkbqcBzfJXBC3H1IbQuwLoaUuozA2qDW=w1000'),
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/adhiya-rangaraj-a3429a302/' },
      { label: 'Instagram', href: 'https://www.instagram.com/sdc_cit/' },
    ],
  },
  {
    id: 'SDC-25-26-019',
    slug: 'saadhia-h',
    name: 'Saadhia H',
    role: 'Public Relations Team',
    program: 'BE CSE, 2nd Yr',
    division: 'The Public Relations Team',
    avatar: getMemberAvatar('saadhia-h', 'https://lh3.googleusercontent.com/d/1Cnqfrxe5NkxwfKmQbZyJqRklaJbfqfhY=w1000'),
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/saadhia-h-1b5990384' },
      { label: 'Instagram', href: 'https://www.instagram.com/sdc_cit/' },
    ],
  },
  {
    id: 'SDC-25-26-020',
    slug: 'ashwanth-s',
    name: 'Ashwanth S',
    role: 'Public Relations Team',
    program: 'BE CSE, 2nd Yr',
    division: 'The Public Relations Team',
    avatar: getMemberAvatar('ashwanth-s', 'https://lh3.googleusercontent.com/d/1IYpiMI33XI350n6fOJk-Np5TADHo2sr3=w1000'),
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ashwanth-s-3ab75737a' },
      { label: 'Instagram', href: 'https://www.instagram.com/ashwanth7704' },
    ],
  },
  {
    id: 'SDC-25-26-021',
    slug: 'ashwina-jayakrishnan',
    name: 'Ashwina Jayakrishnan',
    role: 'Public Relations Team',
    program: 'MSc AI&ML, 2nd Yr',
    division: 'The Public Relations Team',
    avatar: getMemberAvatar('ashwina-jayakrishnan', 'https://lh3.googleusercontent.com/d/1fJH3mzkRuXOPYmI5Fb1Gch3qM-mo0u6r=w1000'),
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ashwina-jayakrishnan-00b783355' },
      { label: 'Instagram', href: 'https://www.instagram.com/ashhwee_.__' },
    ],
  },
  {
    id: 'SDC-25-26-022',
    slug: 'samiksha-muthukumar',
    name: 'Samiksha Muthukumar',
    role: 'Head of Design',
    program: 'MSc AI&ML, 3rd Yr',
    division: 'Head of Design',
    avatar: getMemberAvatar('samiksha-muthukumar', 'https://lh3.googleusercontent.com/d/1qIuNry87uZpu3e_Gmvc9n4xuXaxLgLYG=w1000'),
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/samiksha-muthukumar-499b60320/' },
      { label: 'Instagram', href: 'https://www.instagram.com/unique__grl__25/' },
    ],
  },
  {
    id: 'SDC-25-26-023',
    slug: 'rochana-r',
    name: 'Rochana R',
    role: 'Designer',
    program: 'MSc AI&ML, 2nd Yr',
    division: 'Designers',
    avatar: getMemberAvatar('rochana-r', 'https://lh3.googleusercontent.com/d/10_br9f425vV6QRvaBTn3OXJvHT0yWRnw=w1000'),
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rochana-r-419a8b388' },
      { label: 'Instagram', href: 'https://www.instagram.com/_.sugarrrr' },
    ],
  },
  {
    id: 'SDC-25-26-024',
    slug: 'charan-sekar',
    name: 'Charan Sekar',
    role: 'Designer',
    program: 'MSc DS, 2nd Yr',
    division: 'Designers',
    avatar: getMemberAvatar('charan-sekar', 'https://lh3.googleusercontent.com/d/1cs0rVSCNSXHSGefBsCWjQDMakJTpVg45=w1000'),
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/charan-sekar-4670a0381' },
      { label: 'Instagram', href: 'https://www.instagram.com/l_cy_offl' },
    ],
  },
  {
    id: 'SDC-25-26-025',
    slug: 'rithika-m',
    name: 'Rithika M',
    role: 'Designer',
    program: 'MSc AI&ML, 2nd Yr',
    division: 'Designers',
    avatar: getMemberAvatar('rithika-m', 'https://lh3.googleusercontent.com/d/1qwdAmjPaQaN_NT9BUT7XQlw4-51pzcuv=w1000'),
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rithika-m-a797783bb' },
      { label: 'Instagram', href: 'https://www.instagram.com/rithikamohan_' },
    ],
  },
  {
    id: 'SDC-25-26-026',
    slug: 'lathikka-ma',
    name: 'Lathikka MA',
    role: 'Program Management Lead',
    program: 'MSc DS, 3rd Yr',
    division: 'Head of Program Management',
    avatar: getMemberAvatar('lathikka-ma', 'https://lh3.googleusercontent.com/d/1c0aNqgU7yh3rXeaRGMxNtsqilW2rqKY7=w1000'),
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/lathikka-ma-cit' },
      { label: 'Instagram', href: 'https://www.instagram.com/lathikkkaa' },
    ],
  },
  {
    id: 'SDC-25-26-027',
    slug: 'janani-sree',
    name: 'Janani Sree',
    role: 'Program Manager',
    program: 'MSc AI&ML, 2nd Yr',
    division: 'The Program Managers',
    avatar: getMemberAvatar('janani-sree', 'https://lh3.googleusercontent.com/d/1fU5aTdG5YEvr58z7z4ZrXVTo2wpFEy6v=w1000'),
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/janani-sree-6a6491372' },
      { label: 'Instagram', href: 'https://www.instagram.com/jananisreep' },
    ],
  },
  {
    id: 'SDC-25-26-028',
    slug: 'aakash-balasubramani',
    name: 'Aakash Balasubramani',
    role: 'Program Manager',
    program: 'MSc AI&ML, 3rd Yr',
    division: 'The Program Managers',
    avatar: getMemberAvatar('aakash-balasubramani', 'https://lh3.googleusercontent.com/d/1jCzDOgGM2SKch3ypjJT4Oo3NH-Xqvfqu=w1000'),
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aakash-balasubramani-994b47320' },
      { label: 'Instagram', href: 'https://www.instagram.com/_.aakash.b._' },
    ],
  },
  {
    id: 'SDC-25-26-029',
    slug: 'keerthana-venkatachalam',
    name: 'Keerthana Venkatachalam',
    role: 'Program Manager',
    program: 'MSc AI&ML, 3rd Yr',
    division: 'The Program Managers',
    avatar: getMemberAvatar('keerthana-venkatachalam', 'https://lh3.googleusercontent.com/d/1YFtp8tx--dBy2QGpO78Hhf-ZQYPbUn-3=w1000'),
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/keerthana-venkatachalam-340394320' },
      { label: 'Instagram', href: 'https://www.instagram.com/_.keerthh.__' },
    ],
  },
  {
    id: 'SDC-25-26-030',
    slug: 'dr-d-k-kavitha',
    name: 'Dr D.K. Kavitha',
    role: 'Staff Advisor',
    program: 'CIT Faculty',
    division: 'Staff Advisors',
    avatar: getMemberAvatar('dr-d-k-kavitha', 'https://lh3.googleusercontent.com/d/1ANBuN1TqFKojC5ofZhutTpXsXrlO569z=w1000'),
    noIdCard: true,
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/search/results/all/?keywords=Dr%20D.K.%20Kavitha%20CIT%20Coimbatore' },
      { label: 'CIT Profile', href: 'https://cit.edu.in/faculty/dr-d-kavitha' },
    ],
  },
  {
    id: 'SDC-25-26-031',
    slug: 'dr-r-sudha-muthusamy',
    name: 'Dr R. Sudha Muthusamy',
    role: 'Staff Advisor',
    program: 'CIT Faculty',
    division: 'Staff Advisors',
    avatar: getMemberAvatar('dr-r-sudha-muthusamy', 'https://lh3.googleusercontent.com/d/1E5ODHmwA7xNL3lp3u79jWj2qeFIMpjrk=w1000'),
    noIdCard: true,
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/search/results/all/?keywords=Dr%20R.%20Sudha%20Muthusamy%20CIT%20Coimbatore' },
      { label: 'CIT Profile', href: 'https://cit.edu.in/faculty/dr-r-sudha-muthusamy-430' },
    ],
  },
  {
    id: 'SDC-25-26-032',
    slug: 'dr-k-e-hemapriya',
    name: 'Dr K. E. Hemapriya',
    role: 'Staff Advisor',
    program: 'CIT Faculty',
    division: 'Staff Advisors',
    avatar: getMemberAvatar('dr-k-e-hemapriya', 'https://lh3.googleusercontent.com/d/1zGWRWjZ8yoIU5kvJcN8n0GYcZs7uG8C8=w1000'),
    noIdCard: true,
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/search/results/all/?keywords=Dr%20K.%20E.%20Hemapriya%20CIT%20Coimbatore' },
      { label: 'CIT Profile', href: 'https://cit.edu.in/faculty/dr-k-e-hemapriya' },
    ],
  },
]
