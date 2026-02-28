import { Link } from 'react-router-dom';
import '../styles/home.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBookQuran, faBookOpen, faCircleNotch, faMoon, faClock, faPrayingHands } from '@fortawesome/free-solid-svg-icons';

export const Home = () => {
  return (
    <div className="home-container" dir="rtl">
      <div className="hero-section">
        <h1>بسم الله الرحمن الرحيم</h1>
        <p className="subtitle">موقعك الإسلامي الشامل للقرآن الكريم والأذكار</p>
        
       </div>

      <div className="quran-verse">
        <p>﴿ إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ ﴾</p>
        <span>سورة الحجر - آية 9</span>
      </div>

      <div className="features-grid">
        <div className="feature-card">
          <div className="icon"><FontAwesomeIcon icon={faBookQuran} /></div>
          <h3>القرآن الكريم</h3>
          <p>اقرأ القرآن الكريم كاملاً مع إمكانية الاستماع والتفسير</p>
          <Link to="/quran">ابدأ القراءة</Link>
        </div>

        <div className="feature-card">
          <div className="icon"><FontAwesomeIcon icon={faBookOpen} /></div>
          <h3>التفسير</h3>
          <p>تفاسير متعددة من كبار العلماء لفهم معاني القرآن</p>
          <Link to="/tafseer">استكشف التفاسير</Link>
        </div>

        <div className="feature-card">
          <div className="icon"><FontAwesomeIcon icon={faCircleNotch} /></div>
          <h3>المسبحة الإلكترونية</h3>
          <p>سبّح الله بمسبحة رقمية مع عدادات متعددة</p>
          <Link to="/masbaha">ابدأ التسبيح</Link>
        </div>

        <div className="feature-card">
          <div className="icon"><FontAwesomeIcon icon={faPrayingHands} /></div>
          <h3>الأذكار اليومية</h3>
          <p>أذكار الصباح والمساء والنوم وأذكار متنوعة</p>
          <Link to="/azkar">تصفح الأذكار</Link>
        </div>

        <div className="feature-card">
          <div className="icon"><FontAwesomeIcon icon={faClock} /></div>
          <h3>أوقات الصلاة</h3>
          <p>معرفة مواقيت الصلاة حسب موقعك</p>
          <Link to="/prayer-times">مواقيت الصلاة</Link>
        </div>

        <div className="feature-card">
          <div className="icon"><FontAwesomeIcon icon={faMoon} /></div>
          <h3>الأدعية المأثورة</h3>
          <p>مجموعة من الأدعية النبوية الصحيحة</p>
          <Link to="/duaa">الأدعية</Link>
        </div>
      </div>
    </div>
  );
};
