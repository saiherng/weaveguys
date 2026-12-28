import { Fragment } from 'react';
import Link from 'next/link';
import { ContactEmail } from './contact-email';

const columns: [string, [string, string][]][] = [
  ['Site', [['/services/', 'Services'], ['/work/', 'Work'], ['/account/', 'Your account'], ['/contact/#faq', 'Questions']]],
  ['Details', [['/privacy/', 'Privacy'], ['/terms/', 'Terms'], ['/cookies/', 'Cookies'], ['/accessibility/', 'Accessibility']]],
];

export function SiteFooter() {
  return (
    <footer>
      <div className="w">
        <div className="fg">
          <div>
            <p className="lead">Websites, stores and web applications for ambitious businesses.</p>
            <p style={{ marginTop: 24 }}><Link className="btn b" href="/contact/">Start a Project</Link></p>
          </div>
          {columns.map(([title, links]) => (
            <div key={title}>
              <h2>{title}</h2>
              {links.map(([href, text], i) => <Fragment key={href}>{i > 0 && <br />}<Link href={href}>{text}</Link></Fragment>)}
            </div>
          ))}
          <div><h2>Contact</h2><ContactEmail /></div>
        </div>
        <div className="wmk d" style={{ textTransform: 'none' }} aria-hidden="true">Weaveguys</div>
        <div className="fl"><span>© {new Date().getFullYear()} Weaveguys. All rights reserved.</span><span>Weave ideas into digital experiences.</span></div>
      </div>
    </footer>
  );
}
