# FilmCity 🎬

نظام إدارة الأفلام مع لوحة تحكم متقدمة

## المميزات

- 🎥 إدارة الأفلام الكاملة (إضافة، تعديل، حذف)
- 👥 نظام إدارة المشرفين مع الصلاحيات
- 📊 تتبع الزيارات مع تفاصيل (IP، الجهاز، الدولة)
- 🌍 دعم اللغتين العربية والإنجليزية
- 🗄️ قاعدة بيانات MySQL
- 🐳 Docker للنشر السريع
- 🔐 نظام مصادقة آمن

## التقنيات المستخدمة

- **Frontend**: Next.js 16.1.6 (App Router)
- **Database**: MySQL 8.0
- **ORM**: Prisma 6.19.2
- **Authentication**: NextAuth.js
- **UI**: Tailwind CSS
- **Containerization**: Docker & Docker Compose

## التثبيت والتشغيل

### المتطلبات

- Docker Desktop
- Node.js 20+

### خطوات التشغيل

1. استنساخ المشروع:
```bash
git clone https://github.com/saraa47258-cmd/filmcity.git
cd filmcity
```

2. إنشاء ملف `.env` في مجلد `app`:
```env
DATABASE_URL="mysql://filmcity:filmcity@db:3306/filmcity"
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3001"
ADMIN_EMAIL="admin@filmcity.local"
ADMIN_PASSWORD="your-password-here"
```

3. تشغيل المشروع:
```bash
cd app
docker compose up -d
```

4. الوصول للتطبيق:
- الموقع: http://localhost:3001
- لوحة الإدارة: http://localhost:3001/admin
- phpMyAdmin: http://localhost:8080

## البنية

```
filmcity/
├── app/
│   ├── app/                 # Next.js App Router
│   │   ├── [locale]/       # الصفحات متعددة اللغات
│   │   ├── admin/          # لوحة الإدارة
│   │   └── api/            # API Routes
│   ├── components/         # مكونات React
│   ├── lib/               # المكتبات والوظائف المساعدة
│   ├── prisma/            # Prisma Schema
│   └── docker-compose.yml # Docker configuration
└── README.md
```

## الصلاحيات

- **canManageMovies**: إدارة الأفلام
- **canManageAdmins**: إدارة المشرفين
- **canViewStats**: عرض الإحصائيات والزيارات

## المساهمة

المساهمات مرحب بها! يرجى فتح Issue أو Pull Request.

## الترخيص

MIT License

---

تم التطوير بواسطة FilmCity Team 🎬
