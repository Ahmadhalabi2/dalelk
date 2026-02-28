import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { quranApi } from '../services/quranApi';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faBookOpen } from '@fortawesome/free-solid-svg-icons';
import '../styles/SurahDetail.css';

interface Ayah {
  number: number;
  text: string;
  numberInSurah: number;
}

interface Surah {
  number: number;
  name: string;
  englishName: string;
  revelationType: string;
  numberOfAyahs: number;
  ayahs: Ayah[];
}

export const SurahDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [surah, setSurah] = useState<Surah | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSurah = async () => {
      setLoading(true);
      try {
        const data = await quranApi.getSurah(Number(id));
        setSurah(data);
      } catch (error) {
        console.error('خطأ في تحميل السورة:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchSurah();
    window.scrollTo(0, 0); // للعودة لأعلى الصفحة عند تغيير السورة
  }, [id]);

  if (loading) return <div className="loading-state">جاري تحميل كلام الله...</div>;
  if (!surah) return <div className="error-state">السورة غير موجودة</div>;

  return (
    <div className="surah-container" dir="rtl">
      {/* زر العودة والهيدر العلوي */}
      <div className="surah-nav">
        <button onClick={() => navigate('/quran')} className="back-btn">
          <FontAwesomeIcon icon={faArrowRight} /> العودة للفهرس
        </button>
      </div>

      <header className="surah-header">
        <div className="header-content">
          <FontAwesomeIcon icon={faBookOpen} className="header-icon" />
          <h1>{surah.name}</h1>
          <div className="surah-info-badge">
            <span>{surah.revelationType === 'Meccan' ? 'مكية' : 'مدنية'}</span>
            <span className="separator">|</span>
            <span>{surah.numberOfAyahs} آية</span>
          </div>
          <p className="english-name">{surah.englishName}</p>
        </div>
      </header>

      <main className="quran-paper">
        {/* إظهار البسملة إلا في سورة التوبة */}
        {surah.number !== 9 && (
          <div className="bismillah">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
        )}

        <div className="ayahs-text-container">
          {surah.ayahs.map((ayah) => {
            // تنظيف النص من البسملة المكررة في بداية السور من الـ API
            let cleanText = ayah.text;
            if (ayah.numberInSurah === 1 && surah.number !== 1 && surah.number !== 9) {
                cleanText = ayah.text.replace("بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", "");
            }

            return (
              <span key={ayah.number} className="ayah-wrapper">
                <span className="ayah-text">{cleanText}</span>
                <span className="ayah-number-end">
                  <span className="number">{ayah.numberInSurah}</span>
                </span>
              </span>
            );
          })}
        </div>
      </main>
    </div>
  );
};