# لمسات راقية — Refined Touches · Salla Twilight Theme

ثيم **Twilight** رسمي لمتجر «لمسات راقية»، مبني بـ **Twig** ليعمل مباشرة على سيرفرات سلة.
تصميم داكن أنيق، دعم كامل لـ **RTL**، وعربي أولاً مع نسخة إنجليزية.

> المشروع الأصلي (React + Vite) موجود في جذر المستودع للمعاينة المحلية.
> الثيم القابل للنشر على سلة هو هذا المجلد: `twilight-theme/`.

---

## لماذا Twig وليس React؟

| | React (نسختك السابقة) | Twig (Twilight) |
|---|---|---|
| مكان التنفيذ | داخل **متصفح الزائر** (Client-Side Rendering) | على **سيرفرات سلة** ثم يُرسل HTML جاهز (SSR) |
| التسليم | ملفات JS + Bundle يبنيها Vite | ملفات `.twig` + `twilight.json` يقرأها محرّك Twilight |
| البيانات | تجلبها بنفسك من API | **سلة تحقنها تلقائياً** في القالب (`store`, `product`, `categories` …) |
| التحكم | أنت تدير المسارات والتخزين | سلة تدير المسارات، السلة، الدفع، الحسابات |
| الأرشفة/SEO | ضعيفة افتراضياً | HTML جاهز من السيرفر ⇒ SEO وأداء أفضل |

سلة **لا تشغّل** كود React الذي تكتبه على سيرفراتها؛ هي تشغّل محرّكها الخاص (**Twilight Engine**)
الذي يقرأ `twilight.json` + قوالب Twig + مكوّنات الويب (`<salla-*>`) ويحقن بيانات المتجر.
لذلك أي ثيم يجب أن يكون Twig ليعمل على منصتها.

---

## هيكل المجلد

```text
twilight-theme/
├── twilight.json                # بيان الثيم: الاسم، الإعدادات، المكوّنات، بلوكات الصفحة الرئيسية
├── package.json                 # أوامر CLI (dev / doctor / publish)
├── .gitignore
├── README.md
├── locales/
│   ├── ar.json                  # كل نصوص الواجهة (عربي)
│   └── en.json                  # كل نصوص الواجهة (إنجليزي)
├── assets/                      # الأصول العامة (تُستدعى بـ {{ 'path'|asset }})
│   ├── css/theme.css            # التصميم الكامل (dark + RTL + Arabic-first)
│   └── js/theme.js              # فتح/غلق القوائم، التبويبات، الترتيب، التنبيهات
└── src/views/
    ├── layouts/
    │   └── master.twig          # القالب الأساسي لكل الصفحات (header + footer + hooks)
    ├── pages/                   # الصفحات (كل مسار له ملف)
    │   ├── index.twig           # الرئيسية  →  {% component home %}
    │   ├── product/
    │   │   ├── index.twig       # قائمة المنتجات / المتجر
    │   │   └── single.twig      # صفحة المنتج
    │   ├── page-single.twig     # الصفحات الثابتة (About / FAQ / Reviews / Policies)
    │   ├── cart.twig            # السلة
    │   └── blog/
    │       ├── index.twig       # المدونة
    │       └── single.twig      # مقال
    └── components/              # مكوّنات قابلة لإعادة الاستخدام
        ├── header/header.twig   # الهيدر + شريط العروض + قائمة الهامبرغر + درج البحث
        ├── footer/footer.twig   # الفوتر + كارت «للتواصل»
        ├── common/
        │   ├── breadcrumbs.twig
        │   └── category-grid.twig
        ├── home/                # بلوكات الصفحة الرئيسية الخمسة
        │   ├── refined-hero.twig
        │   ├── refined-services.twig
        │   ├── refined-products-slider.twig
        │   ├── brand-proof.twig
        │   └── refined-reviews.twig
        ├── product/
        │   └── details.twig     # تبويب «المميزات» داخل صفحة المنتج
        └── sections/            # أقسام الصفحات الثابتة
            ├── about.twig
            ├── faq.twig
            ├── policies.twig
            └── reviews.twig
```

---

## الصفحات والمسارات

| الصفحة | الملف | مثال المسار |
|---|---|---|
| الرئيسية | `pages/index.twig` | `/` |
| المتجر / قائمة المنتجات | `pages/product/index.twig` | `/products` · `/category/{id}` |
| صفحة المنتج | `pages/product/single.twig` | `/{product-slug}/p{id}` |
| عن الشركة / FAQ / الآراء / السياسات | `pages/page-single.twig` | `/pages/about` · `/pages/faq` … |
| السلة | `pages/cart.twig` | `/cart` |
| المدونة | `pages/blog/index.twig` · `single.twig` | `/blog` |

> **عن / الأسئلة الشائعة / الآراء / الشروط** تُنشأ كـ **Pages** من لوحة سلة.
> `page-single.twig` يكتشف نوع الصفحة من رابطها ويعرض القسم المصمّم المناسب
> (About / FAQ / Reviews / Policies) + محتوى الصفحة الذي تكتبه أنت.

---

## مكوّنات سلة المستخدمة (Salla Web Components)

| المكوّن | مكانه |
|---|---|
| `<salla-products-list>` | شبكة المنتجات في الرئيسية والمتجر |
| `<salla-products-slider>` | المنتجات ذات الصلة في صفحة المنتج |
| `<salla-product-options>` | اختيار الباقة / الكمية (range & plans) في صفحة المنتج |
| `<salla-add-product-button>` | زر «أضف للسلة» (يتعامل مع المخزون والسعر) |
| `<salla-cart-summary>` | أيقونة السلة وعدّادها في الهيدر |
| `<salla-search>` | البحث في درج البحث وصفحة المتجر |
| `<salla-reviews>` | عرض آراء العملاء الحقيقية في صفحة الآراء |

> الأسعار والمخزون والباقات تأتي كلها من بيانات المنتجات في سلة،
> لذا «range» (متابعين/مشاهدات) و«plans» (الباقات) تُدار كـ **خيارات/متغيّرات منتج** في لوحة سلة.

---

## الإعدادات (twilight.json)

يمكن تعديلها من لوحة سلة مباشرة وقت المعاينة:

- `header_is_sticky` — تثبيت الهيدر
- `header_layout` — كامل / مبسط
- `footer_layout` — أعمدة / مركزي
- `theme_mode` — داكن / فاتح
- `show_tags` — إظهار وسوم المنتجات
- `product_show_breadcrumbs` — مسار التصفح
- `enable_add_product_toast` — تنبيه إضافة المنتج
- `brand_phone` / `brand_email` — بيانات التواصل (`+0966562198055` · `media.more00@gmail.com`)

بلوكات الصفحة الرئيسية (`home.blocks`): hero ← خدمات ← سلايدر منتجات ← أرقام ← آراء.

---

## التطوير المحلي

```bash
npm install -g @salla.sa/cli     # مكتبة سلة (مرة واحدة)

cd twilight-theme
npm install
salla theme login                # ربط حساب الشريك + اختيار متجر تجريبي
salla theme dev                  # معاينة حية + hot reload
salla theme doctor               # فحص صحة الثيم قبل النشر
```

---

## النشر على سلة (Partners Portal)

1. **حساب شريك**: أنشئ حساباً على <https://salla.partners> ثم أنشئ **متجراً تجريبياً (Demo Store)**.
2. **مستودع GitHub**: ارفع هذا المستودع إلى GitHub (اضبط `repository` في `twilight.json`).
3. **ربط الثيم**: من البوابة → *Themes* → *Add New Theme* → اختر *Connect GitHub* وحدّد المستودع والفرع.
4. **بناء تلقائي**: عند كل `push` يبني Twilight المحرك الثيم على بيئة سلة.
5. **فحص محلي**: شغّل `salla theme doctor` وتأكد من عدم وجود أخطاء (hooks، متغيرات، صلاحيات).
6. **إرسال للمراجعة**: من تفاصيل الثيم → *Submit for Review*، وأرفق وصفاً وصوراً للتصميم.
7. **النشر**: بعد موافقة فريق سلة → *Publish* ليظهر الثيم للمتاجر في متجر الثيمات.
8. **تحديث الإصدارات**: ارفع رقم `version` في `twilight.json` مع كل تحديث قبل إعادة النشر.

> `repository` مضبوط على `https://github.com/Usef-Gaffer/refined-touches-twilight.git` (مستودع الثيم المخصّص — ملفات الثيم في الجذر مباشرة).

---

## التوافق

- محرك **Twilight** (Twig) — لا يحتاج أي خطوة build للـ CSS/JS.
- الخطوط: `Tajawal` (عربي) و `Inter` (إنجليزي) من Google Fonts.
- الوضع الفاتح متاح بتغيير إعداد `theme_mode`.
