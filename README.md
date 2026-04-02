# PergoClean - Pergola RollingRoof Profesyonel Temizlik

Modern, responsive ve SEO optimize edilmiş pergola temizliği ve LED değişimi hizmetleri web sitesi.

## 🚀 Özellikler

### Teknik Özellikler
- **SEO Optimize**: Meta taglar, Schema.org structured data, canonical URLs
- **Responsive Tasarım**: Mobil öncelikli, tüm cihazlarda mükemmel görünüm
- **Performans Optimize**: Lazy loading, CSS/JS minification ready
- **Before/After Slider**: İnteraktif temizlik öncesi/sonrası karşılaştırma
- **Fiyat Hesaplama**: Otomatik fiyat hesaplama formu
- **n8n Entegrasyonu**: WhatsApp ve e-posta otomasyonu

### Sayfalar
- **Ana Sayfa**: Hero section, hizmetler, before/after slider, fiyat hesaplama, referanslar, SSS, iletişim
- **Blog**: Ankara Pergola Temizliği detaylı içerik sayfası

## 📁 Proje Yapısı

```
web1/
├── index.html                 # Ana sayfa
├── vercel.json                # Vercel deployment config
├── robots.txt                 # Search engine rules
├── sitemap.xml                # XML sitemap
├── site.webmanifest           # PWA manifest
├── .gitignore                 # Git ignore rules
│
├── assets/
│   ├── css/
│   │   ├── style.css          # Ana stylesheet
│   │   └── blog.css           # Blog sayfası styles
│   ├── js/
│   │   └── main.js            # Main JavaScript
│   └── images/
│       ├── *.jpg              # Görseller
│       ├── *.jpeg             # Görseller
│       └── *.png              # Görseller
│
└── blog/
    └── index.html             # Blog sayfası
```

## 🛠️ Deployment

### Vercel ile Deploy

1. **Vercel CLI ile:**
```bash
npm install -g vercel
vercel login
vercel
```

2. **GitHub ile:**
   - Kodu GitHub'a push et (yapıldı)
   - [vercel.com](https://vercel.com) adresine git
   - GitHub repository'ni import et: `tozsolutions/PergoClean`
   - Deploy tıkla

### Canlı Demo
Vercel'de deploy edildikten sonra: `https://pergoclean.vercel.app`

## ⚙️ Yapılandırma

### İletişim Bilgilerini Güncelle
Aşağıdaki dosyalarda gerçek iletişim bilgilerini ekle:
- `index.html` (telefon, e-posta, adres)
- `blog/index.html`
- `site.webmanifest`

### Domain Ayarı
`vercel.json` ve tüm HTML dosyalarında canonical URL'leri güncelle:
- `https://www.pergoclean.com.tr` yerine kendi domain'inizi girin

## 🎨 Özelleştirme

### Renkler
`assets/css/style.css` dosyasında CSS variables'ları düzenle:
```css
:root {
    --teal-600: #0d9488;      /* Ana renk */
    --amber-400: #fbbf24;     /* Vurgu rengi */
    --orange-500: #f97316;    /* CTA buton */
}
```

### Fontlar
Google Fonts'dan Inter ve Playfair Display kullanılıyor.

## 📊 Performans

- **Lighthouse Score**: 90+ hedefleniyor
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3s

## 🔒 Güvenlik

Security header'ları yapılandırıldı:
- X-Content-Type-Options
- X-Frame-Options
- X-XSS-Protection
- Referrer-Policy

## 📱 Tarayıcı Desteği

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 📄 Lisans

Tüm hakları saklıdır.

## 👥 İletişim

- **Web**: [pergoclean.com.tr](https://www.pergoclean.com.tr)
- **Telefon**: +90 536 773 14 04
- **E-posta**: Merhaba@pergoclean.com.tr
- **Adres**: Timko İş Merkezi, Macun Mahallesi 177. Cadde V8 Kat 1, Yenimahalle/Ankara

---

**PergoClean © 2024** - Pergola RollingRoof Profesyonel Temizlik
