import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { quranApi } from '../services/quranApi';
import type { Surah } from '../types';
import '../styles/Quran.css';

export const Quran = () => {
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSurahs = async () => {
      try {
        const data = await quranApi.getAllSurahs();
        setSurahs(data);
      } catch (error) {
        console.error('خطأ في تحميل السور:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchSurahs();
  }, []);

  if (loading) return <div dir="rtl">جاري التحميل...</div>;

  return (
  <div className="quran-page-container" dir="rtl">
    <div className="quran-header">
      <h1>الفهرس القرآني</h1>
    </div>

    <div className="surah-grid">
      {surahs.map((surah) => (
        <Link to={`/quran/${surah.number}`} key={surah.number} className="surah-card">
          <div className="surah-link">
            <div className="surah-number">
              {surah.number}
            </div>
            
            <div className="surah-info">
              <span className="surah-name-ar">{surah.name}</span>
              <span className="surah-details-en">
                {surah.englishName} • {surah.revelationType === 'Meccan' ? 'مكية' : 'مدنية'}
              </span>
            </div>

            <div className="ayah-count">
              {surah.numberOfAyahs} آية
            </div>
          </div>
        </Link>
      ))}
    </div>
  </div>

  );
};
