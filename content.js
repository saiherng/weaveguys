/* Everything you are likely to edit lives here. */
window.SITE = {
  // Leave a value null and the site says it is still to be added. Nothing is invented.
  email: null,                 // 'hello@…'
  social: { Instagram: null, LinkedIn: null, Dribbble: null, GitHub: null },
  formEndpoint: null,          // URL that accepts a JSON POST and emails you. Null = the form offers a copy of the inquiry.
  owner: 'Weaveguys'
};

window.SERVICES = [
  { id: 'svc-design', t: 'Website Design', weave: 'Plain weave', why: 'One over, one under. The simplest structure there is, with nothing to hide behind.',
    s: 'A site that looks like your business and nobody else’s, designed around what visitors came to do.',
    l: ['Custom website design', 'UI/UX design', 'Responsive layouts', 'Design systems', 'Wireframing and prototyping'],
    o: 'We design the whole experience before anyone writes production code: what each page is for, what it says first, and how it behaves on a phone in one hand.',
    p: ['The current site no longer matches the quality of the business', 'Visitors leave without understanding the offer', 'Every new page looks slightly different from the last'],
    d: ['Wireframes and page structure', 'Desktop and mobile designs', 'Clickable prototype', 'Component library and style guide'],
    k: ['Designed from your content, not a theme', 'Accessible color and type from the start', 'States for hover, focus, loading and error'],
    x: ['React', 'Next.js', 'Tailwind CSS'], a: ['Company websites', 'Launch and campaign pages', 'Redesigns of existing sites'], c: 'Start a design project' },
  { id: 'svc-development', t: 'Website Development', weave: '2/2 twill', why: 'The weave in denim: each row steps one thread along, so strain is shared across the cloth.',
    s: 'Front end, back end and CMS built by hand, so the site is quick to load and easy to change.',
    l: ['Custom frontend development', 'Backend development', 'CMS integration', 'Full-stack development', 'API integrations'],
    o: 'We turn designs, ours or yours, into a site your team can run. That covers the interface, the content system behind it and the services it talks to.',
    p: ['Publishing a simple change needs a developer', 'The site breaks when a plugin updates', 'Tools that should share data do not'],
    d: ['Production website', 'CMS set up around your content', 'Documented source code', 'Deployment and handoff session'],
    k: ['Server rendering or static pages where they help', 'Typed, reviewed, reusable components', 'Preview links for every change'],
    x: ['React', 'Next.js', 'TypeScript', 'Python', 'Django', 'Node.js', 'WordPress', 'Wagtail'], a: ['Marketing sites with a CMS', 'Multi-language sites', 'Rebuilds of slow or fragile sites'], c: 'Start a development project' },
  { id: 'svc-commerce', t: 'E-commerce Development', short: 'E-commerce', weave: 'Basket weave', why: 'Threads travel in pairs, over and under together, the way product and payment have to.',
    s: 'Online stores where finding, choosing and paying each take as few steps as possible.',
    l: ['Online store development', 'Shopping cart experiences', 'Payment integrations', 'Product management', 'Conversion-focused optimization'],
    o: 'We design and build the path from product page to paid order, then the admin side that keeps stock, prices and orders in shape.',
    p: ['Shoppers abandon the cart at checkout', 'Product updates take too long', 'The store template cannot do what you sell'],
    d: ['Storefront design and build', 'Cart and checkout', 'Payment provider integration', 'Product and order management'],
    k: ['Checkout usable by keyboard and on small screens', 'Clear delivery and return details before payment', 'Measurable events at each step'],
    x: ['Next.js', 'TypeScript', 'Django', 'REST APIs', 'WordPress'], a: ['Direct-to-customer brands', 'Made-to-order products', 'Trade and wholesale catalogs'], c: 'Start a store project' },
  { id: 'svc-apps', t: 'Web Applications', weave: 'Herringbone', why: 'A twill that reverses direction at set points. Regular rules, complex result.',
    s: 'Dashboards, SaaS products and internal tools that replace the spreadsheet everyone is afraid to touch.',
    l: ['Custom web applications', 'SaaS platforms', 'Dashboards', 'Internal business tools', 'Workflow automation'],
    o: 'We map how the work happens today, agree on the smallest useful version, and build it so more can be added without starting over.',
    p: ['Critical work lives in one person’s spreadsheet', 'Staff retype the same data in several systems', 'Off-the-shelf software fits only half the job'],
    d: ['Product scope and user flows', 'Interface design', 'Application, database and API', 'Roles, permissions and audit needs'],
    k: ['Released in usable stages', 'Access control designed in, not added later', 'Automated tests on the paths that matter'],
    x: ['React', 'TypeScript', 'Python', 'Django', 'Node.js', 'Docker', 'AWS'], a: ['Customer portals', 'Booking and scheduling', 'Reporting dashboards'], c: 'Start an application project' },
  { id: 'svc-support', t: 'Website Maintenance & Support', short: 'Maintenance & Support', weave: 'Satin', why: 'Long, unbroken floats give a smooth face. The work that holds it is on the back.',
    s: 'Someone who knows your site, keeps it current and picks up when something breaks.',
    l: ['Website updates', 'Security and performance monitoring', 'Bug fixes', 'Technical support', 'Ongoing improvements'],
    o: 'After launch we can look after updates, monitoring and fixes, and set aside time for improvements. Scope and response times are agreed in writing for each client.',
    p: ['Nobody is responsible for updates', 'Problems are found by customers first', 'Small fixes wait for months'],
    d: ['Agreed update schedule', 'Uptime and error monitoring', 'Backups with tested restores', 'Prioritized improvement list'],
    k: ['Changes tested before they go live', 'One place to ask for help', 'Plain-language record of what was done'],
    x: ['WordPress', 'Wagtail', 'Cloudflare', 'Vercel', 'AWS'], a: ['Sites we built', 'Sites we inherit, after a review', 'Teams without an in-house developer'], c: 'Ask about support' },
  { id: 'svc-seo', t: 'SEO & Performance Optimization', short: 'SEO & Performance', weave: 'Rib', why: 'Alternating bands with structure you can feel. Search engines read structure too.',
    s: 'Faster pages with a structure that search engines and screen readers can both follow.',
    l: ['Technical SEO', 'Core Web Vitals', 'Page speed optimization', 'Search-friendly architecture', 'Accessibility improvements'],
    o: 'We measure first, fix what costs visitors the most, then measure again. No one can promise a ranking, so we report on what we changed and what it did.',
    p: ['Pages are slow on real phones', 'Good content is not being indexed', 'An accessibility review turned up problems'],
    d: ['Technical audit in priority order', 'Speed and Core Web Vitals fixes', 'Metadata and structured data', 'Before-and-after measurements'],
    k: ['Tested on mid-range phones', 'Fixes made in the code, not with a plugin', 'Accessibility checked by hand as well as by tool'],
    x: ['Next.js', 'Cloudflare', 'Vercel', 'WordPress'], a: ['Site migrations', 'Slow content sites', 'Stores with large catalogs'], c: 'Ask for a site review' }
];

window.PROJECTS = [
  { id: 'work-halden', n: 'Halden', ind: 'Ceramics retail', cat: ['Website design', 'E-commerce'], art: 'halden',
    s: 'A store for a small ceramics maker, where each glaze sets the color of the page around it.',
    sv: 'Website Design, E-commerce', tx: ['Next.js', 'TypeScript', 'REST APIs'],
    obj: 'Sell a small, changing range without making it feel like a supermarket shelf.',
    ch: 'Handmade pieces vary, stock is often one or two, and color is hard to judge on a screen.',
    so: 'One piece per screen, shown large on a ground mixed from its own glaze. Stock and firing notes sit beside the price, and the cart opens without leaving the page.' },
  { id: 'work-fieldnote', n: 'Fieldnote', ind: 'Agriculture software', cat: ['Web applications', 'Development'], art: 'field',
    s: 'A mapping dashboard that lets orchard managers log what they see, row by row, while standing in it.',
    sv: 'Web Applications, Website Development', tx: ['React', 'TypeScript', 'Django', 'Docker'],
    obj: 'Replace paper scouting notes with something quicker than paper.',
    ch: 'Gloves, glare and patchy signal. A dashboard made for an office would be abandoned by lunch.',
    so: 'The map is the interface. Tap a row, pick a mark, move on. Notes are held on the device and sync when signal returns, and the office sees the same map.' },
  { id: 'work-northlight', n: 'Northlight', ind: 'Architecture', cat: ['Website design'], art: 'north',
    s: 'A portfolio for an architecture practice that moves through each building as the light does.',
    sv: 'Website Design, SEO & Performance', tx: ['Next.js', 'Tailwind CSS', 'Headless CMS'],
    obj: 'Show buildings as places to be in, not trophies.',
    ch: 'Architecture sites tend to be slow image walls with little to say about how a building is used.',
    so: 'Each project runs from morning to evening. Scroll position sets the sun angle, and short notes explain the decisions behind what you are looking at.' },
  { id: 'work-tidewater', n: 'Tidewater', ind: 'Ferry travel', cat: ['Development', 'Web applications'], art: 'tide',
    s: 'Timetable and booking for an island ferry, with the next sailing answered before anything else.',
    sv: 'Website Development, Web Applications', tx: ['React', 'Node.js', 'REST APIs', 'Cloudflare'],
    obj: 'Answer “when is the next boat, and can I get on it?” in one glance.',
    ch: 'Tides move the timetable daily, and most visits happen on a phone at the harbor.',
    so: 'The home page is a live departure board. Choosing a sailing opens a three-step booking, and changes to a crossing appear at the top of every page.' }
];

window.FAQ = [
  ['How much does a website cost?', 'It depends on the number of page types, the features and how much content needs preparing. Every project is quoted after a first conversation, with the scope written down beside the price. The budget ranges on the form help us suggest an approach that fits.'],
  ['How long does a website take to build?', 'Scope, content and feedback time decide it. You get a schedule with dates in the proposal, and we tell you early if anything threatens it.'],
  ['Do you work with small businesses?', 'Yes. If a full custom build is more than you need right now, we will say so and suggest a smaller first step.'],
  ['Can you redesign an existing website?', 'Yes. We start by finding out what already works, so useful content and search traffic are carried over rather than lost.'],
  ['Will my website work on mobile devices?', 'Yes. Layouts are designed for phones, tablets and desktops, and tested on real devices before launch.'],
  ['Will I be able to update my own website?', 'If you want to, yes. We can set up a content management system around the things you change most, and show your team how to use it.'],
  ['Do you provide hosting?', 'We can set up hosting with a provider such as Vercel, AWS or Cloudflare. Who holds the account and pays for it is agreed in the proposal.'],
  ['Do you provide ongoing maintenance?', 'Yes, as a separate agreement that sets out what is covered and how quickly we respond.'],
  ['Can you integrate third-party services?', 'Usually. Payments, booking, email, CRM and analytics tools are common requests. We check that the service has a suitable API before committing.'],
  ['What happens after the website launches?', 'We watch for problems, fix defects as set out in the agreement and hand over access and documentation. From there you can run it yourself or keep us involved.'],
  ['Do you offer custom web applications?', 'Yes, including dashboards, customer portals, internal tools and SaaS products.'],
  ['How do I get started?', 'Fill in the project form. The more you can say about the goal, the more useful our first reply will be. You do not need a finished brief.']
];

/* Demo project artwork. Original vector scenes; k makes ids unique per copy. */
(() => {
  let k = 0;
  const T = (x, y, s, t, f, w = 600, a = '') => `<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" fill="${f}" letter-spacing="${-s * .03}" font-family="Mona,Arial,sans-serif" ${a}>${t}</text>`;
  const A = {
    halden() { const i = 'a' + ++k, v = 'M-70-560C-70-600 70-600 70-560C62-500 60-470 92-420C190-300 180-90 96 0L-96 0C-180-90-190-300-92-420C-60-470-62-500-70-560Z', b = 'M-170-190C-170-60-90 0-60 0L60 0C90 0 170-60 170-190Z';
      return `<defs><linearGradient id="${i}" x1="0" x2="1"><stop offset="0" stop-color="#f7e3cb"/><stop offset=".45" stop-color="#e3a77f"/><stop offset="1" stop-color="#7d2f1c"/></linearGradient><linearGradient id="${i}b" x1="0" x2="1"><stop offset="0" stop-color="#dfe9e4"/><stop offset=".5" stop-color="#7fa59a"/><stop offset="1" stop-color="#214a45"/></linearGradient><linearGradient id="${i}c" x1="0" x2="1"><stop offset="0" stop-color="#5b3a33"/><stop offset="1" stop-color="#1d1112"/></linearGradient></defs>
      <rect width="1600" height="1000" fill="#c9573a"/><path d="M0 700H1600V1000H0Z" fill="#a93f28"/><circle cx="960" cy="420" r="330" fill="#e07a52"/>
      <g transform="translate(960 790)"><path d="M-90 0L640 90L640 150L-40 10Z" fill="#7a2718" opacity=".55"/><path d="${v}" fill="url(#${i})"/><path d="M-96 0C-150-60-182-170-158-290C-60-250 60-250 160-292C182-170 150-60 96 0Z" fill="#8c3a25" opacity=".55"/><path d="M-40-540C-46-490-50-460-78-410C-130-330-150-240-140-160C-120-300-60-380-36-430C-20-470-24-510-24-545Z" fill="#fff" opacity=".5"/><ellipse cx="0" cy="-566" rx="70" ry="16" fill="#5f2114"/></g>
      <g transform="translate(1290 850)"><path d="M-60 0L420 60L420 100L-20 8Z" fill="#7a2718" opacity=".5"/><path d="${b}" fill="url(#${i}b)"/><ellipse cx="0" cy="-190" rx="170" ry="32" fill="#1f423e"/></g>
      <g transform="translate(640 860) scale(.62)"><path d="${b}" fill="url(#${i}c)"/><ellipse cx="0" cy="-190" rx="170" ry="32" fill="#120a0a"/></g>
      ${T(70, 110, 40, 'Halden', '#fff3e6', 700)}${T(1250, 106, 26, 'Shop &#160; Glazes &#160; Cart 1', '#fff3e6', 500)}
      ${T(70, 420, 150, 'Tall', '#fff3e6', 640)}${T(70, 555, 150, 'vessel', '#fff3e6', 640)}${T(74, 630, 28, 'Ash glaze over iron clay. 2 left.', '#ffdcc6', 440)}
      <rect x="70" y="690" width="250" height="72" rx="36" fill="#fff3e6"/>${T(112, 736, 27, 'Add to cart', '#8c3a25', 620)}<circle cx="374" cy="726" r="24" fill="#e3a77f" stroke="#fff3e6" stroke-width="4"/><circle cx="436" cy="726" r="24" fill="#7fa59a"/><circle cx="498" cy="726" r="24" fill="#2a1817"/>`; },
    field() { const i = 'f' + ++k; let r = ''; const plots = [['M430 0H820L760 380L380 330Z', '#5e7f3a', 12], ['M850 0H1240L1190 420L790 385Z', '#89a34a', -8], ['M370 362L755 412L700 1000H290Z', '#3f6334', 7], ['M785 416L1185 452L1130 1000H730Z', '#c7a94b', 5]];
      plots.forEach(([d, c, a], n) => { let l = ''; for (let q = -10; q < 60; q++) l += `<path d="M${280 + q * 26} -100L${280 + q * 26 + a * 14} 1100" stroke="#0c1c12" stroke-opacity=".34" stroke-width="9" stroke-dasharray="${13 + n * 3} 9" stroke-linecap="round"/>`; r += `<clipPath id="${i}${n}"><path d="${d}"/></clipPath><path d="${d}" fill="${c}"/><g clip-path="url(#${i}${n})">${l}</g>`; });
      return `<rect width="1600" height="1000" fill="#16291c"/><path d="M300 0H1260L1150 1000H200Z" fill="#8a7a52"/>${r}<path d="M1300-20C1220 260 1330 480 1230 1020" fill="none" stroke="#3a7f95" stroke-width="46"/>
      <path d="M785 416L1185 452L1130 1000H730Z" fill="none" stroke="#fff" stroke-width="6"/>
      ${[[880, 560], [1010, 640], [930, 800]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="24" fill="#f3f1e2"/><circle cx="${x}" cy="${y}" r="11" fill="#d24a2c"/>`).join('')}
      <rect x="0" y="0" width="330" height="1000" fill="#0f1d14"/>${T(40, 92, 38, 'Fieldnote', '#f3f1e2', 700)}${['North block', 'Creek rows', 'Old pears', 'South block'].map((t, n) => `<rect x="24" y="${160 + n * 86}" width="282" height="70" rx="12" fill="${n === 3 ? '#c7a94b' : '#1a3022'}"/>${T(48, 204 + n * 86, 26, t, n === 3 ? '#16210f' : '#cfdac8', 540)}`).join('')}
      <rect x="1220" y="540" width="340" height="420" rx="22" fill="#f3f1e2"/>${T(1252, 604, 34, 'South block', '#16210f', 680)}${T(1252, 644, 23, 'Row 14, three marks', '#5b6553', 450)}
      ${[['Scab on leaf', '#d24a2c', 200], ['Fruit set good', '#5e7f3a', 262], ['Needs thinning', '#c7a94b', 140]].map(([t, c, w], n) => `${T(1252, 710 + n * 72, 23, t, '#16210f', 540)}<rect x="1252" y="${724 + n * 72}" width="276" height="12" rx="6" fill="#d9d8c6"/><rect x="1252" y="${724 + n * 72}" width="${w}" height="12" rx="6" fill="${c}"/>`).join('')}`; },
    north() { const i = 'n' + ++k; let win = ''; for (let c = 0; c < 6; c++) for (let r = 0; r < 4; r++) win += `<path d="M${760 + c * 92} ${300 + r * 128 - c * 10}l64-7v92l-64 7z" fill="${(c * 3 + r) % 5 === 1 ? '#f4c98a' : '#31404d'}"/><path d="M${760 + c * 92} ${300 + r * 128 - c * 10}l64-7v14l-64 40z" fill="#1c2731" opacity=".6"/>`;
      return `<defs><linearGradient id="${i}" y2="1" x2="0"><stop stop-color="#9fb4c4"/><stop offset="1" stop-color="#f0dcc4"/></linearGradient><linearGradient id="${i}s" x2="1"><stop stop-color="#e9e6df"/><stop offset="1" stop-color="#cfd0cd"/></linearGradient></defs><rect width="1600" height="1000" fill="url(#${i})"/><circle cx="420" cy="560" r="86" fill="#fff4e0"/>
      <path d="M0 760C200 700 380 740 560 700S980 720 1600 660V1000H0Z" fill="#8496a1"/>
      <path d="M700 250L1330 180V830H700Z" fill="url(#${i}s)"/><path d="M700 250L560 330V830H700Z" fill="#6f7f8b"/>${win}<path d="M1330 180L1600 270V830H1330Z" fill="#59707f"/><path d="M1330 180L1600 270V420L1330 640Z" fill="#40535f"/>
      <path d="M600 830L500 1000H1600V830Z" fill="#b9b3a6"/><path d="M1330 830H1600V1000H1180Z" fill="#7c8288"/><path d="M700 830L560 1000H960L1330 830Z" fill="#97958f"/>
      <g fill="#22303a"><circle cx="905" cy="800" r="11"/><path d="M892 815h26l5 60h-10l-6 42h-14l-2-42h-6z"/></g>
      ${T(70, 110, 38, 'Northlight', '#1c2731', 700)}${T(70, 320, 128, 'Library', '#1c2731', 300)}${T(70, 436, 128, 'on a slope', '#1c2731', 300)}
      ${T(70, 922, 26, '4:10 pm', '#1c2731', 640)}<path d="M200 914H620" stroke="#1c2731" stroke-width="3"/><circle cx="478" cy="914" r="13" fill="#1c2731"/>${T(644, 922, 26, 'Dusk', '#1c2731', 440)}`; },
    tide() { const i = 't' + ++k; let w = ''; for (let r = 0; r < 9; r++) { let d = `M-40 ${520 + r * 62}`; for (let c = 0; c < 18; c++) d += `q25 ${-16 - r * 1.6} 50 0t50 0`; w += `<path d="${d}V1100H-40Z" fill="${['#2c7f9e', '#277594', '#226a89', '#1d5f7e', '#185472', '#144a66', '#103f59', '#0c354c', '#092b3f'][r]}" transform="translate(${r % 2 * -36} 0)"/>`; }
      return `<defs><linearGradient id="${i}" y2="1" x2="0"><stop stop-color="#ffcf9a"/><stop offset="1" stop-color="#f7e8cf"/></linearGradient></defs><rect width="1600" height="1000" fill="url(#${i})"/><path d="M0 470C160 380 260 420 380 360S640 440 760 470V560H0Z" fill="#6f8f8a"/><path d="M1100 480C1240 420 1380 440 1600 370V560H1100Z" fill="#8fa79d"/>
      <g transform="translate(700 270)"><path d="M0 190H640L560 330H70Z" fill="#f7f3ea"/><path d="M42 262H600L560 330H70Z" fill="#d6402b"/><path d="M90 110H500V190H70Z" fill="#fffdf6"/><path d="M150 44H400V110H140Z" fill="#f1ecdf"/><path d="M300-20H372V44H300Z" fill="#d6402b"/><path d="M300-20H372V4H300Z" fill="#17252e"/>${Array.from({ length: 9 }, (_, n) => `<rect x="${112 + n * 42}" y="132" width="26" height="28" rx="4" fill="#1d5f7e"/>`).join('')}<path d="M172 62H384V88H168Z" fill="#17252e"/></g>${w}
      ${T(70, 108, 38, 'Tidewater', '#17252e', 700)}${T(70, 292, 144, '14:35', '#17252e', 720)}${T(74, 348, 29, 'Next sailing. Space for cars.', '#4b4a42', 500)}
      <rect x="70" y="620" width="620" height="316" rx="24" fill="#f7f3ea"/>${[['14:35', 'Harbor to Skerry', 'Boarding', '#d6402b'], ['16:10', 'Harbor to Skerry', 'On time', '#1d5f7e'], ['18:20', 'Harbor to Holm', 'On time', '#1d5f7e']].map(([a, b, c, f], n) => `${T(106, 694 + n * 92, 38, a, '#17252e', 680)}${T(236, 692 + n * 92, 25, b, '#4b4a42', 480)}<rect x="504" y="${658 + n * 92}" width="150" height="50" rx="25" fill="${f}"/>${T(526, 691 + n * 92, 23, c, '#fff', 580)}`).join('')}`; }
  };
  window.art = (n, vb = '0 0 1600 1000', label = '') => `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${A[n]()}</svg>`;
})();
