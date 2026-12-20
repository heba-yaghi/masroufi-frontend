# Masroufi Frontend (Vue.js 3 + Vite + Pinia + Vue Router)

واجهة أمامية منفصلة تماماً عن مشروع Laravel الخلفي، تم تحويلها من `dashboard.html` مع الحفاظ التام على الهوية البصرية (خط `Cairo`، اتجاه `RTL`، ألوان `brand` و`slateDark`، والرسوم البيانية التفاعلية `Chart.js`).

## خطوات التشغيل
1. فك الضغط عن المجلد بجانب مشروع Laravel (مثلاً `D:\masroufi-frontend`).
2. افتح الطرفية بداخل المجلد ونفّذ:
   ```bash
   npm install
   npm run dev
   ```
3. افتح الرابط `http://localhost:5173`.

## الربط مع Laravel API
تأكد من تفعيل `CORS` في مشروع Laravel (`config/cors.php`) للسماح بالطلبات القادمة من `http://localhost:5173`:
```php
'paths' => ['api/*', 'sanctum/csrf-cookie'],
'allowed_origins' => ['http://localhost:5173', 'http://127.0.0.1:5173'],
'allowed_headers' => ['*'],
'allowed_methods' => ['*'],
```
ويمكنك تعديل رابط الخادم الأساسي من ملف `.env` (`VITE_API_BASE_URL`) أو مباشرة من صفحة **التصنيفات والإعدادات** داخل الواجهة.
