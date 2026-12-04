const staffPasswords = { "Dükkan Sahibi": "1234", "Personel": "1234" };

const REPO_IMAGE_PATHS = [
    "10 inch.webp",
    "360/audi-q7/hd-kokpit.webp",
    "360/audi-q7/poster.jpg",
    "360/audi-q7/sprite.jpg",
    "360/audi-q7/urun-q7.webp",
    "360/passat-b8/poster.jpg",
    "360/passat-b8/sprite.jpg",
    "9 inch.webp",
    "araba markaları/ayna-sinyali/3 SERISI IÇIN UYUMLU LED AYNA SINYALI (G20-G21-G28).webp",
    "araba markaları/ayna-sinyali/3 SERISI IÇIN UYUMLU LED AYNA SINYALI (G20-G21-G28)-1.webp",
    "araba markaları/ayna-sinyali/3 SERISI IÇIN UYUMLU LED AYNA SINYALI (G20-G21-G28)-2.webp",
    "araba markaları/ayna-sinyali/3 SERISI IÇIN UYUMLU LED AYNA SINYALI (G20-G21-G28)-3.webp",
    "araba markaları/ayna-sinyali/A3 08-10 & A4 07-09 &A5 07-09& Q3 11-18 LED AYNA SINYALI.webp",
    "araba markaları/ayna-sinyali/A3 08-10 & A4 07-09 &A5 07-09& Q3 11-18 LED AYNA SINYALI-1.webp",
    "araba markaları/ayna-sinyali/A4 2016+ & A5 2016+ IÇIN UYUMLU LED AYNA SINYALI.webp",
    "araba markaları/ayna-sinyali/A4 2016+ & A5 2016+ IÇIN UYUMLU LED AYNA SINYALI-1.webp",
    "araba markaları/ayna-sinyali/A4 2016+ & A5 2016+ IÇIN UYUMLU LED AYNA SINYALI-2.webp",
    "araba markaları/ayna-sinyali/FIESTA 2008-2017 IÇIN UYUMLU AYNA SINYALI.webp",
    "araba markaları/ayna-sinyali/FIESTA 2008-2017 IÇIN UYUMLU AYNA SINYALI-1.webp",
    "araba markaları/ayna-sinyali/FIESTA 2008-2017 IÇIN UYUMLU AYNA SINYALI-2.webp",
    "araba markaları/ayna-sinyali/FIESTA 2008-2017 IÇIN UYUMLU AYNA SINYALI-3.webp",
    "araba markaları/ayna-sinyali/FOCUS IÇIN UYUMLU 2018+ LED AYNA SINYALI.webp",
    "araba markaları/ayna-sinyali/FOCUS IÇIN UYUMLU 2018+ LED AYNA SINYALI-1.webp",
    "araba markaları/ayna-sinyali/FOCUS IÇIN UYUMLU 2018+ LED AYNA SINYALI-2.webp",
    "araba markaları/ayna-sinyali/FOCUS IÇIN UYUMLU 2018+ LED AYNA SINYALI-3.webp",
    "araba markaları/ayna-sinyali/KODIAQ IÇIN UYUMLU LED AYNA SINYALI.webp",
    "araba markaları/ayna-sinyali/KODIAQ IÇIN UYUMLU LED AYNA SINYALI-1.webp",
    "araba markaları/ayna-sinyali/KODIAQ IÇIN UYUMLU LED AYNA SINYALI-2.webp",
    "araba markaları/ayna-sinyali/KODIAQ IÇIN UYUMLU LED AYNA SINYALI-3.webp",
    "araba markaları/ayna-sinyali/LED AYNA SINYALI (DISCOVERY 17 - EVOQUE 12).webp",
    "araba markaları/ayna-sinyali/LED AYNA SINYALI (DISCOVERY 17 - EVOQUE 12)-1.webp",
    "araba markaları/ayna-sinyali/LED AYNA SINYALI (DISCOVERY 17 - EVOQUE 12)-2.webp",
    "araba markaları/ayna-sinyali/LED AYNA SINYALI (DISCOVERY 17 - EVOQUE 12)-3.webp",
    "araba markaları/ayna-sinyali/LEON 2013+  IBIZA 2017+ IÇIN UYUMLU AYNA SINYALI-1.webp",
    "araba markaları/ayna-sinyali/LEON 2013+  IBIZA 2017+ IÇIN UYUMLU AYNA SINYALI-2.webp",
    "araba markaları/ayna-sinyali/LEON 2013+  IBIZA 2017+ IÇIN UYUMLU AYNA SINYALI-3.webp",
    "araba markaları/ayna-sinyali/LEON 2013+  IBIZA 2017+ IÇIN UYUMLU AYNA SINYALI-4.webp",
    "araba markaları/ayna-sinyali/OCTAVIA 2015-2020IÇIN UYUMLU IÇIN UYUMLU KAYAR LED AYNA SINYALI.webp",
    "araba markaları/ayna-sinyali/OCTAVIA 2015-2020IÇIN UYUMLU IÇIN UYUMLU KAYAR LED AYNA SINYALI-1.webp",
    "araba markaları/ayna-sinyali/OCTAVIA 2015-2020IÇIN UYUMLU IÇIN UYUMLU KAYAR LED AYNA SINYALI-2.webp",
    "araba markaları/ayna-sinyali/OCTAVIA 2015-2020IÇIN UYUMLU IÇIN UYUMLU KAYAR LED AYNA SINYALI-3.webp",
    "araba markaları/ayna-sinyali/POLO 2010-2017 IÇIN UYUMLU AYNA SINYALI.webp",
    "araba markaları/ayna-sinyali/POLO 2010-2017 IÇIN UYUMLU AYNA SINYALI-1.webp",
    "araba markaları/ayna-sinyali/POLO 2010-2017 IÇIN UYUMLU AYNA SINYALI-2.webp",
    "araba markaları/ayna-sinyali/POLO 2010-2017 IÇIN UYUMLU AYNA SINYALI-3.webp",
    "araba markaları/ayna-sinyali/SUPER B 2015+ IÇIN UYUMLU AYNA SINYALI.webp",
    "araba markaları/ayna-sinyali/SUPER B 2015+ IÇIN UYUMLU AYNA SINYALI-1.webp",
    "araba markaları/ayna-sinyali/SUPER B 2015+ IÇIN UYUMLU AYNA SINYALI-2.webp",
    "araba markaları/ayna-sinyali/SUPER B 2015+ IÇIN UYUMLU AYNA SINYALI-3.webp",
    "araba markaları/ayna-sinyali/W205-W213 LED AYNA SINYALI.webp",
    "araba markaları/ayna-sinyali/W205-W213 LED AYNA SINYALI-1.webp",
    "araba markaları/ayna-sinyali/W205-W213 LED AYNA SINYALI-2.webp",
    "araba markaları/ayna-sinyali/W205-W213 LED AYNA SINYALI-3.webp",
    "araba markaları/ayna-sinyali/W205-W213 LED AYNA SINYALI-4.webp",
    "araba markaları/bmw/BMW E46 1999-2005.png",
    "araba markaları/bmw/BMW E46 1999-2005-1.webp",
    "araba markaları/bmw/BMW E46 1999-2005-2.webp",
    "araba markaları/bmw/BMW E46 1999-2005-3.webp",
    "araba markaları/bmw/BMW E87 KASA 1.png",
    "araba markaları/bmw/BMW E87 KASA 1-1.webp",
    "araba markaları/bmw/BMW E87 KASA 1-2.webp",
    "araba markaları/bmw/BMW E90-E91-E92-E93 2005-2012.png",
    "araba markaları/bmw/BMW E90-E91-E92-E93 2005-2012-1.webp",
    "araba markaları/bmw/BMW E90-E91-E92-E93 2005-2012-2.webp",
    "araba markaları/bmw/BMW E90-E91-E92-E93 2005-2012-3.webp",
    "araba markaları/bmw/BMW F10 2013-2017.png",
    "araba markaları/bmw/BMW F10 2013-2017-1.webp",
    "araba markaları/bmw/BMW F10 2013-2017-2.webp",
    "araba markaları/bmw/BMW F10 2013-2017-3.webp",
    "araba markaları/bmw/BMW G30 5 SERİSİ 2017-2021.png",
    "araba markaları/bmw/BMW G30 5 SERİSİ 2017-2021-1.webp",
    "araba markaları/bmw/BMW G30 5 SERİSİ 2017-2021-2.webp",
    "araba markaları/bmw/BMW G30 5 SERİSİ 2017-2021-3.webp",
    "araba markaları/bmw/BMW G7 2010-2016.png",
    "araba markaları/bmw/BMW G7 2010-2016-1.webp",
    "araba markaları/bmw/BMW G7 2010-2016-2.webp",
    "araba markaları/bmw/BMW G7 2010-2016-3.webp",
    "araba markaları/bmw/BMW X3-X4 2010-2012.png",
    "araba markaları/bmw/BMW X3-X4 2010-2012-1.webp",
    "araba markaları/bmw/BMW X3-X4 2010-2012-2.webp",
    "araba markaları/bmw/BMW X3-X4 2010-2012-3.webp",
    "araba markaları/bmw/BMW X3-X4 2010-2016.png",
    "araba markaları/bmw/BMW X3-X4 2010-2016-1.webp",
    "araba markaları/bmw/BMW X3-X4 2010-2016-2.webp",
    "araba markaları/bmw/BMW X5 2014-2017.png",
    "araba markaları/bmw/BMW X5 2014-2017-1.webp",
    "araba markaları/bmw/BMW X5 2014-2017-2.webp",
    "araba markaları/bmw/BMW X5 2014-2017-3.webp",
    "araba markaları/bmw/BMW X5 2014-2017-4.webp",
    "araba markaları/bmw/BMW X6 2010-2014.png",
    "araba markaları/bmw/BMW X6 2010-2014-1.webp",
    "araba markaları/bmw/BMW X6 2010-2014-2.webp",
    "araba markaları/bmw/BMW X6 2010-2014-3.webp",
    "araba markaları/body-kit/3 SERISI F30 2012-2018 IÇIN UYUMLU M3 GORUNUM BODY KIT ARKA TAMPON.webp",
    "araba markaları/body-kit/3 SERISI F30 2012-2018 IÇIN UYUMLU M3 GORUNUM BODY KIT ARKA TAMPON-1.webp",
    "araba markaları/body-kit/3 SERISI F30 2012-2018 IÇIN UYUMLU M3 GORUNUM BODY KIT ARKA TAMPON-2.webp",
    "araba markaları/body-kit/3 SERISI F30 2012-2018 IÇIN UYUMLU M3 GORUNUM BODY KIT ARKA TAMPON-3.webp",
    "araba markaları/body-kit/3 SERISI F30 2012-2018 IÇIN UYUMLU M3 GORUNUM BODY KIT ARKA TAMPON-4.webp",
    "araba markaları/body-kit/3 SERISI F30 2012-2018 IÇIN UYUMLU M3 GORUNUM MARSPIYEL.webp",
    "araba markaları/body-kit/3 SERISI F30 2012-2018 IÇIN UYUMLU M3 GORUNUM MARSPIYEL-1.webp",
    "araba markaları/body-kit/3 SERISI F30 2012-2018 IÇIN UYUMLU M3 GORUNUM MARSPIYEL-2.webp",
    "araba markaları/body-kit/3 SERISI F30 2012-2018 IÇIN UYUMLU M3 GORUNUM MARSPIYEL-3.webp",
    "araba markaları/body-kit/3 SERISI F30 2012-2018 IÇIN UYUMLU MT ARKA TAMPON.webp",
    "araba markaları/body-kit/3 SERISI F30 2012-2018 IÇIN UYUMLU MT ARKA TAMPON-1.webp",
    "araba markaları/body-kit/3 SERISI F30 2012-2018 IÇIN UYUMLU MT ARKA TAMPON-2.webp",
    "araba markaları/body-kit/3 SERISI F30 2012-2018 IÇIN UYUMLU MT ARKA TAMPON-3.webp",
    "araba markaları/body-kit/3 SERISI F30 2012-2018 IÇIN UYUMLU MT ARKA TAMPON-4.webp",
    "araba markaları/body-kit/3 SERISI F30 2012-2018 IÇIN UYUMLU MT BODY KIT (ÖN-ARKA-YAN).webp",
    "araba markaları/body-kit/3 SERISI F30 2012-2018 IÇIN UYUMLU MT BODY KIT (ÖN-ARKA-YAN)-1.webp",
    "araba markaları/body-kit/3 SERISI F30 2012-2018 IÇIN UYUMLU MT BODY KIT (ÖN-ARKA-YAN)-2.webp",
    "araba markaları/body-kit/3 SERISI F30 2012-2018 IÇIN UYUMLU MT BODY KIT (ÖN-ARKA-YAN)-3.webp",
    "araba markaları/body-kit/3 SERISI F30 2012-2018 IÇIN UYUMLU MT BODY KIT (ÖN-ARKA-YAN)-4.webp",
    "araba markaları/body-kit/3 SERISI F30 2012-2018 IÇIN UYUMLU MT BODY KIT MARSPIYEL.webp",
    "araba markaları/body-kit/3 SERISI F30 2012-2018 IÇIN UYUMLU MT BODY KIT MARSPIYEL-1.webp",
    "araba markaları/body-kit/3 SERISI F30 2012-2018 IÇIN UYUMLU MT BODY KIT MARSPIYEL-2.webp",
    "araba markaları/body-kit/3 SERISI F30 2012-2018 IÇIN UYUMLU MT BODY KIT MARSPIYEL-3.webp",
    "araba markaları/body-kit/3 SERISI G20 2019+ IÇIN UYUMLU BODY KIT (TAIWAN - GOOD GO ).webp",
    "araba markaları/body-kit/3 SERISI G20 2019+ IÇIN UYUMLU BODY KIT (TAIWAN - GOOD GO )-1.webp",
    "araba markaları/body-kit/3 SERISI G20 2019+ IÇIN UYUMLU BODY KIT (TAIWAN - GOOD GO )-2.webp",
    "araba markaları/body-kit/3 SERISI G20 2019+ IÇIN UYUMLU BODY KIT (TAIWAN - GOOD GO )-3.webp",
    "araba markaları/body-kit/3 SERISI G20 2019+ IÇIN UYUMLU BODY KIT (TAIWAN - GOOD GO )-4.webp",
    "araba markaları/body-kit/3 SERISI G20 2019+ IÇIN UYUMLU BODY KIT (TAIWAN - GOOD GO )-5.webp",
    "araba markaları/body-kit/3 SERISI G20 2019+ IÇIN UYUMLU G22 DÖNÜSÜM ÖN TAMPON & PANJUR SETI.webp",
    "araba markaları/body-kit/3 SERISI G20 2019+ IÇIN UYUMLU G22 DÖNÜSÜM ÖN TAMPON & PANJUR SETI-1.webp",
    "araba markaları/body-kit/3 SERISI G20 2019+ IÇIN UYUMLU G22 DÖNÜSÜM ÖN TAMPON & PANJUR SETI-2.webp",
    "araba markaları/body-kit/3 SERISI G20 2019+ IÇIN UYUMLU G22 DÖNÜSÜM ÖN TAMPON & PANJUR SETI-3.webp",
    "araba markaları/body-kit/3 SERISI G20 2019+ IÇIN UYUMLU G22 DÖNÜSÜM ÖN TAMPON & PANJUR SETI-4.webp",
    "araba markaları/body-kit/3 SERISI G20 2019+ IÇIN UYUMLU G22 DÖNÜSÜM ÖN TAMPON & PANJUR SETI-5.webp",
    "araba markaları/body-kit/3 SERISI G20 2019+ IÇIN UYUMLU M-TECH DÖNÜSÜM - FULL BODY KIT.webp",
    "araba markaları/body-kit/3 SERISI G20 2019+ IÇIN UYUMLU M-TECH DÖNÜSÜM - FULL BODY KIT-1.webp",
    "araba markaları/body-kit/3 SERISI G20 2019+ IÇIN UYUMLU M-TECH DÖNÜSÜM - FULL BODY KIT-2.webp",
    "araba markaları/body-kit/3 SERISI G20 2019+ IÇIN UYUMLU M-TECH DÖNÜSÜM - FULL BODY KIT-3.webp",
    "araba markaları/body-kit/3 SERISI G20 2019+ IÇIN UYUMLU M-TECH DÖNÜSÜM - FULL BODY KIT-4.webp",
    "araba markaları/body-kit/4 SERISI F32 COUPE IÇIN UYUMLU M4 GÖRÜNÜM BODY KIT - 2 KAPI.webp",
    "araba markaları/body-kit/4 SERISI F32 COUPE IÇIN UYUMLU M4 GÖRÜNÜM BODY KIT - 2 KAPI-1.webp",
    "araba markaları/body-kit/4 SERISI F32 COUPE IÇIN UYUMLU M4 GÖRÜNÜM BODY KIT - 2 KAPI-2.webp",
    "araba markaları/body-kit/4 SERISI F32 COUPE IÇIN UYUMLU M4 GÖRÜNÜM BODY KIT - 2 KAPI-4.webp",
    "araba markaları/body-kit/4 SERISI F32 COUPE IÇIN UYUMLU M4 GÖRÜNÜM BODY KIT - 2 KAPI-5.webp",
    "araba markaları/body-kit/4 SERISI F32 IÇIN UYUMLU 2014-2020 MARSPIYEL LİPİ PIANO BLACK.webp",
    "araba markaları/body-kit/4 SERISI F32 IÇIN UYUMLU 2014-2020 MARSPIYEL LİPİ PIANO BLACK-1.webp",
    "araba markaları/body-kit/4 SERISI F32 IÇIN UYUMLU 2014-2020 MARSPIYEL LİPİ PIANO BLACK-2.webp",
    "araba markaları/body-kit/4 SERISI F32 IÇIN UYUMLU 2014-2020 MARSPIYEL LİPİ PIANO BLACK-3.webp",
    "araba markaları/body-kit/4 SERISI F32 IÇIN UYUMLU 2014-2020 MARSPIYEL LİPİ PIANO BLACK-4.webp",
    "araba markaları/body-kit/4 SERISI F36 SEDAN IÇIN UYUMLU M4 GÖRÜNÜM BODY KIT 4 KAPI.webp",
    "araba markaları/body-kit/4 SERISI F36 SEDAN IÇIN UYUMLU M4 GÖRÜNÜM BODY KIT 4 KAPI-1.webp",
    "araba markaları/body-kit/4 SERISI F36 SEDAN IÇIN UYUMLU M4 GÖRÜNÜM BODY KIT 4 KAPI-2.webp",
    "araba markaları/body-kit/4 SERISI F36 SEDAN IÇIN UYUMLU M4 GÖRÜNÜM BODY KIT 4 KAPI-3.webp",
    "araba markaları/body-kit/4 SERISI F36 SEDAN IÇIN UYUMLU M4 GÖRÜNÜM BODY KIT 4 KAPI-4.webp",
    "araba markaları/body-kit/4 SERISI F36 SEDAN IÇIN UYUMLU M4 GÖRÜNÜM BODY KIT 4 KAPI-5.webp",
    "araba markaları/body-kit/A3 2013-2016 HATCHBACK IÇIN UYUMLU RS3 ÖN TAMPON SET.webp",
    "araba markaları/body-kit/A3 2013-2016 HATCHBACK IÇIN UYUMLU RS3 ÖN TAMPON SET-1.webp",
    "araba markaları/body-kit/A3 2013-2016 HATCHBACK IÇIN UYUMLU RS3 ÖN TAMPON SET-2.webp",
    "araba markaları/body-kit/A3 2013-2016 HATCHBACK IÇIN UYUMLU RS3 ÖN TAMPON SET-3.webp",
    "araba markaları/body-kit/A3 2013-2016 HATCHBACK IÇIN UYUMLU RS3 ÖN TAMPON SET-4.webp",
    "araba markaları/body-kit/A3 2013-2016 SEDAN IÇIN UYUMLU RS3 FULL ON TAMPON & PANJUR SET.webp",
    "araba markaları/body-kit/A3 2013-2016 SEDAN IÇIN UYUMLU RS3 FULL ON TAMPON & PANJUR SET-1.webp",
    "araba markaları/body-kit/A3 2013-2016 SEDAN IÇIN UYUMLU RS3 FULL ON TAMPON & PANJUR SET-3.webp",
    "araba markaları/body-kit/A3 SEDAN 2013-2016 IÇIN UYUMLU RS3 ÖN TAMPON SETI (SEDAN) - SIS YUVASIZ MODEL.webp",
    "araba markaları/body-kit/A4 2013-2015 IÇIN UYUMLU RS4 ÖN TAMPON SETI.webp",
    "araba markaları/body-kit/A4 2013-2015 IÇIN UYUMLU RS4 ÖN TAMPON SETI-1.webp",
    "araba markaları/body-kit/A4 2013-2015 IÇIN UYUMLU RS4 ÖN TAMPON SETI-2.webp",
    "araba markaları/body-kit/A5 2012-2015 IÇIN UYUMLU RS5 FULL ON TAMPON & PANJUR SET.webp",
    "araba markaları/body-kit/A5 2012-2015 IÇIN UYUMLU RS5 FULL ON TAMPON & PANJUR SET-2.webp",
    "araba markaları/body-kit/A5 2012-2015 IÇIN UYUMLU RS5 FULL ON TAMPON & PANJUR SET-3.webp",
    "araba markaları/body-kit/A6 2009-2011 IÇIN UYUMLU ÖN TAMPON SET RS6.webp",
    "araba markaları/body-kit/A6 2009-2011 IÇIN UYUMLU ÖN TAMPON SET RS6-1.webp",
    "araba markaları/body-kit/A6 2009-2011 IÇIN UYUMLU ÖN TAMPON SET RS6-2.webp",
    "araba markaları/body-kit/A6 2009-2011 IÇIN UYUMLU ÖN TAMPON SET RS6-3.webp",
    "araba markaları/body-kit/CIVIC FC5 2016-2020 IÇIN UYUMLU TYPE-R KAPUT.webp",
    "araba markaları/body-kit/CIVIC FC5 2016-2020 IÇIN UYUMLU TYPE-R KAPUT-1.webp",
    "araba markaları/body-kit/CIVIC FC5 2016-2020 IÇIN UYUMLU TYPE-R KAPUT-2.webp",
    "araba markaları/body-kit/CIVIC FC5 2016-2020 IÇIN UYUMLU TYPE-R KAPUT-3.webp",
    "araba markaları/body-kit/CIVIC FC5 2016-2020 IÇIN UYUMLU TYPE-R KAPUT-4.webp",
    "araba markaları/body-kit/CIVIC FC5 2019+ MAKYAJLI KASA için ÖN TAMPON MUGEN ÖN EK.webp",
    "araba markaları/body-kit/CIVIC FC5 2019+ MAKYAJLI KASA için ÖN TAMPON MUGEN ÖN EK-1.webp",
    "araba markaları/body-kit/CIVIC FC5 2019+ MAKYAJLI KASA için ÖN TAMPON MUGEN ÖN EK-2.webp",
    "araba markaları/body-kit/CIVIC FC5 2019+ MAKYAJLI KASA için ÖN TAMPON MUGEN ÖN EK-3.webp",
    "araba markaları/body-kit/CIVIC FC5 2019+ MAKYAJLI KASA için ÖN TAMPON MUGEN ÖN EK-4.webp",
    "araba markaları/body-kit/CIVIC FC5 2019+ MAKYAJLI KASA için ÖN TAMPON MUGEN ÖN EK-5.webp",
    "araba markaları/body-kit/CIVIC FC5 2019-2021 IÇIN UYUMLU MAKYAJLI KASA MODULO ÖN EK (ASIAN)-1.webp",
    "araba markaları/body-kit/CIVIC FC5 2019-2021 IÇIN UYUMLU MAKYAJLI KASA MODULO ÖN EK (ASIAN)-2.webp",
    "araba markaları/body-kit/CIVIC FC5 2019-2021 IÇIN UYUMLU MAKYAJLI KASA MODULO ÖN EK (ASIAN)-3.webp",
    "araba markaları/body-kit/W176 2016-2018 A SERISI AMG DONANIM IÇIN UYUMLU A45 ON AERO KIT.webp",
    "araba markaları/body-kit/W176 2016-2018 A SERISI AMG DONANIM IÇIN UYUMLU A45 ON AERO KIT-1.webp",
    "araba markaları/body-kit/W176 2016-2018 A SERISI AMG DONANIM IÇIN UYUMLU A45 ON AERO KIT-2.webp",
    "araba markaları/body-kit/W176 2016-2018 A SERISI AMG DONANIM IÇIN UYUMLU A45 ON AERO KIT-3.webp",
    "araba markaları/body-kit/W176 2016-2018 A SERISI AMG DONANIM IÇIN UYUMLU A45 ON AERO KIT-4.webp",
    "araba markaları/body-kit/W176 A SERISI IÇIN UYUMLU A45 AMG GORUNUM FULL BODY KIT (2013-2018).webp",
    "araba markaları/body-kit/W176 A SERISI IÇIN UYUMLU A45 AMG GORUNUM FULL BODY KIT (2013-2018)-1.webp",
    "araba markaları/body-kit/W176 A SERISI IÇIN UYUMLU A45 AMG GORUNUM FULL BODY KIT (2013-2018)-2.webp",
    "araba markaları/body-kit/W176 A SERISI IÇIN UYUMLU A45 AMG GORUNUM FULL BODY KIT (2013-2018)-3.webp",
    "araba markaları/body-kit/W176 A SERISI IÇIN UYUMLU A45 AMG GORUNUM FULL BODY KIT (2013-2018)-4.webp",
    "araba markaları/body-kit/W176 A SERISI IÇIN UYUMLU A45 AMG GORUNUM FULL BODY KIT (2013-2018)-5.webp",
    "araba markaları/body-kit/W176 A SERISI IÇIN UYUMLU A45 AMG GORUNUM FULL BODY KIT (2013-2018)-6.webp",
    "araba markaları/citroen/CITROEN BERLINGO 2015-2018.png",
    "araba markaları/citroen/CITROEN BERLINGO 2015-2018-1.webp",
    "araba markaları/citroen/CITROEN BERLINGO 2019.png",
    "araba markaları/citroen/CITROEN BERLINGO 2019-1.webp",
    "araba markaları/citroen/CITROEN BERLINGO 2019-2.webp",
    "araba markaları/citroen/CITROEN BERLINGO 2019-3.webp",
    "araba markaları/citroen/CITROEN C1 2005-2014.png",
    "araba markaları/citroen/CITROEN C1 2005-2014-1.webp",
    "araba markaları/citroen/CITROEN C1 2005-2014-2.webp",
    "araba markaları/citroen/CITROEN C3 2010-2016.png",
    "araba markaları/citroen/CITROEN C3 2010-2016-1.webp",
    "araba markaları/citroen/CITROEN C3 2010-2016-2.webp",
    "araba markaları/citroen/CITROEN C4 2004-2009.png",
    "araba markaları/citroen/CITROEN C4 2004-2009-1.webp",
    "araba markaları/citroen/CITROEN C4 2004-2009-2.webp",
    "araba markaları/citroen/CITROEN C4 2004-2009-3.webp",
    "araba markaları/citroen/CITROEN C5 2010-16.png",
    "araba markaları/citroen/CITROEN C5 2010-16-1.webp",
    "araba markaları/citroen/CITROEN C5 2010-16-2.webp",
    "araba markaları/citroen/CITROEN C5 AIRCROS-1.webp",
    "araba markaları/citroen/Citroen C Elysee & 301.png",
    "araba markaları/citroen/Citroen C Elysee & 301-1.webp",
    "araba markaları/citroen/Citroen C Elysee & 301-2.webp",
    "araba markaları/cruze/aveo 2011-2015.png",
    "araba markaları/cruze/aveo 2011-2015-1.webp",
    "araba markaları/cruze/aveo 2011-2015-2.webp",
    "araba markaları/cruze/aveo 2011-2015-3.webp",
    "araba markaları/cruze/aveo 2011-2015-4.webp",
    "araba markaları/cruze/captiva 2006-2011.png",
    "araba markaları/cruze/captiva 2006-2011-1.webp",
    "araba markaları/cruze/captiva 2009 – 2012-1.webp",
    "araba markaları/cruze/captiva 2009 – 2012-2.webp",
    "araba markaları/cruze/captiva 2009 – 2012-3.webp",
    "araba markaları/cruze/captiva 2009.2012.png",
    "araba markaları/cruze/captiva 2012-2014.png",
    "araba markaları/cruze/captiva 2012-2014-1.webp",
    "araba markaları/cruze/captiva 2012-2016.png",
    "araba markaları/cruze/captiva 2012-2016-1.webp",
    "araba markaları/cruze/captiva 2012-2016-2.webp",
    "araba markaları/cruze/captiva 2012-2016-3.webp",
    "araba markaları/cruze/chevrolet trax 2014-2016.png",
    "araba markaları/cruze/cruze 2009 – 2015.png",
    "araba markaları/cruze/cruze 2009 – 2015-1.webp",
    "araba markaları/cruze/cruze 2009 – 2015-2.webp",
    "araba markaları/cruze/cruze 2009-2012.png",
    "araba markaları/cruze/cruze 2009-2012-1.webp",
    "araba markaları/cruze/cruze 2009-2012-2.webp",
    "araba markaları/cruze/cruze 2009-2012-3.webp",
    "araba markaları/cruze/cruze 2012-2016.png",
    "araba markaları/cruze/cruze 2012-2016-1.webp",
    "araba markaları/cruze/trax 1.webp",
    "araba markaları/cruze/trax 2.webp",
    "araba markaları/dacia/DACIA DOKKER (2012-2020).png",
    "araba markaları/dacia/DACIA DOKKER (2012-2020)-1.webp",
    "araba markaları/dacia/DACIA DOKKER (2012-2020)-2.webp",
    "araba markaları/dacia/DACIA DOKKER (2012-2020)-3.webp",
    "araba markaları/dacia/DACIA LOGAN 2004-2007.png",
    "araba markaları/dacia/DACIA LOGAN 2004-2007-1.webp",
    "araba markaları/dacia/DACIA SANDERO (2015-2018).png",
    "araba markaları/dacia/DACIA SANDERO (2015-2018)-1.webp",
    "araba markaları/dacia/DACIA SANDERO (2015-2018)-2.webp",
    "araba markaları/dacia/DACIA SANDERO (2015-2018)-3.webp",
    "araba markaları/dacia/DACIA SANDERO (2017-2025).png",
    "araba markaları/dacia/DACIA SANDERO (2017-2025)-1.webp",
    "araba markaları/dacia/DACIA SANDERO (2017-2025)-2.webp",
    "araba markaları/dacia/DACIA SANDERO (2017-2025)-3.webp",
    "araba markaları/dacia/DACIA SANDERO-DUSTER (2010-2013).png",
    "araba markaları/dacia/DACIA SANDERO-DUSTER (2010-2013)-1.webp",
    "araba markaları/dacia/DACIA SANDERO-DUSTER (2010-2013)-2.webp",
    "araba markaları/dacia/DACIA SANDERO-STEPWAY-RENAULT TAILANT.png",
    "araba markaları/dacia/DACIA SANDERO-STEPWAY-RENAULT TAILANT-1.webp",
    "araba markaları/dacia/DACIA SANDERO-STEPWAY-RENAULT TAILANT-2.webp",
    "araba markaları/dacia/Dacia Duster 2020-2025.png",
    "araba markaları/dacia/Dacia Duster 2020-2025-1.webp",
    "araba markaları/dacia/Dacia Duster 2020-2025-2.webp",
    "araba markaları/dacia/Dacia Duster 2020-2025-3.webp",
    "araba markaları/fiat/FIAT 500 2007-2015.png",
    "araba markaları/fiat/FIAT 500 2007-2015-1.webp",
    "araba markaları/fiat/FIAT 500 2007-2015-2.webp",
    "araba markaları/fiat/FIAT 500X 2014-19.png",
    "araba markaları/fiat/FIAT 500X 2014-19-1.webp",
    "araba markaları/fiat/FIAT 500X 2014-19-2.webp",
    "araba markaları/fiat/FIAT 500X 2014-19-3.webp",
    "araba markaları/fiat/FIAT DOBLO 2002-2009.png",
    "araba markaları/fiat/FIAT DOBLO 2002-2009-1.webp",
    "araba markaları/fiat/FIAT DOBLO 2002-2009-2.webp",
    "araba markaları/fiat/FIAT LİNEA 2007-2015.png",
    "araba markaları/fiat/FIAT LİNEA 2007-2015-1.webp",
    "araba markaları/fiat/FIAT LİNEA 2007-2015-2.webp",
    "araba markaları/fiat/FIAT LİNEA 2007-2015-3.webp",
    "araba markaları/fiat/Fiat Albea.png",
    "araba markaları/fiat/Fiat Albea-1.webp",
    "araba markaları/fiat/Fiat Albea-2.webp",
    "araba markaları/fiat/Fiat Doblo 2010-2015.png",
    "araba markaları/fiat/Fiat Doblo 2010-2015-1.webp",
    "araba markaları/fiat/Fiat Doblo 2010-2015-2.webp",
    "araba markaları/fiat/Fiat Doblo 2010-2015-3.webp",
    "araba markaları/fiat/Fiat Doblo 2015-2022.png",
    "araba markaları/fiat/Fiat Doblo 2015-2022-1.webp",
    "araba markaları/fiat/Fiat Doblo 2015-2022-2.webp",
    "araba markaları/fiat/Fiat Ducato.png",
    "araba markaları/fiat/Fiat Ducato-1.webp",
    "araba markaları/fiat/Fiat Ducato-2.webp",
    "araba markaları/fiat/Fiat Egea tuşlu.png",
    "araba markaları/fiat/Fiat Egea tuşlu-1.webp",
    "araba markaları/fiat/Fiat Egea tuşlu-2.webp",
    "araba markaları/fiat/Fiat Egea.png",
    "araba markaları/fiat/Fiat Egea-1.webp",
    "araba markaları/fiat/Fiat Fiorino.png",
    "araba markaları/fiat/Fiat Fiorino-1.webp",
    "araba markaları/fiat/Fiat Fiorino-2.webp",
    "araba markaları/fiat/Fiat Linea.png",
    "araba markaları/fiat/Fiat Linea-1.webp",
    "araba markaları/fiat/Fiat Linea-2.webp",
    "araba markaları/ford/FORD CONNECT-1.webp",
    "araba markaları/ford/FORD CONNECT-2.webp",
    "araba markaları/ford/FORD COURIER-1.webp",
    "araba markaları/ford/FORD COURIER-2.webp",
    "araba markaları/ford/FORD COURIER-3.webp",
    "araba markaları/ford/FORD FIESTA 2008-2014-1.webp",
    "araba markaları/ford/FORD FIESTA 2008-2014-2.webp",
    "araba markaları/ford/FORD FIESTA 2008-2014-3.webp",
    "araba markaları/ford/Ford Focus (2005-2011)-1.webp",
    "araba markaları/ford/Ford Focus (2005-2011)-2.webp",
    "araba markaları/ford/Ford Focus (2005-2011)-3.webp",
    "araba markaları/ford/FORD FOCUS 1998-2005-1.webp",
    "araba markaları/ford/FORD FOCUS 2 DIJİTAL 1999-2011.webp",
    "araba markaları/ford/FORD FOCUS 2 DIJİTAL 1999-2011-1.webp",
    "araba markaları/ford/FORD FOCUS 2 DIJİTAL 1999-2011-2.webp",
    "araba markaları/ford/Ford Focus 2012-2018-1.webp",
    "araba markaları/ford/FORD FOCUS 2019-2025-1.webp",
    "araba markaları/ford/FORD FOCUS 2019-2025-2.webp",
    "araba markaları/ford/FORD FOCUS 2019-2025-3.webp",
    "araba markaları/ford/Ford Focus-1.webp",
    "araba markaları/ford/Ford Focus-2.webp",
    "araba markaları/ford/Ford Kuga (2012-2018)-1.webp",
    "araba markaları/ford/Ford Kuga (2012-2018)-2.webp",
    "araba markaları/ford/Ford Kuga (2012-2018)-3.webp",
    "araba markaları/ford/FORD KUGA 2013-2018-1.webp",
    "araba markaları/ford/FORD KUGA 2013-2018-2.webp",
    "araba markaları/ford/FORD KUGA 2013-2018-3.webp",
    "araba markaları/ford/FORD MONDEO 2007-2010-1.webp",
    "araba markaları/ford/FORD MONDEO 2007-2010-2.webp",
    "araba markaları/ford/Ford Ranger 2006-2012-1.webp",
    "araba markaları/ford/Ford Ranger 2006-2012-2.webp",
    "araba markaları/ford/Ford Ranger 2006-2012-3.webp",
    "araba markaları/ford/Ford Ranger 2011-2016-1.webp",
    "araba markaları/ford/Ford Ranger 2011-2016-2.webp",
    "araba markaları/ford/Ford Ranger 2011-2016-3.webp",
    "araba markaları/ford/Ford Ranger 2016-2022-1.webp",
    "araba markaları/ford/Ford Ranger 2016-2022-2.webp",
    "araba markaları/ford/Ford Ranger 2016-2022-3.webp",
    "araba markaları/ford/Ford S Max 2008-2011-1.webp",
    "araba markaları/ford/Ford S Max 2008-2011-2.webp",
    "araba markaları/ford/Ford S Max 2008-2011-3.webp",
    "araba markaları/ford/FORD TRANSİT 2013-2019-1.webp",
    "araba markaları/ford/FORD TRANSİT 2021-2025-1.webp",
    "araba markaları/ford/Ford Transit Custom TOURNEO.webp",
    "araba markaları/ford/Ford Transit Custom TOURNEO-1.webp",
    "araba markaları/ford/Ford Transit Custom TOURNEO-2.webp",
    "araba markaları/honda/Honda Accord 2008-2016-1.webp",
    "araba markaları/honda/Honda Accord 2008-2016-2.webp",
    "araba markaları/honda/HONDA CIVIC 2005-2008-1.webp",
    "araba markaları/honda/HONDA CIVIC 2005-2008-2.webp",
    "araba markaları/honda/HONDA CIVIC 2006-2011-1.webp",
    "araba markaları/honda/HONDA CIVIC 2006-2011-2.webp",
    "araba markaları/honda/HONDA CIVIC 2008-2011-1.webp",
    "araba markaları/honda/HONDA CIVIC 2008-2011-2.webp",
    "araba markaları/honda/HONDA CIVIC 2008-2011-3.webp",
    "araba markaları/honda/Honda City 2008-2011-1.webp",
    "araba markaları/honda/Honda City 2008-2011-2.webp",
    "araba markaları/honda/Honda Civic 2012-2016-1.webp",
    "araba markaları/honda/Honda Civic 2012-2016-2.webp",
    "araba markaları/honda/Honda Civic 2016-2022-1.webp",
    "araba markaları/honda/Honda Civic 2016-2022-2.webp",
    "araba markaları/honda/Honda Civic 2016-2022-3.webp",
    "araba markaları/honda/HONDA CR-V 2001-2006-1.webp",
    "araba markaları/honda/HONDA CR-V 2001-2006-2.webp",
    "araba markaları/honda/HONDA CR-V 2001-2006-3.webp",
    "araba markaları/honda/Honda CR-V 2006-2011-1.webp",
    "araba markaları/honda/Honda CR-V 2006-2011-2.webp",
    "araba markaları/honda/Honda CR-V 2006-2011-3.webp",
    "araba markaları/honda/Honda CR-V 2006-2011-4.webp",
    "araba markaları/honda/Honda Crv 2012-2016-1.webp",
    "araba markaları/honda/Honda Crv 2012-2016-2.webp",
    "araba markaları/honda/Honda Jazz 2006-2009-1.webp",
    "araba markaları/honda/Honda Jazz 2006-2009-2.webp",
    "araba markaları/honda/Honda Jazz 2008-2013-1.webp",
    "araba markaları/honda/Honda Jazz 2008-2013-2.webp",
    "araba markaları/honda/HONDA JAZZ 2014-2019-1.webp",
    "araba markaları/honda/HONDA JAZZ 2014-2019-2.webp",
    "araba markaları/hyundai/HYUNDAI ELANTRA 2016-2019-1.webp",
    "araba markaları/hyundai/HYUNDAI ELANTRA 2016-2019-2.webp",
    "araba markaları/hyundai/HYUNDAI ELANTRA 2016-2019-3.webp",
    "araba markaları/hyundai/HYUNDAI ELENTRA 2021-2025-1.webp",
    "araba markaları/hyundai/HYUNDAI ELENTRA 2021-2025-2.webp",
    "araba markaları/hyundai/HYUNDAI ELENTRA 2021-2025-3.webp",
    "araba markaları/hyundai/HYUNDAI İ10 2010-2013-1.webp",
    "araba markaları/hyundai/HYUNDAI İ10 2014-2017-1.webp",
    "araba markaları/hyundai/HYUNDAI İ10 2014-2017-2.webp",
    "araba markaları/hyundai/HYUNDAI İ10 2014-2017-3.webp",
    "araba markaları/hyundai/HYUNDAI İ10 2019-2024-1.webp",
    "araba markaları/hyundai/HYUNDAI İ10 2019-2024-2.webp",
    "araba markaları/hyundai/HYUNDAI İ20 2008-2012-1.webp",
    "araba markaları/hyundai/HYUNDAI İ20 2008-2012-2.webp",
    "araba markaları/hyundai/HYUNDAI İ20 2018-2020-1.webp",
    "araba markaları/hyundai/HYUNDAI İ20 2018-2020-2.webp",
    "araba markaları/hyundai/HYUNDAI İ20 2020-2024-1.webp",
    "araba markaları/hyundai/HYUNDAI İ20 2020-2024-2.webp",
    "araba markaları/hyundai/HYUNDAI İ20 2020-2024-3.webp",
    "araba markaları/hyundai/Hyundai Accent Blue-1.webp",
    "araba markaları/hyundai/Hyundai Accent Blue-2.webp",
    "araba markaları/hyundai/Hyundai Accent Blue-3.webp",
    "araba markaları/hyundai/Hyundai Elantra 2012-2014-1.webp",
    "araba markaları/hyundai/Hyundai Elantra 2012-2014-2.webp",
    "araba markaları/hyundai/Hyundai Elantra 2012-2014-3.webp",
    "araba markaları/hyundai/Hyundai Elantra 2014-2016-1.webp",
    "araba markaları/hyundai/Hyundai Elantra 2014-2016-2.webp",
    "araba markaları/hyundai/Hyundai Elantra 2014-2016-3.webp",
    "araba markaları/hyundai/Hyundai İ20 (2013-2018)-1.webp",
    "araba markaları/hyundai/Hyundai İ20 (2013-2018)-2.webp",
    "araba markaları/hyundai/Hyundai İ30 (2009-2012)-1.webp",
    "araba markaları/hyundai/Hyundai İ30 (2009-2012)-2.webp",
    "araba markaları/hyundai/Hyundai İ30 (2009-2012)-3.webp",
    "araba markaları/hyundai/Hyundai İx35-1.webp",
    "araba markaları/hyundai/Hyundai İx35-2.webp",
    "araba markaları/hyundai/HYUNDAİ İX45-1.webp",
    "araba markaları/hyundai/HYUNDAİ İX45-2.webp",
    "araba markaları/hyundai/Hyundai Santa Fe 2006-2012-1.webp",
    "araba markaları/hyundai/Hyundai Santa Fe 2006-2012-2.webp",
    "araba markaları/hyundai/Hyundai Santa Fe 2006-2012-3.webp",
    "araba markaları/hyundai/Hyundai Tuscon-1.webp",
    "araba markaları/jeep/Jeep Cherooke 2010-2016-1.webp",
    "araba markaları/jeep/Jeep Cherooke 2010-2016-2.webp",
    "araba markaları/jeep/Jeep Cherooke 2016-2020-1.webp",
    "araba markaları/jeep/Jeep Cherooke 2016-2020-2.webp",
    "araba markaları/jeep/Jeep Cherooke 2016-2020-3.webp",
    "araba markaları/jeep/Jeep Renegade-1.webp",
    "araba markaları/jeep/Jeep Renegade-2.webp",
    "araba markaları/jeep/Jeep Renegade-3.webp",
    "araba markaları/kia/Kia Ceed-1.webp",
    "araba markaları/kia/Kia Ceed-2.webp",
    "araba markaları/kia/Kia Cerato 2008-2012-1.webp",
    "araba markaları/kia/Kia Cerato 2008-2012-2.webp",
    "araba markaları/kia/Kia Cerato 2013-2017-1.webp",
    "araba markaları/kia/Kia Cerato 2013-2017-2.webp",
    "araba markaları/kia/Kia Cerato 2013-2017-3.webp",
    "araba markaları/kia/Kia Cerato eski kasa-1.webp",
    "araba markaları/kia/Kia Cerato eski kasa-2.webp",
    "araba markaları/kia/Kia Cerato eski kasa-3.webp",
    "araba markaları/kia/Kia K4-1.webp",
    "araba markaları/kia/Kia K4-2.webp",
    "araba markaları/kia/Kia Picanto-1.webp",
    "araba markaları/kia/Kia Picanto-2.webp",
    "araba markaları/kia/Kia Sorento 2009-2012-1.webp",
    "araba markaları/kia/Kia Sorento 2009-2012-2.webp",
    "araba markaları/kia/Kia Sportage 2004-2010-1.webp",
    "araba markaları/kia/Kia Sportage 2004-2010-2.webp",
    "araba markaları/kia/Kia Sportage 2004-2010-3.webp",
    "araba markaları/kia/Kia Sportage 2010-2015-1.webp",
    "araba markaları/kia/Kia Sportage 2010-2015-2.webp",
    "araba markaları/kia/Kia Sportage 2010-2015-3.webp",
    "araba markaları/kia/Kia Sportage 2015-2018-1.webp",
    "araba markaları/kia/Kia Sportage 2015-2018-2.webp",
    "araba markaları/kia/Kia Sportage 2015-2018-3.webp",
    "araba markaları/kia/Kia Sportage 2018-2022-1.webp",
    "araba markaları/kia/Kia Sportage 2018-2022-2.webp",
    "araba markaları/mazda/Mazda 2 2007-2014-1.webp",
    "araba markaları/mazda/Mazda 2 2007-2014-2.webp",
    "araba markaları/mazda/Mazda 3 2009-2012-1.webp",
    "araba markaları/mazda/Mazda 3 2009-2012-2.webp",
    "araba markaları/mazda/Mazda 3 2009-2012-3.webp",
    "araba markaları/mazda/Mazda 3 2010-2012-1.webp",
    "araba markaları/mazda/Mazda 3 2010-2012-2.webp",
    "araba markaları/mazda/Mazda 3 2010-2012-3.webp",
    "araba markaları/mazda/Mazda 6 2008-2013-1.webp",
    "araba markaları/mazda/Mazda 6 2008-2013-2.webp",
    "araba markaları/mazda/Mazda 6 2008-2013-3.webp",
    "araba markaları/mazda/Mazda6 2002-2008-1.webp",
    "araba markaları/mazda/Mazda6 2002-2008-2.webp",
    "araba markaları/mitsubishi/Mitsubishi Asx 2013-2018-1.webp",
    "araba markaları/mitsubishi/Mitsubishi L200-1.webp",
    "araba markaları/mitsubishi/Mitsubishi L200-2.webp",
    "araba markaları/mitsubishi/Mitsubishi Lancer-1.webp",
    "araba markaları/mitsubishi/Mitsubishi Lancer-2.webp",
    "araba markaları/mitsubishi/Mitsubishi Outlander-1.webp",
    "araba markaları/mitsubishi/Mitsubishi Outlander-2.webp",
    "araba markaları/mitsubishi/Mitsubishi Outlander-3.webp",
    "araba markaları/nissan/Nissan Juke-1.webp",
    "araba markaları/nissan/Nissan Micra-1.webp",
    "araba markaları/nissan/Nissan Micra-2.webp",
    "araba markaları/nissan/Nissan Navara-1.webp",
    "araba markaları/nissan/Nissan Navara-2.webp",
    "araba markaları/nissan/Nissan Navara-3.webp",
    "araba markaları/nissan/Nissan Quashqai 2008-2013-1.webp",
    "araba markaları/nissan/Nissan Quashqai 2013-2019-1.webp",
    "araba markaları/nissan/Nissan Quashqai 2013-2019-2.webp",
    "araba markaları/nissan/Nissan Quashqai 2013-2019-3.webp",
    "araba markaları/nissan/Nissan X Trail (2006-2012)-1.webp",
    "araba markaları/nissan/Nissan X Trail (2006-2012)-2.webp",
    "araba markaları/nissan/Nissan X Trail (2006-2012)-3.webp",
    "araba markaları/nissan/Opel Astra H-1.webp",
    "araba markaları/nissan/Opel Astra J (2010-2019)-1.webp",
    "araba markaları/nissan/Opel Astra J (2010-2019)-2.webp",
    "araba markaları/nissan/Opel İnsignia-1.webp",
    "araba markaları/nissan/Opel İnsignia-2.webp",
    "araba markaları/nissan/Opel İnsignia-3.webp",
    "araba markaları/opel/OPEL VECTRA C-1.webp",
    "araba markaları/opel/OPEL VECTRA C-2.webp",
    "araba markaları/peugeot/PEUGEOT 107 2005-2014-2.webp",
    "araba markaları/peugeot/Peugeot 206-1.webp",
    "araba markaları/peugeot/Peugeot 206-2.webp",
    "araba markaları/peugeot/Peugeot 207-1.webp",
    "araba markaları/peugeot/Peugeot 207-2.webp",
    "araba markaları/peugeot/Peugeot 208-2008-1.webp",
    "araba markaları/peugeot/Peugeot 208-2008-2.webp",
    "araba markaları/peugeot/Peugeot 301-1.webp",
    "araba markaları/peugeot/Peugeot 307-1.webp",
    "araba markaları/peugeot/Peugeot 307-2.webp",
    "araba markaları/peugeot/Peugeot 308-1.webp",
    "araba markaları/peugeot/Peugeot 308-2.webp",
    "araba markaları/peugeot/Peugeot 407-1.webp",
    "araba markaları/peugeot/Peugeot 508-1.webp",
    "araba markaları/peugeot/Peugeot Bipper-1.webp",
    "araba markaları/peugeot/Peugeot Bipper-2.webp",
    "araba markaları/peugeot/Peugeot Bipper-3.webp",
    "araba markaları/renault/Renault Clio 4 2013-2017-1.webp",
    "araba markaları/renault/Renault Clio 4 2013-2017-2.webp",
    "araba markaları/renault/Renault Clio 4 2013-2017-3.webp",
    "araba markaları/renault/Renault Clio5-1.webp",
    "araba markaları/renault/Renault Clio5-2.webp",
    "araba markaları/renault/Renault Kadjar 2015-2020-1.webp",
    "araba markaları/renault/Renault Kadjar 2015-2020-2.webp",
    "araba markaları/renault/Renault Kadjar 2015-2020-3.webp",
    "araba markaları/renault/Renault Megan3-1.webp",
    "araba markaları/renault/Renault Megan3-2.webp",
    "araba markaları/renault/Renault Megan4-1.webp",
    "araba markaları/renault/Renault Megan4-2.webp",
    "araba markaları/renault/Renault Megane 2 2004-2010-1.webp",
    "araba markaları/renault/Renault Megane 2 2004-2010-2.webp",
    "araba markaları/seat/Seat Altea Leon Toledo-1.webp",
    "araba markaları/seat/Seat Altea Leon Toledo-2.webp",
    "araba markaları/seat/Seat Altea Leon Toledo-3.webp",
    "araba markaları/seat/Seat İbiza-1.webp",
    "araba markaları/seat/Seat İbiza-2.webp",
    "araba markaları/seat/Seat İbiza-3.webp",
    "araba markaları/seat/Seat Leon-1.webp",
    "araba markaları/seat/Seat Leon-2.webp",
    "araba markaları/seat/Seat Leon-3.webp",
    "araba markaları/skoda/Skoda Fabia-1.webp",
    "araba markaları/skoda/Skoda Fabia-2.webp",
    "araba markaları/skoda/Skoda Fabia-3.webp",
    "araba markaları/skoda/Skoda Octavıa-1.webp",
    "araba markaları/skoda/Skoda Octavıa-2.webp",
    "araba markaları/skoda/Skoda Super B-1.webp",
    "araba markaları/skoda/Skoda Super B-2.webp",
    "araba markaları/skoda/Skoda Super B-3.webp",
    "araba markaları/suzuki/Suzuki Grand Vitara-1.webp",
    "araba markaları/suzuki/Suzuki Grand Vitara-3.webp",
    "araba markaları/toyota/Suzuki Baleno 2014-2018-1.webp",
    "araba markaları/toyota/Suzuki Baleno 2014-2018-2.webp",
    "araba markaları/toyota/Suzuki Baleno 2014-2018-3.webp",
    "araba markaları/toyota/Suzuki S Cross-1.webp",
    "araba markaları/toyota/Suzuki S Cross-2.webp",
    "araba markaları/toyota/Suzuki S Cross-3.webp",
    "araba markaları/toyota/Suzuki Swift 2004-2010-1.webp",
    "araba markaları/toyota/Suzuki Swift 2004-2010-2.webp",
    "araba markaları/toyota/Suzuki Swift 2004-2010-3.webp",
    "araba markaları/toyota/Suzuki Swift 2004-2010-4.webp",
    "araba markaları/toyota/Suzuki Swift 2013-2016-1.webp",
    "araba markaları/toyota/Suzuki Swift 2013-2016-2.webp",
    "araba markaları/toyota/Suzuki Swift 2013-2016-3.webp",
    "araba markaları/toyota/Suzuki Swift 2016-2019-1.webp",
    "araba markaları/toyota/Suzuki Swift 2016-2019-2.webp",
    "araba markaları/toyota/Suzuki Swift 2016-2019-3.webp",
    "araba markaları/toyota/Suzuki Sx4 2006-2012-1.webp",
    "araba markaları/toyota/Suzuki Sx4 2006-2012-2.webp",
    "araba markaları/toyota/Suzuki Sx4 2006-2012-3.webp",
    "araba markaları/toyota/TOYOTA AVENSİS-1.webp",
    "araba markaları/toyota/Toyota Corolla 2004-2007-1.webp",
    "araba markaları/toyota/Toyota Corolla 2004-2007-2.webp",
    "araba markaları/toyota/Toyota Corolla 2004-2007-3.webp",
    "araba markaları/toyota/Toyota Corolla 2004-2007-4.webp",
    "araba markaları/toyota/Toyota Corolla 2006-2012-1.webp",
    "araba markaları/toyota/Toyota Corolla 2006-2012-2.webp",
    "araba markaları/toyota/Toyota Corolla 2013-2016-1.webp",
    "araba markaları/toyota/Toyota Corolla 2013-2016-2.webp",
    "araba markaları/toyota/Toyota Corolla 2013-2016-3.webp",
    "araba markaları/toyota/Toyota Corolla 2017-2019-1.webp",
    "araba markaları/toyota/Toyota Corolla 2017-2019-2.webp",
    "araba markaları/toyota/Toyota Corolla 2017-2019-3.webp",
    "araba markaları/toyota/Toyota Corolla 2017-2019-4.webp",
    "araba markaları/toyota/Toyota Corolla 2019-2022-1.webp",
    "araba markaları/toyota/Toyota Corolla 2019-2022-2.webp",
    "araba markaları/toyota/Toyota Corolla 2019-2022-3.webp",
    "araba markaları/toyota/Toyota Hilux 2008-2014-1.webp",
    "araba markaları/toyota/Toyota Hilux 2008-2014-2.webp",
    "araba markaları/toyota/Toyota Hilux 2008-2014-3.webp",
    "araba markaları/toyota/Toyota Hilux 2020-2022-1.webp",
    "araba markaları/toyota/Toyota Land Cruıser Vx100-1.webp",
    "araba markaları/toyota/Toyota Land Cruıser Vx100-2.webp",
    "araba markaları/toyota/Toyota Land Cruıser Vx100-3.webp",
    "araba markaları/toyota/Toyota Prado 2004-2010-1.webp",
    "araba markaları/toyota/Toyota Prado 2004-2010-2.webp",
    "araba markaları/toyota/Toyota Rav4 2006-2012-1.webp",
    "araba markaları/toyota/Toyota Rav4 2006-2012-2.webp",
    "araba markaları/toyota/Toyota Rav4 2006-2012-3.webp",
    "araba markaları/toyota/TOYOTA RAV4 2007-2012-1.webp",
    "araba markaları/toyota/TOYOTA RAV4 2007-2012-2.webp",
    "araba markaları/toyota/Toyota Rav4 2012-2016-1.webp",
    "araba markaları/toyota/Toyota Rav4 2012-2016-2.webp",
    "araba markaları/toyota/Toyota Rav4 2012-2016-3.webp",
    "araba markaları/toyota/Toyota Raw4 2012-2018-1.webp",
    "araba markaları/toyota/Toyota Raw4 2012-2018-2.webp",
    "araba markaları/volkswagen/Volkswagen B7 2009-2015-1.webp",
    "araba markaları/volkswagen/Volkswagen B7 2009-2015-2.webp",
    "araba markaları/volkswagen/Volkswagen B7 2009-2015-3.webp",
    "araba markaları/volkswagen/Volkswagen Jetta-1.webp",
    "araba markaları/volkswagen/Volkswagen Jetta-2.webp",
    "araba markaları/volkswagen/Volkswagen Jetta-3.webp",
    "araba markaları/volkswagen/Volkswagen Jetta-4.webp",
    "araba markaları/volkswagen/Volkswagen Polo 6 2012-2016-1.webp",
    "araba markaları/volkswagen/Volkswagen Polo 6 2012-2016-2.webp",
    "araba markaları/volkswagen/Volkswagen Polo 6 2012-2016-3.webp",
    "araba markaları/volkswagen/Volkswagen Tiguan 2016-2019.webp",
    "araba markaları/volkswagen/Volkswagen Tiguan 2016-2019-1.webp",
    "araba markaları/volkswagen/Volkswagen Tiguan 2016-2019-2.webp",
    "araba markaları/volkswagen/Volkswagen Tiguan-1.webp",
    "araba markaları/volkswagen/Volkswagen Tiguan-2.webp",
    "araba markaları/volkswagen/Volkswagen Tiguan-3.webp",
    "araba markaları/volkswagen/Volkswagen Toureg-1.webp",
    "araba markaları/volkswagen/Volkswagen Toureg-2.webp",
    "araba markaları/volkswagen/Volkswagen Toureg-3.webp",
    "araba markaları/yarasa-aynalar/A3 2013-2019.webp",
    "araba markaları/yarasa-aynalar/A3 2013-2019-1.webp",
    "araba markaları/yarasa-aynalar/ASTRA H 2011-2013-1.webp",
    "araba markaları/yarasa-aynalar/ASTRA H 2011-2013-2.webp",
    "araba markaları/yarasa-aynalar/astra j.webp",
    "araba markaları/yarasa-aynalar/CIVIC FC5 2016-2020.webp",
    "araba markaları/yarasa-aynalar/clio 4.webp",
    "araba markaları/yarasa-aynalar/Duster 1.webp",
    "araba markaları/yarasa-aynalar/Duster yarasa ayna.webp",
    "araba markaları/yarasa-aynalar/Fiat Doblo.webp",
    "araba markaları/yarasa-aynalar/FİAT EGEA.webp",
    "araba markaları/yarasa-aynalar/Fiat Fiorino.webp",
    "araba markaları/yarasa-aynalar/Opel Corsa F 2019.webp",
    "araba markaları/yarasa-aynalar/peugeot Rifter 2019.webp",
    "araba markaları/yarasa-aynalar/Renault Fluence.webp",
    "araba markaları/yarasa-aynalar/Vw Caddy.webp",
    "araba markaları/yarasa-aynalar/Vw Golf 6 2008-2012.webp",
    "araba markaları/yarasa-aynalar/Vw Polo Mk6.5.webp",
    "araç aksesuarları.webp",
    "arka koruma.webp",
    "Arka_Koruma-1_2048x2048.webp",
    "audi/audi a3/AUDI A3 2003-2012.png",
    "audi/audi a3/AUDI A3 2003-2012-1.webp",
    "audi/audi a3/AUDI A3 2003-2012-2.webp",
    "audi/audi a3/AUDI A3 2003-2012-3.webp",
    "audi/audi a3/AUDI A3 2014-2020.png",
    "audi/audi a3/AUDI A3 2014-2020-1.webp",
    "audi/audi a3/AUDI A3 2014-2020-2.webp",
    "audi/audi a3/AUDI A3 2014-2020-3.webp",
    "audi/audi a3/audi-a3-1.webp",
    "audi/audi a3/audi-a3-2.webp",
    "audi/audi a3/audi-a3-3.webp",
    "audi/audi a3/audi-a3-4.webp",
    "audi/audi a3/Ekran görüntüsü 2026-12-03 114315.png",
    "audi/audi a4/AUDI A4 2002-2009.png",
    "audi/audi a4/AUDI A4 2002-2009-1.webp",
    "audi/audi a4/AUDI A4 2002-2009-2.webp",
    "audi/audi a4/AUDI A4 2002-2009-3.webp",
    "audi/audi a4/AUDI A4 2003-2009.png",
    "audi/audi a4/AUDI A4 2003-2009-1.webp",
    "audi/audi a4/AUDI A4 2003-2009-2.webp",
    "audi/audi a4/AUDI A4 2016-2021.png",
    "audi/audi a4/AUDI A4 2016-2021-1.webp",
    "audi/audi a4/AUDI A4 2016-2021-2.webp",
    "audi/audi a4/audi-a4-1.webp",
    "audi/audi a4/audi-a4-2.webp",
    "audi/audi a4/audi-a4-3.webp",
    "audi/audi a4/Ekran görüntüsü 2026-12-03 114540.png",
    "audi/audi a6/AUDI A6 2006-2012.png",
    "audi/audi a6/AUDI A6 2006-2012-1.webp",
    "audi/audi a6/AUDI A6 2006-2012-2.webp",
    "audi/audi a6/AUDI A6 2006-2012-3.webp",
    "audi/audi a6/AUDI A6 2006-2012-4.webp",
    "audi/audi a6/AUDI A6 2012-2017.png",
    "audi/audi a6/AUDI A6 2012-2017-1.webp",
    "audi/audi a6/AUDI A6 2012-2017-2.webp",
    "audi/audi a6/AUDI A6 2012-2017-3.webp",
    "audi/audi a6/AUDI A6 2014-2018.png",
    "audi/audi a6/AUDI A6 2014-2018-1.webp",
    "audi/audi a6/AUDI A6 2014-2018-2.webp",
    "audi/audi a6/AUDI A6 2014-2018-3.webp",
    "audi/audi a6/audi-a6-1.webp",
    "audi/audi a6/audi-a6-2.webp",
    "audi/audi a6/audi-a6-3.webp",
    "audi/audi a6/Ekran görüntüsü 2026-12-03 114808.png",
    "audi/audi q5/AUDI Q5 2009-2016.png",
    "audi/audi q5/AUDI Q5 2009-2016-1.webp",
    "audi/audi q5/AUDI Q5 2009-2016-2.webp",
    "audi/audi q5/AUDI Q5 2009-2016-3.webp",
    "audi/audi q5/AUDI Q5 2009-2016-4.webp",
    "audi/audi q7/audi q7 2005-2009.png",
    "audi/audi q7/audi q7 2010-2015.png",
    "audi/audi q7/audi-q7-1.webp",
    "audi/audi q7/audi-q7-2.webp",
    "audi/audi q7/audi-q7-3.webp",
    "audi/audi q7/audi-q7-4.webp",
    "body kit.webp",
    "Cam temizliği.webp",
    "dodik.webp",
    "kasa-ic-havuzu-1-parca-taban-plastik-140302-18-B.webp",
    "kireç.webp",
    "omsa-vw-amarok-dakar-yan-basamak-siyah-v1-2022-ve-sonrasi-127640-16-B.webp",
    "On_Koruma-1_2048x2048.webp",
    "oto yıkama.webp",
    "ön koruma .webp",
    "passat.webp",
    "tavan ürünleri.webp",
    "Tavan_Urunleri-1_2048x2048.webp",
    "tesla.webp",
    "VW Amarok Dakar V2 Çelik Arka Tampon Ledli Kör Nokta Sistemi Özel Tasarım 2022 ve Sonrası.webp",
    "vw-amarok-amazon-arka-basamak-cap76-krom-2022-ve-sonrasi-120369-15-B.webp",
    "vw-amarok-amazon-arka-basamak-cap76-siyah-2022-ve-sonrasi-120370-15-B.webp",
    "vw-amarok-amazon-krom-yan-basamak-cap76-2022-ve-sonrasi-120364-15-B.webp",
    "vw-amarok-amazon-siyah-yan-basamak-cap76-2022-ve-sonrasi-120360-15-B.webp",
    "vw-amarok-bagaj-kapagi-amortisoru-2022-ve-sonrasi-125727-15-B.webp",
    "vw-amarok-blackline-yan-basamak-aluminyum-2022-ve-sonrasi-119902-15-B.webp",
    "vw-amarok-blackline-yan-basamak-krom-2022-ve-sonrasi-119899-15-B.webp",
    "vw-amarok-blackline-yan-basamak-siyah-2022-ve-sonrasi-119905-15-B.webp",
    "vw-amarok-dakar-ceki-demiri-2022-ve-sonrasi-141075-18-B.webp",
    "vw-amarok-dakar-kasa-ustu-ara-atki-2-parca-siyah-130-177cm-2023-ve-sonrasi-129975-16-B.webp",
    "vw-amarok-dakar-yan-basamak-siyah-v1-2022-ve-sonrasi-127635-16-B.webp",
    "vw-amarok-dakar-yan-basamak-siyah-v1-ledli-2022-ve-sonrasi-127533-16-B.webp",
    "vw-amarok-dakar-yan-basamak-siyah-v2-2022-ve-sonrasi-127417-16-B.webp",
    "vw-amarok-dakar-yan-basamak-siyah-v2-ledli-2022-ve-sonrasi-127288-16-B.webp",
    "vw-amarok-kapi-dodik-seti-4-parca-2022-ve-sonrasi-123828-16-B.webp",
    "vw-amarok-kasa-ic-havuzu-5-parca-set-2023-ve-sonrasi-140303-18-B.webp",
    "vw-amarok-kasa-sizdirmazlik-kiti-4-parca-2022-ve-sonrasi-138021-17-B.webp",
    "vw-amarok-omback-surgulu-bagaj-kapama-siyah-2022-ve-sonrasi-128684-16-B.webp",
    "vw-amarok-omcap-camli-kabin-camp-paslanmaz-celik-2022-ve-sonrasi-132800-17-B.webp",
    "vw-amarok-omcap-camli-kabin-paslanmaz-celik-2022-ve-sonrasi-132807-17-B.webp",
    "vw-amarok-omcap-camli-kabin-paslanmaz-celik-surgulu-yan-camlar-2022-ve-sonrasi-132770-17-B.webp",
    "vw-amarok-omcap-kapali-kabin-paslanmaz-celik-2022-ve-sonrasi-137721-17-B.webp",
    "vw-amarok-omcap-yan-kapak-rafi-sol-taraf-1-adet-2022-ve-sonrasi-142124-18-B.webp",
    "vw-amarok-proside-yan-basamak-krom-2022-ve-sonrasi-119927-15-B.webp",
    "vw-amarok-proside-yan-basamak-siyah-2022-ve-sonrasi-119922-15-B.webp",
    "vw-amarok-prosie-yan-basamak-aluminyum-2022-ve-sonrasi-119924-15-B.webp",
    "vw-amarok-sideline-yan-basamak-aluminyum-2022-ve-sonrasi-147666-19-B.webp",
    "vw-amarok-sideline-yan-basamak-krom-2022-ve-sonrasi-147624-19-B.webp",
    "vw-amarok-sideline-yan-basamak-siyah-2022-ve-sonrasi-147708-19-B.webp",
    "vw-amarok-solid-tavan-citasi-aluminyum-2022-ve-sonrasi-130679-17-B.webp",
    "vw-amarok-solid-tavan-citasi-siyah-2022-ve-sonrasi-130683-17-B.webp",
    "vw-amarok-solid-tavan-citasi-yapistirma-gri-2022-ve-sonrasi-138015-17-B.webp",
    "vw-amarok-solid-tavan-citasi-yapistirma-siyah-2022-ve-sonrasi-138012-17-B.webp",
    "vw-amarok-texas-on-alt-koruma-cap76-krom-2022-ve-sonrasi-138768-15-B.webp",
    "vw-amarok-texas-on-alt-koruma-cap76-siyah-2022-ve-sonrasi-123800-15-B.webp",
    "vw-amarok-yarasa-kapi-ustu-dodik-seti-6-parca-2022-ve-sonrasi-123834-16-B.webp",
    "yan basamak.webp",
    "Yan_Basamak-1_2048x2048.webp"
];

function normalizeKey(str) {
    return String(str || "")
        .replace(/İ/g, "I")
        .replace(/ı/g, "i")
        .replace(/Ş/g, "S")
        .replace(/ş/g, "s")
        .replace(/Ğ/g, "G")
        .replace(/ğ/g, "g")
        .replace(/Ü/g, "U")
        .replace(/ü/g, "u")
        .replace(/Ö/g, "O")
        .replace(/ö/g, "o")
        .replace(/Ç/g, "C")
        .replace(/ç/g, "c")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, " ")
        .trim();
}

function resolveRepoPath(rawPath) {
    if (!rawPath || typeof rawPath !== "string") return "";
    const trimmed = rawPath.trim().replace(/\\/g, "/").replace(/^\/+/, "");
    if (!trimmed) return "";
    if (/^(https?:\/\/|data:|blob:)/i.test(trimmed)) return trimmed;

    if (REPO_IMAGE_PATHS.includes(trimmed)) {
        return trimmed;
    }

    const lowerMap = new Map(REPO_IMAGE_PATHS.map((p) => [p.toLowerCase(), p]));
    if (lowerMap.has(trimmed.toLowerCase())) {
        return lowerMap.get(trimmed.toLowerCase());
    }

    const noPrefix = trimmed.replace(/^araba markaları\//i, "");
    if (lowerMap.has(noPrefix.toLowerCase())) {
        return lowerMap.get(noPrefix.toLowerCase());
    }

    const withPrefix = `araba markaları/${noPrefix}`.toLowerCase();
    if (lowerMap.has(withPrefix)) {
        return lowerMap.get(withPrefix);
    }

    const targetBase = trimmed.split("/").pop().replace(/\.[^.]+$/, "");
    const targetKey = normalizeKey(targetBase);

    const exactKeyMatch = REPO_IMAGE_PATHS.find((p) => {
        const pBase = p.split("/").pop().replace(/\.[^.]+$/, "");
        return normalizeKey(pBase) === targetKey;
    });
    if (exactKeyMatch) return exactKeyMatch;

    const partialKeyMatch = REPO_IMAGE_PATHS.find((p) => {
        const pKey = normalizeKey(p.replace(/\.[^.]+$/, ""));
        return targetKey && (pKey.includes(targetKey) || targetKey.includes(pKey));
    });
    if (partialKeyMatch) return partialKeyMatch;

    return trimmed;
}

function encodeAssetPath(rawPath) {
    const resolved = resolveRepoPath(rawPath);
    if (!resolved) return "";
    if (/^(https?:\/\/|data:|blob:)/i.test(resolved)) return resolved;
    return encodeURI(resolved)
        .replace(/&/g, "%26")
        .replace(/\+/g, "%2B")
        .replace(/#/g, "%23");
}

function buildAssetCandidates(rawPath) {
    const resolved = resolveRepoPath(rawPath);
    if (!resolved) return [];
    if (/^(https?:\/\/|data:|blob:)/i.test(resolved)) return [resolved];

    const list = [];
    const primary = encodeAssetPath(resolved);
    if (primary) list.push(primary);

    const baseName = resolved.split("/").pop().replace(/\.[^.]+$/, "");
    const baseKey = normalizeKey(baseName);
    if (baseKey) {
        REPO_IMAGE_PATHS.forEach((p) => {
            if (p === resolved) return;
            const pBaseKey = normalizeKey(p.split("/").pop().replace(/\.[^.]+$/, ""));
            if (pBaseKey === baseKey || pBaseKey.startsWith(`${baseKey} `) || pBaseKey.startsWith(`${baseKey}-`)) {
                const enc = encodeAssetPath(p);
                if (enc && !list.includes(enc)) list.push(enc);
            }
        });
    }
    return list;
}

const assetUrl = (f) => encodeAssetPath(f);

function handleImgFallback(imgEl, rawPath) {
    if (!imgEl || !rawPath) return;
    let candidates = [];
    try {
        candidates = JSON.parse(imgEl.dataset.candidates || "[]");
    } catch (_) {
        candidates = [];
    }
    if (!Array.isArray(candidates) || candidates.length === 0) {
        candidates = buildAssetCandidates(rawPath);
    }
    let nextIdx = parseInt(imgEl.dataset.candIdx || "0", 10) + 1;
    while (nextIdx < candidates.length && candidates[nextIdx] === imgEl.getAttribute("src")) {
        nextIdx += 1;
    }
    if (nextIdx < candidates.length) {
        imgEl.dataset.candIdx = String(nextIdx);
        imgEl.dataset.candidates = JSON.stringify(candidates);
        imgEl.src = candidates[nextIdx];
        return;
    }
    imgEl.onerror = null;
    imgEl.style.display = "none";
}

function applySmartImg(imgEl, rawPath) {
    if (!imgEl) return;
    const candidates = buildAssetCandidates(rawPath);
    if (!candidates.length) {
        imgEl.onerror = null;
        imgEl.style.display = "none";
        return;
    }
    imgEl.style.display = "";
    imgEl.dataset.candidates = JSON.stringify(candidates);
    imgEl.dataset.candIdx = "0";
    imgEl.onerror = function () {
        handleImgFallback(imgEl, rawPath);
    };
    imgEl.src = candidates[0];
}

window.handleImgFallback = handleImgFallback;

const carData = {
    "Abarth": ["500", "595", "695"],
    "Alfa Romeo": ["147", "156", "159", "Giulietta", "Giulia", "MiTo", "Stelvio", "Tonale"],
    "Audi": ["A1", "A3", "A4", "A5", "A6", "A7", "A8", "Q2", "Q3", "Q5", "Q7", "Q8", "TT", "e-tron"],
    "BMW": ["1 Serisi", "2 Serisi", "3 Serisi", "4 Serisi", "5 Serisi", "6 Serisi", "7 Serisi", "X1", "X2", "X3", "X3-X4", "X4", "X5", "X6", "X7", "Z4"],
    "BYD": ["Atto 3", "Dolphin", "Han", "Seal", "Seal U", "Tang"],
    "Cadillac": ["Escalade", "SRX", "CTS", "XT5"],
    "Chery": ["Omoda 5", "Tiggo 3", "Tiggo 7 Pro", "Tiggo 8 Pro"],
    "Chevrolet": ["Aveo", "Camaro", "Captiva", "Cruze", "Epica", "Kalos", "Lacetti", "Spark", "Trax"],
    "Chrysler": ["300C", "PT Cruiser", "Sebring", "Voyager"],
    "Citroën": ["Berlingo", "C-Elysée", "C1", "C2", "C3", "C3 Aircross", "C4", "C4 Cactus", "C4 X", "C5", "C5 Aircross", "Jumper", "Jumpy", "Nemo", "SpaceTourer"],
    "Cupra": ["Ateca", "Born", "Formentor", "Leon"],
    "Dacia": ["Dokker", "Duster", "Jogger", "Lodgy", "Logan", "Sandero", "Sandero Stepway", "Spring"],
    "Daihatsu": ["Cuore", "Materia", "Sirion", "Terios"],
    "Dodge": ["Caliber", "Challenger", "Charger", "Nitro", "RAM"],
    "DS Automobiles": ["DS 3", "DS 4", "DS 5", "DS 7", "DS 9"],
    "Fiat": ["500", "500L", "500X", "Albea", "Brava", "Bravo", "Doblo", "Ducato", "Egea", "Fiorino", "Freemont", "Linea", "Marea", "Palio", "Panda", "Punto", "Scudo", "Tipo", "Ulysse"],
    "Ford": ["B-Max", "C-Max", "Courier", "EcoSport", "Edge", "Fiesta", "Focus", "Fusion", "Galaxy", "Kuga", "Mondeo", "Mustang", "Puma", "Ranger", "S-Max", "Tourneo Connect", "Tourneo Courier", "Tourneo Custom", "Transit"],
    "Honda": ["Accord", "City", "Civic", "CR-V", "HR-V", "Jazz", "ZR-V"],
    "Hyundai": ["Accent", "Accent Blue", "Accent Era", "Bayon", "Elantra", "Getz", "Grand Starex", "H-100", "i10", "i20", "i30", "i40", "ix35", "Kona", "Santa Fe", "Sonata", "Staria", "Tucson"],
    "Isuzu": ["D-Max", "N-Serisi"],
    "Iveco": ["Daily"],
    "Jaguar": ["E-Pace", "F-Pace", "F-Type", "XE", "XF", "XJ"],
    "Jeep": ["Avenger", "Cherokee", "Commander", "Compass", "Grand Cherokee", "Renegade", "Wrangler"],
    "KGM (SsangYong)": ["Actyon", "Actyon Sports", "Korando", "Kyron", "Musso Grand", "Rexton", "Tivoli", "Torres"],
    "Kia": ["Bongo", "Carens", "Carnival", "Ceed", "Cerato", "Niro", "Picanto", "Rio", "Sorento", "Sportage", "Stonic", "XCeed"],
    "Land Rover": ["Defender", "Discovery", "Discovery 3", "Discovery 4", "Discovery Sport", "Freelander", "Freelander 2", "Range Rover", "Range Rover Evoque", "Range Rover Sport", "Range Rover Velar"],
    "Lexus": ["CT", "ES", "GS", "IS", "NX", "RX", "UX"],
    "Maserati": ["Ghibli", "Grecale", "Levante", "Quattroporte"],
    "Mazda": ["2", "3", "6", "CX-3", "CX-30", "CX-5", "MX-5"],
    "Mercedes-Benz": ["A Serisi", "B Serisi", "C Serisi", "CLA", "CLC", "CLK", "CLS", "E Serisi", "G Serisi", "GL", "GLA", "GLB", "GLC", "GLE", "GLK", "GLS", "ML", "S Serisi", "SLK", "Sprinter", "V Serisi", "Vaneo", "Viano", "Vito", "X-Class"],
    "MG": ["EHS", "HS", "MG4", "ZS"],
    "Mini": ["Clubman", "Cooper", "Cooper S", "Countryman", "One"],
    "Mitsubishi": ["ASX", "Attrage", "Colt", "Eclipse Cross", "L200", "Lancer", "Outlander", "Pajero"],
    "Nissan": ["Juke", "Micra", "Navara", "Note", "Qashqai", "Skystar", "X-Trail"],
    "Opel": ["Astra", "Combo", "Corsa", "Crossland", "Grandland", "Insignia", "Meriva", "Mokka", "Movano", "Vectra", "Vivaro", "Zafira"],
    "Peugeot": ["107", "108", "2008", "206", "207", "208", "3008", "301", "307", "308", "407", "408", "5008", "508", "Bipper", "Boxer", "Expert", "Partner", "Rifter"],
    "Porsche": ["718 Boxster", "911", "Cayenne", "Macan", "Panamera", "Taycan"],
    "Renault": ["Austral", "Captur", "Clio", "Express", "Fluence", "Kadjar", "Kangoo", "Koleos", "Laguna", "Latitude", "Master", "Megane", "Scenic", "Symbol", "Taliant", "Talisman", "Trafic"],
    "Seat": ["Alhambra", "Altea", "Arona", "Ateca", "Cordoba", "Ibiza", "Leon", "Tarraco", "Toledo"],
    "Skoda": ["Fabia", "Kamiq", "Karoq", "Kodiaq", "Octavia", "Rapid", "Scala", "Superb", "Yeti"],
    "Smart": ["ForFour", "ForTwo"],
    "Subaru": ["Forester", "Impreza", "Legacy", "Outback", "XV"],
    "Suzuki": ["Grand Vitara", "Ignis", "Jimny", "S-Cross", "Swift", "Vitara"],
    "Tesla": ["Model 3", "Model S", "Model X", "Model Y"],
    "Togg": ["T10F", "T10X"],
    "Toyota": ["Auris", "Avensis", "C-HR", "Camry", "Corolla", "Corolla Cross", "Hilux", "Land Cruiser", "Proace City", "RAV4", "Yaris", "Yaris Cross"],
    "Volkswagen": ["Amarok", "Arteon", "Beetle", "Bora", "Caddy", "Caravelle", "CC", "Crafter", "Golf", "Jetta", "Passat", "Polo", "Scirocco", "T-Cross", "T-Roc", "Taigo", "Tiguan", "Touareg", "Touran", "Transporter"],
    "Volvo": ["S40", "S60", "S80", "S90", "V40", "V60", "V90", "XC40", "XC60", "XC70", "XC90"]
};

const MODEL_YEAR_RANGES = {
    "Audi": {
        "A3": ["2003-2012", "2005 – 2012", "2014-2020"],
        "A4": ["2002-2009", "2003-2009", "2009 – 2012", "2016-2021"],
        "A6": ["2006-2012", "2012-2017", "2014-2018"],
        "Q5": ["2009-2016"],
        "Q7": ["2005 – 2009", "2010 – 2015"]
    },
    "BMW": {
        "1 Serisi": ["E87 Kasa"],
        "3 Serisi": ["E46 (1999-2005)", "E90-E91-E92-E93 (2005-2012)"],
        "5 Serisi": ["G7 (2010-2016)", "F10 (2013-2017)", "G30 (2017-2021)"],
        "X3-X4": ["2010-2012", "2010-2016"],
        "X5": ["2014-2017"],
        "X6": ["2010-2014"]
    },
    "Chevrolet": {
        "Aveo": ["2011-2015"],
        "Captiva": ["2006-2011", "2009–2012", "2012-2014", "2012-2016"],
        "Cruze": ["2009-2012", "2009–2015", "2012-2016"],
        "Trax": ["2014-2016"]
    },
    "Citroën": {
        "Berlingo": ["2015-2018", "2019"],
        "C-Elysée": ["2012-2020 (C-Elysée & 301)"],
        "C1": ["2005-2014"],
        "C3": ["2010-2016"],
        "C4": ["2004-2009"],
        "C5": ["2010-2016"],
        "C5 Aircross": ["2019-2024"]
    },
    "Dacia": {
        "Dokker": ["2012-2020"],
        "Duster": ["2020-2025"],
        "Logan": ["2004-2007"],
        "Sandero": ["2015-2018", "2017-2025", "2010-2013 (Sandero-Duster)"],
        "Sandero Stepway": ["Renault T..."]
    },
    "Fiat": {
        "500": ["2007-2015"],
        "500X": ["2014-2019"],
        "Albea": ["2002-2012"],
        "Doblo": ["2002-2009", "2010-2015", "2015-2022"],
        "Ducato": ["2006-2024"],
        "Egea": ["Tuşlu", "Standart"],
        "Fiorino": ["2008-2024"],
        "Linea": ["2007-2015", "Genel"]
    },
    "Volkswagen": {
        "Amarok": ["2022 -", "2010-2022"],
        "Passat": ["B8 / B8.5 (2015 – 2023)", "B7 (2011 – 2014)", "B6 (2005 – 2010)", "B5 / B5.5 (1997 – 2005)"],
        "Jetta": ["MK6 (2011 – 2018)", "MK5 (2005 – 2010)"],
        "Tiguan": ["MK2 (2016 – 2023)", "MK1 (2007 – 2016)"],
        "Caddy": ["MK5 (2021 – Günümüz)", "MK4 (2015 – 2020)", "MK3 (2004 – 2015)"],
        "Polo": ["6R / 6C (2009 – 2017)", "9N / 9N3 (2002 – 2009)"],
        "Golf": ["Golf 8 (2020 – Günümüz)", "Golf 7 / 7.5 (2013 – 2019)", "Golf 6 (2009 – 2012)", "Golf 5 (2004 – 2008)"]
    }
};

const YEAR_RANGES = ["2024 -", "2022 -", "2016-2023", "2010-2022", "2007-2015", "2001-2006"];
const removedCategories = ["3D Paspas", "Bagaj Havuzu", "Krom Aksesuar", "Kaput Rüzgarlığı", "Krom Paspas"];

const ACCESSORY_SUBCATEGORIES = [
    "AKILLI DONANIM",
    "ANAHTARLIK",
    "AYDINLATMA & LED ÜRÜNLER",
    "AYNA KAPAĞI",
    "AYNA SİNYALİ",
    "BODY KİT TAMPON",
    "CAM RÜZGARLIĞI",
    "DIŞ AKSESUAR",
    "DİFÜZÖR",
    "EGZOZ",
    "ELEKTRİKLİ BAGAJ VE VAKUM KAPI",
    "İÇ AKSESUAR",
    "İÇ AYDINLATMA (AMBİANS)",
    "KABLOSUZ ŞARJ"
];

const HEADER_NAV_ITEMS = [
    { label: "Ana sayfa", action: "reset" },
    { label: "Multimedya", filterValue: "Multimedya" },
    { label: "Yan Basamak", filterValue: "Yan Basamak" },
    { label: "Body Kit", filterValue: "Body Kit" },
    { label: "Aksesuarlar", filterValue: "Araç Aksesuarları" },
    { label: "Oto Yıkama", filterValue: "Oto Yıkama" },
    { label: "Cam Kireç Temizliği", filterValue: "Cam Kireç Temizliği" }
];

const SIDE_CATEGORIES = [
    { name: "Multimedya", filterValue: "Multimedya", icon: "📺" },
    { name: "Yan Basamak", filterValue: "Yan Basamak", icon: "🪜" },
    { name: "Body Kit", filterValue: "Body Kit", icon: "🏎️" },
    { name: "Aksesuarlar", filterValue: "Araç Aksesuarları", icon: "✨" },
    { name: "Oto Yıkama", filterValue: "Oto Yıkama", icon: "🫧" },
    { name: "Cam Kireç Temizliği", filterValue: "Cam Kireç Temizliği", icon: "💧" },
    { name: "Dodik", filterValue: "Dodik", icon: "🛡️" },
    { name: "Ön Korumalar", filterValue: "Ön Korumalar", icon: "🚘" },
    { name: "Arka Korumalar", filterValue: "Arka Korumalar", icon: "🔩" }
];

const HERO_SLIDES = [
    {
        badge: "GÜVEN OTO • ÖZEL SERİ",
        title: "ARAÇ MULTİMEDYA & AKSESUAR SİSTEMLERİ",
        sub: "CarPlay • Android Auto • 4GB/8GB RAM • Geri Görüş Kamerası • Araca Özel Kalıp",
        cta: "Multimedya Ürünlerini Gör",
        filterCategory: "Multimedya",
        img: "9 inch.webp"
    },
    {
        badge: "4X4 & PICK-UP DÜNYASI",
        title: "YAN BASAMAK, DODİK & BODY KİT SETLERİ",
        sub: "Amarok & Binek Modeller İçin Dayanıklı Kalıp ve Profesyonel Uyum",
        cta: "Yan Basamakları Gör",
        filterCategory: "Yan Basamak",
        img: "yan basamak.webp"
    },
    {
        badge: "SPORTİF TASARIM",
        title: "BODY KİT & AKSESUAR MODELLERİ",
        sub: "Ön Tampon Eki • Difüzör • Araca Özel Uyumlu Kalıplar",
        cta: "Body Kit Ürünlerini Gör",
        filterCategory: "Body Kit",
        img: "body kit.webp"
    }
];

const defaultProducts = [
    { id: 2001, code: "AMK-2001", title: "VW Amarok Sideline Yan Basamak Siyah 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-sideline-yan-basamak-siyah-2022-ve-sonrasi-147708-19-B.webp" },
    { id: 2002, code: "AMK-2002", title: "VW Amarok Sideline Yan Basamak Alüminyum 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-sideline-yan-basamak-aluminyum-2022-ve-sonrasi-147666-19-B.webp" },
    { id: 2003, code: "AMK-2003", title: "VW Amarok Sideline Yan Basamak Krom 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-sideline-yan-basamak-krom-2022-ve-sonrasi-147624-19-B.webp" },
    { id: 2004, code: "AMK-2004", title: "VW Amarok Amazon Siyah Yan Basamak Çap:76 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-amazon-siyah-yan-basamak-cap76-2022-ve-sonrasi-120360-15-B.webp" },
    { id: 2005, code: "AMK-2005", title: "VW Amarok Amazon Krom Yan Basamak Çap:76 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-amazon-krom-yan-basamak-cap76-2022-ve-sonrasi-120364-15-B.webp" },
    { id: 2006, code: "AMK-2006", title: "VW Amarok Blackline Yan Basamak Alüminyum 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-blackline-yan-basamak-aluminyum-2022-ve-sonrasi-119902-15-B.webp" },
    { id: 2007, code: "AMK-2007", title: "VW Amarok Blackline Yan Basamak Krom 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-blackline-yan-basamak-krom-2022-ve-sonrasi-119899-15-B.webp" },
    { id: 2008, code: "AMK-2008", title: "VW Amarok Blackline Yan Basamak Siyah 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-blackline-yan-basamak-siyah-2022-ve-sonrasi-119905-15-B.webp" },
    { id: 2009, code: "AMK-2009", title: "VW Amarok Dakar Yan Basamak Siyah V1 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-dakar-yan-basamak-siyah-v1-2022-ve-sonrasi-127635-16-B.webp" },
    { id: 2010, code: "AMK-2010", title: "VW Amarok Dakar Yan Basamak Siyah V1 Ledli 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-dakar-yan-basamak-siyah-v1-ledli-2022-ve-sonrasi-127533-16-B.webp" },
    { id: 2011, code: "AMK-2011", title: "VW Amarok Dakar Yan Basamak Siyah V2 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-dakar-yan-basamak-siyah-v2-2022-ve-sonrasi-127417-16-B.webp" },
    { id: 2012, code: "AMK-2012", title: "VW Amarok Dakar Yan Basamak Siyah V2 Ledli 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-dakar-yan-basamak-siyah-v2-ledli-2022-ve-sonrasi-127288-16-B.webp" },
    { id: 2013, code: "AMK-2013", title: "VW Amarok Proside Yan Basamak Krom 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-proside-yan-basamak-krom-2022-ve-sonrasi-119927-15-B.webp" },
    { id: 2014, code: "AMK-2014", title: "VW Amarok Proside Yan Basamak Siyah 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-proside-yan-basamak-siyah-2022-ve-sonrasi-119922-15-B.webp" },
    { id: 2015, code: "AMK-2015", title: "VW Amarok Prosie Yan Basamak Alüminyum 2022 ve Sonrası", brand: "Volkswagen", model: "Amarok", category: "Yan Basamak", yearGroup: "2022 -", price: "", img: "vw-amarok-prosie-yan-basamak-aluminyum-2022-ve-sonrasi-119924-15-B.webp" },
    { id: 4, code: "GVN-BDK1", title: "Volkswagen Passat B8 R-Line Ön Tampon Eki & Body Kit Seti", brand: "Volkswagen", model: "Passat", category: "Body Kit", yearGroup: "B8 / B8.5 (2015 – 2023)", price: "", img: "body kit.webp" },
    { id: 5, code: "GVN-AKS1", title: "Volkswagen Passat Yarasa Ayna Kapağı & Bagaj Spoyler Aksesuar", brand: "Volkswagen", model: "Passat", category: "Araç Aksesuarları", subCategory: "AYNA KAPAĞI", yearGroup: "B8 / B8.5 (2015 – 2023)", price: "", img: "araç aksesuarları.webp" },
    { id: 6, code: "GVN-YKM1", title: "İç & Dış Cilalı Köpük Oto Yıkama + Detaylı Jant Temizliği", brand: "Tüm Araçlar", model: "Tümü", category: "Oto Yıkama", yearGroup: "Tümü", price: "", img: "oto yıkama.webp" },
    { id: 7, code: "GVN-KRC1", title: "Profesyonel Cam Kireç & Su Lekesi Temizliği + Su İtici Kaplama", brand: "Tüm Araçlar", model: "Tümü", category: "Cam Kireç Temizliği", yearGroup: "Tümü", price: "", img: "kireç.webp" },
    {
        id: 3101,
        code: "AUD-A3-0512",
        title: "A3 Multimedya Sistemi",
        brand: "Audi",
        model: "A3",
        category: "Multimedya",
        yearGroup: "2005 – 2012",
        price: "",
        img: "audi/audi a3/audi-a3-1.webp",
        gallery: ["audi/audi a3/audi-a3-1.webp", "audi/audi a3/audi-a3-2.webp", "audi/audi a3/audi-a3-3.webp", "audi/audi a3/audi-a3-4.webp"]
    },
    {
        id: 3108,
        code: "AUD-A3-0312",
        title: "AUDI A3 2003-2012",
        brand: "Audi",
        model: "A3",
        category: "Multimedya",
        yearGroup: "2003-2012",
        price: "",
        img: "audi/audi a3/AUDI A3 2003-2012-1.webp",
        gallery: ["audi/audi a3/AUDI A3 2003-2012-1.webp", "audi/audi a3/AUDI A3 2003-2012-2.webp", "audi/audi a3/AUDI A3 2003-2012-3.webp"]
    },
    {
        id: 3109,
        code: "AUD-A3-1420",
        title: "AUDI A3 2014-2020",
        brand: "Audi",
        model: "A3",
        category: "Multimedya",
        yearGroup: "2014-2020",
        price: "",
        img: "audi/audi a3/AUDI A3 2014-2020-1.webp",
        gallery: ["audi/audi a3/AUDI A3 2014-2020-1.webp", "audi/audi a3/AUDI A3 2014-2020-2.webp", "audi/audi a3/AUDI A3 2014-2020-3.webp"]
    },
    {
        id: 3110,
        code: "AUD-A4-0209",
        title: "AUDI A4 2002-2009",
        brand: "Audi",
        model: "A4",
        category: "Multimedya",
        yearGroup: "2002-2009",
        price: "",
        img: "audi/audi a4/AUDI A4 2002-2009-1.webp",
        gallery: ["audi/audi a4/AUDI A4 2002-2009-1.webp", "audi/audi a4/AUDI A4 2002-2009-2.webp", "audi/audi a4/AUDI A4 2002-2009-3.webp"]
    },
    {
        id: 3111,
        code: "AUD-A4-0309",
        title: "AUDI A4 2003-2009",
        brand: "Audi",
        model: "A4",
        category: "Multimedya",
        yearGroup: "2003-2009",
        price: "",
        img: "audi/audi a4/AUDI A4 2003-2009-1.webp",
        gallery: ["audi/audi a4/AUDI A4 2003-2009-1.webp", "audi/audi a4/AUDI A4 2003-2009-2.webp"]
    },
    {
        id: 3102,
        code: "AUD-A4-0912",
        title: "A4 Multimedya Sistemi",
        brand: "Audi",
        model: "A4",
        category: "Multimedya",
        yearGroup: "2009 – 2012",
        price: "",
        img: "audi/audi a4/audi-a4-1.webp",
        gallery: ["audi/audi a4/audi-a4-1.webp", "audi/audi a4/audi-a4-2.webp", "audi/audi a4/audi-a4-3.webp"]
    },
    {
        id: 3112,
        code: "AUD-A4-1621",
        title: "AUDI A4 2016-2021",
        brand: "Audi",
        model: "A4",
        category: "Multimedya",
        yearGroup: "2016-2021",
        price: "",
        img: "audi/audi a4/AUDI A4 2016-2021-1.webp",
        gallery: ["audi/audi a4/AUDI A4 2016-2021-1.webp", "audi/audi a4/AUDI A4 2016-2021-2.webp"]
    },
    {
        id: 3103,
        code: "AUD-A6-0612",
        title: "AUDI A6 2006-2012",
        brand: "Audi",
        model: "A6",
        category: "Multimedya",
        yearGroup: "2006-2012",
        price: "",
        img: "audi/audi a6/AUDI A6 2006-2012-1.webp",
        gallery: ["audi/audi a6/AUDI A6 2006-2012-1.webp", "audi/audi a6/AUDI A6 2006-2012-2.webp", "audi/audi a6/AUDI A6 2006-2012-3.webp", "audi/audi a6/AUDI A6 2006-2012-4.webp"]
    },
    {
        id: 3104,
        code: "AUD-A6-1217",
        title: "AUDI A6 2012-2017",
        brand: "Audi",
        model: "A6",
        category: "Multimedya",
        yearGroup: "2012-2017",
        price: "",
        img: "audi/audi a6/AUDI A6 2012-2017-1.webp",
        gallery: ["audi/audi a6/AUDI A6 2012-2017-1.webp", "audi/audi a6/AUDI A6 2012-2017-2.webp", "audi/audi a6/AUDI A6 2012-2017-3.webp"]
    },
    {
        id: 3105,
        code: "AUD-A6-1418",
        title: "AUDI A6 2014-2018",
        brand: "Audi",
        model: "A6",
        category: "Multimedya",
        yearGroup: "2014-2018",
        price: "",
        img: "audi/audi a6/AUDI A6 2014-2018-1.webp",
        gallery: ["audi/audi a6/AUDI A6 2014-2018-1.webp", "audi/audi a6/AUDI A6 2014-2018-2.webp"]
    },
    {
        id: 3113,
        code: "AUD-Q5-0916",
        title: "AUDI Q5 2009-2016",
        brand: "Audi",
        model: "Q5",
        category: "Multimedya",
        yearGroup: "2009-2016",
        price: "",
        img: "audi/audi q5/AUDI Q5 2009-2016-1.webp",
        gallery: ["audi/audi q5/AUDI Q5 2009-2016-1.webp", "audi/audi q5/AUDI Q5 2009-2016-2.webp", "audi/audi q5/AUDI Q5 2009-2016-3.webp", "audi/audi q5/AUDI Q5 2009-2016-4.webp"]
    },
    {
        id: 3106,
        code: "AUD-Q7-0509",
        title: "Q7 Multimedya Sistemi",
        brand: "Audi",
        model: "Q7",
        category: "Multimedya",
        yearGroup: "2005 – 2009",
        price: "",
        img: "audi/audi q7/audi-q7-1.webp",
        gallery: ["audi/audi q7/audi-q7-1.webp", "audi/audi q7/audi-q7-2.webp", "audi/audi q7/audi-q7-3.webp", "audi/audi q7/audi-q7-4.webp"]
    },
    {
        id: 3107,
        code: "AUD-Q7-1015",
        title: "Q7 Multimedya Sistemi",
        brand: "Audi",
        model: "Q7",
        category: "Multimedya",
        yearGroup: "2010 – 2015",
        price: "",
        img: "audi/audi q7/audi-q7-1.webp",
        gallery: ["audi/audi q7/audi-q7-1.webp", "audi/audi q7/audi-q7-2.webp", "audi/audi q7/audi-q7-3.webp", "audi/audi q7/audi-q7-4.webp"]
    },
    {
        id: 3201,
        code: "BMW-E87-01",
        title: "BMW E87 KASA 1",
        brand: "BMW",
        model: "1 Serisi",
        category: "Multimedya",
        yearGroup: "E87 Kasa",
        price: "",
        img: "araba markaları/bmw/BMW E87 KASA 1-1.webp",
        gallery: ["araba markaları/bmw/BMW E87 KASA 1-1.webp", "araba markaları/bmw/BMW E87 KASA 1-2.webp"]
    },
    {
        id: 3202,
        code: "BMW-E46-9905",
        title: "BMW E46 1999-2005",
        brand: "BMW",
        model: "3 Serisi",
        category: "Multimedya",
        yearGroup: "E46 (1999-2005)",
        price: "",
        img: "araba markaları/bmw/BMW E46 1999-2005-1.webp",
        gallery: ["araba markaları/bmw/BMW E46 1999-2005-1.webp", "araba markaları/bmw/BMW E46 1999-2005-2.webp", "araba markaları/bmw/BMW E46 1999-2005-3.webp"]
    },
    {
        id: 3203,
        code: "BMW-E90-0512",
        title: "BMW E90-E91-E92-E93 2005-2012",
        brand: "BMW",
        model: "3 Serisi",
        category: "Multimedya",
        yearGroup: "E90-E91-E92-E93 (2005-2012)",
        price: "",
        img: "araba markaları/bmw/BMW E90-E91-E92-E93 2005-2012-1.webp",
        gallery: ["araba markaları/bmw/BMW E90-E91-E92-E93 2005-2012-1.webp", "araba markaları/bmw/BMW E90-E91-E92-E93 2005-2012-2.webp", "araba markaları/bmw/BMW E90-E91-E92-E93 2005-2012-3.webp"]
    },
    {
        id: 3204,
        code: "BMW-G7-1016",
        title: "BMW G7 2010-2016",
        brand: "BMW",
        model: "5 Serisi",
        category: "Multimedya",
        yearGroup: "G7 (2010-2016)",
        price: "",
        img: "araba markaları/bmw/BMW G7 2010-2016-1.webp",
        gallery: ["araba markaları/bmw/BMW G7 2010-2016-1.webp", "araba markaları/bmw/BMW G7 2010-2016-2.webp", "araba markaları/bmw/BMW G7 2010-2016-3.webp"]
    },
    {
        id: 3205,
        code: "BMW-F10-1317",
        title: "BMW F10 2013-2017",
        brand: "BMW",
        model: "5 Serisi",
        category: "Multimedya",
        yearGroup: "F10 (2013-2017)",
        price: "",
        img: "araba markaları/bmw/BMW F10 2013-2017-1.webp",
        gallery: ["araba markaları/bmw/BMW F10 2013-2017-1.webp", "araba markaları/bmw/BMW F10 2013-2017-2.webp", "araba markaları/bmw/BMW F10 2013-2017-3.webp"]
    },
    {
        id: 3206,
        code: "BMW-G30-1721",
        title: "BMW G30 5 SERİSİ 2017-2021",
        brand: "BMW",
        model: "5 Serisi",
        category: "Multimedya",
        yearGroup: "G30 (2017-2021)",
        price: "",
        img: "araba markaları/bmw/BMW G30 5 SERİSİ 2017-2021-1.webp",
        gallery: ["araba markaları/bmw/BMW G30 5 SERİSİ 2017-2021-1.webp", "araba markaları/bmw/BMW G30 5 SERİSİ 2017-2021-2.webp", "araba markaları/bmw/BMW G30 5 SERİSİ 2017-2021-3.webp"]
    },
    {
        id: 3207,
        code: "BMW-X34-1012",
        title: "BMW X3-X4 2010-2012",
        brand: "BMW",
        model: "X3-X4",
        category: "Multimedya",
        yearGroup: "2010-2012",
        price: "",
        img: "araba markaları/bmw/BMW X3-X4 2010-2012-1.webp",
        gallery: ["araba markaları/bmw/BMW X3-X4 2010-2012-1.webp", "araba markaları/bmw/BMW X3-X4 2010-2012-2.webp", "araba markaları/bmw/BMW X3-X4 2010-2012-3.webp"]
    },
    {
        id: 3208,
        code: "BMW-X34-1016",
        title: "BMW X3-X4 2010-2016",
        brand: "BMW",
        model: "X3-X4",
        category: "Multimedya",
        yearGroup: "2010-2016",
        price: "",
        img: "araba markaları/bmw/BMW X3-X4 2010-2016-1.webp",
        gallery: ["araba markaları/bmw/BMW X3-X4 2010-2016-1.webp", "araba markaları/bmw/BMW X3-X4 2010-2016-2.webp"]
    },
    {
        id: 3209,
        code: "BMW-X5-1417",
        title: "BMW X5 2014-2017",
        brand: "BMW",
        model: "X5",
        category: "Multimedya",
        yearGroup: "2014-2017",
        price: "",
        img: "araba markaları/bmw/BMW X5 2014-2017-1.webp",
        gallery: ["araba markaları/bmw/BMW X5 2014-2017-1.webp", "araba markaları/bmw/BMW X5 2014-2017-2.webp", "araba markaları/bmw/BMW X5 2014-2017-3.webp", "araba markaları/bmw/BMW X5 2014-2017-4.webp"]
    },
    {
        id: 3210,
        code: "BMW-X6-1014",
        title: "BMW X6 2010-2014",
        brand: "BMW",
        model: "X6",
        category: "Multimedya",
        yearGroup: "2010-2014",
        price: "",
        img: "araba markaları/bmw/BMW X6 2010-2014-1.webp",
        gallery: ["araba markaları/bmw/BMW X6 2010-2014-1.webp", "araba markaları/bmw/BMW X6 2010-2014-2.webp", "araba markaları/bmw/BMW X6 2010-2014-3.webp"]
    },
    {
        id: 3301,
        code: "CHV-AVEO-1115",
        title: "Chevrolet Aveo 2011-2015 Multimedya",
        brand: "Chevrolet",
        model: "Aveo",
        category: "Multimedya",
        yearGroup: "2011-2015",
        price: "",
        img: "araba markaları/cruze/aveo 2011-2015-1.webp",
        gallery: ["araba markaları/cruze/aveo 2011-2015-1.webp", "araba markaları/cruze/aveo 2011-2015-2.webp", "araba markaları/cruze/aveo 2011-2015-3.webp", "araba markaları/cruze/aveo 2011-2015-4.webp"]
    },
    {
        id: 3302,
        code: "CHV-CAP-0611",
        title: "Chevrolet Captiva 2006-2011 Multimedya",
        brand: "Chevrolet",
        model: "Captiva",
        category: "Multimedya",
        yearGroup: "2006-2011",
        price: "",
        img: "araba markaları/cruze/captiva 2006-2011-1.webp",
        gallery: ["araba markaları/cruze/captiva 2006-2011-1.webp"]
    },
    {
        id: 3303,
        code: "CHV-CAP-0912",
        title: "Chevrolet Captiva 2009–2012 Multimedya",
        brand: "Chevrolet",
        model: "Captiva",
        category: "Multimedya",
        yearGroup: "2009–2012",
        price: "",
        img: "araba markaları/cruze/captiva 2009 – 2012-1.webp",
        gallery: ["araba markaları/cruze/captiva 2009 – 2012-1.webp", "araba markaları/cruze/captiva 2009 – 2012-2.webp", "araba markaları/cruze/captiva 2009 – 2012-3.webp"]
    },
    {
        id: 3304,
        code: "CHV-CAP-1214",
        title: "Chevrolet Captiva 2012-2014 Multimedya",
        brand: "Chevrolet",
        model: "Captiva",
        category: "Multimedya",
        yearGroup: "2012-2014",
        price: "",
        img: "araba markaları/cruze/captiva 2012-2014-1.webp",
        gallery: ["araba markaları/cruze/captiva 2012-2014-1.webp"]
    },
    {
        id: 3305,
        code: "CHV-CAP-1216",
        title: "Chevrolet Captiva 2012-2016 Multimedya",
        brand: "Chevrolet",
        model: "Captiva",
        category: "Multimedya",
        yearGroup: "2012-2016",
        price: "",
        img: "araba markaları/cruze/captiva 2012-2016-1.webp",
        gallery: ["araba markaları/cruze/captiva 2012-2016-1.webp", "araba markaları/cruze/captiva 2012-2016-2.webp", "araba markaları/cruze/captiva 2012-2016-3.webp"]
    },
    {
        id: 3306,
        code: "CHV-CRZ-0912",
        title: "Chevrolet Cruze 2009-2012 Multimedya",
        brand: "Chevrolet",
        model: "Cruze",
        category: "Multimedya",
        yearGroup: "2009-2012",
        price: "",
        img: "araba markaları/cruze/cruze 2009-2012-1.webp",
        gallery: ["araba markaları/cruze/cruze 2009-2012-1.webp", "araba markaları/cruze/cruze 2009-2012-2.webp", "araba markaları/cruze/cruze 2009-2012-3.webp"]
    },
    {
        id: 3307,
        code: "CHV-CRZ-0915",
        title: "Chevrolet Cruze 2009–2015 Multimedya",
        brand: "Chevrolet",
        model: "Cruze",
        category: "Multimedya",
        yearGroup: "2009–2015",
        price: "",
        img: "araba markaları/cruze/cruze 2009 – 2015-1.webp",
        gallery: ["araba markaları/cruze/cruze 2009 – 2015-1.webp", "araba markaları/cruze/cruze 2009 – 2015-2.webp"]
    },
    {
        id: 3308,
        code: "CHV-CRZ-1216",
        title: "Chevrolet Cruze 2012-2016 Multimedya",
        brand: "Chevrolet",
        model: "Cruze",
        category: "Multimedya",
        yearGroup: "2012-2016",
        price: "",
        img: "araba markaları/cruze/cruze 2012-2016-1.webp",
        gallery: ["araba markaları/cruze/cruze 2012-2016-1.webp"]
    },
    {
        id: 3309,
        code: "CHV-TRX-1416",
        title: "Chevrolet Trax 2014-2016 Multimedya",
        brand: "Chevrolet",
        model: "Trax",
        category: "Multimedya",
        yearGroup: "2014-2016",
        price: "",
        img: "araba markaları/cruze/trax 1.webp",
        gallery: ["araba markaları/cruze/trax 1.webp", "araba markaları/cruze/trax 2.webp"]
    },
    {
        id: 3401,
        code: "CIT-BRL-1518",
        title: "Citroën Berlingo 2015-2018 Multimedya",
        brand: "Citroën",
        model: "Berlingo",
        category: "Multimedya",
        yearGroup: "2015-2018",
        price: "",
        img: "araba markaları/citroen/CITROEN BERLINGO 2015-2018-1.webp",
        gallery: ["araba markaları/citroen/CITROEN BERLINGO 2015-2018-1.webp"]
    },
    {
        id: 3402,
        code: "CIT-BRL-2019",
        title: "Citroën Berlingo 2019 Multimedya",
        brand: "Citroën",
        model: "Berlingo",
        category: "Multimedya",
        yearGroup: "2019",
        price: "",
        img: "araba markaları/citroen/CITROEN BERLINGO 2019-1.webp",
        gallery: ["araba markaları/citroen/CITROEN BERLINGO 2019-1.webp", "araba markaları/citroen/CITROEN BERLINGO 2019-2.webp", "araba markaları/citroen/CITROEN BERLINGO 2019-3.webp"]
    },
    {
        id: 3403,
        code: "CIT-CEL-1220",
        title: "Citroën C-Elysée & 301 Multimedya",
        brand: "Citroën",
        model: "C-Elysée",
        category: "Multimedya",
        yearGroup: "2012-2020 (C-Elysée & 301)",
        price: "",
        img: "araba markaları/citroen/Citroen C Elysee & 301-1.webp",
        gallery: ["araba markaları/citroen/Citroen C Elysee & 301-1.webp", "araba markaları/citroen/Citroen C Elysee & 301-2.webp"]
    },
    {
        id: 3404,
        code: "CIT-C1-0514",
        title: "Citroën C1 2005-2014 Multimedya",
        brand: "Citroën",
        model: "C1",
        category: "Multimedya",
        yearGroup: "2005-2014",
        price: "",
        img: "araba markaları/citroen/CITROEN C1 2005-2014-1.webp",
        gallery: ["araba markaları/citroen/CITROEN C1 2005-2014-1.webp", "araba markaları/citroen/CITROEN C1 2005-2014-2.webp"]
    },
    {
        id: 3405,
        code: "CIT-C3-1016",
        title: "Citroën C3 2010-2016 Multimedya",
        brand: "Citroën",
        model: "C3",
        category: "Multimedya",
        yearGroup: "2010-2016",
        price: "",
        img: "araba markaları/citroen/CITROEN C3 2010-2016-1.webp",
        gallery: ["araba markaları/citroen/CITROEN C3 2010-2016-1.webp", "araba markaları/citroen/CITROEN C3 2010-2016-2.webp"]
    },
    {
        id: 3406,
        code: "CIT-C4-0409",
        title: "Citroën C4 2004-2009 Multimedya",
        brand: "Citroën",
        model: "C4",
        category: "Multimedya",
        yearGroup: "2004-2009",
        price: "",
        img: "araba markaları/citroen/CITROEN C4 2004-2009-1.webp",
        gallery: ["araba markaları/citroen/CITROEN C4 2004-2009-1.webp", "araba markaları/citroen/CITROEN C4 2004-2009-2.webp", "araba markaları/citroen/CITROEN C4 2004-2009-3.webp"]
    },
    {
        id: 3407,
        code: "CIT-C5-1016",
        title: "Citroën C5 2010-2016 Multimedya",
        brand: "Citroën",
        model: "C5",
        category: "Multimedya",
        yearGroup: "2010-2016",
        price: "",
        img: "araba markaları/citroen/CITROEN C5 2010-16-1.webp",
        gallery: ["araba markaları/citroen/CITROEN C5 2010-16-1.webp", "araba markaları/citroen/CITROEN C5 2010-16-2.webp"]
    },
    {
        id: 3408,
        code: "CIT-C5AC-01",
        title: "Citroën C5 Aircross Multimedya",
        brand: "Citroën",
        model: "C5 Aircross",
        category: "Multimedya",
        yearGroup: "2019-2024",
        price: "",
        img: "araba markaları/citroen/CITROEN C5 AIRCROS-1.webp",
        gallery: ["araba markaları/citroen/CITROEN C5 AIRCROS-1.webp"]
    },
    {
        id: 3501,
        code: "DAC-DOK-1220",
        title: "Dacia Dokker 2012-2020 Multimedya",
        brand: "Dacia",
        model: "Dokker",
        category: "Multimedya",
        yearGroup: "2012-2020",
        price: "",
        img: "araba markaları/dacia/DACIA DOKKER (2012-2020)-1.webp",
        gallery: ["araba markaları/dacia/DACIA DOKKER (2012-2020)-1.webp", "araba markaları/dacia/DACIA DOKKER (2012-2020)-2.webp", "araba markaları/dacia/DACIA DOKKER (2012-2020)-3.webp"]
    },
    {
        id: 3502,
        code: "DAC-DST-2025",
        title: "Dacia Duster 2020-2025 Multimedya",
        brand: "Dacia",
        model: "Duster",
        category: "Multimedya",
        yearGroup: "2020-2025",
        price: "",
        img: "araba markaları/dacia/Dacia Duster 2020-2025-1.webp",
        gallery: ["araba markaları/dacia/Dacia Duster 2020-2025-1.webp", "araba markaları/dacia/Dacia Duster 2020-2025-2.webp", "araba markaları/dacia/Dacia Duster 2020-2025-3.webp"]
    },
    {
        id: 3503,
        code: "DAC-LOG-0407",
        title: "Dacia Logan 2004-2007 Multimedya",
        brand: "Dacia",
        model: "Logan",
        category: "Multimedya",
        yearGroup: "2004-2007",
        price: "",
        img: "araba markaları/dacia/DACIA LOGAN 2004-2007-1.webp",
        gallery: ["araba markaları/dacia/DACIA LOGAN 2004-2007-1.webp"]
    },
    {
        id: 3504,
        code: "DAC-SND-1518",
        title: "Dacia Sandero 2015-2018 Multimedya",
        brand: "Dacia",
        model: "Sandero",
        category: "Multimedya",
        yearGroup: "2015-2018",
        price: "",
        img: "araba markaları/dacia/DACIA SANDERO (2015-2018)-1.webp",
        gallery: ["araba markaları/dacia/DACIA SANDERO (2015-2018)-1.webp", "araba markaları/dacia/DACIA SANDERO (2015-2018)-2.webp", "araba markaları/dacia/DACIA SANDERO (2015-2018)-3.webp"]
    },
    {
        id: 3505,
        code: "DAC-SND-1725",
        title: "Dacia Sandero 2017-2025 Multimedya",
        brand: "Dacia",
        model: "Sandero",
        category: "Multimedya",
        yearGroup: "2017-2025",
        price: "",
        img: "araba markaları/dacia/DACIA SANDERO (2017-2025)-1.webp",
        gallery: ["araba markaları/dacia/DACIA SANDERO (2017-2025)-1.webp", "araba markaları/dacia/DACIA SANDERO (2017-2025)-2.webp", "araba markaları/dacia/DACIA SANDERO (2017-2025)-3.webp"]
    },
    {
        id: 3506,
        code: "DAC-SDD-1013",
        title: "Dacia Sandero-Duster 2010-2013 Multimedya",
        brand: "Dacia",
        model: "Sandero",
        category: "Multimedya",
        yearGroup: "2010-2013 (Sandero-Duster)",
        price: "",
        img: "araba markaları/dacia/DACIA SANDERO-DUSTER (2010-2013)-1.webp",
        gallery: ["araba markaları/dacia/DACIA SANDERO-DUSTER (2010-2013)-1.webp", "araba markaları/dacia/DACIA SANDERO-DUSTER (2010-2013)-2.webp"]
    },
    {
        id: 3507,
        code: "DAC-SSW-RN",
        title: "Dacia Sandero Stepway Multimedya",
        brand: "Dacia",
        model: "Sandero Stepway",
        category: "Multimedya",
        yearGroup: "Renault T...",
        price: "",
        img: "araba markaları/dacia/DACIA SANDERO-STEPWAY-RENAULT TAILANT-1.webp",
        gallery: ["araba markaları/dacia/DACIA SANDERO-STEPWAY-RENAULT TAILANT-1.webp", "araba markaları/dacia/DACIA SANDERO-STEPWAY-RENAULT TAILANT-2.webp"]
    },
    {
        id: 3601,
        code: "FIA-500-0715",
        title: "Fiat 500 2007-2015 Multimedya",
        brand: "Fiat",
        model: "500",
        category: "Multimedya",
        yearGroup: "2007-2015",
        price: "",
        img: "araba markaları/fiat/FIAT 500 2007-2015-1.webp",
        gallery: ["araba markaları/fiat/FIAT 500 2007-2015-1.webp", "araba markaları/fiat/FIAT 500 2007-2015-2.webp"]
    },
    {
        id: 3602,
        code: "FIA-500X-1419",
        title: "Fiat 500X 2014-2019 Multimedya",
        brand: "Fiat",
        model: "500X",
        category: "Multimedya",
        yearGroup: "2014-2019",
        price: "",
        img: "araba markaları/fiat/FIAT 500X 2014-19-1.webp",
        gallery: ["araba markaları/fiat/FIAT 500X 2014-19-1.webp", "araba markaları/fiat/FIAT 500X 2014-19-2.webp", "araba markaları/fiat/FIAT 500X 2014-19-3.webp"]
    },
    {
        id: 3603,
        code: "FIA-ALB-01",
        title: "Fiat Albea Multimedya",
        brand: "Fiat",
        model: "Albea",
        category: "Multimedya",
        yearGroup: "2002-2012",
        price: "",
        img: "araba markaları/fiat/Fiat Albea-1.webp",
        gallery: ["araba markaları/fiat/Fiat Albea-1.webp", "araba markaları/fiat/Fiat Albea-2.webp"]
    },
    {
        id: 3604,
        code: "FIA-DBL-0209",
        title: "Fiat Doblo 2002-2009 Multimedya",
        brand: "Fiat",
        model: "Doblo",
        category: "Multimedya",
        yearGroup: "2002-2009",
        price: "",
        img: "araba markaları/fiat/FIAT DOBLO 2002-2009-1.webp",
        gallery: ["araba markaları/fiat/FIAT DOBLO 2002-2009-1.webp", "araba markaları/fiat/FIAT DOBLO 2002-2009-2.webp"]
    },
    {
        id: 3605,
        code: "FIA-DBL-1015",
        title: "Fiat Doblo 2010-2015 Multimedya",
        brand: "Fiat",
        model: "Doblo",
        category: "Multimedya",
        yearGroup: "2010-2015",
        price: "",
        img: "araba markaları/fiat/Fiat Doblo 2010-2015-1.webp",
        gallery: ["araba markaları/fiat/Fiat Doblo 2010-2015-1.webp", "araba markaları/fiat/Fiat Doblo 2010-2015-2.webp", "araba markaları/fiat/Fiat Doblo 2010-2015-3.webp"]
    },
    {
        id: 3606,
        code: "FIA-DBL-1522",
        title: "Fiat Doblo 2015-2022 Multimedya",
        brand: "Fiat",
        model: "Doblo",
        category: "Multimedya",
        yearGroup: "2015-2022",
        price: "",
        img: "araba markaları/fiat/Fiat Doblo 2015-2022-1.webp",
        gallery: ["araba markaları/fiat/Fiat Doblo 2015-2022-1.webp", "araba markaları/fiat/Fiat Doblo 2015-2022-2.webp"]
    },
    {
        id: 3607,
        code: "FIA-DUC-01",
        title: "Fiat Ducato Multimedya",
        brand: "Fiat",
        model: "Ducato",
        category: "Multimedya",
        yearGroup: "2006-2024",
        price: "",
        img: "araba markaları/fiat/Fiat Ducato-1.webp",
        gallery: ["araba markaları/fiat/Fiat Ducato-1.webp", "araba markaları/fiat/Fiat Ducato-2.webp"]
    },
    {
        id: 3608,
        code: "FIA-EGE-TS",
        title: "Fiat Egea Tuşlu Multimedya",
        brand: "Fiat",
        model: "Egea",
        category: "Multimedya",
        yearGroup: "Tuşlu",
        price: "",
        img: "araba markaları/fiat/Fiat Egea tuşlu-1.webp",
        gallery: ["araba markaları/fiat/Fiat Egea tuşlu-1.webp", "araba markaları/fiat/Fiat Egea tuşlu-2.webp"]
    },
    {
        id: 3609,
        code: "FIA-EGE-ST",
        title: "Fiat Egea Multimedya",
        brand: "Fiat",
        model: "Egea",
        category: "Multimedya",
        yearGroup: "Standart",
        price: "",
        img: "araba markaları/fiat/Fiat Egea-1.webp",
        gallery: ["araba markaları/fiat/Fiat Egea-1.webp"]
    },
    {
        id: 3610,
        code: "FIA-FIO-01",
        title: "Fiat Fiorino Multimedya",
        brand: "Fiat",
        model: "Fiorino",
        category: "Multimedya",
        yearGroup: "2008-2024",
        price: "",
        img: "araba markaları/fiat/Fiat Fiorino-1.webp",
        gallery: ["araba markaları/fiat/Fiat Fiorino-1.webp", "araba markaları/fiat/Fiat Fiorino-2.webp"]
    },
    {
        id: 3611,
        code: "FIA-LIN-0715",
        title: "Fiat Linea 2007-2015 Multimedya",
        brand: "Fiat",
        model: "Linea",
        category: "Multimedya",
        yearGroup: "2007-2015",
        price: "",
        img: "araba markaları/fiat/FIAT LİNEA 2007-2015-1.webp",
        gallery: ["araba markaları/fiat/FIAT LİNEA 2007-2015-1.webp", "araba markaları/fiat/FIAT LİNEA 2007-2015-2.webp", "araba markaları/fiat/FIAT LİNEA 2007-2015-3.webp"]
    },
    {
        id: 3612,
        code: "FIA-LIN-GNL",
        title: "Fiat Linea Multimedya",
        brand: "Fiat",
        model: "Linea",
        category: "Multimedya",
        yearGroup: "Genel",
        price: "",
        img: "araba markaları/fiat/Fiat Linea-1.webp",
        gallery: ["araba markaları/fiat/Fiat Linea-1.webp", "araba markaları/fiat/Fiat Linea-2.webp"]
    }
];

let activeHeroIndex = 0;
let activeCategoryFilter = "";
let activeSubCategoryFilter = "";
let activeVehicle = { brand: "", model: "", year: "" };
let uploadedImageBase64 = "";
let activeDetailProductId = null;
let activeGalleryIndex = 0;

function safeRun(fn) {
    try {
        fn();
    } catch (e) {
        console.error(e);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    safeRun(removeDuplicateLegacyHeaders);
    safeRun(hideLegacyTopVehicleFinder);
    safeRun(injectCorporateCatalogStyles);
    safeRun(injectBasicTypographyStyles);
    safeRun(buildCorporatePortalLayout);
    safeRun(ensureBrandsPopulated);
    safeRun(bindSidebarFilters);
    safeRun(renderCatalog);
    safeRun(hydrateSmartImages);
    safeRun(handleFileInput);
    safeRun(bindModals);
});

function hydrateSmartImages() {
    document.querySelectorAll("img").forEach((img) => {
        const currentSrc = img.getAttribute("src") || "";
        if (!currentSrc || /^(https?:\/\/|data:|blob:)/i.test(currentSrc)) return;
        const decoded = decodeURIComponent(currentSrc);
        const candidates = buildAssetCandidates(decoded);
        if (candidates.length > 0) {
            img.dataset.candidates = JSON.stringify(candidates);
            img.dataset.candIdx = "0";
            img.onerror = function () {
                handleImgFallback(img, decoded);
            };
        }
    });
}

function hideLegacyTopVehicleFinder() {
    const legacyBrandSel = document.getElementById("brandSelect");
    if (!legacyBrandSel) return;
    const legacyWrapper = legacyBrandSel.closest("section")
        || legacyBrandSel.closest(".vehicle-finder")
        || legacyBrandSel.closest(".car-finder")
        || legacyBrandSel.parentElement?.parentElement;
    if (legacyWrapper && legacyWrapper.id !== "goFindCarBar" && !legacyWrapper.closest("#goCorporateShell")) {
        legacyWrapper.style.display = "none";
    }
}

function removeDuplicateLegacyHeaders() {
    document.querySelectorAll("header").forEach((hdr) => {
        if (hdr.id !== "goCorporateHeader") {
            hdr.remove();
        }
    });
    document.querySelectorAll("nav").forEach((nv) => {
        if (!nv.closest("#goCorporateHeader")) {
            nv.remove();
        }
    });
}

function injectCorporateCatalogStyles() {
    if (document.getElementById("guvenOtoCorporateStyles")) return;
    const style = document.createElement("style");
    style.id = "guvenOtoCorporateStyles";
    style.textContent = `
        body {
            background: #F4F6F9 !important;
            color: #0F172A;
            margin: 0;
        }
        .go-corp-header {
            background: #FFFFFF;
            border-bottom: 1px solid #E2E8F0;
            position: sticky;
            top: 0;
            z-index: 50;
            box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04);
        }
        .go-corp-header-inner {
            max-width: 1280px;
            margin: 0 auto;
            padding: 10px 16px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            flex-wrap: nowrap;
            overflow-x: auto;
        }
        .go-corp-brand {
            display: flex;
            flex-direction: column;
            cursor: pointer;
            text-decoration: none;
            flex-shrink: 0;
        }
        .go-corp-brand-name {
            font-size: 20px;
            font-weight: 900;
            color: #1E3A8A;
            letter-spacing: -0.4px;
            line-height: 1.05;
            white-space: nowrap;
        }
        .go-corp-brand-sub {
            font-size: 9px;
            font-weight: 700;
            color: #64748B;
            letter-spacing: 0.4px;
            margin-top: 2px;
            white-space: nowrap;
        }
        .go-corp-nav {
            display: flex;
            align-items: center;
            gap: 10px;
            flex-wrap: nowrap;
            font-size: 12px;
            color: #334155;
            flex-shrink: 0;
        }
        .go-corp-nav button {
            background: none;
            border: none;
            border-bottom: 2px solid transparent;
            color: inherit;
            font: inherit;
            cursor: pointer;
            padding: 6px 2px;
            white-space: nowrap;
        }
        .go-corp-nav button:hover,
        .go-corp-nav button.active {
            color: #0F172A;
            border-bottom-color: #0F172A;
        }
        .go-corp-right-tools {
            display: flex;
            align-items: center;
            gap: 8px;
            flex-shrink: 0;
        }
        .go-corp-search-wrap {
            display: flex;
            align-items: center;
            border: 1px solid #CBD5E1;
            border-radius: 8px;
            overflow: hidden;
            background: #F8FAFC;
            width: 210px;
        }
        .go-corp-search-wrap input {
            border: none;
            background: transparent;
            padding: 7px 10px;
            font-size: 12px;
            color: #0F172A;
            width: 100%;
        }
        .go-corp-search-wrap input:focus {
            outline: none;
        }
        .go-corp-search-wrap button {
            border: none;
            background: #1D4ED8;
            color: #FFFFFF;
            padding: 7px 11px;
            font-size: 12px;
            cursor: pointer;
            white-space: nowrap;
        }
        .go-corp-panel-btn {
            border: 1px solid #CBD5E1;
            background: #FFFFFF;
            color: #0F172A;
            padding: 7px 11px;
            border-radius: 8px;
            font-size: 12px;
            cursor: pointer;
            white-space: nowrap;
        }
        .go-corp-panel-btn:hover {
            border-color: #1D4ED8;
            color: #1D4ED8;
        }
        .go-corp-container {
            max-width: 1280px;
            margin: 18px auto 28px;
            padding: 0 16px;
            display: grid;
            grid-template-columns: 240px minmax(0, 1fr);
            gap: 18px;
            align-items: start;
        }
        .go-corp-container.has-acc-drawer {
            grid-template-columns: 240px 245px minmax(0, 1fr);
        }
        .go-corp-sidebar {
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            border-radius: 12px;
            padding: 14px;
            position: sticky;
            top: 74px;
            z-index: 20;
        }
        .go-acc-sub-box {
            display: none;
            background: #FFFFFF;
            border: 1px solid #CBD5E1;
            border-radius: 12px;
            padding: 14px;
            position: sticky;
            top: 74px;
            z-index: 21;
            box-shadow: 0 8px 20px rgba(15, 23, 42, 0.06);
        }
        .go-acc-sub-box.open {
            display: block;
        }
        .go-acc-sub-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
            padding-bottom: 8px;
            margin-bottom: 10px;
            border-bottom: 1px solid #F1F5F9;
        }
        .go-acc-sub-title {
            font-size: 13px;
            font-weight: 800;
            color: #0F172A;
            margin: 0;
        }
        .go-acc-sub-close {
            background: #F1F5F9;
            border: 1px solid #E2E8F0;
            color: #475569;
            border-radius: 6px;
            font-size: 11px;
            padding: 3px 8px;
            cursor: pointer;
        }
        .go-acc-sub-close:hover {
            background: #E2E8F0;
            color: #0F172A;
        }
        .go-acc-sub-list {
            display: flex;
            flex-direction: column;
            gap: 4px;
            max-height: 360px;
            overflow-y: auto;
        }
        .go-acc-sub-item {
            display: flex;
            align-items: center;
            justify-content: space-between;
            width: 100%;
            background: #F8FAFC;
            border: 1px solid #E2E8F0;
            border-radius: 8px;
            padding: 7px 10px;
            font-size: 11.5px;
            color: #334155;
            cursor: pointer;
            text-align: left;
            transition: all 0.14s ease;
        }
        .go-acc-sub-item:hover {
            background: #EFF6FF;
            border-color: #93C5FD;
            color: #1D4ED8;
        }
        .go-acc-sub-item.active {
            background: #1D4ED8;
            border-color: #1D4ED8;
            color: #FFFFFF;
        }
        .go-corp-sidebar-title {
            font-size: 14px;
            font-weight: 800;
            color: #0F172A;
            margin: 0 0 10px;
            padding-bottom: 8px;
            border-bottom: 1px solid #F1F5F9;
        }
        .go-side-cat-item {
            display: flex;
            align-items: center;
            justify-content: space-between;
            width: 100%;
            background: transparent;
            border: none;
            border-radius: 8px;
            padding: 8px 10px;
            font-size: 13px;
            color: #334155;
            cursor: pointer;
            text-align: left;
            transition: background 0.14s ease, color 0.14s ease;
        }
        .go-side-cat-item:hover {
            background: #F1F5F9;
            color: #1D4ED8;
        }
        .go-side-cat-item.active {
            background: #EFF6FF;
            color: #1D4ED8;
        }
        .go-corp-main {
            display: flex;
            flex-direction: column;
            gap: 14px;
        }
        .go-hero-banner {
            position: relative;
            background: linear-gradient(120deg, #090D16 0%, #111827 58%, #1E293B 100%);
            color: #FFFFFF;
            border-radius: 14px;
            padding: 26px 28px;
            display: grid;
            grid-template-columns: 1.3fr 0.7fr;
            gap: 18px;
            align-items: center;
            overflow: hidden;
            box-shadow: 0 10px 26px rgba(15, 23, 42, 0.08);
        }
        .go-hero-badge {
            display: inline-block;
            background: rgba(59, 130, 246, 0.22);
            color: #93C5FD;
            border: 1px solid rgba(147, 197, 253, 0.35);
            font-size: 11px;
            padding: 3px 10px;
            border-radius: 999px;
            margin-bottom: 10px;
        }
        .go-hero-title {
            font-size: 24px;
            font-weight: 900;
            line-height: 1.2;
            margin: 0 0 8px;
        }
        .go-hero-sub {
            font-size: 13px;
            color: #CBD5E1;
            margin: 0 0 16px;
        }
        .go-hero-actions {
            display: flex;
            align-items: center;
            gap: 10px;
            flex-wrap: wrap;
        }
        .go-hero-cta {
            background: #DC2626;
            color: #FFFFFF;
            border: none;
            border-radius: 8px;
            padding: 10px 16px;
            font-size: 13px;
            cursor: pointer;
        }
        .go-hero-cta:hover {
            background: #B91C1C;
        }
        .go-hero-arrow {
            background: rgba(255, 255, 255, 0.12);
            color: #FFFFFF;
            border: 1px solid rgba(255, 255, 255, 0.22);
            border-radius: 8px;
            width: 34px;
            height: 34px;
            cursor: pointer;
        }
        .go-hero-visual {
            display: flex;
            justify-content: center;
            align-items: center;
        }
        .go-hero-visual img {
            max-height: 170px;
            max-width: 100%;
            object-fit: contain;
            border-radius: 10px;
            background: rgba(255, 255, 255, 0.06);
            padding: 8px;
        }
        .go-trust-strip {
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            border-radius: 12px;
            padding: 10px 14px;
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 10px;
            font-size: 12px;
            color: #334155;
        }
        .go-trust-item {
            display: flex;
            align-items: center;
            gap: 8px;
            justify-content: center;
            text-align: center;
        }
        .go-find-car-bar {
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            border-radius: 12px;
            padding: 14px 16px;
            display: grid;
            grid-template-columns: auto repeat(3, minmax(0, 1fr)) auto;
            gap: 10px;
            align-items: center;
        }
        .go-find-car-label {
            font-size: 14px;
            color: #0F172A;
            white-space: nowrap;
        }
        .go-find-car-bar select {
            height: 38px;
            border: 1px solid #CBD5E1;
            border-radius: 8px;
            padding: 0 10px;
            font-size: 13px;
            background: #F8FAFC;
            color: #0F172A;
            width: 100%;
        }
        .go-find-car-btn {
            height: 38px;
            padding: 0 18px;
            background: #1D4ED8;
            color: #FFFFFF;
            border: none;
            border-radius: 8px;
            font-size: 13px;
            cursor: pointer;
            white-space: nowrap;
        }
        .go-find-car-btn:hover {
            background: #1E40AF;
        }
        #katalog-alani .catalog-layout,
        #katalog-alani > div:has(#catalogGrid) {
            display: block !important;
            grid-template-columns: 1fr !important;
        }
        #katalog-alani aside,
        #katalog-alani .filter-sidebar,
        #katalog-alani .filters-sidebar,
        #categoryFilterList,
        #yearFilterList {
            display: none !important;
        }
        #catalogGrid {
            width: 100% !important;
            grid-column: 1 / -1 !important;
        }
        .catalog-card {
            border-radius: 12px !important;
            border: 1px solid #E2E8F0 !important;
            background: #FFFFFF !important;
            transition: transform 0.15s ease, box-shadow 0.15s ease;
        }
        .catalog-card:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 20px rgba(15, 23, 42, 0.06);
        }
        .go-pd-gallery-wrap {
            display: grid;
            grid-template-columns: 68px minmax(0, 1fr);
            gap: 12px;
            align-items: start;
        }
        .go-pd-thumbs-col {
            display: flex;
            flex-direction: column;
            gap: 8px;
            max-height: 310px;
            overflow-y: auto;
        }
        .go-pd-thumb-btn {
            width: 64px;
            height: 54px;
            border: 2px solid #E2E8F0;
            border-radius: 8px;
            padding: 3px;
            background: #FFFFFF;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
        }
        .go-pd-thumb-btn.active {
            border-color: #1D4ED8;
            background: #EFF6FF;
        }
        .go-pd-thumb-btn img {
            width: 100%;
            height: 100%;
            object-fit: contain;
            display: block;
        }
        @media (max-width: 1120px) {
            .go-corp-container,
            .go-corp-container.has-acc-drawer {
                grid-template-columns: 230px minmax(0, 1fr);
            }
            .go-acc-sub-box {
                position: static;
                grid-column: 1 / -1;
            }
        }
        @media (max-width: 960px) {
            .go-corp-header-inner {
                flex-wrap: wrap;
                overflow-x: visible;
            }
            .go-corp-search-wrap {
                width: 100%;
                min-width: 0;
            }
            .go-corp-container,
            .go-corp-container.has-acc-drawer {
                grid-template-columns: 1fr;
            }
            .go-corp-sidebar,
            .go-acc-sub-box {
                position: static;
            }
            .go-find-car-bar {
                grid-template-columns: 1fr;
            }
            .go-hero-banner {
                grid-template-columns: 1fr;
                padding: 20px;
            }
            .go-trust-strip {
                grid-template-columns: repeat(2, minmax(0, 1fr));
            }
        }
        @media (max-width: 560px) {
            .go-pd-gallery-wrap {
                grid-template-columns: 1fr;
            }
            .go-pd-thumbs-col {
                flex-direction: row;
                max-height: none;
                overflow-x: auto;
            }
        }
    `;
    document.head.appendChild(style);
}

function buildCorporatePortalLayout() {
    removeDuplicateLegacyHeaders();

    if (!document.getElementById("goCorporateHeader")) {
        const header = document.createElement("header");
        header.className = "go-corp-header";
        header.id = "goCorporateHeader";
        header.innerHTML = `
            <div class="go-corp-header-inner">
                <a class="go-corp-brand" onclick="resetCatalogView()">
                    <span class="go-corp-brand-name">GÜVEN OTO</span>
                    <span class="go-corp-brand-sub">YIKAMA • MULTİMEDYA • BODY KİT</span>
                </a>
                <nav class="go-corp-nav" id="goHeaderNav">
                    ${HEADER_NAV_ITEMS.map((item) => item.action === "reset"
                        ? `<button type="button" data-nav="reset" class="active" onclick="resetCatalogView()">${item.label}</button>`
                        : `<button type="button" data-nav="${item.filterValue}" onclick="quickCategoryFilter('${item.filterValue}')">${item.label}</button>`
                    ).join("")}
                </nav>
                <div class="go-corp-right-tools">
                    <div class="go-corp-search-wrap">
                        <input type="text" id="goTopSearchInput" placeholder="Marka veya model yazın...">
                        <button type="button" onclick="runTopSearch()">Ara</button>
                    </div>
                    <button type="button" class="go-corp-panel-btn" onclick="document.getElementById('openModalBtn')?.click()">⚙ Panel</button>
                </div>
            </div>
        `;
        document.body.prepend(header);
    }

    if (document.getElementById("goCorporateShell")) return;

    const oldBrands = document.getElementById("brandsTrack")?.closest("section")
        || document.getElementById("brandsTrack")?.parentElement?.parentElement;
    if (oldBrands) oldBrands.remove();

    const catalogSection = document.getElementById("katalog-alani");
    const parentTarget = catalogSection?.parentNode || document.body;

    const shell = document.createElement("div");
    shell.className = "go-corp-container";
    shell.id = "goCorporateShell";
    shell.innerHTML = `
        <aside class="go-corp-sidebar">
            <h2 class="go-corp-sidebar-title">Kategoriler</h2>
            <div id="goSideCategoryList">
                ${SIDE_CATEGORIES.map((c) => `
                    <button type="button" class="go-side-cat-item" data-cat="${c.filterValue}" onclick="selectSideCategory('${c.filterValue}')">
                        <span>${c.icon} ${c.name}</span>
                        <span>›</span>
                    </button>
                `).join("")}
                <button type="button" class="go-side-cat-item" style="color:#64748B;margin-top:6px;border-top:1px solid #F1F5F9;border-radius:0;padding-top:10px;" onclick="resetCatalogView()">
                    <span>↺ Tüm Ürünleri Göster</span>
                    <span></span>
                </button>
            </div>
        </aside>

        <aside class="go-acc-sub-box" id="goAccessorySubBox" aria-label="Aksesuar Alt Kategorileri">
            <div class="go-acc-sub-header">
                <h3 class="go-acc-sub-title">Aksesuar Kategorisi</h3>
                <button type="button" class="go-acc-sub-close" onclick="clearAccessorySubFilter()">Temizle</button>
            </div>
            <div class="go-acc-sub-list" id="goAccessorySubList">
                ${ACCESSORY_SUBCATEGORIES.map((sub) => `
                    <button type="button" class="go-acc-sub-item" data-subcat="${sub}" onclick="selectAccessorySubCategory('${sub}')">
                        <span>${sub}</span>
                        <span>›</span>
                    </button>
                `).join("")}
            </div>
        </aside>

        <main class="go-corp-main" id="goCorporateMain">
            <section class="go-hero-banner" id="goHeroBanner">
                <div>
                    <span class="go-hero-badge" id="goHeroBadge">${HERO_SLIDES[0].badge}</span>
                    <h1 class="go-hero-title" id="goHeroTitle">${HERO_SLIDES[0].title}</h1>
                    <p class="go-hero-sub" id="goHeroSub">${HERO_SLIDES[0].sub}</p>
                    <div class="go-hero-actions">
                        <button type="button" class="go-hero-cta" id="goHeroCta" onclick="quickCategoryFilter(HERO_SLIDES[activeHeroIndex].filterCategory)">${HERO_SLIDES[0].cta} ›</button>
                        <button type="button" class="go-hero-arrow" onclick="stepHeroSlide(-1)">❮</button>
                        <button type="button" class="go-hero-arrow" onclick="stepHeroSlide(1)">❯</button>
                    </div>
                </div>
                <div class="go-hero-visual">
                    <img id="goHeroImg" src="${assetUrl(HERO_SLIDES[0].img)}" alt="${HERO_SLIDES[0].title}">
                </div>
            </section>

            <section class="go-trust-strip">
                <div class="go-trust-item">📦 Hızlı Kargo & Stok</div>
                <div class="go-trust-item">🚗 Araca Özel Kalıp</div>
                <div class="go-trust-item">🛠️ Uzman Montaj Desteği</div>
                <div class="go-trust-item">🔒 Güvenli Katalog</div>
            </section>

            <section class="go-find-car-bar" id="goFindCarBar">
                <span class="go-find-car-label">Aracımı Bul</span>
                <select id="goCarBrand" onchange="onGoBrandChange()"><option value="">Marka Seçiniz</option></select>
                <select id="goCarModel" onchange="onGoModelChange()" disabled><option value="">Model Seçiniz</option></select>
                <select id="goCarYear" disabled><option value="">Yıl / Kasa Seçiniz</option></select>
                <button type="button" class="go-find-car-btn" onclick="applyGoCarFilter()">Filtrele</button>
            </section>
        </main>
    `;

    if (catalogSection && catalogSection.parentNode) {
        catalogSection.parentNode.insertBefore(shell, catalogSection);
        const mainBox = shell.querySelector("#goCorporateMain");
        if (mainBox) mainBox.appendChild(catalogSection);
    } else {
        parentTarget.appendChild(shell);
    }

    const heroImg = document.getElementById("goHeroImg");
    if (heroImg) applySmartImg(heroImg, HERO_SLIDES[0].img);

    const topSearch = document.getElementById("goTopSearchInput");
    if (topSearch) {
        topSearch.addEventListener("input", () => {
            const sInput = document.getElementById("searchInput");
            if (sInput) sInput.value = topSearch.value;
            renderCatalog();
        });
        topSearch.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                runTopSearch();
            }
        });
    }
}

function syncAccessorySubBoxVisibility(categoryName) {
    const shell = document.getElementById("goCorporateShell");
    const subBox = document.getElementById("goAccessorySubBox");
    const isAccessory = categoryName === "Araç Aksesuarları";
    if (subBox) {
        subBox.classList.toggle("open", isAccessory);
    }
    if (shell) {
        shell.classList.toggle("has-acc-drawer", isAccessory);
    }
    if (!isAccessory) {
        activeSubCategoryFilter = "";
    }
    document.querySelectorAll(".go-acc-sub-item").forEach((btn) => {
        btn.classList.toggle("active", isAccessory && btn.getAttribute("data-subcat") === activeSubCategoryFilter);
    });
}

function selectAccessorySubCategory(subCatName) {
    if (activeDetailProductId) closeProductDetail();
    activeCategoryFilter = "Araç Aksesuarları";
    activeSubCategoryFilter = activeSubCategoryFilter === subCatName ? "" : subCatName;
    syncActiveCategoryIndicators("Araç Aksesuarları");
    syncAccessorySubBoxVisibility("Araç Aksesuarları");
    renderCatalog();
    document.getElementById("katalog-alani")?.scrollIntoView({ behavior: "smooth" });
}

window.selectAccessorySubCategory = selectAccessorySubCategory;

function clearAccessorySubFilter() {
    activeSubCategoryFilter = "";
    syncAccessorySubBoxVisibility("Araç Aksesuarları");
    renderCatalog();
}

window.clearAccessorySubFilter = clearAccessorySubFilter;

function syncActiveCategoryIndicators(categoryName) {
    document.querySelectorAll(".go-side-cat-item").forEach((el) => {
        el.classList.toggle("active", Boolean(categoryName) && el.getAttribute("data-cat") === categoryName);
    });
    document.querySelectorAll("#goHeaderNav button").forEach((btn) => {
        const navVal = btn.getAttribute("data-nav");
        if (!categoryName) {
            btn.classList.toggle("active", navVal === "reset");
        } else {
            btn.classList.toggle("active", navVal === categoryName);
        }
    });
    syncAccessorySubBoxVisibility(categoryName);
}

function stepHeroSlide(delta) {
    activeHeroIndex = (activeHeroIndex + delta + HERO_SLIDES.length) % HERO_SLIDES.length;
    const s = HERO_SLIDES[activeHeroIndex];
    const badge = document.getElementById("goHeroBadge");
    const title = document.getElementById("goHeroTitle");
    const sub = document.getElementById("goHeroSub");
    const cta = document.getElementById("goHeroCta");
    const img = document.getElementById("goHeroImg");
    if (badge) badge.textContent = s.badge;
    if (title) title.textContent = s.title;
    if (sub) sub.textContent = s.sub;
    if (cta) cta.textContent = `${s.cta} ›`;
    if (img) {
        img.alt = s.title;
        applySmartImg(img, s.img);
    }
}

window.stepHeroSlide = stepHeroSlide;

function selectSideCategory(catVal) {
    quickCategoryFilter(catVal);
}

window.selectSideCategory = selectSideCategory;

function runTopSearch() {
    if (activeDetailProductId) closeProductDetail();
    const topInput = document.getElementById("goTopSearchInput");
    const sInput = document.getElementById("searchInput");
    if (topInput && sInput) sInput.value = topInput.value.trim();
    renderCatalog();
    document.getElementById("katalog-alani")?.scrollIntoView({ behavior: "smooth" });
}

window.runTopSearch = runTopSearch;

function getAvailableModelsForBrand(brand) {
    if (!brand) return [];
    const allProducts = getProductsData();
    const matching = allProducts.filter((item) => {
        if (!item.brand || item.brand === "Tüm Araçlar") return false;
        if (item.brand.toLowerCase() !== brand.toLowerCase()) return false;
        if (activeCategoryFilter && !categoryMatchesCheckbox(item.category, [activeCategoryFilter])) return false;
        return Boolean(item.model && item.model.toLowerCase() !== "tümü");
    });

    const uniqueModels = [...new Set(matching.map((p) => String(p.model).trim()).filter(Boolean))];
    const masterOrder = carData[brand] || [];
    uniqueModels.sort((a, b) => {
        const ia = masterOrder.indexOf(a);
        const ib = masterOrder.indexOf(b);
        if (ia !== -1 && ib !== -1) return ia - ib;
        if (ia !== -1) return -1;
        if (ib !== -1) return 1;
        return a.localeCompare(b, "tr");
    });
    return uniqueModels;
}

function getAvailableYearsForSelection(brand, model) {
    const allProducts = getProductsData();
    const matching = allProducts.filter((item) => {
        if (!item.yearGroup || item.yearGroup === "Tümü") return false;
        if (!item.brand || item.brand === "Tüm Araçlar") return false;
        if (item.brand.toLowerCase() !== brand.toLowerCase()) return false;
        if (activeCategoryFilter && !categoryMatchesCheckbox(item.category, [activeCategoryFilter])) return false;
        if (model) {
            if (!item.model || item.model.toLowerCase() === "tümü") return false;
            if (item.model.toLowerCase() !== model.toLowerCase()) return false;
        }
        return true;
    });

    const uniqueYears = [...new Set(matching.map((p) => String(p.yearGroup).trim()).filter(Boolean))];
    const orderedMaster = MODEL_YEAR_RANGES?.[brand]?.[model] || YEAR_RANGES;
    uniqueYears.sort((a, b) => {
        const ia = orderedMaster.indexOf(a);
        const ib = orderedMaster.indexOf(b);
        if (ia !== -1 && ib !== -1) return ia - ib;
        if (ia !== -1) return -1;
        if (ib !== -1) return 1;
        return a.localeCompare(b, "tr");
    });
    return uniqueYears;
}

function onGoBrandChange() {
    const brand = document.getElementById("goCarBrand")?.value || "";
    const modelSel = document.getElementById("goCarModel");
    const yearSel = document.getElementById("goCarYear");
    if (!modelSel) return;
    modelSel.innerHTML = '<option value="">Model Seçiniz</option>';
    if (yearSel) {
        yearSel.innerHTML = '<option value="">Yıl / Kasa Seçiniz</option>';
        yearSel.disabled = true;
    }
    if (brand) {
        const availableModels = getAvailableModelsForBrand(brand);
        if (availableModels.length > 0) {
            modelSel.disabled = false;
            availableModels.forEach((m) => {
                modelSel.innerHTML += `<option value="${m}">${m}</option>`;
            });
        } else {
            modelSel.innerHTML = '<option value="">Yüklü Model Yok</option>';
            modelSel.disabled = true;
        }
    } else {
        modelSel.disabled = true;
    }
}

window.onGoBrandChange = onGoBrandChange;

function onGoModelChange() {
    const brand = document.getElementById("goCarBrand")?.value || "";
    const model = document.getElementById("goCarModel")?.value || "";
    const yearSel = document.getElementById("goCarYear");
    if (!yearSel) return;
    yearSel.innerHTML = '<option value="">Yıl / Kasa Seçiniz</option>';
    if (model) {
        const availableYears = getAvailableYearsForSelection(brand, model);
        if (availableYears.length > 0) {
            yearSel.disabled = false;
            availableYears.forEach((r) => {
                yearSel.innerHTML += `<option value="${r}">${r}</option>`;
            });
        } else {
            yearSel.innerHTML = '<option value="">Yüklü Yıl Yok</option>';
            yearSel.disabled = true;
        }
    } else {
        yearSel.disabled = true;
    }
}

window.onGoModelChange = onGoModelChange;

function applyGoCarFilter() {
    const brand = document.getElementById("goCarBrand")?.value || "";
    const model = document.getElementById("goCarModel")?.value || "";
    const year = document.getElementById("goCarYear")?.value || "";
    if (!brand) {
        alert("Lütfen önce araç markası seçiniz.");
        return;
    }
    activeVehicle = { brand, model, year };
    const infoStr = `${brand}${model ? " " + model : ""}${year ? " (" + year + ")" : ""}`;
    const titleEl = document.getElementById("selectedVehicleTitle");
    if (titleEl) titleEl.innerText = `${infoStr} — Uyumlu Ürünler`;
    const resultText = document.getElementById("resultText");
    if (resultText) resultText.innerHTML = `<strong>${infoStr}</strong> için ürünler listelenmiştir.`;
    const resultBox = document.getElementById("filterResult");
    if (resultBox) resultBox.style.display = "flex";
    renderCatalog();
    document.getElementById("katalog-alani")?.scrollIntoView({ behavior: "smooth" });
}

window.applyGoCarFilter = applyGoCarFilter;

function bindSidebarFilters() {
    document.addEventListener("change", (e) => {
        const target = e.target;
        if (!target || target.type !== "checkbox") return;
        activeCategoryFilter = "";
        activeSubCategoryFilter = "";
        syncActiveCategoryIndicators("");
        renderCatalog();
    });

    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
        searchInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                searchCatalog();
            }
        });
    }
}

function applySidebarFilters() {
    activeCategoryFilter = "";
    activeSubCategoryFilter = "";
    renderCatalog();
}

window.applySidebarFilters = applySidebarFilters;

function quickCategoryFilter(categoryName) {
    if (activeDetailProductId) closeProductDetail();
    activeCategoryFilter = categoryName;
    if (categoryName !== "Araç Aksesuarları") {
        activeSubCategoryFilter = "";
    }
    syncActiveCategoryIndicators(categoryName);
    document.querySelectorAll('#categoryFilterList input[type="checkbox"]').forEach((cb) => {
        cb.checked = cb.value === categoryName;
    });
    const curBrand = document.getElementById("goCarBrand")?.value || "";
    if (curBrand) {
        onGoBrandChange();
        activeVehicle.model = "";
        activeVehicle.year = "";
    }
    const titleEl = document.getElementById("selectedVehicleTitle");
    if (titleEl && !activeVehicle.brand) titleEl.innerText = categoryName;
    renderCatalog();
    if (categoryName !== "Araç Aksesuarları") {
        document.getElementById("katalog-alani")?.scrollIntoView({ behavior: "smooth" });
    }
}

window.quickCategoryFilter = quickCategoryFilter;

function resetCatalogView() {
    if (activeDetailProductId) closeProductDetail();
    activeVehicle = { brand: "", model: "", year: "" };
    activeCategoryFilter = "";
    activeSubCategoryFilter = "";
    syncActiveCategoryIndicators("");
    ensureBrandsPopulated();

    ["brandSelect", "goCarBrand"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.value = "";
    });
    ["modelSelect", "goCarModel"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
            el.innerHTML = '<option value="">Model Seçiniz</option>';
            el.disabled = true;
        }
    });
    ["yearSelect", "goCarYear"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
            el.innerHTML = '<option value="">Yıl / Kasa Seçiniz</option>';
            el.disabled = true;
        }
    });
    ["searchInput", "goTopSearchInput"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.value = "";
    });
    if (document.getElementById("filterResult")) document.getElementById("filterResult").style.display = "none";
    if (document.getElementById("selectedVehicleTitle")) {
        document.getElementById("selectedVehicleTitle").innerText = "En Çok İncelenen Multimedya & Aksesuar Ürünleri";
    }
    document.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
        cb.checked = false;
    });
    renderCatalog();
}

window.resetCatalogView = resetCatalogView;

function searchCatalog() {
    if (activeDetailProductId) closeProductDetail();
    const typed = document.getElementById("searchInput")?.value.trim() || "";
    const topInput = document.getElementById("goTopSearchInput");
    if (topInput) topInput.value = typed;
    if (!typed) {
        resetCatalogView();
        return;
    }
    renderCatalog();
    document.getElementById("katalog-alani")?.scrollIntoView({ behavior: "smooth" });
}

window.searchCatalog = searchCatalog;

function ensureBrandsPopulated() {
    const allBrandNames = Object.keys(carData).sort((a, b) => a.localeCompare(b, "tr"));
    const opts = '<option value="">Marka Seçiniz</option>' + allBrandNames.map((b) => `<option value="${b}">${b}</option>`).join("");
    ["brandSelect", "goCarBrand"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
            const prev = el.value;
            el.innerHTML = opts;
            if (prev && allBrandNames.includes(prev)) el.value = prev;
        }
    });

    const prodBrandSelect = document.getElementById("prodBrand");
    if (prodBrandSelect) {
        prodBrandSelect.innerHTML = '<option value="Tüm Araçlar">Tüm Araçlar</option>' + allBrandNames.map((b) => `<option value="${b}">${b}</option>`).join("");
        prodBrandSelect.onchange = updatePanelModels;
    }
}

function updatePanelModels() {
    const brand = document.getElementById("prodBrand")?.value || "";
    const prodModelSelect = document.getElementById("prodModel");
    if (!prodModelSelect) return;
    prodModelSelect.innerHTML = '<option value="Tümü">Tüm Modeller</option>' + (carData[brand] || []).map((m) => `<option value="${m}">${m}</option>`).join("");
}

function updateModels() {
    const brand = document.getElementById("brandSelect")?.value || "";
    const modelSelect = document.getElementById("modelSelect");
    const yearSelect = document.getElementById("yearSelect");
    if (!modelSelect) return;
    modelSelect.innerHTML = '<option value="">Model Seçiniz</option>';
    if (yearSelect) {
        yearSelect.innerHTML = '<option value="">Yıl Seçiniz</option>';
        yearSelect.disabled = true;
    }
    if (brand) {
        const availableModels = getAvailableModelsForBrand(brand);
        if (availableModels.length > 0) {
            modelSelect.disabled = false;
            availableModels.forEach((m) => {
                modelSelect.innerHTML += `<option value="${m}">${m}</option>`;
            });
        } else {
            modelSelect.innerHTML = '<option value="">Yüklü Model Yok</option>';
            modelSelect.disabled = true;
        }
    } else {
        modelSelect.disabled = true;
    }
}

window.updateModels = updateModels;

function enableYears() {
    const brandVal = document.getElementById("brandSelect")?.value || "";
    const modelVal = document.getElementById("modelSelect")?.value || "";
    const yearSelect = document.getElementById("yearSelect");
    if (!yearSelect) return;
    yearSelect.innerHTML = '<option value="">Yıl / Kasa Seçiniz</option>';
    if (modelVal) {
        const availableYears = getAvailableYearsForSelection(brandVal, modelVal);
        if (availableYears.length > 0) {
            yearSelect.disabled = false;
            availableYears.forEach((r) => {
                yearSelect.innerHTML += `<option value="${r}">${r}</option>`;
            });
        } else {
            yearSelect.innerHTML = '<option value="">Yüklü Yıl Yok</option>';
            yearSelect.disabled = true;
        }
    } else {
        yearSelect.disabled = true;
    }
}

window.enableYears = enableYears;

function filterVehicle() {
    const brand = document.getElementById("brandSelect")?.value || "";
    const model = document.getElementById("modelSelect")?.value || "";
    const year = document.getElementById("yearSelect")?.value || "";
    if (!brand) {
        alert("Lütfen önce araç markası seçiniz.");
        return;
    }
    activeVehicle = { brand, model, year };
    const infoStr = `${brand}${model ? " " + model : ""}${year ? " (" + year + ")" : ""}`;
    const titleEl = document.getElementById("selectedVehicleTitle");
    if (titleEl) titleEl.innerText = `${infoStr} — Uyumlu Ürünler`;
    const resultText = document.getElementById("resultText");
    if (resultText) resultText.innerHTML = `<strong>${infoStr}</strong> için ürünler listelenmiştir.`;
    const resultBox = document.getElementById("filterResult");
    if (resultBox) resultBox.style.display = "flex";
    renderCatalog();
    document.getElementById("katalog-alani")?.scrollIntoView({ behavior: "smooth" });
}

window.filterVehicle = filterVehicle;

function getProductsData() {
    const storageKey = "guven_oto_products_v36";
    let list = [];
    try {
        list = JSON.parse(localStorage.getItem(storageKey)) || [...defaultProducts];
    } catch (e) {
        list = [...defaultProducts];
    }
    return list.filter((item) => !removedCategories.includes(item.category));
}

function saveProductsData(list) {
    localStorage.setItem("guven_oto_products_v36", JSON.stringify(list.filter((item) => !removedCategories.includes(item.category))));
}

function normalizeYearGroup(yearVal) {
    if (!yearVal || yearVal === "Tümü" || YEAR_RANGES.includes(yearVal)) return yearVal || "";

    for (const brandKey of Object.keys(MODEL_YEAR_RANGES)) {
        const modelsObj = MODEL_YEAR_RANGES[brandKey];
        for (const modelKey of Object.keys(modelsObj)) {
            if (modelsObj[modelKey].includes(yearVal)) {
                return yearVal;
            }
        }
    }

    const m = String(yearVal).match(/(19\d{2}|20\d{2})/);
    const y = m ? parseInt(m[1], 10) : parseInt(yearVal, 10);
    if (!y) return yearVal;
    if (y >= 2024) return "2024 -";
    if (y >= 2022) return "2022 -";
    if (y >= 2016) return "2016-2023";
    if (y >= 2010) return "2010-2022";
    if (y >= 2007) return "2007-2015";
    return "2001-2006";
}

function yearMatchesSelected(selectedYear, itemYear) {
    if (!selectedYear || !itemYear || itemYear === "Tümü") return true;
    const selNorm = String(selectedYear).trim();
    const itemNorm = String(itemYear).trim();
    if (selNorm === itemNorm) return true;

    const hasCustomRange = Object.values(MODEL_YEAR_RANGES).some((mObj) =>
        Object.values(mObj).some((arr) => arr.includes(selNorm) || arr.includes(itemNorm))
    );
    if (hasCustomRange) {
        return selNorm === itemNorm;
    }

    return normalizeYearGroup(selNorm) === normalizeYearGroup(itemNorm);
}

function categoryMatchesCheckbox(itemCategory, checkedCategories) {
    if (!checkedCategories || checkedCategories.length === 0) return true;
    const cat = String(itemCategory || "").trim().toLowerCase();
    return checkedCategories.some((chk) => {
        const c = String(chk || "").trim().toLowerCase();
        return cat === c;
    });
}

function renderCatalog() {
    const grid = document.getElementById("catalogGrid");
    if (!grid) return;
    const allProducts = getProductsData();

    const searchQuery = document.getElementById("searchInput")?.value.trim().toLowerCase() || "";

    const filtered = allProducts.filter((item) => {
        const isUniversal = item.brand === "Tüm Araçlar";
        if (activeVehicle.brand) {
            if (isUniversal) return false;
            if (item.brand.toLowerCase() !== activeVehicle.brand.toLowerCase()) return false;
        }
        if (activeVehicle.model) {
            if (isUniversal || !item.model || item.model.toLowerCase() === "tümü") return false;
            if (item.model.toLowerCase() !== activeVehicle.model.toLowerCase()) return false;
        }
        if (activeVehicle.year) {
            if (isUniversal || !yearMatchesSelected(activeVehicle.year, item.yearGroup)) return false;
        }
        if (activeCategoryFilter) {
            if (isUniversal) return false;
            if (!categoryMatchesCheckbox(item.category, [activeCategoryFilter])) return false;
        }
        if (activeCategoryFilter === "Araç Aksesuarları" && activeSubCategoryFilter) {
            const hay = `${item.subCategory || ""} ${item.title || ""}`.toLowerCase();
            if (!hay.includes(activeSubCategoryFilter.toLowerCase())) return false;
        }
        if (searchQuery && !`${item.code || ""} ${item.title} ${item.brand} ${item.model} ${item.category} ${item.subCategory || ""}`.toLowerCase().includes(searchQuery)) return false;
        return true;
    });

    const badge = document.getElementById("productCountBadge");
    if (badge) badge.innerText = `(${filtered.length})`;

    const titleEl = document.getElementById("selectedVehicleTitle");
    if (titleEl && !activeVehicle.brand) {
        if (activeCategoryFilter === "Araç Aksesuarları" && activeSubCategoryFilter) {
            titleEl.innerText = `Araç Aksesuarları • ${activeSubCategoryFilter}`;
        } else {
            titleEl.innerText = activeCategoryFilter
                ? activeCategoryFilter
                : "En Çok İncelenen Multimedya & Aksesuar Ürünleri";
        }
    }

    grid.innerHTML = filtered.length === 0
        ? `<div style="grid-column:1/-1;background:#FFFFFF;padding:28px;border-radius:12px;border:1px solid #E2E8F0;text-align:center;"><p style="color:#475569;margin-bottom:12px;">Seçili kriterlere uygun ürün bulunamadı.</p><button class="clear-all-btn" onclick="resetCatalogView()">Tüm Ürünleri Göster</button></div>`
        : filtered.map((item) => {
            const resolvedImg = resolveRepoPath(item.img);
            return `
            <div class="catalog-card" onclick="openProductDetail('${item.id}')" style="cursor:pointer;">
                ${resolvedImg ? `<div class="catalog-img-box"><img data-raw-img="${encodeURIComponent(resolvedImg)}" src="${assetUrl(resolvedImg)}" alt="${item.title}"></div>` : ""}
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:6px;">
                    <span style="font-size:10px;font-weight:800;color:#1D4ED8;background:#EFF6FF;padding:2px 8px;border-radius:6px;">${item.code || item.brand}</span>
                    <span style="font-size:10px;font-weight:700;color:#475569;background:#F1F5F9;padding:2px 8px;border-radius:6px;">${item.subCategory || item.category}</span>
                </div>
                <p class="catalog-card-title">${item.title}</p>
                ${item.price ? `<span class="catalog-card-price">${item.price}</span>` : `<span style="font-size:12px;font-weight:600;color:#64748B;margin-top:auto;">Fiyat İçin Sorunuz</span>`}
            </div>
        `;
        }).join("");

    grid.querySelectorAll("img[data-raw-img]").forEach((img) => {
        const raw = decodeURIComponent(img.getAttribute("data-raw-img") || "");
        applySmartImg(img, raw);
    });
}

function openProductDetail(productId) {
    const allProducts = getProductsData();
    const product = allProducts.find((p) => String(p.id) === String(productId));
    if (!product) return;

    activeDetailProductId = product.id;

    const detailEl = document.getElementById("urunDetayAlani");
    const catalogEl = document.getElementById("katalog-alani");
    if (catalogEl) catalogEl.style.display = "none";
    if (!detailEl) return;

    const rawGallery = Array.isArray(product.gallery) && product.gallery.length
        ? product.gallery
        : (product.img ? [product.img] : []);
    const gallery = rawGallery.map(resolveRepoPath).filter(Boolean);

    if (activeGalleryIndex >= gallery.length) activeGalleryIndex = 0;

    const isMultimedia = /multimedya|android|tesla/i.test(product.category || "") || /carplay|android|multimedya|audi|bmw|chevrolet|citroen|dacia|fiat/i.test(product.title || "");

    const specs = isMultimedia
        ? [
            { label: "Bağlantı", value: "Kablosuz CarPlay & Android Auto" },
            { label: "Ekran & Panel", value: "HD Dokunmatik IPS Ekran" },
            { label: "Kamera Desteği", value: "Geri Görüş Kamerası Uyumlu" },
            { label: "Entegrasyon", value: "Direksiyon Kumanda & CAN-Bus Uyumlu" },
            { label: "Montaj Tipi", value: "Araca Özel Soket / Kalıp Uyumlu" }
        ]
        : [
            { label: "Marka / Model", value: `${product.brand} • ${product.model || "Tümü"}` },
            { label: "Yıl / Kasa", value: product.yearGroup || "Tümü" },
            { label: "Kategori", value: product.subCategory ? `${product.category} (${product.subCategory})` : (product.category || "Genel") },
            { label: "Uygulama", value: "Araca Özel Kalıp / Profesyonel Uyum" }
        ];

    detailEl.style.display = "block";
    detailEl.innerHTML = `
        <div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:14px;padding:20px;box-shadow:0 8px 24px rgba(15,23,42,0.05);">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding-bottom:14px;margin-bottom:18px;border-bottom:1px solid #F1F5F9;">
                <button type="button" onclick="closeProductDetail()" style="background:#F1F5F9;color:#0F172A;border:1px solid #CBD5E1;border-radius:8px;padding:8px 14px;font-size:13px;cursor:pointer;">← Kataloga Dön</button>
                <span style="font-size:12px;color:#64748B;">Ana sayfa › ${product.category} › ${product.brand} › ${product.model || "Tümü"} › <strong>${product.title}</strong></span>
            </div>

            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:24px;align-items:start;">
                <div class="go-pd-gallery-wrap">
                    ${gallery.length > 0 ? `
                        <div class="go-pd-thumbs-col" id="pdThumbsCol">
                            ${gallery.map((g, idx) => `
                                <button type="button" class="go-pd-thumb-btn ${idx === activeGalleryIndex ? "active" : ""}" onclick="selectDetailGallery(${idx})" title="Görsel ${idx + 1}">
                                    <img data-raw-img="${encodeURIComponent(g)}" src="${assetUrl(g)}" alt="${product.title} - ${idx + 1}">
                                </button>
                            `).join("")}
                        </div>
                    ` : ""}

                    <div style="position:relative;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:12px;min-height:300px;display:flex;align-items:center;justify-content:center;padding:18px;overflow:hidden;">
                        ${gallery.length
                            ? `<img id="pdMainStageImg" data-raw-img="${encodeURIComponent(gallery[activeGalleryIndex])}" src="${assetUrl(gallery[activeGalleryIndex])}" alt="${product.title}" style="max-height:275px;max-width:100%;object-fit:contain;">`
                            : `<div style="text-align:center;color:#64748B;padding:24px;">
                                <div style="font-size:38px;margin-bottom:8px;">📺</div>
                                <div style="font-size:13px;">Taslak Görsel Alanı</div>
                                <div style="font-size:11px;color:#94A3B8;margin-top:4px;">${product.brand} — ${product.category}</div>
                               </div>`
                        }
                        ${gallery.length > 1 ? `
                            <button type="button" onclick="stepDetailGallery(-1)" style="position:absolute;left:10px;top:50%;transform:translateY(-50%);background:rgba(15,23,42,0.72);color:#fff;border:none;border-radius:8px;width:32px;height:32px;cursor:pointer;">❮</button>
                            <button type="button" onclick="stepDetailGallery(1)" style="position:absolute;right:10px;top:50%;transform:translateY(-50%);background:rgba(15,23,42,0.72);color:#fff;border:none;border-radius:8px;width:32px;height:32px;cursor:pointer;">❯</button>
                        ` : ""}
                    </div>
                </div>

                <div style="display:flex;flex-direction:column;gap:14px;">
                    <div style="display:flex;gap:8px;flex-wrap:wrap;">
                        <span style="font-size:11px;color:#1D4ED8;background:#EFF6FF;padding:4px 10px;border-radius:999px;">${product.brand}</span>
                        <span style="font-size:11px;color:#334155;background:#F1F5F9;padding:4px 10px;border-radius:999px;">${product.category}</span>
                        <span style="font-size:11px;color:#475569;background:#F8FAFC;border:1px solid #E2E8F0;padding:4px 10px;border-radius:999px;">Yıl / Kasa: ${product.yearGroup || "Tümü"}</span>
                    </div>

                    <h2 id="pdDraftTitle" style="margin:0;font-size:22px;line-height:1.25;color:#0F172A;">${product.title}</h2>

                    <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
                        <div>
                            <div style="font-size:11px;color:#64748B;">Fiyat & Stok Bilgisi</div>
                            <div style="font-size:18px;color:#1D4ED8;margin-top:2px;">${product.price || "Fiyat İçin İletişime Geçiniz"}</div>
                        </div>
                        <button type="button" onclick="alert('Ürün Kodu: ${product.code || product.id}\\nAraç: ${product.brand} ${product.model || ""} (${product.yearGroup || "Tümü"})')" style="background:#1D4ED8;color:#FFFFFF;border:none;border-radius:8px;padding:10px 16px;font-size:13px;cursor:pointer;">Uyumluluk / Fiyat Sor</button>
                    </div>

                    <p id="pdDraftDesc" style="margin:0;font-size:13px;line-height:1.55;color:#475569;">
                        <strong>${product.brand} ${product.model || ""}</strong> (${product.yearGroup || "Tüm Yıllar"}) için <strong>${product.category}</strong> kategorisinde listelenen ürün detayıdır. Donanım ve paket özellikleri en sonda birlikte eklenecektir.
                    </p>

                    <div style="border-top:1px solid #F1F5F9;padding-top:12px;">
                        <div style="font-size:13px;color:#0F172A;margin-bottom:8px;">Öne Çıkan Özellikler</div>
                        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;">
                            ${specs.map((s) => `
                                <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:8px;padding:8px 10px;">
                                    <div style="font-size:11px;color:#64748B;">${s.label}</div>
                                    <div style="font-size:12px;color:#0F172A;margin-top:2px;">${s.value}</div>
                                </div>
                            `).join("")}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    detailEl.querySelectorAll("img[data-raw-img]").forEach((img) => {
        const raw = decodeURIComponent(img.getAttribute("data-raw-img") || "");
        applySmartImg(img, raw);
    });

    detailEl.scrollIntoView({ behavior: "smooth" });
}

function selectDetailGallery(idx) {
    activeGalleryIndex = idx;
    if (activeDetailProductId) openProductDetail(activeDetailProductId);
}

window.selectDetailGallery = selectDetailGallery;

function closeProductDetail() {
    activeDetailProductId = null;
    activeGalleryIndex = 0;
    const detailEl = document.getElementById("urunDetayAlani");
    const catalogEl = document.getElementById("katalog-alani");
    if (detailEl) {
        detailEl.style.display = "none";
        detailEl.innerHTML = "";
    }
    if (catalogEl) catalogEl.style.display = "";
}

window.closeProductDetail = closeProductDetail;

function stepDetailGallery(delta) {
    const product = getProductsData().find((p) => String(p.id) === String(activeDetailProductId));
    if (!product || !Array.isArray(product.gallery) || product.gallery.length === 0) return;
    activeGalleryIndex = (activeGalleryIndex + delta + product.gallery.length) % product.gallery.length;
    openProductDetail(product.id);
}

window.stepDetailGallery = stepDetailGallery;

function handleFileInput() {
    const fileInput = document.getElementById("prodFile");
    if (!fileInput) return;
    fileInput.onchange = (e) => {
        const file = e.target.files[0];
        if (!file) {
            uploadedImageBase64 = "";
            return;
        }
        const reader = new FileReader();
        reader.onload = () => {
            uploadedImageBase64 = reader.result;
        };
        reader.readAsDataURL(file);
    };
}

function bindModals() {
    const authModal = document.getElementById("authModal");
    const uploadModal = document.getElementById("uploadModal");
    const openBtn = document.getElementById("openModalBtn");
    const closeAuth = document.querySelector(".close");
    const closeUpload = document.querySelector(".close-upload");
    const loginForm = document.getElementById("loginForm");
    const addBtn = document.getElementById("addProductBtn");

    if (openBtn && authModal) openBtn.onclick = () => (authModal.style.display = "flex");
    if (closeAuth && authModal) closeAuth.onclick = () => (authModal.style.display = "none");
    if (closeUpload && uploadModal) closeUpload.onclick = () => (uploadModal.style.display = "none");

    if (loginForm) {
        loginForm.onsubmit = (e) => {
            e.preventDefault();
            const staff = document.getElementById("staffSelect").value;
            const pass = document.getElementById("staffPassword").value;
            if (staffPasswords[staff] === pass) {
                if (authModal) authModal.style.display = "none";
                if (uploadModal) uploadModal.style.display = "flex";
                renderManageList();
            } else {
                alert("Hatalı şifre! Varsayılan şifre: 1234");
            }
        };
    }

    if (addBtn) {
        addBtn.onclick = () => {
            const title = document.getElementById("prodTitle").value.trim();
            const brand = document.getElementById("prodBrand").value;
            const model = document.getElementById("prodModel").value || "Tümü";
            const category = document.getElementById("prodCategory").value;
            const yearGroup = document.getElementById("prodYearGroup").value;
            const urlInput = document.getElementById("prodUrl").value.trim();
            const price = document.getElementById("prodPrice").value.trim();
            if (!title) {
                alert("Lütfen ürün veya hizmet adını giriniz.");
                return;
            }

            const gallery = [];
            if (uploadedImageBase64) gallery.push(uploadedImageBase64);
            if (urlInput) {
                urlInput.split(",").map((s) => s.trim()).filter(Boolean).forEach((u) => gallery.push(resolveRepoPath(u)));
            }

            const list = getProductsData();
            list.unshift({
                id: Date.now(),
                code: `GVN-${String(Date.now()).slice(-4)}`,
                title,
                brand,
                model,
                category,
                yearGroup,
                price,
                img: gallery[0] || "",
                gallery
            });
            saveProductsData(list);
            ensureBrandsPopulated();
            renderCatalog();
            renderManageList();
            alert("Ürün başarıyla eklendi.");
        };
    }
}

function renderManageList() {
    const container = document.getElementById("manageProductsList");
    if (!container) return;
    const list = getProductsData();
    container.innerHTML = list.map((item, idx) => `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #F1F5F9;font-size:13px;">
            <span><strong>[${item.brand} • ${item.category}]</strong> ${item.title}</span>
            <button onclick="deleteProductByIndex(${idx})" style="background:#EF4444;color:#fff;border:none;padding:4px 10px;border-radius:4px;cursor:pointer;">Sil</button>
        </div>
    `).join("");
}

function deleteProductByIndex(index) {
    const list = getProductsData();
    list.splice(index, 1);
    saveProductsData(list);
    ensureBrandsPopulated();
    renderCatalog();
    renderManageList();
}

window.deleteProductByIndex = deleteProductByIndex;

function injectBasicTypographyStyles() {
    if (!document.getElementById("guvenOtoPoppinsFont")) {
        const fontLink = document.createElement("link");
        fontLink.id = "guvenOtoPoppinsFont";
        fontLink.rel = "stylesheet";
        fontLink.href = "https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700;800&display=swap";
        document.head.appendChild(fontLink);
    }

    if (document.getElementById("guvenOtoTypographyOverride")) return;
    const style = document.createElement("style");
    style.id = "guvenOtoTypographyOverride";
    style.textContent = `
        body, p, span, a, button, input, select, textarea, label, li, div {
            font-family: "Poppins", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
        }
        body {
            font-weight: 500;
        }
        button, .go-find-car-btn, .go-hero-cta, .go-corp-panel-btn {
            font-weight: 600;
        }
        h1, h2, h3, h4, h5, h6,
        .go-corp-brand-name,
        .go-corp-sidebar-title,
        .go-hero-title,
        #selectedVehicleTitle {
            font-family: "Poppins", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
            font-weight: 700;
        }
    `;
    document.head.appendChild(style);
}
