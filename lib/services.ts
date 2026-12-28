export type Service = {
  slug: string;
  title: string;
  /** Used where the full title is too long. */
  short?: string;
  summary: string;
  overview: string;
  covers: string[];
  receives: string[];
  cta: string;
  /** The matching choice on the inquiry form. */
  formOption: string;
};

// Order matters: each service is drawn with the weave pattern at the same position in lib/patterns.ts.
export const services: Service[] = [
  {
    slug: 'design',
    title: 'Website Design',
    summary: 'A site that looks like your business and nobody else’s, designed around what visitors came to do.',
    overview: 'We design the whole experience before anyone writes production code: what each page is for, what it says first, and how it behaves on a phone in one hand.',
    covers: ['Custom website design', 'UI/UX design', 'Responsive layouts', 'Design systems', 'Wireframing and prototyping'],
    receives: ['Wireframes and page structure', 'Desktop and mobile designs', 'Clickable prototype', 'Component library and style guide'],
    cta: 'Start a design project',
    formOption: 'Website Design',
  },
  {
    slug: 'development',
    title: 'Website Development',
    summary: 'Front end, back end and CMS built by hand, so the site is quick to load and easy to change.',
    overview: 'We turn designs, ours or yours, into a site your team can run. That covers the interface, the content system behind it and the services it talks to.',
    covers: ['Custom frontend development', 'Backend development', 'CMS integration', 'Full-stack development', 'API integrations'],
    receives: ['Production website', 'CMS set up around your content', 'Documented source code', 'Deployment and handoff session'],
    cta: 'Start a development project',
    formOption: 'Website Development',
  },
  {
    slug: 'e-commerce',
    title: 'E-commerce Development',
    short: 'E-commerce',
    summary: 'Online stores where finding, choosing and paying each take as few steps as possible.',
    overview: 'We design and build the path from product page to paid order, then the admin side that keeps stock, prices and orders in shape.',
    covers: ['Online store development', 'Shopping cart experiences', 'Payment integrations', 'Product management', 'Conversion-focused optimization'],
    receives: ['Storefront design and build', 'Cart and checkout', 'Payment provider integration', 'Product and order management'],
    cta: 'Start a store project',
    formOption: 'E-commerce',
  },
  {
    slug: 'web-applications',
    title: 'Web Applications',
    summary: 'Dashboards, SaaS products and internal tools that replace the spreadsheet everyone is afraid to touch.',
    overview: 'We map how the work happens today, agree on the smallest useful version, and build it so more can be added without starting over.',
    covers: ['Custom web applications', 'SaaS platforms', 'Dashboards', 'Internal business tools', 'Workflow automation'],
    receives: ['Product scope and user flows', 'Interface design', 'Application, database and API', 'Roles, permissions and audit needs'],
    cta: 'Start an application project',
    formOption: 'Web Applications',
  },
  {
    slug: 'support',
    title: 'Website Maintenance & Support',
    short: 'Maintenance & Support',
    summary: 'Someone who knows your site, keeps it current and picks up when something breaks.',
    overview: 'After launch we can look after updates, monitoring and fixes, and set aside time for improvements. Scope and response times are agreed in writing for each client.',
    covers: ['Website updates', 'Security and performance monitoring', 'Bug fixes', 'Technical support', 'Ongoing improvements'],
    receives: ['Agreed update schedule', 'Uptime and error monitoring', 'Backups with tested restores', 'Prioritized improvement list'],
    cta: 'Ask about support',
    formOption: 'Maintenance',
  },
  {
    slug: 'seo',
    title: 'SEO & Performance Optimization',
    short: 'SEO & Performance',
    summary: 'Faster pages with a structure that search engines and screen readers can both follow.',
    overview: 'We measure first, fix what costs visitors the most, then measure again. No one can promise a ranking, so we report on what we changed and what it did.',
    covers: ['Technical SEO', 'Core Web Vitals', 'Page speed optimization', 'Search-friendly architecture', 'Accessibility improvements'],
    receives: ['Technical audit in priority order', 'Speed and Core Web Vitals fixes', 'Metadata and structured data', 'Before-and-after measurements'],
    cta: 'Ask for a site review',
    formOption: 'Other',
  },
];
