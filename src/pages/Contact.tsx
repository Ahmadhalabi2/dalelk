import { useState } from 'react';
import '../styles/Contact.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faEnvelope, faMessage, faPaperPlane } from '@fortawesome/free-solid-svg-icons';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // يمكنك هنا إضافة منطق إرسال البيانات الفعلي
    alert('تم إرسال رسالتك بنجاح، شكراً لتواصلك معنا.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="contact-wrapper" dir="rtl">
      <div className="contact-card">
        <div className="contact-header">
          <h1>اتصل بنا</h1>
          <p>يسعدنا دائماً استقبال استفساراتكم واقتراحاتكم</p>
        </div>

        <form onSubmit={handleSubmit} className="contact-form">
          <div className="form-group">
            <label>
              <FontAwesomeIcon icon={faUser} className="field-icon" />
              الاسم الكامل
            </label>
            <input
              type="text"
              placeholder="مثال: محمد أحمد"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
            />
          </div>

          <div className="form-group">
            <label>
              <FontAwesomeIcon icon={faEnvelope} className="field-icon" />
              البريد الإلكتروني
            </label>
            <input
              type="email"
              placeholder="example@mail.com"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
          </div>

          <div className="form-group">
            <label>
              <FontAwesomeIcon icon={faMessage} className="field-icon" />
              رسالتك
            </label>
            <textarea
              placeholder="اكتب رسالتك هنا بكل وضوح..."
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              required
            />
          </div>

          <button type="submit" className="submit-btn">
            <span>إرسال الرسالة</span>
            <FontAwesomeIcon icon={faPaperPlane} className="btn-icon" />
          </button>
        </form>
      </div>
    </div>
  );
};