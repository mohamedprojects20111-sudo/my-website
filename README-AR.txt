ملفات موقع شجرة الأمنيات

الملفات:
index.html       صفحة الزوار
style.css        التصميم
config.js        رابط Supabase والمفتاح العام وUID
app.js           إرسال الرسائل
admin.html       صفحة صاحب الشجرة
admin.js         تسجيل الدخول وعرض الرسائل
supabase-setup.sql إنشاء الجدول وسياسات الخصوصية

قبل النشر:
1) في Supabase > SQL Editor افتح supabase-setup.sql.
2) استبدل OWNER_UUID_HERE بالـ User UID لحسابك ثم شغّل SQL.
3) افتح config.js وضع Project URL وPublishable Key وUser UID.
4) ارفع كل الملفات إلى جذر مستودع GitHub، وتأكد أن اسم الصفحة index.html.
5) فعّل GitHub Pages من Settings > Pages واختر Deploy from a branch ثم main و /(root).

رابط الموقع: رابط GitHub Pages الخاص بالمستودع.
لوحة الرسائل: أضف /admin.html إلى نهاية رابط الموقع.

مهم:
- لا تضع Secret Key أو Service Role Key في ملفات الموقع.
- الزوار يرسلون رسائل دون تسجيل دخول.
- صاحب الشجرة يسجل الدخول بالبريد وكلمة المرور اللذين أنشأهما في Supabase Auth.
- هذه النسخة مهيأة لشجرة واحدة. تعدد الأشجار يحتاج إعداداً منفصلاً وآمناً لكل شجرة.
