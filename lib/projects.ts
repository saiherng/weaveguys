import type { ArtName } from './artwork';

export type Project = {
  slug: string;
  name: string;
  industry: string;
  art: ArtName;
  /** Two close-ups of the artwork, as SVG view boxes. */
  details: [string, string];
  summary: string;
  services: string;
  technologies: string[];
  objective: string;
  challenge: string;
  solution: string;
};

// Demo projects. None is a client and no results are claimed.
export const projects: Project[] = [
  {
    slug: 'halden',
    name: 'Halden',
    industry: 'Ceramics retail',
    art: 'halden',
    details: ['620 180 760 760', '0 260 900 560'],
    summary: 'A store for a small ceramics maker, where each glaze sets the color of the page around it.',
    services: 'Website Design, E-commerce',
    technologies: ['Next.js', 'TypeScript', 'REST APIs'],
    objective: 'Sell a small, changing range without making it feel like a supermarket shelf.',
    challenge: 'Handmade pieces vary, stock is often one or two, and color is hard to judge on a screen.',
    solution: 'One piece per screen, shown large on a ground mixed from its own glaze. Stock and firing notes sit beside the price, and the cart opens without leaving the page.',
  },
  {
    slug: 'fieldnote',
    name: 'Fieldnote',
    industry: 'Agriculture software',
    art: 'field',
    details: ['1180 480 420 520', '330 340 900 560'],
    summary: 'A mapping dashboard that lets orchard managers log what they see, row by row, while standing in it.',
    services: 'Web Applications, Website Development',
    technologies: ['React', 'TypeScript', 'Django', 'Docker'],
    objective: 'Replace paper scouting notes with something quicker than paper.',
    challenge: 'Gloves, glare and patchy signal. A dashboard made for an office would be abandoned by lunch.',
    solution: 'The map is the interface. Tap a row, pick a mark, move on. Notes are held on the device and sync when signal returns, and the office sees the same map.',
  },
  {
    slug: 'northlight',
    name: 'Northlight',
    industry: 'Architecture',
    art: 'north',
    details: ['720 170 560 640', '0 160 1000 620'],
    summary: 'A portfolio for an architecture practice that moves through each building as the light does.',
    services: 'Website Design, SEO & Performance',
    technologies: ['Next.js', 'Tailwind CSS', 'Headless CMS'],
    objective: 'Show buildings as places to be in, not trophies.',
    challenge: 'Architecture sites tend to be slow image walls with little to say about how a building is used.',
    solution: 'Each project runs from morning to evening. Scroll position sets the sun angle, and short notes explain the decisions behind what you are looking at.',
  },
  {
    slug: 'tidewater',
    name: 'Tidewater',
    industry: 'Ferry travel',
    art: 'tide',
    details: ['40 590 560 380', '560 180 900 560'],
    summary: 'Timetable and booking for an island ferry, with the next sailing answered before anything else.',
    services: 'Website Development, Web Applications',
    technologies: ['React', 'Node.js', 'REST APIs', 'Cloudflare'],
    objective: 'Answer “when is the next boat, and can I get on it?” in one glance.',
    challenge: 'Tides move the timetable daily, and most visits happen on a phone at the harbor.',
    solution: 'The home page is a live departure board. Choosing a sailing opens a three-step booking, and changes to a crossing appear at the top of every page.',
  },
];
