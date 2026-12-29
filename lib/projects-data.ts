// Other noteworthy projects - migrated from content/projects
export const projectsData = [
  {
    title: 'Calculator',
    icon: 'Calculator',
    description: 'A simple calculator project built using vanilla JS with clean UI and responsive design.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/thechanpreetsingh/calculator',
    external: 'https://thechanpreetsingh.github.io/calculator',
  },
  {
    title: 'Music Player',
    icon: 'Music',
    description: 'Custom audio player with playlist support, shuffle, and repeat functionality.',
    tech: ['JavaScript', 'HTML5 Audio', 'CSS3'],
    github: 'https://github.com/thechanpreetsingh/music-player',
    external: 'https://thechanpreetsingh.github.io/music-player',
  },
  {
    title: 'Custom Countdown',
    icon: 'Clock',
    description: 'Customizable countdown timer with multiple themes and alarm options.',
    tech: ['JavaScript', 'LocalStorage', 'CSS3'],
    github: 'https://github.com/thechanpreetsingh/custom-countdown',
    external: 'https://thechanpreetsingh.github.io/custom-countdown',
  },
  {
    title: 'Joke Teller',
    icon: 'Smile',
    description: 'Fun app that fetches and tells programming jokes with text-to-speech integration.',
    tech: ['JavaScript', 'Joke API', 'Web Speech API'],
    github: 'https://github.com/thechanpreetsingh/joke-teller',
    external: 'https://thechanpreetsingh.github.io/joke-teller',
  },
  {
    title: 'Paint Clone',
    icon: 'Brush',
    description: 'A simple paint application clone with drawing tools and color picker.',
    tech: ['JavaScript', 'HTML5 Canvas', 'CSS3'],
    github: 'https://github.com/thechanpreetsingh/paint-clone',
    external: 'https://thechanpreetsingh.github.io/paint-clone',
  },
  {
    title: 'Pong Game',
    icon: 'Pong',
    description: 'Classic Pong game recreated using vanilla JavaScript and HTML5 Canvas.',
    tech: ['JavaScript', 'HTML5 Canvas', 'CSS3'],
    github: 'https://github.com/thechanpreetsingh/pong',
    external: 'https://thechanpreetsingh.github.io/pong',
  },
]

/** Element id of a project's card on the home page. */
export const projectId = (title: string) => `project-${title.toLowerCase().replace(/\s+/g, '-')}`
