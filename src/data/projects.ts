export interface ProjectImage {
  src: string
  caption: string  // Add a short description for each screenshot
}

export interface Project {
  id: string
  title: string
  problem: string
  solution: string
  tech: string[]
  thumbnail: string
  images: ProjectImage[]
  liveUrl?: string
}

const base = '/'

function img(path: string) {
  return base + path
}

export const corporateProjects: Project[] = [
  {
    id: 'perception-challenge',
    title: 'Perception Challenge',
    problem:
      'Team-building events needed a digital tool to manage sensory perception challenges across multiple stations (taste, sound, visual, texture, scent) with real-time scoring.',
    solution:
      'Built a web app with answer input, team links, leaderboard, and admin controls. Teams select stations and submit answers; organizers track progress and override locked answers when needed.',
    tech: ['React', 'TypeScript', 'Laravel', 'MySQL'],
    thumbnail: img('Perception%20Challenge/screencapture-perception-invitejapan-2026-02-05-14_09_01.png'),
    images: [
      { src: img('Perception%20Challenge/screencapture-perception-invitejapan-2026-02-05-14_09_01.png'), caption: '' },
      { src: img('Perception%20Challenge/screencapture-perception-invitejapan-leaderboard-2026-02-05-14_09_16.png'), caption: '' },
      { src: img('Perception%20Challenge/screencapture-perception-invitejapan-teams-2026-02-05-14_09_10.png'), caption: '' },
      { src: img('Perception%20Challenge/screencapture-perception-invitejapan-team-T01-2026-02-05-14_09_27.png'), caption: '' },
    ],
  },
  {
    id: 'struxure-lead-routing',
    title: 'Struxure Lead Routing Dashboard',
    problem:
      'Sales teams needed visibility into lead volume, source attribution, and routing across Struxure and Deepwater brands to optimize marketing spend.',
    solution:
      'Developed a lead management dashboard with KPIs, daily volume charts, and a searchable lead table. Tracks project types, UTM sources, and routing with CSV export.',
    tech: ['React', 'TypeScript', 'Laravel', 'MySQL'],
    thumbnail: img('Struxure%20Lead%20Routing%20Dashboard/screencapture-struxure-lead-routing-m99r-vercel-app-2026-02-05-14_05_35.png'),
    images: [
      { src: img('Struxure%20Lead%20Routing%20Dashboard/screencapture-struxure-lead-routing-m99r-vercel-app-2026-02-05-14_05_35.png'), caption: '' },
      { src: img('Struxure%20Lead%20Routing%20Dashboard/screencapture-struxure-lead-routing-m99r-vercel-app-lead-source-comparisons-2026-02-05-14_05_58.png'), caption: '' },
      { src: img('Struxure%20Lead%20Routing%20Dashboard/screencapture-struxure-lead-routing-m99r-vercel-app-thank-you-2026-02-05-14_05_48.png'), caption: '' },
    ],
  },
  {
    id: 'cabana-3d',
    title: 'Cabana X 3D Configurator',
    problem:
      'Outdoor furniture customers needed an interactive way to visualize custom cabana configurations and understand pricing before making purchase decisions.',
    solution:
      'Developed a real-time 3D configurator for platform, canopy, backdrop, appearance, and experience. Customers customize models and see accurate price calculations instantly.',
    tech: ['React', 'Laravel', 'MySQL'],
    thumbnail: img('Cabana%20X%203D%20Configurator/screencapture-configurator-struxure-2026-02-05-14_03_56.png'),
    images: [
      { src: img('Cabana%20X%203D%20Configurator/screencapture-configurator-struxure-2026-02-05-14_03_56.png'), caption: '' },
      { src: img('Cabana%20X%203D%20Configurator/screencapture-configurator-struxure-2026-02-05-14_04_25.png'), caption: '' },
      { src: img('Cabana%20X%203D%20Configurator/screencapture-configurator-struxure-2026-02-05-14_04_46.png'), caption: '' },
    ],
  },
  {
    id: 'ninja-race',
    title: 'Ninja Race',
    problem:
      'In-person team-building events in Japan required a robust digital tool to manage challenges, track player progress, and enhance the experience while exploring tourist spots.',
    solution:
      'Created a web app that orchestrates the Ninja Race experience: mission groups, location selection, photo challenges, quizzes, and an admin dashboard for real-time results.',
    tech: ['Vue.js', 'Laravel', 'MySQL'],
    thumbnail: img('Ninja%20Race/ninja-shibuya.invitejapan.com_ninja_missiongroup(iPhone%20XR).png'),
    images: [
      { src: img('Ninja%20Race/ninja-shibuya.invitejapan.com_ninja_missiongroup(iPhone%20XR).png'), caption: '' },
      { src: img('Ninja%20Race/ninja-shibuya.invitejapan.com_ninja_settings(iPhone%20XR).png'), caption: '' },
      { src: img('Ninja%20Race/screencapture-127-0-0-1-8000-admin-dashboard-2026-02-05-14_00_42.png'), caption: '' },
    ],
  },
]

export const personalProjects: Project[] = [
  {
    id: 'ambagan-app',
    title: 'Ambagan App',
    problem:
      'When a group of people pool money together for a trip or event, it\'s hard to track who spent what, on which categories, and whether the shared fund is running low.',
    solution:
      'A central place to log expenses per member and category (Food, Transport, Accommodation, etc.), track a shared fund pool, summarize spending at a glance, and support multiple groups — each with its own members, expenses, and fund pool.',
    tech: ['React', 'TypeScript', 'Vite', 'PHP', 'MySQL', 'Docker'],
    thumbnail: img('Ambagan%20App/ambagan-home.png'),
    images: [
      { src: img('Ambagan%20App/ambagan-home.png'), caption: 'Home — select your group' },
    ],
    liveUrl: 'https://ambagan.jetglomar.dev/',
  },
]
