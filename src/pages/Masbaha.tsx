import { useState } from 'react';
import '../styles/masbaha.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faRotateLeft } from '@fortawesome/free-solid-svg-icons';

export const Masbaha = () => {
  const [count, setCount] = useState(0);
  const [target, setTarget] = useState(33);
  const [totalCount, setTotalCount] = useState(0);

  const increment = () => {
    if (count < target) {
      setCount(prev => prev + 1);
      setTotalCount(prev => prev + 1);
      if (navigator.vibrate) navigator.vibrate(40);
    } else {
      // تأثير عند الوصول للهدف
      setCount(0);
      if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
    }
  };

  const resetAll = () => {
    if (window.confirm('هل تريد إعادة تعيين العدادات؟')) {
      setCount(0);
      setTotalCount(0);
    }
  };

  return (
    <div className="masbaha-modern-container" dir="rtl">
      <div className="masbaha-main-card">
        
        {/* العلوية: الإحصائيات */}
        <div className="top-stats">
          <div className="total-box">
            <span>مجموع التسبيح</span>
            <strong>{totalCount}</strong>
          </div>
          <button className="icon-btn" onClick={resetAll}>
            <FontAwesomeIcon icon={faRotateLeft} />
          </button>
        </div>

        {/* عرض الرقم الكبير - منطقة الضغط */}
        <div className="click-area" onClick={increment}>
          <div className="counter-main">
            <h2 className="big-number">{count}</h2>
            <div className="target-indicator">
              <div 
                className="progress-bar" 
                style={{ width: `${(count / target) * 100}%` }}
              ></div>
              <span>الهدف الحالي: {target}</span>
            </div>
          </div>
          <p className="tap-instruction">اضغط في أي مكان للتسبيح</p>
        </div>

        {/* اختيار الأهداف */}
        <div className="target-grid">
          {[33, 99, 100, 1000].map(num => (
            <button 
              key={num} 
              className={target === num ? 'active' : ''}
              onClick={() => { setTarget(num); setCount(0); }}
            >
              {num}
            </button>
          ))}
        </div>

        {/* قائمة الأذكار المختصرة */}
        <div className="quick-zikr-list">
          {[
            { t: 'سُبْحَانَ اللهِ', c: 33 },
            { t: 'الْحَمْدُ للهِ', c: 33 },
            { t: 'أَسْتَغْفِرُ اللهَ', c: 100 }
          ].map((z, i) => (
            <button key={i} className="zikr-chip" onClick={() => { setTarget(z.c); setCount(0); }}>
              {z.t}
            </button>
          ))}
        </div>

      </div>
    </div>
  );
};