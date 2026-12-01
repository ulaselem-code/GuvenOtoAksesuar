// Araç Yılları ve Kategoriye Göre Ürünler (Şimdilik Volkswagen Amarok)
const vehicleCatalog = {
  "Volkswagen": {
    "Amarok": {
      "2010-2022": {
        "Yan Basamak": [
          { name: "VW Amarok Sideline Yan Basamak Siyah 2010-2021 Arası", subYears: "2010-2021", image: "amarok-sideline-yan-basamak-siyah.webp" },
          { name: "VW Amarok Sideline Yan Basamak Alüminyum 2010-2021 Arası", subYears: "2010-2021", image: "amarok-sideline-yan-basamak-aluminyum.webp" },
          { name: "VW Amarok Sideline Yan Basamak Krom 2010-2021 Arası", subYears: "2010-2021", image: "amarok-sideline-yan-basamak-krom.webp" },
          { name: "VW Amarok Nevada Yan Basamak Siyah 2010-2021 Arası", subYears: "2010-2021", image: "amarok-nevada-yan-basamak-siyah.webp" },
          { name: "VW Amarok Opa Yan Basamak Siyah 2010-2021 Arası", subYears: "2010-2021", image: "amarok-opa-yan-basamak-siyah.webp" },
          { name: "VW Amarok Opa Yan Basamak Gri 2010-2021 Arası", subYears: "2010-2021", image: "amarok-opa-yan-basamak-gri.webp" },
          { name: "VW Amarok Dakar Yan Basamak Siyah V1 2010-2021 Arası", subYears: "2010-2021", image: "amarok-dakar-yan-basamak-siyah-v1.webp" },
          { name: "VW Amarok Dakar Yan Basamak Siyah V2 2010-2021 Arası", subYears: "2010-2021", image: "amarok-dakar-yan-basamak-siyah-v2.webp" },
          { name: "VW Amarok Dakar Yan Basamak Siyah V1 Ledli 2010-2021 Arası", subYears: "2010-2021", image: "amarok-dakar-yan-basamak-siyah-v1-ledli.webp" },
          { name: "VW Amarok Dakar Yan Koruma Siyah V2 Ledli 2010-2021 Arası", subYears: "2010-2021", image: "amarok-dakar-yan-koruma-siyah-v2-ledli.webp" },
          { name: "VW Amarok Faba Yan Basamak Gri 2010-2021 Arası", subYears: "2010-2021", image: "amarok-faba-yan-basamak-gri.webp" },
          { name: "VW Amarok Faba Yan Basamak Siyah 2010-2021 Arası", subYears: "2010-2021", image: "amarok-faba-yan-basamak-siyah.webp" }
        ],
        "Dodik": [
          { name: "VW Amarok Çamurluk Dodikleri Vidalı AdBlue 4 Parça 2017-2022 Arası", subYears: "2017-2022", image: "amarok-camurluk-dodikleri-vidali-adblue-4.webp" },
          { name: "VW Amarok Çamurluk Dodikleri AdBlue 4 Parça 2017-2022 Arası", subYears: "2017-2022", image: "amarok-camurluk-dodikleri-adblue-4.webp" },
          { name: "VW Amarok Bagaj Kapağı Dodik 2010-2021 Arası", subYears: "2010-2021", image: "amarok-bagaj-kapagi-dodik.webp" },
          { name: "VW Amarok Yarasa Kapı Dodik Seti 6 Parça 2010-2021 Arası", subYears: "2010-2021", image: "amarok-yarasa-kapi-dodik-seti-6.webp" },
          { name: "VW Amarok Kapı Dodik Seti Abs 6 Parça 2010-2021 Arası", subYears: "2010-2021", image: "amarok-kapi-dodik-seti-abs-6.webp" },
          { name: "VW Amarok Çamurluk Dodik Seti (19 cm Depo Kapaklı) Vidalı Abs 4 Parça 2012-2017 Arası", subYears: "2012-2017", image: "amarok-camurluk-dodik-19cm-vidali-4.webp" },
          { name: "VW Amarok Çamurluk Dodik Seti (19 cm Depo Kapaklı) Abs 4 Parça 2012-2017 Arası", subYears: "2012-2017", image: "amarok-camurluk-dodik-19cm-4.webp" },
          { name: "VW Amarok Dodik Seti Ledli Mat Siyah Depo Kapağı 23 cm Vidalı 4 Parça 2010-2021 Arası", subYears: "2010-2021", image: "amarok-dodik-seti-ledli-mat-siyah-23cm-vidali-4.webp" }
        ],
        "Pick-Up Cabin": [
          { name: "VW Amarok Omcap Yan Kapak Rafı Sol Taraf 1 Adet 2010-2021 Arası", subYears: "2010-2021", image: "amarok-omcap-yan-kapak-rafi-sol.webp" },
          { name: "VW Amarok Omcap Kapalı Kabin Paslanmaz Çelik 2010-2021 Arası", subYears: "2010-2021", image: "amarok-omcap-kapali-kabin-paslanmaz-celik.webp" },
          { name: "VW Amarok Omcap Camlı Kabin Camp Paslanmaz Çelik 2010-2021 Arası", subYears: "2010-2021", image: "amarok-omcap-camli-kabin-camp-paslanmaz-celik.webp" },
          { name: "VW Amarok Omcap Camlı Kabin Paslanmaz Çelik Sürgülü Yan Camlar 2010-2021 Arası", subYears: "2010-2021", image: "amarok-omcap-camli-kabin-surgulu-yan-camlar.webp" },
          { name: "VW Amarok Omcap Camlı Kabin Paslanmaz Çelik 2010-2021 Arası", subYears: "2010-2021", image: "amarok-omcap-camli-kabin-paslanmaz-celik.webp" }
        ],
        "Rollback / Bagaj Kapama": [
          { name: "VW Amarok Omback V2 Sürgülü Bagaj Kapama Siyah 2011-2022 Arası", subYears: "2011-2022", image: "amarok-omback-v2-surgulu-bagaj-kapama-siyah.webp" },
          { name: "VW Amarok E-Omback Elektrikli Sürgülü Bagaj Kapama Siyah 2010-2021 Arası", subYears: "2010-2021", image: "amarok-e-omback-elektrikli-surgulu-bagaj-kapama-siyah.webp" },
          { name: "VW Amarok Dakar Rollbar Kısa 2010-2021 Arası", subYears: "2010-2021", image: "amarok-dakar-rollbar-kisa.webp" },
          { name: "VW Amarok Dakar Sepetli Rollbar V2 2010-2021 Arası", subYears: "2010-2021", image: "amarok-dakar-sepetli-rollbar-v2.webp" },
          { name: "VW Amarok Dakar Rollbar V2 2010-2021 Arası", subYears: "2010-2021", image: "amarok-dakar-rollbar-v2.webp" },
          { name: "VW Amarok Dakar Çadır Rollbarı Bed Rack 2016-2021 Arası", subYears: "2016-2021", image: "amarok-dakar-cadir-rollbari-bed-rack.webp" }
        ],
        "Ara Atkılar": [
          { name: "VW Amarok Dakar Kasa Üstü Ara Atkı 2 Parça 2010-2021 Arası", subYears: "2010-2021", image: "amarok-dakar-kasa-ustu-ara-atki-2.webp" },
          { name: "VW Amarok Orijinal Oluklu Ara Atkı Siyah 2 Parça 2010-2021 Arası", subYears: "2010-2021", image: "amarok-orijinal-oluklu-ara-atki-siyah-2.webp" },
          { name: "VW Amarok Orijinal Oluklu Ara Atkı Gri 2 Parça 2010-2021 Arası", subYears: "2010-2021", image: "amarok-orijinal-oluklu-ara-atki-gri-2.webp" },
          { name: "VW Amarok Siyah Ara Atkı Bold Bar 2 Parça 110-132cm 2010-2021 Arası", subYears: "2010-2021", image: "amarok-siyah-ara-atki-bold-bar-110-132cm.webp" },
          { name: "VW Amarok Gri Ara Atkı Bold Bar 2 Parça 110-132cm 2010-2021 Arası", subYears: "2010-2021", image: "amarok-gri-ara-atki-bold-bar-110-132cm.webp" }
        ],
        "Kasa Havuzu & Koruma": [
          { name: "VW Amarok Kasa Kenar Koruma 3 Parça Abs 2012-2017 Arası", subYears: "2012-2017", image: "amarok-kasa-kenar-koruma-3-abs.webp" }
        ],
        "Çeki Demiri": [
          { name: "VW Amarok Dakar Çeki Demiri 2010-2021 Arası", subYears: "2010-2021", image: "amarok-dakar-ceki-demiri.webp" }
        ],
        "Ön Korumalar": [
          { name: "VW Amarok Dakar Çelik Ön Tampon Sensörlü-Sensörsüz 2010-2021 Arası", subYears: "2010-2021", image: "amarok-dakar-celik-on-tampon.webp" },
          { name: "VW Amarok Dakar Ön Tampon Çamurluk Ucu Siyah 2010-2021 Arası", subYears: "2010-2021", image: "amarok-dakar-on-tampon-camurluk-ucu-siyah.webp" },
          { name: "VW Amarok Jaguar Ön Koruma 2010-2021 Arası", subYears: "2010-2021", image: "amarok-jaguar-on-koruma.webp" }
        ],
        "Arka Korumalar": [
          { name: "VW Amarok Dakar V2 Çelik Arka Tampon Ledli Sensörlü-Sensörsüz 2010-2021 Arası", subYears: "2010-2021", image: "amarok-dakar-v2-celik-arka-tampon-ledli.webp" }
        ],
        "Kaput & Gövde Aksesuarları": [
          { name: "VW Amarok Kapı Eşiği Abs 4 Parça 2010-2021 Arası", subYears: "2010-2021", image: "amarok-kapi-esigi-abs-4.webp" },
          { name: "VW Amarok Dragon Ön Kaput Koruyucu 3 Parça 2010-2021 Arası", subYears: "2010-2021", image: "amarok-dragon-on-kaput-koruyucu-3.webp" },
          { name: "VW Amarok Ön Kaput Scoop 2010-2021 Arası", subYears: "2010-2021", image: "amarok-on-kaput-scoop.webp" }
        ]
      },
      "2022 -": {
        "Yan Basamak": [
          { name: "VW Amarok Sideline Yan Basamak Siyah 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-sideline-yan-basamak-siyah.webp" },
          { name: "VW Amarok Sideline Yan Basamak Alüminyum 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-sideline-yan-basamak-aluminyum.webp" },
          { name: "VW Amarok Sideline Yan Basamak Krom 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-sideline-yan-basamak-krom.webp" },
          { name: "VW Amarok Dakar Yan Basamak Siyah V2 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-dakar-yan-basamak-siyah-v2.webp" },
          { name: "VW Amarok Dakar Yan Basamak Siyah V2 Ledli 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-dakar-yan-basamak-siyah-v2-ledli.webp" },
          { name: "VW Amarok Dakar Yan Basamak Siyah V1 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-dakar-yan-basamak-siyah-v1.webp" },
          { name: "VW Amarok Dakar Yan Basamak Siyah V1 Ledli 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-dakar-yan-basamak-siyah-v1-ledli.webp" },
          { name: "VW Amarok Amazon Siyah Yan Basamak Çap:76 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-amazon-siyah-yan-basamak-cap76.webp" },
          { name: "VW Amarok Amazon Krom Yan Basamak Çap:76 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-amazon-krom-yan-basamak-cap76.webp" },
          { name: "VW Amarok Proside Yan Basamak Siyah 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-proside-yan-basamak-siyah.webp" },
          { name: "VW Amarok Proside Yan Basamak Alüminyum 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-proside-yan-basamak-aluminyum.webp" },
          { name: "VW Amarok Proside Yan Basamak Krom 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-proside-yan-basamak-krom.webp" },
          { name: "VW Amarok Blackline Yan Basamak Siyah 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-blackline-yan-basamak-siyah.webp" },
          { name: "VW Amarok Blackline Yan Basamak Alüminyum 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-blackline-yan-basamak-aluminyum.webp" },
          { name: "VW Amarok Blackline Yan Basamak Krom 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-blackline-yan-basamak-krom.webp" }
        ],
        "Dodik": [
          { name: "VW Amarok Yarasa Kapı Dodik Seti 6 Parça 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-yarasa-kapi-dodik-seti-6.webp" },
          { name: "VW Amarok Kapı Dodik Seti 4 Parça 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-kapi-dodik-seti-4.webp" }
        ],
        "Pick-Up Cabin": [
          { name: "VW Amarok Omcap Kapalı Kabin Paslanmaz Çelik 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-omcap-kapali-kabin-paslanmaz-celik.webp" },
          { name: "VW Amarok Omcap Yan Kapak Rafı Sol Taraf 1 Adet 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-omcap-yan-kapak-rafi-sol.webp" },
          { name: "VW Amarok Omcap Camlı Kabin Camp Paslanmaz Çelik 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-omcap-camli-kabin-camp-paslanmaz-celik.webp" },
          { name: "VW Amarok Omcap Camlı Kabin Paslanmaz Çelik Sürgülü Yan Camlar 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-omcap-camli-kabin-surgulu-yan-camlar.webp" },
          { name: "VW Amarok Omcap Camlı Kabin Paslanmaz Çelik 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-omcap-camli-kabin-paslanmaz-celik.webp" }
        ],
        "Rollback / Bagaj Kapama": [
          { name: "VW Amarok Omback Sürgülü Bagaj Kapama Siyah 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-omback-surgulu-bagaj-kapama-siyah.webp" }
        ],
        "Kasa Havuzu & Koruma": [
          { name: "VW Amarok Kasa İç Havuzu 5 Parça Set 2023 ve Sonrası", subYears: "2023 ve Sonrası", image: "amarok-2023-kasa-ic-havuzu-5-parca-set.webp" },
          { name: "VW Amarok Kasa İç Havuzu Taban 2023 ve Sonrası", subYears: "2023 ve Sonrası", image: "amarok-2023-kasa-ic-havuzu-taban.webp" },
          { name: "VW Amarok Kasa Sızdırmazlık Kiti 4 Parça 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-kasa-sizdirmazlik-kiti-4.webp" },
          { name: "VW Amarok Kasa Havuzu 5 Parça 2023 ve Sonrası", subYears: "2023 ve Sonrası", image: "amarok-2023-kasa-havuzu-5.webp" }
        ],
        "Bagaj Amortisörü": [
          { name: "VW Amarok Bagaj Kapağı Amortisörü 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-bagaj-kapagi-amortisoru.webp" }
        ],
        "Çeki Demiri": [
          { name: "VW Amarok Dakar Çeki Demiri 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-dakar-ceki-demiri.webp" }
        ],
        "Ön Korumalar": [
          { name: "VW Amarok Texas Ön Alt Koruma Çap:76 Krom 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-texas-on-alt-koruma-cap76-krom.webp" },
          { name: "VW Amarok Texas Ön Alt Koruma Çap:76 Siyah 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-texas-on-alt-koruma-cap76-siyah.webp" }
        ],
        "Arka Korumalar": [
          { name: "VW Amarok Dakar V2 Çelik Arka Tampon Ledli Kör Nokta Sistemi Özel Tasarım 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-dakar-v2-celik-arka-tampon-ledli-kor-nokta.webp" },
          { name: "VW Amarok Amazon Arka Koruma Çap:76 Siyah 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-amazon-arka-koruma-cap76-siyah.webp" },
          { name: "VW Amarok Amazon Arka Koruma Çap:76 Krom 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-amazon-arka-koruma-cap76-krom.webp" }
        ],
        "Tavan Çıtaları": [
          { name: "VW Amarok Solid Tavan Çıtası Yapıştırma Siyah 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-solid-tavan-citasi-yapistirma-siyah.webp" },
          { name: "VW Amarok Solid Tavan Çıtası Yapıştırma Gri 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-solid-tavan-citasi-yapistirma-gri.webp" },
          { name: "VW Amarok Solid Tavan Çıtası Siyah 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-solid-tavan-citasi-siyah.webp" },
          { name: "VW Amarok Solid Tavan Çıtası Alüminyum 2022 ve Sonrası", subYears: "2022 ve Sonrası", image: "amarok-2022-solid-tavan-citasi-aluminyum.webp" }
        ],
        "Ara Atkılar": [
          { name: "VW Amarok Dakar Kasa Üstü Ara Atkı 2 Parça Siyah 130-177cm 2023 ve Sonrası", subYears: "2023 ve Sonrası", image: "amarok-2023-dakar-kasa-ustu-ara-atki-siyah-130-177cm.webp" }
        ]
      }
    }
  }
};
