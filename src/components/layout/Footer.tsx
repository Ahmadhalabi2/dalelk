// Footer.tsx
import '../layout/footer.css';

export const Footer = () => {
  return (
    <footer className="main-footer" dir="rtl">
      <div className="footer-top-verse">
        ﴿ رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ ﴾
      </div>
      
      <div className="footer-links">
        <a href="/about">من نحن</a>
        <a href="/contact">اتصل بنا</a>
        <a href="/privacy">سياسة الخصوصية</a>
      </div>

      <div className="footer-info">
        <p>2024 الموقع الإسلامي - جميع الحقوق محفوظة</p>
        <span className="dua-text">نسأل الله أن ينفع بهذا العمل</span>
      </div>
    </footer>
  );
};