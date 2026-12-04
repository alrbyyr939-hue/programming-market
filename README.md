# Programming Market — MVP starter

واجهة عربية متجاوبة لسوق عالمي للخدمات البرمجية والتصميم الرقمي، مبنية باستخدام React + Vite + Supabase.

## ما يتضمنه المشروع
- واجهة رئيسية وبحث وتصنيفات وفرز للخدمات.
- صفحات/نوافذ تسجيل ودخول باستخدام Supabase Auth.
- إنشاء الخدمات للمستقلين.
- إنشاء طلبات للعملاء ولوحة تحكم أولية.
- مخطط قاعدة بيانات PostgreSQL وسياسات Row Level Security في `supabase/schema.sql`.
- تصميم متجاوب للهاتف والكمبيوتر.

## التشغيل محلياً
1. ثبّت Node.js إصدار LTS من https://nodejs.org
2. فك ضغط المشروع وافتح مجلده في Terminal.
3. نفّذ:
   ```bash
   npm install
   cp .env.example .env
   npm run dev
   ```
4. افتح عنوان Vite الظاهر في الطرفية (غالباً http://localhost:5173).

## تفعيل الحسابات وقاعدة البيانات
1. أنشئ مشروعاً في https://supabase.com
2. من SQL Editor شغّل محتوى `supabase/schema.sql`.
3. من Project Settings > API انسخ Project URL و anon/public key إلى `.env`:
   ```env
   VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
   VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
   ```
4. أعد تشغيل `npm run dev`.

> إذا لم تضف إعدادات Supabase، تعمل الواجهة بوضع معاينة ببيانات تجريبية فقط. البيانات التجريبية لا تحفظ كمنصة فعلية.

## النشر على Vercel
1. ارفع مجلد المشروع إلى مستودع GitHub.
2. افتح https://vercel.com وسجّل الدخول عبر GitHub ثم اختر Add New Project.
3. اختر المستودع واضغط Deploy.
4. في Project Settings > Environment Variables أضف `VITE_SUPABASE_URL` و`VITE_SUPABASE_ANON_KEY`.
5. أعد النشر بعد إضافة المتغيرات.
6. في Supabase > Authentication > URL Configuration أضف رابط الموقع المنشور إلى Site URL وRedirect URLs.

## تحويله إلى تطبيق
### المسار المقترح: Capacitor
بعد نجاح نشر الموقع:
1. ثبّت Node.js وAndroid Studio.
2. في مجلد المشروع نفّذ:
   ```bash
   npm install @capacitor/core @capacitor/cli
   npm install @capacitor/android
   npx cap init "Programming Market" "com.programmingmarket.app" --web-dir=dist
   npm run build
   npx cap add android
   npx cap sync android
   npx cap open android
   ```
3. في Android Studio اختبر التطبيق على هاتف أو محاكي، ثم أنشئ Android App Bundle (AAB) للنشر في Google Play.
4. لإصدار iPhone تحتاج جهاز Mac وXcode، ثم أضف منصة iOS باستخدام `npm install @capacitor/ios` و`npx cap add ios`.

يمكن بدلاً من ذلك نشر الموقع كتطبيق PWA بعد إضافة manifest وأيقونات وService Worker.

## ما الذي يلزم قبل الإطلاق التجاري؟
هذا مشروع MVP/بداية تقنية وليس منصة دفع مكتملة. قبل استقبال أموال حقيقية يجب استكمال:
- Backend موثوق أو Supabase Edge Functions لإدارة الطلبات والعمولات والصلاحيات.
- بوابة دفع تدعم بلد تسجيل الشركة وبلدان العملاء والمستقلين، مع التحقق من KYC وسياسات التحويلات.
- عدم تحويل أرباح المستقلين أو اعتبار المبلغ محجوزاً قبل بناء نظام دفع/حجز قانوني يدعمه مزود الدفع.
- رسائل فورية ومرفقات وتسليم ملفات، وإشعارات بريدية/داخل التطبيق.
- أدوات الإدارة، البلاغات، فض النزاعات، الاسترجاع، مكافحة الاحتيال، شروط الاستخدام وسياسة الخصوصية.
- اختبارات أمنية شاملة لسياسات RLS. لا تضع مفاتيح service_role في الواجهة الأمامية مطلقاً.

## العمولة
قيمة 10% ظاهرة كنسبة افتراضية في تجربة الطلب ومخطط قاعدة البيانات. اجعل تغييرها من إعدادات إدارية آمنة على الخادم، وحدد هل رسوم بوابة الدفع تخصم من المنصة أم المستقل أم العميل.
