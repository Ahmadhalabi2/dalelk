import { useState } from 'react';
import '../styles/azkar.css';

export const Azkar = () => {
  const [activeTab, setActiveTab] = useState('morning');

  const azkarData = {
    morning: [
      {
        text: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ',
        count: 1,
        benefit: 'من قالها حين يصبح أدى شكر يومه',
        reference: 'رواه مسلم'
      },
      {
        text: 'اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ',
        count: 1,
        benefit: 'ذكر عظيم للصباح',
        reference: 'رواه الترمذي'
      },
      {
        text: 'أَصْبَحْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ',
        count: 1,
        benefit: 'تجديد الإيمان كل صباح',
        reference: 'رواه أحمد'
      }
    ],
    evening: [
      {
        text: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ',
        count: 1,
        benefit: 'من قالها حين يمسي أدى شكر ليلته',
        reference: 'رواه مسلم'
      },
      {
        text: 'اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ نُصْبِحُ، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ',
        count: 1,
        benefit: 'ذكر عظيم للمساء',
        reference: 'رواه الترمذي'
      },
      {
        text: 'آيَةُ الْكُرْسِيِّ: اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ...',
        count: 1,
        benefit: 'من قرأها حين يمسي أجير من الجن حتى يصبح',
        reference: 'رواه البخاري'
      }
    ],
    sleep: [
      {
        text: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
        count: 1,
        benefit: 'ذكر النوم',
        reference: 'رواه البخاري'
      },
      {
        text: 'اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ',
        count: 3,
        benefit: 'الوقاية من عذاب القبر',
        reference: 'رواه أبو داود'
      },
      {
        text: 'قُلْ هُوَ اللَّهُ أَحَدٌ (الإخلاص كاملة)',
        count: 3,
        benefit: 'تعدل ثلث القرآن',
        reference: 'رواه البخاري'
      }
    ],
    general: [
      {
        text: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
        count: 100,
        benefit: 'من قالها في يوم مائة مرة حطت خطاياه',
        reference: 'رواه البخاري'
      },
      {
        text: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
        count: 10,
        benefit: 'كانت له عدل عشر رقاب',
        reference: 'رواه البخاري'
      },
      {
        text: 'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ',
        count: 100,
        benefit: 'كان النبي يستغفر في اليوم مائة مرة',
        reference: 'رواه البخاري'
      }
    ]
  };

  const tabs = [
    { key: 'morning', label: 'أذكار الصباح' },
    { key: 'evening', label: 'أذكار المساء' },
    { key: 'sleep', label: 'أذكار النوم' },
    { key: 'general', label: 'أذكار عامة' }
  ];

  return (
    <div className="azkar-container" dir="rtl">
      <h1>الأذكار</h1>
      
      <div className="azkar-tabs">
        {tabs.map(tab => (
          <button
            key={tab.key}
            className={`tab-button ${activeTab === tab.key ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="azkar-section">
        {azkarData[activeTab as keyof typeof azkarData].map((zikr, index) => (
          <div key={index} className="zikr-card">
            <p className="arabic-text">{zikr.text}</p>
            <span className="count">العدد: {zikr.count}</span>
            <p className="benefit">{zikr.benefit}</p>
            <p className="reference">{zikr.reference}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
