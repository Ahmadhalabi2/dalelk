import '../styles/about.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faQuran, faBookOpen, faBullseye } from '@fortawesome/free-solid-svg-icons';

export const About = () => {
  return (
    <div className="about-container" dir="rtl">
      <div className="about-hero">
        <div className="hero-icon">
          <FontAwesomeIcon icon={faQuran} />
        </div>
        <h1>من نحن</h1>
        <p className="main-desc">موقع إسلامي شامل يقدم القرآن الكريم والتفسير والأذكار بأسلوب حديث وسهل.</p>
      </div>

      <div className="about-grid">
        <section className="about-card">
          <div className="card-header">
            <FontAwesomeIcon icon={faBookOpen} className="card-icon" />
            <h2>رسالتنا</h2>
          </div>
          <p>نسعى لتقديم محتوى إسلامي موثوق، يعتمد على المصادر الصحيحة، مع توفير تجربة مستخدم سلسة تليق بجلال المحتوى القرآني.</p>
        </section>

        <section className="about-card">
          <div className="card-header">
            <FontAwesomeIcon icon={faBullseye} className="card-icon" />
            <h2>أهدافنا</h2>
          </div>
          <ul className="goals-list">
            <li><span>نشر علوم القرآن الكريم وتيسير قراءته.</span></li>
            <li><span>تسهيل الوصول لأمهات كتب التفسير بضغطة زر.</span></li>
            <li><span>إحياء سنة الأذكار اليومية في حياة المسلم.</span></li>
            <li><span>تطوير أدوات رقمية تساعد على الطاعة (كالمسبحة).</span></li>
          </ul>
        </section>
      </div>

      <footer className="about-footer">
        <p>تم تطوير هذا الموقع ليكون صدقة جارية ونفعاً للمسلمين في كل مكان.</p>
      </footer>
    </div>
  );
};