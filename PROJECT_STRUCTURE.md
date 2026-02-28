# هيكلة المشروع

```
src/
├── assets/              # الملفات الثابتة
│   └── images/         # الصور
├── components/         # المكونات القابلة لإعادة الاستخدام
│   ├── common/        # مكونات مشتركة (Button, Input, etc.)
│   └── layout/        # مكونات التخطيط (Header, Footer, Sidebar)
├── features/          # ميزات المشروع (كل ميزة في مجلد منفصل)
├── pages/             # صفحات التطبيق
├── routes/            # إعدادات التوجيه
├── hooks/             # Custom React Hooks
├── services/          # API calls والخدمات الخارجية
├── types/             # TypeScript types/interfaces
└── utils/             # دوال مساعدة
```

## الاستخدام

### Components
- **common/**: مكونات UI قابلة لإعادة الاستخدام
- **layout/**: مكونات التخطيط الأساسية

### Features
كل ميزة في مجلد منفصل يحتوي على:
- المكونات الخاصة بها
- الـ hooks الخاصة بها
- الـ types الخاصة بها

### Pages
صفحات التطبيق الرئيسية

### Routes
إعدادات React Router

### Assets
الملفات الثابتة مثل الصور والأيقونات
