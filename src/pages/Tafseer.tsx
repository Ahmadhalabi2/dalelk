import { useState, useEffect } from 'react';
import '../styles/tafseer.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faSpinner, faQuoteRight, faBookOpen } from '@fortawesome/free-solid-svg-icons';

export const Tafseer = () => {
  const [surahNumber, setSurahNumber] = useState('1');
  const [ayahNumber, setAyahNumber] = useState('1');
  // تصحيح المعرف الافتراضي ليطابق القائمة الجديدة
  const [selectedTafseer, setSelectedTafseer] = useState('ar.saadi'); 
  const [result, setResult] = useState<{ ayah: string, text: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [surahs, setSurahs] = useState<{ number: number, name: string }[]>([]);

  // قائمة المعرفات الصحيحة المقبولة في الـ API
  const tafaseerList = [
    { id: 'ar.saadi', name: 'تفسير السعدي' },
    { id: 'ar.jalalayn', name: 'تفسير الجلالين' },
    { id: 'ar.muyassar', name: 'التفسير الميسر' }
  ];

  useEffect(() => {
    const fetchSurahs = async () => {
      try {
        const response = await fetch('https://api.alquran.cloud/v1/surah');
        const data = await response.json();
        setSurahs(data.data);
      } catch (error) {
        console.error("خطأ في جلب السور", error);
      }
    };
    fetchSurahs();
  }, []);

  const handleSearch = async () => {
    setLoading(true);
    setResult(null);

    try {
      // الرابط الآن يستخدم المعرفات المصححة
      const url = `https://api.alquran.cloud/v1/ayah/${surahNumber}:${ayahNumber}/editions/quran-simple,${selectedTafseer}`;
      const response = await fetch(url);
      const data = await response.json();

      if (data.status === 'OK' && data.data) {
        // التحقق مما إذا كان التفسير هو نفسه نص الآية (حالة خطأ في الـ API)
        const ayahText = data.data[0].text;
        const tafseerText = data.data[1].text;

        if (ayahText === tafseerText) {
          throw new Error('لم يتم العثور على التفسير، جرب مفسراً آخر');
        }

        setResult({
          ayah: ayahText,
          text: tafseerText
        });
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'حدث خطأ في جلب البيانات';
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="tafseer-container" dir="rtl">
      <h1><FontAwesomeIcon icon={faBookOpen} /> التفسير وعلوم القرآن</h1>
      
      <div className="search-section">
        <div className="search-inputs">
          <div className="input-group">
            <label>السورة:</label>
            <select value={surahNumber} onChange={(e) => setSurahNumber(e.target.value)}>
              {surahs.map((surah) => (
                <option key={surah.number} value={surah.number}>{surah.name}</option>
              ))}
            </select>
          </div>

          <div className="input-group">
            <label>الآية:</label>
            <input
              type="number"
              min="1"
              value={ayahNumber}
              onChange={(e) => setAyahNumber(e.target.value)}
            />
          </div>
        </div>
        
        <div className="tafaseer-selector">
          {tafaseerList.map((t) => (
            <button 
              key={t.id}
              className={selectedTafseer === t.id ? 'active' : ''} 
              onClick={() => setSelectedTafseer(t.id)}
            >
              {t.name}
            </button>
          ))}
        </div>

        <button className="search-btn" onClick={handleSearch} disabled={loading}>
          {loading ? <FontAwesomeIcon icon={faSpinner} spin /> : <><FontAwesomeIcon icon={faSearch} /> عرض التفسير</>}
        </button>
      </div>

      {result && (
        <div className="result-card">
          <div className="ayah-box">
             <FontAwesomeIcon icon={faQuoteRight} className="quote-icon" />
             <p className="ayah-text">{result.ayah}</p>
          </div>
          <div className="tafseer-box">
            <h3>نص التفسير:</h3>
            <p className="tafseer-text">{result.text}</p>
          </div>
        </div>
      )}
    </div>
  );
};