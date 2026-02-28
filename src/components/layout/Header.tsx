// Header.tsx
import { Link, useLocation } from 'react-router-dom';
import '../layout/header.css';

export const Header = () => {
  const location = useLocation();

  return (
    <header className="main-header" dir="rtl">
      <div className="nav-container">
        <Link to="/" className="logo-link">
          <div className="logo">نور الهدى</div>
        </Link>
        <nav className="nav-menu">
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>الرئيسية</Link>
          <Link to="/quran" className={location.pathname === '/quran' ? 'active' : ''}>القرآن</Link>
          <Link to="/tafseer" className={location.pathname === '/tafseer' ? 'active' : ''}>التفسير</Link>
          <Link to="/masbaha" className={location.pathname === '/masbaha' ? 'active' : ''}>المسبحة</Link>
          <Link to="/azkar" className={location.pathname === '/azkar' ? 'active' : ''}>الأذكار</Link>
          <Link to="/about" className={location.pathname === '/about' ? 'active' : ''}>من نحن</Link>
          <Link to="/contact" className={location.pathname === '/contact' ? 'active' : ''}>اتصل بنا</Link>
        </nav>
      </div>
    </header>
  );
};