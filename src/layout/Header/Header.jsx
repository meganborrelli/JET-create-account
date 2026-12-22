import './Header.scss';

function Header() {
  return (
    <header className="site-header">
      <a href="/" className="site-header__logo" aria-label="Just Eat home">
        <img src="/assets/images/je-logo.svg" alt="Just Eat" />
      </a>
    </header>
  );
}

export default Header;