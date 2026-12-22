
import './Footer.scss';

const footerLinks = [
  'Recommend a restaurant',
  'Signup a restaurant',
  'Jobs',
  'Terms of use',
  'Privacy statement',
  'Colophon',
  'Cookie statement',
  'Bug bounty',
  'News',
];

function Footer() {
  return (
    <footer className="site-footer">
      <nav
        className="site-footer__nav"
        aria-label="Footer navigation"
      >
        <ul className="site-footer__links">
          {footerLinks.map((link) => (
            <li className="site-footer__item" key={link}>
              <a className="site-footer__link" href="#">
                {link}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <p className="site-footer__copyright">
        © 2025 Takeaway.com
      </p>
    </footer>
  );
}

export default Footer;
