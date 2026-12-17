/**
 * REALAXY GAMES — TEK MERKEZLİ SİTE KONFİGÜRASYONU (SINGLE SOURCE OF TRUTH)
 * -------------------------------------------------------------------------
 * Bu dosyadan stüdyo e-postasını, sosyal medya linklerini, oyun listesini,
 * mağaza linklerini (Google Play / Steam / App Store) ve ekran görüntülerini
 * 10 saniyede güncelleyebilirsiniz. Kodun başka bir yerine dokunmanız gerekmez.
 */

window.SITE_DATA = {
  studio: {
    name: 'Realaxy Games',
    domain: 'https://realaxy.games',
    // Destek ve iş birliği e-postasını buradan güncelleyin (privacy.html ve terms.html ile otomatik senkron olur):
    email: 'contact@realaxy.games',
    year: 2026
  },

  // Sosyal medya linkleri: `url` boş ('') bırakılırsa `showComingSoon: true` ise "Yakında",
  // `showComingSoon: false` ise gizlenir. Gerçek URL girildiğinde otomatik tıklanabilir butona dönüşür.
  socials: [
    {
      id: 'youtube',
      label: 'YouTube',
      url: '',
      showComingSoon: true
    },
    {
      id: 'tiktok',
      label: 'TikTok',
      url: '',
      showComingSoon: true
    },
    {
      id: 'google-play',
      label: 'Google Play',
      url: '',
      showComingSoon: true
    },
    {
      id: 'github',
      label: 'GitHub',
      url: '',
      showComingSoon: true
    }
  ],

  about: {
    techStack: ['Unreal Engine 5', 'Unity', 'Blender', 'Android']
  },

  // Öne çıkan oyun vitrini (Night Shift: 06:00)
  featuredGame: {
    id: 'night-shift-06',
    title: 'Night Shift: 06:00',
    subtitle: 'MORIMART 24/7',
    status: 'in-development', // 'released' | 'in-development' | 'coming-soon'
    statusLabel: {
      tr: 'GELİŞTİRİLİYOR • ANDROID',
      en: 'IN DEVELOPMENT • ANDROID'
    },
    // Mağaza linkleri: Google Play linkini aldığınızda aşağıya yapıştırın, buton otomatik aktif olur.
    storeLinks: {
      googlePlay: '',
      steam: '',
      appStore: ''
    },
    description: {
      tr: 'MORIMART 24/7 şubesinde sıradan bir gece vardiyası gibi başlar; ta ki raflar yer değiştirmeye, kameralar olmayan siluetleri kaydetmeye başlayana kadar. Görev net: BodyCam kaydını açık tut, 35’ten fazla benzersiz anomaliyi tespit edip vardiya tutanağını doldur ve saat 06:00’ya kadar hayatta kal.',
      en: 'It starts like an ordinary night shift at MORIMART 24/7—until aisles subtly shift and security feeds capture figures that should not exist. Your objective is clear: keep your BodyCam rolling, spot over 35 unique anomalies, file the shift report, and survive until 06:00.'
    },
    features: [
      {
        icon: 'camera',
        title: {
          tr: 'BodyCam & VHS Atmosferi',
          en: 'BodyCam & VHS Atmosphere'
        },
        description: {
          tr: '3 kademeli BodyCam görsel modu, gerçekçi mercek bozulması ve gece vardiyası gerilimi.',
          en: '3-tier BodyCam visual mode, authentic lens distortion, and claustrophobic night-shift tension.'
        }
      },
      {
        icon: 'anomaly',
        title: {
          tr: 'Anomali Avı & Tutanak Sistemi',
          en: 'Anomaly Hunt & Report System'
        },
        description: {
          tr: '35+ benzersiz çevresel ve psikolojik anomaliyi incele, kategorize et ve doğru tutanağı gönder.',
          en: 'Inspect 35+ unique environmental and psychological anomalies, classify them, and submit accurate reports.'
        }
      },
      {
        icon: 'difficulty',
        title: {
          tr: 'Zorluk ve Özel Modlar',
          en: 'Difficulty & Special Modes'
        },
        description: {
          tr: 'Kolaydan İmkansıza ölçeklenen zorluk; Karanlık Mod ve Kulaklıksız Mod erişilebilirlik seçenekleri.',
          en: 'Scaling difficulty from Easy to Impossible, plus dedicated Dark Mode and No-Headphones accessibility modes.'
        }
      },
      {
        icon: 'performance',
        title: {
          tr: 'Mobil 60 FPS Optimizasyonu',
          en: 'Mobile 60 FPS Optimization'
        },
        description: {
          tr: 'Unreal Engine 5 gücüyle akıcı mobil performans ve tamamen özelleştirilebilir dokunmatik HUD.',
          en: 'Smooth mobile performance powered by Unreal Engine 5 with a fully customizable touch HUD.'
        }
      }
    ],
    // Ekran görüntüleri: `assets/images/nightshift06/` klasörüne görsel koyup `image` alanını doldurun.
    // Boş bırakıldığı sürece kırık görsel yerine otomatik BodyCam önizleme kartı gösterilir.
    screenshots: [
      {
        id: 'shot-1',
        image: '',
        camId: 'CAM-01 // AISLE 03',
        timestamp: '01:42:18',
        battery: '84%',
        scene: 'aisle',
        caption: {
          tr: 'Koridor 03 — Raflardaki Sessiz Değişim',
          en: 'Aisle 03 — Silent Shift in the Shelves'
        },
        subcaption: {
          tr: 'BodyCam Modu Seviye 2 • Gece Görüş Dengesi',
          en: 'BodyCam Mode Tier 2 • Low-Light Balance'
        }
      },
      {
        id: 'shot-2',
        image: '',
        camId: 'CAM-02 // CHECKOUT',
        timestamp: '02:58:44',
        battery: '71%',
        scene: 'checkout',
        caption: {
          tr: 'Kasa Bölgesi — Tutanak ve Doğrulama',
          en: 'Checkout Counter — Report & Verification'
        },
        subcaption: {
          tr: 'Anomali Tespiti • Vardiya Tutanağı Arayüzü',
          en: 'Anomaly Detection • Shift Report Interface'
        }
      },
      {
        id: 'shot-3',
        image: '',
        camId: 'CAM-03 // COLD STORAGE',
        timestamp: '04:15:09',
        battery: '53%',
        scene: 'storage',
        caption: {
          tr: 'Soğuk Depo — Karanlık Mod Gerilimi',
          en: 'Cold Storage — Dark Mode Tension'
        },
        subcaption: {
          tr: 'Sınırlı El Feneri Menzili • Akustik İpuçları',
          en: 'Limited Flashlight Range • Acoustic Cues'
        }
      },
      {
        id: 'shot-4',
        image: '',
        camId: 'CAM-04 // SECURITY DESK',
        timestamp: '05:49:52',
        battery: '28%',
        scene: 'desk',
        caption: {
          tr: 'Güvenlik Masası — 06:00 Geri Sayımı',
          en: 'Security Desk — Countdown to 06:00'
        },
        subcaption: {
          tr: 'Son Saat • Yüksek Anomali Yoğunluğu',
          en: 'Final Hour • Peak Anomaly Density'
        }
      }
    ]
  },

  // Tüm oyunlar kataloğu (`#games` bölümü buradan otomatik çizilir).
  // Yeni bir oyun eklemek için bu diziye aşağıdaki formatta yeni bir obje eklemeniz yeterlidir.
  games: [
    {
      id: 'night-shift-06',
      featured: true,
      status: 'in-development', // 'released' | 'in-development' | 'coming-soon'
      codename: 'MORIMART 24/7',
      title: {
        tr: 'Night Shift: 06:00',
        en: 'Night Shift: 06:00'
      },
      genre: {
        tr: 'Psikolojik Korku / Anomali',
        en: 'Psychological Horror / Anomaly'
      },
      platforms: ['Android'],
      engine: 'Unreal Engine 5',
      summary: {
        tr: '24/7 açık bir markette gece vardiyasına kal, 35+ anomaliyi BodyCam kamerasıyla belgele ve sabah 06:00’yı gör.',
        en: 'Work the overnight shift at a 24/7 convenience store, log 35+ anomalies on your BodyCam, and make it to 06:00.'
      },
      details: {
        tr: 'Unreal Engine 5 ile mobil platformda 60 FPS hedeflenerek geliştirilen Night Shift: 06:00; 3 kademeli BodyCam/VHS filtresi, kapsamlı anomali tutanak sistemi, Kolay’dan İmkansıza zorluk seviyeleri ve Karanlık/Kulaklıksız erişilebilirlik modlarıyla saf atmosferik gerilim sunar.',
        en: 'Built with Unreal Engine 5 targeting 60 FPS on mobile, Night Shift: 06:00 combines a 3-tier BodyCam/VHS filter, an in-depth anomaly reporting system, Easy-to-Impossible difficulty tiers, and Dark/No-Headphones accessibility modes for pure atmospheric tension.'
      },
      storeLinks: {
        googlePlay: '',
        steam: '',
        appStore: ''
      }
    },
    {
      id: 'upcoming-project-02',
      featured: false,
      status: 'coming-soon',
      codename: 'PROJECT // 02',
      title: {
        tr: 'Gelecek Proje — Yeni Bağımsız Yapım',
        en: 'Upcoming Project — New Indie Title'
      },
      genre: {
        tr: 'Duyurulacak',
        en: 'To Be Announced'
      },
      platforms: ['TBA'],
      engine: 'UE5 / Unity',
      summary: {
        tr: 'Atmosfer, hikâye anlatımı ve yüksek performans odağında yeni bir bağımsız oyun konsepti ön geliştirme aşamasında.',
        en: 'A new independent game concept focused on atmosphere, storytelling, and crisp performance is currently in pre-production.'
      },
      details: {
        tr: 'Realaxy Games’in bir sonraki yapımı şu anda konsept ve prototip aşamasında. İlk oynanış detayları ve platform duyuruları için sosyal medya kanallarımızı takip edebilirsiniz.',
        en: 'Realaxy Games’ next title is currently in concept and prototyping. Follow our channels for upcoming gameplay reveals and platform announcements.'
      },
      storeLinks: {
        googlePlay: '',
        steam: '',
        appStore: ''
      }
    }
  ],

  // Çift dilli arayüz ve yasal sayfa metinleri (TR / EN)
  i18n: {
    tr: {
      meta: {
        homeTitle: 'Realaxy Games — Atmosferik Bağımsız Oyunlar',
        homeDescription: 'Realaxy Games; atmosfer, gerilim ve 60 FPS mobil performans odağında bağımsız oyunlar geliştiren oyun stüdyosu. İlk yapım: Night Shift: 06:00 (MORIMART 24/7).',
        privacyTitle: 'Gizlilik Politikası — Realaxy Games',
        privacyDescription: 'Realaxy Games mobil oyunları ve realaxy.games web sitesi için Google Play ve AdMob uyumlu gizlilik politikası.',
        termsTitle: 'Kullanım Şartları — Realaxy Games',
        termsDescription: 'Realaxy Games oyunları ve web sitesi için kullanım şartları ve yasal bilgilendirme.',
        notFoundTitle: '404 — Sinyal Yok | Realaxy Games'
      },
      nav: {
        games: 'Oyunlar',
        featured: 'Öne Çıkan',
        about: 'Hakkımızda',
        contact: 'İletişim',
        menuLabel: 'Menüyü aç/kapat'
      },
      hero: {
        badge: 'BAĞIMSIZ OYUN STÜDYOSU // REALAXY.GAMES',
        title: 'Atmosferik Bağımsız Oyunlar',
        subtitle: 'Oyuncu deneyimini, sinematik atmosferi ve akıcı 60 FPS performansı merkeze alan bağımsız yapımlar üretiyoruz. İlk gece vardiyamız başlıyor.',
        ctaGames: 'Oyunlarımızı Keşfet',
        ctaFeatured: 'Night Shift: 06:00',
        hud: {
          rec: 'REC',
          cam: 'BODYCAM // 04',
          unit: 'MORIMART 24/7',
          shiftLabel: 'VARDİYA HEDEFİ',
          shiftValue: '00:00 → 06:00',
          anomaliesLabel: 'ANOMALİ',
          anomaliesValue: '35+ TESPİT',
          fpsLabel: 'HEDEF',
          fpsValue: '60 FPS MOBİL',
          status: 'SİNYAL AKTİF • ANDROID'
        }
      },
      featured: {
        eyebrow: 'ÖNE ÇIKAN İLK YAPIM',
        galleryTitle: 'BodyCam Kayıt Önizlemeleri',
        galleryHint: 'Büyütmek için bir kareye tıklayın',
        playSoon: 'Google Play — Çok Yakında',
        playLive: 'Google Play’den İndir',
        steamLive: 'Steam’de Görüntüle',
        appStoreLive: 'App Store’dan İndir',
        previewTag: 'ÖNİZLEME // KAMERA KAYDI'
      },
      games: {
        eyebrow: 'STÜDYO KATALOĞU',
        title: 'Tüm Oyunlar & Projeler',
        subtitle: 'Geliştirmekte olduğumuz ve yakında duyuracağımız bağımsız yapımlar.',
        filters: {
          all: 'Tümü',
          released: 'Yayınlandı',
          'in-development': 'Geliştiriliyor',
          'coming-soon': 'Yakında'
        },
        statusLabels: {
          released: 'Yayınlandı',
          'in-development': 'Geliştiriliyor',
          'coming-soon': 'Yakında'
        },
        empty: 'Bu kategoride henüz bir oyun bulunmuyor.',
        inspectBtn: 'Detayları İncele',
        featuredLinkBtn: 'Vitrine Git',
        modalClose: 'Kapat',
        modalPlatform: 'Platform',
        modalEngine: 'Motor',
        modalGenre: 'Tür'
      },
      about: {
        eyebrow: 'STÜDYO HAKKINDA',
        title: 'Detaylarda Gizlenen Atmosfer',
        p1: 'Realaxy Games; oyuncuyu ilk saniyeden itibaren içine çeken, ses tasarımı ve görsel bütünlüğü ön planda tutan bağımsız bir oyun stüdyosudur. Küçük ama odaklanmış bir vizyonla, özellikle mobil cihazlarda masaüstü kalitesinde gerilim ve akıcılık sunmayı hedefliyoruz.',
        p2: 'Her projemizde 60 FPS akıcılık, erişilebilir kontrol şemaları ve tekrar oynanabilirlik temel ilkelerimizdir. Oyuncuların geri bildirimleriyle büyüyen, şeffaf ve sürdürülebilir bir bağımsız oyun ekosistemi inşa ediyoruz.',
        techTitle: 'KULLANILAN TEKNOLOJİLER'
      },
      contact: {
        eyebrow: 'İLETİŞİM & TOPLULUK',
        title: 'Bize Ulaşın',
        subtitle: 'Basın kitleri, iş birlikleri, hata bildirimleri veya sadece merhaba demek için doğrudan yazabilirsiniz.',
        emailLabel: 'RESMİ STÜDYO E-POSTASI',
        copyBtn: 'E-postayı Kopyala',
        copiedBtn: 'Kopyalandı!',
        mailBtn: 'E-posta Gönder',
        socialLabel: 'TOPLULUK & MAĞAZALAR',
        comingSoonTag: 'Yakında'
      },
      footer: {
        rights: 'Tüm hakları saklıdır.',
        privacy: 'Gizlilik Politikası',
        terms: 'Kullanım Şartları',
        backToTop: 'Yukarı Dön'
      },
      notFound: {
        code: 'HATA 404 // SİNYAL KAYBI',
        title: 'Kamera Bağlantısı Kurulamadı',
        description: 'Aradığınız sayfa taşınmış, silinmiş veya hiç var olmamış olabilir. Vardiya merkezine güvenle geri dönebilirsiniz.',
        homeBtn: 'Ana Sayfaya Dön'
      },
      privacy: {
        eyebrow: 'YASAL BİLGİLENDİRME',
        title: 'Gizlilik Politikası',
        updated: 'Son Güncelleme: 18 Aralık 2026',
        intro: 'Realaxy Games ("biz", "stüdyomuz") olarak oyuncularımızın ve web sitemizi (https://realaxy.games) ziyaret eden kullanıcılarımızın gizliliğine saygı duyuyoruz. Bu Gizlilik Politikası; Google Play üzerinden yayınlanan mobil oyunlarımız ve web sitemiz kapsamında hangi verilerin işlendiğini (veya işlenmediğini) açıklar.',
        sections: [
          {
            heading: '1. Toplanan ve Toplanmayan Kişisel Veriler',
            body: [
              'Realaxy Games oyunları ve web sitemiz, siz bize doğrudan e-posta yoluyla ulaşmadığınız sürece adınız, ev adresiniz, telefon numaranız veya kimlik numaranız gibi doğrudan tanımlayıcı kişisel verileri toplamaz veya sunucularımızda saklamaz.',
              'Oyun içi ilerleme, ayarlar (ör. ses seviyesi, BodyCam tercihi, dokunmatik HUD düzeni) yalnızca kendi cihazınızda yerel olarak saklanır.'
            ]
          },
          {
            heading: '2. Reklam Hizmetleri (Google AdMob)',
            body: [
              'Ücretsiz mobil oyunlarımızda reklam göstermek amacıyla Google AdMob SDK’sı kullanılabilir. Google AdMob; reklam sunumu, sıklık sınırlandırma, sahtecilik önleme ve (izniniz doğrultusunda) kişiselleştirilmiş veya kişiselleştirilmemiş reklam gösterimi için cihaz reklam kimliği (AAID/IDFA), yaklaşık konum (IP tabanlı) ve reklam etkileşim verilerini işleyebilir.',
              'Google’ın verileri nasıl işlediği hakkında ayrıntılı bilgi için Google Gizlilik Politikası sayfasını (https://policies.google.com/privacy) inceleyebilirsiniz.'
            ]
          },
          {
            heading: '3. Uygulama İçi Satın Alımlar',
            body: [
              'Oyunlarımızda uygulama içi satın alım sunulması halinde tüm ödeme işlemleri doğrudan Google Play Store (veya ilgili mağaza) altyapısı üzerinden gerçekleştirilir. Realaxy Games kredi kartı veya banka bilgilerinize kesinlikle erişmez ve bu bilgileri saklamaz.'
            ]
          },
          {
            heading: '4. Çökme Raporları ve Analitik Veriler',
            body: [
              'Oyun kararlılığını artırmak ve 60 FPS performans hedefini korumak için Google Play Console veya oyun motoru tarafından sağlanan anonimleştirilmiş çökme raporları (cihaz modeli, işletim sistemi sürümü, hata izi) kullanılabilir. Bu veriler kimliğinizi belirlemek için kullanılmaz.'
            ]
          },
          {
            heading: '5. Çocukların Gizliliği',
            body: [
              'Oyunlarımız 13 yaşın altındaki çocuklara yönelik olarak tasarlanmamıştır ve bilerek 13 yaş altı çocuklardan kişisel veri toplamayız. Bir ebeveyn veya vasi olarak çocuğunuzun bize kişisel bilgi sağladığını düşünüyorsanız bizimle iletişime geçebilirsiniz; ilgili bilgiler derhal silinir.'
            ]
          },
          {
            heading: '6. Veri Silme Hakları ve İletişim',
            body: [
              'E-posta yoluyla bizimle paylaştığınız yazışmaların silinmesini talep edebilir veya gizlilikle ilgili her türlü sorunuzu {{EMAIL}} adresine iletebilirsiniz.'
            ]
          }
        ]
      },
      terms: {
        eyebrow: 'YASAL BİLGİLENDİRME',
        title: 'Kullanım Şartları',
        updated: 'Son Güncelleme: 18 Aralık 2026',
        intro: 'https://realaxy.games web sitesini ziyaret ederek veya Realaxy Games tarafından geliştirilen oyunları indirip oynayarak aşağıda belirtilen kullanım şartlarını kabul etmiş sayılırsınız.',
        sections: [
          {
            heading: '1. Fikri Mülkiyet Hakları',
            body: [
              'Web sitemizde ve oyunlarımızda yer alan tüm görseller, 3D modeller, ses efektleri, müzikler, metinler, logolar ("Realaxy Games", "Night Shift: 06:00") ve yazılımlar Realaxy Games’e aittir ve telif haklarıyla korunmaktadır. İzin alınmaksızın ticari amaçla kopyalanamaz veya dağıtılamaz.'
            ]
          },
          {
            heading: '2. Kullanım Lisansı ve Kısıtlamalar',
            body: [
              'Size oyunlarımızı kişisel ve ticari olmayan eğlence amacıyla kullanmanız için devredilemez, münhasır olmayan sınırlı bir lisans verilir. Oyun dosyalarını tersine mühendislikle çözmek, hile/otomasyon yazılımı kullanmak veya yetkisiz biçimde yeniden dağıtmak yasaktır.'
            ]
          },
          {
            heading: '3. Üçüncü Taraf Hizmetler ve Bağlantılar',
            body: [
              'Oyunlarımız ve web sitemiz Google Play Store, Google AdMob veya sosyal medya platformları gibi üçüncü taraf hizmetlere bağlantılar veya entegrasyonlar içerebilir. Bu platformların kendi şartları ve gizlilik politikaları geçerlidir.'
            ]
          },
          {
            heading: '4. Sorumluluk Sınırı',
            body: [
              'Oyunlarımız ve web sitemiz "olduğu gibi" sunulmaktadır. Kesintisiz veya hatasız çalışmayı garanti etmek için azami özeni göstermekle birlikte, cihaz uyumluluğu veya üçüncü taraf kesintilerinden kaynaklanan dolaylı zararlardan stüdyo sorumlu tutulamaz.'
            ]
          },
          {
            heading: '5. Değişiklikler ve İletişim',
            body: [
              'Realaxy Games bu kullanım şartlarını önceden bildirimde bulunmaksızın güncelleme hakkını saklı tutar. Sorularınız için {{EMAIL}} adresinden bizimle iletişime geçebilirsiniz.'
            ]
          }
        ]
      }
    },

    en: {
      meta: {
        homeTitle: 'Realaxy Games — Atmospheric Indie Games',
        homeDescription: 'Realaxy Games is an independent game studio crafting atmospheric, 60 FPS mobile-first experiences. Debut title: Night Shift: 06:00 (MORIMART 24/7).',
        privacyTitle: 'Privacy Policy — Realaxy Games',
        privacyDescription: 'Google Play and AdMob compliant Privacy Policy for Realaxy Games mobile titles and realaxy.games.',
        termsTitle: 'Terms of Service — Realaxy Games',
        termsDescription: 'Terms of Service and legal notice for Realaxy Games titles and website.',
        notFoundTitle: '404 — Signal Lost | Realaxy Games'
      },
      nav: {
        games: 'Games',
        featured: 'Featured',
        about: 'About',
        contact: 'Contact',
        menuLabel: 'Toggle navigation menu'
      },
      hero: {
        badge: 'INDEPENDENT GAME STUDIO // REALAXY.GAMES',
        title: 'Atmospheric Indie Games',
        subtitle: 'We craft independent games driven by player immersion, cinematic tension, and smooth 60 FPS performance. Our first night shift is about to begin.',
        ctaGames: 'Explore Our Games',
        ctaFeatured: 'Night Shift: 06:00',
        hud: {
          rec: 'REC',
          cam: 'BODYCAM // 04',
          unit: 'MORIMART 24/7',
          shiftLabel: 'SHIFT TARGET',
          shiftValue: '00:00 → 06:00',
          anomaliesLabel: 'ANOMALIES',
          anomaliesValue: '35+ UNIQUE',
          fpsLabel: 'TARGET',
          fpsValue: '60 FPS MOBILE',
          status: 'SIGNAL ACTIVE • ANDROID'
        }
      },
      featured: {
        eyebrow: 'FEATURED DEBUT TITLE',
        galleryTitle: 'BodyCam Feed Previews',
        galleryHint: 'Click any frame to inspect',
        playSoon: 'Google Play — Coming Soon',
        playLive: 'Get it on Google Play',
        steamLive: 'View on Steam',
        appStoreLive: 'Download on App Store',
        previewTag: 'PREVIEW // BODYCAM FEED'
      },
      games: {
        eyebrow: 'STUDIO CATALOG',
        title: 'All Games & Projects',
        subtitle: 'Independent titles currently in development and upcoming studio projects.',
        filters: {
          all: 'All',
          released: 'Released',
          'in-development': 'In Development',
          'coming-soon': 'Coming Soon'
        },
        statusLabels: {
          released: 'Released',
          'in-development': 'In Development',
          'coming-soon': 'Coming Soon'
        },
        empty: 'No games match this filter yet.',
        inspectBtn: 'View Details',
        featuredLinkBtn: 'Jump to Showcase',
        modalClose: 'Close',
        modalPlatform: 'Platform',
        modalEngine: 'Engine',
        modalGenre: 'Genre'
      },
      about: {
        eyebrow: 'ABOUT THE STUDIO',
        title: 'Atmosphere Built in Every Detail',
        p1: 'Realaxy Games is an independent game studio dedicated to gripping atmosphere, tactile sound design, and cohesive visual worlds. With a focused indie vision, we aim to deliver desktop-grade tension and responsiveness right on mobile devices.',
        p2: 'Smooth 60 FPS performance, accessible controls, and high replayability sit at the core of every project we build—shaped continuously by player feedback.',
        techTitle: 'CORE TECHNOLOGIES'
      },
      contact: {
        eyebrow: 'CONTACT & COMMUNITY',
        title: 'Get in Touch',
        subtitle: 'Reach out directly for press inquiries, collaborations, bug reports, or just to say hello.',
        emailLabel: 'OFFICIAL STUDIO EMAIL',
        copyBtn: 'Copy Email',
        copiedBtn: 'Copied!',
        mailBtn: 'Send Email',
        socialLabel: 'COMMUNITY & STORES',
        comingSoonTag: 'Soon'
      },
      footer: {
        rights: 'All rights reserved.',
        privacy: 'Privacy Policy',
        terms: 'Terms of Service',
        backToTop: 'Back to Top'
      },
      notFound: {
        code: 'ERROR 404 // SIGNAL LOST',
        title: 'Camera Feed Unavailable',
        description: 'The page you are looking for may have been moved, removed, or never existed. Return safely to the shift hub.',
        homeBtn: 'Back to Home'
      },
      privacy: {
        eyebrow: 'LEGAL INFORMATION',
        title: 'Privacy Policy',
        updated: 'Last Updated: December 18, 2026',
        intro: 'Realaxy Games ("we", "our studio") respects the privacy of our players and visitors to https://realaxy.games. This Privacy Policy explains what data is (and is not) processed across our mobile games published on Google Play and our website.',
        sections: [
          {
            heading: '1. Personal Data We Do and Do Not Collect',
            body: [
              'Realaxy Games titles and our website do not collect or store directly identifiable personal information such as your name, home address, or phone number unless you voluntarily contact us via email.',
              'In-game progress and preferences (such as audio levels, BodyCam tier, and custom touch HUD layouts) are stored locally on your device.'
            ]
          },
          {
            heading: '2. Advertising Services (Google AdMob)',
            body: [
              'Our free-to-play mobile games may integrate the Google AdMob SDK to display advertisements. Google AdMob may process your device advertising identifier (AAID/IDFA), approximate IP-based location, and ad interaction metrics to serve, cap, and protect ads against fraud.',
              'For details on how Google handles data, please review Google’s Privacy Policy at https://policies.google.com/privacy.'
            ]
          },
          {
            heading: '3. In-App Purchases',
            body: [
              'If any of our games offer in-app purchases, all billing and payment processing is handled exclusively by Google Play Store (or the respective platform store). Realaxy Games never accesses or stores your payment card details.'
            ]
          },
          {
            heading: '4. Crash Reports & Diagnostics',
            body: [
              'To maintain stability and our 60 FPS performance target, anonymized crash logs and diagnostics (device model, OS version, stack traces) provided by Google Play Console or the game engine may be used. These logs are never used to identify individual players.'
            ]
          },
          {
            heading: '5. Children’s Privacy',
            body: [
              'Our games are not directed toward children under the age of 13, and we do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe your child has provided personal data via email, please contact us so we can delete it promptly.'
            ]
          },
          {
            heading: '6. Data Deletion Requests & Contact',
            body: [
              'You may request deletion of any email correspondence or reach out with privacy-related questions at {{EMAIL}}.'
            ]
          }
        ]
      },
      terms: {
        eyebrow: 'LEGAL INFORMATION',
        title: 'Terms of Service',
        updated: 'Last Updated: December 18, 2026',
        intro: 'By accessing https://realaxy.games or downloading and playing games developed by Realaxy Games, you agree to the following Terms of Service.',
        sections: [
          {
            heading: '1. Intellectual Property',
            body: [
              'All artwork, 3D assets, audio, text, trademarks ("Realaxy Games", "Night Shift: 06:00"), and software featured on our website and in our games are the property of Realaxy Games and are protected by applicable copyright laws. Commercial reproduction or redistribution without prior written permission is prohibited.'
            ]
          },
          {
            heading: '2. License & Acceptable Use',
            body: [
              'We grant you a limited, non-exclusive, non-transferable license to use our games for personal, non-commercial entertainment. Reverse engineering, exploiting, automating, or redistributing game binaries without authorization is prohibited.'
            ]
          },
          {
            heading: '3. Third-Party Services',
            body: [
              'Our games and website may link to or integrate third-party services such as Google Play Store, Google AdMob, or social platforms. Those services are governed by their own terms and privacy policies.'
            ]
          },
          {
            heading: '4. Disclaimer of Warranties',
            body: [
              'Our games and website are provided "as is". While we strive for uninterrupted 60 FPS performance and reliability, Realaxy Games is not liable for indirect damages arising from device incompatibility or third-party service outages.'
            ]
          },
          {
            heading: '5. Updates & Contact',
            body: [
              'Realaxy Games reserves the right to update these Terms of Service at any time. For questions, please contact us at {{EMAIL}}.'
            ]
          }
        ]
      }
    }
  }
};
