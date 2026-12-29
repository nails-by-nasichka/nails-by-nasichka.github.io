// Спільний контент для всіх варіантів сайту.
// Ціни, тексти і фото редагуються тут — дизайн-файли не чіпати.
window.SITE = {
  booksy: "https://booksy.com/pl-pl/368672_nails-by-anastasiiatsyutsyura_paznokcie_11597_katowice?do=invite",
  instagram: "https://www.instagram.com/nails_by_nasichka/",
  // WhatsApp: номер лише цифрами в міжнародному форматі, без "+" і пробілів (напр. "380681234567").
  // Поки порожньо — кнопки WhatsApp на сайті приховані.
  whatsapp: "",
  phone: "+48 692 713 854",
  phoneHref: "tel:+48692713854",
  address: "Żwirki i Wigury 26/LU2, 40-063 Katowice",
  map: "https://www.google.com/maps?q=%C5%BBwirki+i+Wigury+26,+40-063+Katowice&output=embed",
  mapLink: "https://maps.google.com/?q=%C5%BBwirki+i+Wigury+26,+40-063+Katowice",

  // Фото. Поки що з альбому Google Photos; скрипт download-photos.sh
  // скачує їх у папку img/, після чого src можна замінити на "img/<id>.jpg".
  photos: {
    portrait: "https://lh3.googleusercontent.com/pw/AP1GczMC0VTv_JhctXrsWA0OlkhfSVm3qltbshBaj9If6U1uwdW1J_qCGdZDBm0K-V_ttHkruKetNBfqiVIfHdCRX2k9jLK5FE8osUNQPsEOvVbf-zcXyOJ5",
    nail1: "https://lh3.googleusercontent.com/pw/AP1GczPoZUrwxzAZP4ida201dlxGfbTlJpZ26AxStFTv6lat4H6iiMZrGSGL6eFLr9Fp_7k3uDAfNcPUKtjf9SynbgfGZzI5-dTeerIfq1qngXfhkxgtf9Nr",
    tutor: "https://lh3.googleusercontent.com/pw/AP1GczMr0PHG7IGECu1lwLUICYTS7dRZb1CyOPuxBdviKCZ9_fGhrkhT_aVzB2r058IvFVKpyAL2SoHR69ASS6JTCwpib1NClHnaH2dGtHgJrXh4ZjdzehAN",
    works: [
      "https://lh3.googleusercontent.com/pw/AP1GczOuxvPWz9R6PSejR9bGbSELapwatnv0VeYMK7CWIIa4SKu3ocUuBz0umZ0PnAP1b73QtTR8uy5vYIVnMqzE6kizYlAVoSF9xRKwDE-22L_lcDwz3cGc",
      "https://lh3.googleusercontent.com/pw/AP1GczMJh1MTpAXvELjCmhpG6ir83XMpzX0bC4cYBN5Hi6NQl24czSgQ-EFIE6CCiPyomkWUxNzhfGzsfyWQFsgFX9Mx_DxBM8SBxPHTaS3JA302enTTmGCP",
      "https://lh3.googleusercontent.com/pw/AP1GczP0pq7IQFxWRRpa1p3ZbNF0nbGzlZ5XsEA4Cu26gttixcrnq9sEaNv27BHDUeSDx7UB8dzamlmFleUc8B8vABpqJ9bDN8V2hR_7ta0nXOwGSGfZUiKk",
      "https://lh3.googleusercontent.com/pw/AP1GczPWS6a9pdaEqc5sFw12UFJRrRJFIoM5Qbz6mJ-HMCn9UHlH2_o469sF2KMji2wrJNq0WeQu2yuAYuYTcfNYLlmFEQknoU214Q6m_ppCYSWPjdtvpwh6",
      "https://lh3.googleusercontent.com/pw/AP1GczMvxllB1sW8f44r3ZturUi8Ono9_K-wA0Po97WD_fi8NpqKt2zBCp79-BjJ1nvaZqHXNrs9vmfVh_dWug0ZOKl68Fjx81PzxYfyBPGBYrxssu73vRlQ",
      "https://lh3.googleusercontent.com/pw/AP1GczMPSV7LU7s58walnUpGZCBllCvEB8dgq_WQcfBqqWlXCfUXUYyk-lfcakaZQXTxk0wGdcF-NYXrpWxw0fvWQ1cOepUIsP6Ug6drqPx5-QZ7hTWHIFby",
      "https://lh3.googleusercontent.com/pw/AP1GczPkKm0M4yGCw0DsHyr43sBeS8OA0oTSbt3bAzk2xzgpL68FY8gXUJPZR_GQ8rAcJNCmabW5t5lm9L1vv14e_cTpWnXxDDH_wIsJ3QbOJi2SJsTUCL5s",
      "https://lh3.googleusercontent.com/pw/AP1GczOEszPPC9TQbXGqWOzRQ8VAU8qGZMz2MNf6y81ekJwlqTENy1E7sLgpdsEckxeOVNrRKLyIpJkMhPnGj7APtsT7ENYnl19owgXcetrNkq1p23yrzA4X",
      "https://lh3.googleusercontent.com/pw/AP1GczNLcIGW569vhQjPzUE8vVy1TG2FLkgdWSacDK78TB0F-hL3WCSYnU53Z46qQE-WI9_v1fyzkDvBJNDrkelBQy9yGh5bvu5cbodt3u8W4BKu1ISXdJie",
      "https://lh3.googleusercontent.com/pw/AP1GczPOLWjr6MalZZxIk2UhltwufM7BlvkhDKZrwtK55z5PY6IWUVi6ToyV3Wye2R0YampltkYzyE8bdmpBlldaxspSB7C5lmDwJ7MkXwLhaLRn-xu8lesn",
      "https://lh3.googleusercontent.com/pw/AP1GczMU3JSKmABgAq1KLQjxBmcj_hRiXTI25paTiaWHzRQS0eKZ0Dc7Y8YPjluZ4aZFAJAfEib87x0J_AHCfyyYdeNQGo99jUWNnWqQarUfursd9R8kzK1Q",
      "https://lh3.googleusercontent.com/pw/AP1GczOk0PjSndL5HHeCN1JWY90vsKvTb_eMhHX-d-dixGoo2Z_FUuAOCPBfKLx_Q8aGcwek5qE5EqtaEjq-4wp-KZ8-HLVbi7p6FW04JimQOUtmUqb312yy",
      "https://lh3.googleusercontent.com/pw/AP1GczO0YEiUbz9Hlsuy_zs8ozSCba0C92vr_mft-LA-psFtR3B9g_Wcczhl0rrAXhCzLfgOzVnsDBs1wRbQyfABOjkAkb0AJlJaFKm-V3qGBnr7dCzKALCV",
      "https://lh3.googleusercontent.com/pw/AP1GczOcInTCRm2dzfCIHDPkNIU2flmHB06L1SRo_7keu59CZrCHpMjJfu7SY4xky65bmJbRPmkWnw_xwrugC7uCtHK4nziditP1n2KWgA712PmXZA6sBli9",
      "https://lh3.googleusercontent.com/pw/AP1GczO8fDxHYB-WP9ocoEpEVcbvKgc4qQWvzvbvjdAxqqaW1xLAMJUyeVWDXiPkjTCd1W9MsE915vGPooLxVGJS3cx6q777k8Wd3muFMqoQILXEkwXve6L_",
      "https://lh3.googleusercontent.com/pw/AP1GczOnnqKjfm2ERrdCagYvUh6jeGS1jS_xAy-t4dDFL6Q4OH_nRzUM1mQgsyNV72YsAtUmlZSTCPg7BqhQ6go4g_wzxxHkZScfXGCJGz2CPxSTToczjAxX",
      "https://lh3.googleusercontent.com/pw/AP1GczMMccyw1XzWvhgsqY0ALZ4HJHrnZy2Dv5QgET8zGvYRdLvPv-Qi1bmUQssxmOE_iOspEhpeJkXiw4Bcezu1BxciXPtb-1cPJpDwo-mVKOaGN7r5Vno1",
      "https://lh3.googleusercontent.com/pw/AP1GczOGVP2CuLlAZkLmiw_336kVQ5K1QFyE8ik5QRquIP9FaHhTd5fc6jYdoyVz7CHZhLbwyKVjLthGb9TdIvfaySXqVOL-noS2iRPnEh-4_oCSeXVwhcRf"
    ]
  },

  // Ціни базові (без тимчасових знижок Booksy). [pl, ua, en, хв, zł]
  services: {
    mani: [
      ["Manicure hybrydowy", "Манікюр з гель-лаком", "Gel polish manicure", 75, 160],
      ["Uzupełnienie żelowe", "Корекція гелем", "Gel refill", 80, 180],
      ["Przedłużanie paznokci", "Нарощування нігтів", "Nail extensions", 90, 230],
      ["Manicure japoński", "Японський манікюр", "Japanese manicure", 105, 100],
      ["Manicure klasyczny", "Класичний манікюр", "Classic manicure", 45, 80],
      ["Manicure męski", "Чоловічий манікюр", "Men's manicure", 60, 110],
      ["Naprawa jednego paznokcia", "Ремонт одного нігтя", "Single nail repair", 20, 30],
      ["Zdjęcie hybrydy", "Зняття гель-лаку", "Gel polish removal", 20, 30],
      ["Ściągnięcie żelu", "Зняття гелю", "Gel removal", 30, 40]
    ],
    pedi: [
      ["Pedicure klasyczny", "Класичний педикюр", "Classic pedicure", 60, 160],
      ["Pedicure hybrydowy", "Педикюр з гель-лаком", "Gel polish pedicure", 90, 180],
      ["Manicure stóp + kolor", "Обробка нігтів стоп + колір", "Toenail care + colour", 30, 150],
      ["Zdjęcie hybrydy ze stóp", "Зняття гель-лаку зі стоп", "Gel removal, feet", 20, 30]
    ],
    podo: [
      ["Konsultacja podologiczna", "Консультація подолога", "Podology consultation", 15, 0],
      ["Pedicure podologiczny / leczniczy", "Подологічний (лікувальний) педикюр", "Medical pedicure", 90, 180],
      ["Wrastający paznokieć (1 palec)", "Врослий ніготь (1 палець)", "Ingrown nail (1 toe)", 30, 130],
      ["Klamra Unibrace (1 szt.)", "Скоба Unibrace (1 шт.)", "Unibrace brace (1 pc)", 30, 200],
      ["Klamra Unibrace (2 szt.)", "Скоба Unibrace (2 шт.)", "Unibrace brace (2 pcs)", 30, 350],
      ["Kontrola klamry", "Контроль скоби", "Brace check", 30, 130],
      ["Rekonstrukcja paznokcia", "Реконструкція нігтя", "Nail reconstruction", 40, 120],
      ["Wstawka akrylowa", "Акрилова вставка", "Acrylic insert", 30, 130],
      ["Paznokcie zmienione (pogrubione)", "Обробка потовщених нігтів", "Thickened nails care", 60, 160],
      ["Usunięcie odcisku", "Видалення мозолі (стрижневої)", "Corn removal", 30, 120],
      ["Usunięcie modzeli (1 szt.)", "Видалення натоптишу (1 шт.)", "Callus removal (1)", 30, 100],
      ["Usunięcie modzeli (kilka)", "Видалення натоптишів (кілька)", "Callus removal (several)", 45, 180],
      ["Brodawka wirusowa, 1. wizyta", "Вірусна бородавка, 1-й візит", "Viral wart, 1st visit", 30, 150]
    ]
  },

  t: {
    pl: {
      nav: ["Kurs", "Program", "Prowadząca", "Prace", "Usługi", "Kontakt"],
      book: "Umów wizytę",
      title: "Kurs manicure od zera i gabinet podologii w Katowicach — Nails by Nasichka",
      desc: "3-dniowy kurs manicure od zera z certyfikatem oraz gabinet manicure, pedicure i podologii przy ul. Żwirki i Wigury 26 w Katowicach. Zapisy w Booksy.",
      ogTitle: "Kurs manicure od zera · gabinet manicure i podologii — Katowice",
      ogDesc: "3 dni: teoria, praktyka na modelkach, egzamin i certyfikat. Manicure, pedicure i podologia: Żwirki i Wigury 26, Katowice.",
      join: "Zapisz się na kurs",
      courseTag: "Kurs stylizacji paznokci dla początkujących · stacjonarnie w Katowicach",
      courseH: "Kurs „Manicure od zera” w Katowicach",
      courseLead: "Od budowy paznokcia i sterylizacji do samodzielnej pracy na modelce egzaminacyjnej. Codziennie teoria rano i praktyka na żywych modelkach.",
      seeProgram: "Zobacz program",
      courseFacts: ["3 dni nauki", "Praktyka na modelkach codziennie", "Egzamin i certyfikat", "Zdjęcia do portfolio"],
      progH: "Program kursu",
      dayL: "Dzień",
      theoryL: "Teoria", practiceL: "Praktyka", endL: "Zakończenie",
      days: [
        { title: "Teoria, bezpieczeństwo i pierwsza modelka",
          theory: ["Budowa paznokcia i rodzaje płytek", "Choroby paznokci i skóry: z czym można pracować, a kiedy odesłać klientkę do lekarza", "Dezynfekcja i sterylizacja: mycie i dezynfekcja przed sterylizacją, sterylizator na suche gorąco i autoklaw, torebki do sterylizacji", "Organizacja stanowiska i bezpieczeństwo stylistki", "Narzędzia i materiały: frezy (kształty i ścieralność), nożyczki i cążki, bazy, lakiery hybrydowe, topy", "Schemat zdejmowania starego materiału i opiłowania kształtu"],
          practice: ["Pierwsza modelka: jedna lub dwie dłonie, w Twoim tempie", "Zdjęcie materiału, opiłowanie kształtu, manicure kombinowany (frezarka + nożyczki lub cążki)", "Wyrównanie bazą, kolor pod skórki, top"] },
        { title: "Praca nad błędami i idealne refleksy",
          theory: ["Typowe błędy przy pracy frezarką: przepiłowania i podrażnienia skóry", "Architektura paznokcia bez grubych krawędzi", "Naprawa pęknięć i odbudowa złamanych rogów żelem (akrylożelem)", "Dlaczego stylizacja się odkleja i odpryskuje, i jak temu zapobiec"],
          practice: ["Dwie modelki albo jedna modelka na obie dłonie: tempo i jakość", "Pełna procedura: zdjęcie, manicure kombinowany, wyrównanie, kolor", "Czysta linia przy skórkach i równy kształt", "Trudne paznokcie: trapezowe, onychogryfoza, płytki wilgotne"] },
        { title: "Egzamin, zdjęcia i start w zawodzie",
          theory: ["Szybkie zdobienia: french, stemple, naklejki, folia (1–2 do wyboru)", "Zdjęcia prac do portfolio: światło, kąt, ułożenie dłoni", "Wycena usług, Instagram i jak znaleźć pierwsze klientki"],
          practice: ["Samodzielna praca na modelce egzaminacyjnej z kontrolą czasu (ok. 2,5–3 godziny)", "Proste zdobienie na 1–2 paznokciach", "Sesja zdjęciowa efektu"],
          end: ["Omówienie błędów i odpowiedzi na pytania", "Wręczenie certyfikatów"] }
      ],
      forH: "Dla kogo jest kurs",
      forList: ["Dla osób bez doświadczenia, które chcą zacząć pracę w manicure", "Dla tych, którzy uczyli się sami i chcą uporządkować technikę oraz sterylizację", "Dla tych, którzy planują przyjmować pierwsze płatne klientki"],
      afterH: "Po kursie",
      afterList: ["Wiesz, jak bezpiecznie pracować i sterylizować narzędzia", "Wykonujesz manicure kombinowany i kolor pod skórki", "Masz za sobą pełną procedurę wykonaną samodzielnie, na czas", "Masz zdjęcia prac do portfolio i plan na pierwsze klientki"],
      formatH: "Cena i terminy",
      formatText: "Cenę, najbliższe terminy i liczbę miejsc podam w wiadomości. Napisz na Instagramie albo zadzwoń.",
      callL: "Zadzwoń",
      igBtn: "Napisz na Instagramie",
      aboutH: "Prowadząca: Anastasiia Tsyutsyura",
      aboutText: ["W branży paznokciowej pracuję od 2010 roku: przeszłam drogę od stylistki paznokci do dyplomowanej specjalistki podologii.", "Na kursie uczę tego, co robię codziennie w swoim gabinecie: pracować bezpiecznie, starannie i rozumieć, dlaczego każdy krok wykonuje się właśnie tak."],
      aboutListH: "",
      facts: ["W branży od 2010 roku", "Wykształcenie podologiczne zdobyte w Polsce", "Dziesiątki kursów i seminariów w 16 lat", "Własny gabinet w Katowicach"],
      aboutEnd: "",
      specText: ["Moja droga w branży zaczęła się w 2010 roku. Przez ten czas przeszłam drogę od stylistki zakochanej w swojej pracy do dyplomowanej specjalistki podologii. Nie chodzi mi tylko o maskowanie defektów estetycznych: chcę dogłębnie zrozumieć przyczynę każdego problemu i rozwiązać go bezpiecznie i bezboleśnie."],
      specListH: "Moja wiedza to fundament Twojego komfortu:",
      specList: ["Wykształcenie podologiczne zdobyte w Polsce", "Dziesiątki kursów doszkalających, seminariów i warsztatów praktycznych w ciągu ostatnich 16 lat", "Stała aktualizacja procedur zgodnie ze współczesnymi europejskimi standardami sterylizacji i bezpieczeństwa"],
      specEnd: "Pracuję na efekt: od trudnych przypadków (wrastające paznokcie, pęknięcia, odciski, deformacje) po idealny, zdrowy i estetyczny pedicure. Ze mną możesz mieć pewność, że Twoje stopy są w dobrych rękach.",
      worksH: "Moje prace",
      worksText: "Więcej codziennie na Instagramie",
      servicesH: "Gabinet manicure, pedicure i podologii w Katowicach",
      servicesIntro: "Przyjmuję w gabinecie przy ul. Żwirki i Wigury 26/LU2 w centrum Katowic. Manicure hybrydowy, japoński i klasyczny, przedłużanie i uzupełnianie paznokci żelem, pedicure hybrydowy oraz pedicure podologiczny. Pomagam przy wrastających paznokciach (także klamry Unibrace), odciskach, modzelach i pogrubionych paznokciach. Mówię po polsku i po ukraińsku.",
      workAlt: "Stylizacja paznokci — praca Nails by Nasichka, Katowice",
      servicesNote: "Ceny w złotych. Aktualne terminy i promocje znajdziesz w Booksy.",
      cats: ["Manicure", "Pedicure", "Podologia"],
      free: "bezpłatnie", min: "min",
      contactH: "Kontakt",
      addrL: "Adres", phoneL: "Telefon", igL: "Instagram",
      route: "Wyznacz trasę",
      foot: "Nails by Anastasiia Tsyutsyura"
    },
    ua: {
      nav: ["Курс", "Програма", "Викладач", "Роботи", "Послуги", "Контакти"],
      book: "Записатися на процедуру",
      title: "Курс манікюру з нуля та кабінет подології в Катовіце — Nails by Nasichka",
      desc: "3-денний курс манікюру з нуля із сертифікатом, а також манікюр, педикюр і подологія українською в Катовіце, вул. Żwirki i Wigury 26. Запис через Booksy.",
      ogTitle: "Курс манікюру з нуля · манікюр і подологія українською — Катовіце",
      ogDesc: "3 дні: теорія, практика на моделях, екзамен і сертифікат. Манікюр, педикюр і подологія: Żwirki i Wigury 26, Катовіце.",
      join: "Записатися на курс",
      courseTag: "Навчання манікюру для початківців · очно в Катовіце",
      courseH: "Курс «Манікюр з нуля» в Катовіце",
      courseLead: "Від будови нігтя й стерилізації до самостійної роботи на екзаменаційній моделі. Щодня зранку теорія, потім практика на живих моделях.",
      seeProgram: "Дивитися програму",
      courseFacts: ["3 дні навчання", "Практика на моделях щодня", "Екзамен і сертифікат", "Фото для портфоліо"],
      progH: "Програма курсу",
      dayL: "День",
      theoryL: "Теорія", practiceL: "Практика", endL: "Завершення",
      days: [
        { title: "Теорія, безпека й перша модель",
          theory: ["Анатомія нігтя й типи нігтьових пластин", "Захворювання нігтів і шкіри: з чим можна працювати, а коли направити клієнтку до лікаря", "Дезінфекція й стерилізація: передстерилізаційне очищення (ПСО), сухожар і автоклав, крафт-пакети", "Організація робочого місця й безпека майстра", "Інструменти й матеріали: фрези (форми й абразивність), ножиці й кусачки, бази, гель-лаки, топи", "Схема зняття старого матеріалу й опилу форми"],
          practice: ["Перша модель: одна або дві руки, у вашому темпі", "Зняття, опил форми, комбінований манікюр (фреза + ножиці або кусачки)", "Вирівнювання базою, колір під кутикулу, топ"] },
        { title: "Робота над помилками й ідеальні відблиски",
          theory: ["Типові помилки з фрезою: пропили й перетирання шкіри", "Архітектура нігтя без товстих торців", "Ремонт тріщин і донарощування зламаних куточків гелем (полігелем)", "Чому покриття відшаровується й сколюється і як цього уникнути"],
          practice: ["Дві моделі або одна модель на обидві руки: на швидкість і якість", "Повний цикл: зняття, комбінований манікюр, вирівнювання, колір", "Чистий зріз біля кутикули й рівна форма", "Складні нігті: трапецієподібні, оніхогрифозні, вологі"] },
        { title: "Екзамен, фото й старт у професії",
          theory: ["Експрес-дизайни: френч, стемпінг, слайдери, фольга (1–2 на вибір)", "Фото робіт для портфоліо: світло, ракурс, постановка рук", "Ціноутворення, Instagram і як знайти перших клієнток"],
          practice: ["Самостійна робота на екзаменаційній моделі з контролем часу (орієнтир 2,5–3 години)", "Легкий дизайн на 1–2 нігтях", "Фотосесія результату"],
          end: ["Розбір помилок і відповіді на запитання", "Вручення сертифікатів"] }
      ],
      forH: "Для кого курс",
      forList: ["Для тих, хто починає з нуля й хоче працювати в манікюрі", "Для тих, хто вчився сам і хоче поставити техніку й стерилізацію правильно", "Для тих, хто планує брати перших платних клієнток"],
      afterH: "Після курсу",
      afterList: ["Знаєте, як безпечно працювати й стерилізувати інструмент", "Робите комбінований манікюр і покриття під кутикулу", "Виконали повну процедуру самостійно й на час", "Маєте фото робіт для портфоліо й план пошуку перших клієнток"],
      formatH: "Ціна й дати",
      formatText: "Ціну, найближчі дати й кількість місць напишу в повідомленні. Пишіть в Instagram або телефонуйте.",
      callL: "Зателефонувати",
      igBtn: "Написати в Instagram",
      aboutH: "Викладач: Анастасія Цюцюра",
      aboutText: ["Я в nail-індустрії з 2010 року: пройшла шлях від майстра манікюру до дипломованого спеціаліста з подології.", "На курсі вчу того, що щодня роблю у своєму кабінеті: працювати безпечно, акуратно й розуміти, чому кожен крок робиться саме так."],
      aboutListH: "",
      facts: ["У nail-індустрії з 2010 року", "Подологічна освіта, здобута в Польщі", "Десятки курсів і семінарів за 16 років", "Власний кабінет у Катовіце"],
      aboutEnd: "",
      specText: ["Мій шлях в індустрії розпочався ще у 2010 році, і за цей час я пройшла трансформацію від майстра, закоханого у свою справу, до дипломованого спеціаліста з подології. Для мене важливо не просто маскувати естетичні недоліки, а глибоко розуміти причину кожної проблеми та вирішувати її безпечно й безболісно."],
      specListH: "Моя база знань — це фундамент вашого комфорту:",
      specList: ["Профільна подологічна освіта, здобута у Польщі", "Десятки курсів підвищення кваліфікації, семінарів та практичних воркшопів за останні 16 років", "Постійне оновлення протоколів роботи відповідно до сучасних європейських стандартів стерилізації та безпеки"],
      specEnd: "Я працюю на результат: від складних випадків (врослі нігті, тріщини, мозолі, деформації) до ідеального, здорового та естетичного педикюру. Зі мною ви можете бути впевнені, що ваші стопи в надійних руках.",
      worksH: "Мої роботи",
      worksText: "Більше — щодня в Instagram",
      servicesH: "Кабінет манікюру, педикюру й подології в Катовіце",
      servicesIntro: "Приймаю в кабінеті на вул. Żwirki i Wigury 26/LU2 у центрі Катовіце. Манікюр з гель-лаком, японський і класичний, нарощування й корекція гелем, педикюр з покриттям і подологічний педикюр. Допомагаю з врослими нігтями (зокрема скоби Unibrace), мозолями, натоптишами й потовщеними нігтями. Розмовляю українською та польською.",
      workAlt: "Манікюр — робота Nails by Nasichka, Катовіце",
      servicesNote: "Ціни в злотих. Вільні дати й акції — у Booksy.",
      cats: ["Манікюр", "Педикюр", "Подологія"],
      free: "безкоштовно", min: "хв",
      contactH: "Контакти",
      addrL: "Адреса", phoneL: "Телефон", igL: "Instagram",
      route: "Прокласти маршрут",
      foot: "Nails by Anastasiia Tsyutsyura"
    },
    en: {
      nav: ["Course", "Programme", "Tutor", "Work", "Services", "Contact"],
      book: "Book a visit",
      title: "Manicure course for beginners & podology studio in Katowice — Nails by Nasichka",
      desc: "A 3-day manicure course from scratch with a certificate, plus manicure, pedicure and podology at Żwirki i Wigury 26, Katowice. Book online via Booksy.",
      ogTitle: "Manicure course for beginners · nail & podology studio — Katowice",
      ogDesc: "3 days: theory, practice on models, exam and certificate. Manicure, pedicure and podology at Żwirki i Wigury 26, Katowice.",
      join: "Sign up for the course",
      courseTag: "Nail course for beginners · in person in Katowice",
      courseH: "“Manicure from Scratch” course in Katowice",
      courseLead: "From nail anatomy and sterilisation to working on your own exam model. Theory each morning, then practice on live models every day.",
      seeProgram: "See the programme",
      courseFacts: ["3 days of training", "Practice on models every day", "Exam and certificate", "Portfolio photos"],
      progH: "Course programme",
      dayL: "Day",
      theoryL: "Theory", practiceL: "Practice", endL: "Wrap-up",
      days: [
        { title: "Theory, safety and your first model",
          theory: ["Nail anatomy and types of nail plates", "Nail and skin conditions: what you can work on and when to refer a client to a doctor", "Disinfection and sterilisation: pre-sterilisation cleaning, dry-heat steriliser and autoclave, sterilisation pouches", "Setting up your station and staying safe", "Tools and materials: drill bits (shapes and grit), scissors and nippers, bases, gel polishes, top coats", "Step-by-step removal of old product and filing the shape"],
          practice: ["First model: one or two hands, at your own pace", "Removal, shaping, combined manicure (e-file + scissors or nippers)", "Levelling with base, colour close to the cuticle, top coat"] },
        { title: "Fixing mistakes and the perfect shine",
          theory: ["Common e-file mistakes: rings in the nail and skin abrasion", "Nail architecture without thick free edges", "Repairing cracks and rebuilding broken corners with gel (polygel)", "Why gel lifts and chips, and how to prevent it"],
          practice: ["Two models, or one model on both hands, for speed and quality", "Full procedure: removal, combined manicure, levelling, colour", "Clean cuticle line and even shape", "Difficult nails: trapezoid, onychogryphosis, moist nail plates"] },
        { title: "Exam, photos and starting out",
          theory: ["Quick designs: French, stamping, sliders, foil (choose 1–2)", "Photographing your work: light, angle, hand posing", "Pricing, Instagram and finding your first clients"],
          practice: ["Independent work on an exam model, timed (about 2.5–3 hours)", "A simple design on 1–2 nails", "Photo session of the result"],
          end: ["Review of mistakes and Q&A", "Certificates"] }
      ],
      forH: "Who it's for",
      forList: ["Complete beginners who want to work in nails", "Self-taught nail artists who want to fix their technique and sterilisation", "Anyone planning to take their first paying clients"],
      afterH: "After the course",
      afterList: ["You know how to work safely and sterilise tools", "You do a combined manicure and colour close to the cuticle", "You have completed a full procedure on your own, on time", "You have portfolio photos and a plan for your first clients"],
      formatH: "Price and dates",
      formatText: "I'll send the price, next dates and number of places in a message. Write on Instagram or call.",
      callL: "Call",
      igBtn: "Message on Instagram",
      aboutH: "Your tutor: Anastasiia Tsyutsyura",
      aboutText: ["I've been in the nail industry since 2010, growing from a nail artist into a qualified podology specialist.", "On the course I teach what I do every day in my own studio: to work safely and neatly, and to understand why each step is done the way it is."],
      aboutListH: "",
      facts: ["In the nail industry since 2010", "Podology education completed in Poland", "Dozens of courses and seminars over 16 years", "My own studio in Katowice"],
      aboutEnd: "",
      specText: ["My journey in the industry began back in 2010. Since then I have grown from a nail artist in love with her craft into a qualified podology specialist. For me it is not about hiding cosmetic flaws: I want to understand the cause of every problem and solve it safely and painlessly."],
      specListH: "My knowledge is the foundation of your comfort:",
      specList: ["Professional podology education completed in Poland", "Dozens of advanced courses, seminars and hands-on workshops over the last 16 years", "Work protocols kept up to date with current European sterilisation and safety standards"],
      specEnd: "I work for results: from difficult cases (ingrown nails, cracks, corns, deformities) to a perfect, healthy and beautiful pedicure. With me, your feet are in safe hands.",
      worksH: "My work",
      worksText: "More every day on Instagram",
      servicesH: "Manicure, pedicure and podology studio in Katowice",
      servicesIntro: "I see clients in my studio at Żwirki i Wigury 26/LU2 in central Katowice. Gel polish, Japanese and classic manicure, gel extensions and refills, gel polish pedicure and medical (podology) pedicure. I help with ingrown toenails (including Unibrace braces), corns, calluses and thickened nails. I speak Polish and Ukrainian.",
      workAlt: "Nail work by Nails by Nasichka, Katowice",
      servicesNote: "Prices in PLN. Free slots and offers are on Booksy.",
      cats: ["Manicure", "Pedicure", "Podology"],
      free: "free", min: "min",
      contactH: "Contact",
      addrL: "Address", phoneL: "Phone", igL: "Instagram",
      route: "Get directions",
      foot: "Nails by Anastasiia Tsyutsyura"
    }
  }
};

// Рендер: заповнює елементи з data-t, списки послуг, галерею. Спільний для всіх варіантів.
(function () {
  const S = window.SITE;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const base = new URL("..", document.currentScript.src);
  const img = (u, w) => u.startsWith("http") ? u + "=w" + w : new URL(u, base).href;
  const local = f => new URL(f, base).href;
  const workFile = i => "img/work-" + String(i + 1).padStart(2, "0") + ".jpg";
  document.addEventListener("error", e => {
    const t = e.target;
    if (t.tagName === "IMG" && t.dataset.fb && t.src !== t.dataset.fb) t.src = t.dataset.fb;
  }, true);
  // Кожна мова має свою сторінку: / (pl), /ua/, /en/. Мову сторінки задає <html data-page>.
  const PAGES = { pl: "", ua: "ua/", en: "en/" };
  const page = document.documentElement.dataset.page || "pl";
  let lang = S.t[page] ? page : "pl", cat = "mani";
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  // Тільки з головної: повернути людину на мову, яку вона обрала раніше,
  // або вперше відправити україномовний браузер на /ua/. Боти (без збереженого вибору,
  // з англійським браузером) залишаються на польській.
  if (page === "pl") {
    const nav = (navigator.language || "").slice(0, 2);
    const want = saved || ((nav === "uk" || nav === "ru") ? "ua" : null);
    if (want && want !== "pl" && S.t[want]) location.replace(new URL(PAGES[want], base).href + location.hash);
  }

  function get(obj, path) { return path.split(".").reduce((o, k) => o && o[k], obj); }

  function renderServices() {
    const T = S.t[lang], li = { pl: 0, ua: 1, en: 2 }[lang];
    document.querySelectorAll("[data-cats]").forEach(box => {
      box.innerHTML = ["mani", "pedi", "podo"].map((k, i) =>
        `<button type="button" role="tab" aria-selected="${k === cat}" data-cat="${k}">${esc(T.cats[i])}</button>`).join("");
    });
    document.querySelectorAll("[data-services]").forEach(ul => {
      // Усі категорії в HTML (щоб Google бачив і педикюр, і подологію), неактивні приховані.
      ul.innerHTML = ["mani", "pedi", "podo"].map(k => S.services[k].map(r =>
        `<li data-c="${k}"${k === cat ? "" : " hidden"}><span class="sn">${esc(r[li])}</span><span class="sd">${r[3]} ${esc(T.min)}</span><span class="sp">${r[4] ? r[4] + " zł" : esc(T.free)}</span></li>`).join("")).join("");
    });
  }

  function renderProgram() {
    const T = S.t[lang];
    const ul = a => `<ul>${a.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
    document.querySelectorAll("[data-program]").forEach(box => {
      box.innerHTML = T.days.map((d, i) => `<article class="day"><p class="dn">${esc(T.dayL)} ${i + 1}</p><h3>${esc(d.title)}</h3>
        <div class="dcols"><div><h4>${esc(T.theoryL)}</h4>${ul(d.theory)}</div><div><h4>${esc(T.practiceL)}</h4>${ul(d.practice)}${d.end ? `<h4>${esc(T.endL)}</h4>${ul(d.end)}` : ""}</div></div></article>`).join("");
    });
  }

  function render() {
    const T = S.t[lang];
    document.documentElement.lang = lang === "ua" ? "uk" : lang;
    if (T.title) document.title = T.title;
    document.querySelectorAll("[data-t]").forEach(el => {
      const v = get(T, el.dataset.t);
      if (Array.isArray(v) && el.dataset.list !== undefined) el.innerHTML = v.map(x => `<li>${esc(x)}</li>`).join("");
      else if (Array.isArray(v) && el.dataset.paras !== undefined) el.innerHTML = v.map(x => `<p>${esc(x)}</p>`).join("");
      else if (v != null) el.textContent = v;
    });
    document.querySelectorAll("[data-lang]").forEach(b => b.dataset.lang === lang ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
    renderServices();
    renderProgram();
  }

  function static_() {
    document.querySelectorAll("[data-href]").forEach(a => a.href = S[a.dataset.href]);
    document.querySelectorAll("[data-s]").forEach(el => el.textContent = S[el.dataset.s]);
    // Спершу локальний файл з img/, якщо його немає — фото з Google Photos.
    document.querySelectorAll("[data-photo]").forEach(el => {
      const k = el.dataset.photo;
      el.dataset.fb = img(S.photos[k], el.dataset.w || 1200);
      el.src = local("img/" + k + ".jpg");
    });
    document.querySelectorAll("[data-map]").forEach(f => f.src = S.map);
    document.querySelectorAll("[data-wa]").forEach(el => {
      if (!S.whatsapp) { el.remove(); return; }
      el.hidden = false;
      el.querySelectorAll("a").forEach(a => a.href = "https://wa.me/" + S.whatsapp);
      if (el.tagName === "A") el.href = "https://wa.me/" + S.whatsapp;
    });
    document.querySelectorAll("[data-gallery]").forEach(g => {
      const n = +g.dataset.gallery || S.photos.works.length;
      g.innerHTML = S.photos.works.slice(0, n).map((u, i) =>
        `<figure><img loading="lazy" src="${esc(local(workFile(i)))}" data-fb="${esc(img(u, 800))}" alt="${esc((S.t[lang].workAlt || "Nails by Nasichka") + " (" + (i + 1) + ")")}"></figure>`).join("");
    });
  }

  document.addEventListener("click", e => {
    const l = e.target.closest("[data-lang]");
    if (l) {
      // Мови — звичайні посилання (щоб Google знаходив /ua/ і /en/); тут лише запам'ятовуємо вибір і зберігаємо #розділ.
      e.preventDefault();
      try { localStorage.setItem("lang", l.dataset.lang); } catch (x) {}
      if (l.dataset.lang !== page) location.href = new URL(PAGES[l.dataset.lang], base).href + location.hash;
    }
    const c = e.target.closest("[data-cat]");
    if (c) { cat = c.dataset.cat; renderServices(); }
    const p = e.target.closest("[data-scroll]");
    if (p) { const g = document.querySelector(p.dataset.scroll); g.scrollBy({ left: (p.dataset.dir === "next" ? 1 : -1) * g.clientWidth * 0.8, behavior: "smooth" }); }
  });

  // Мобільна кнопка «Записатися» ховається, поки видно кнопку на першому екрані або блок запису.
  function mobileCta() {
    const m = document.querySelector(".mcta"); if (!m || !("IntersectionObserver" in window)) return;
    const seen = new Set();
    const io = new IntersectionObserver(es => {
      es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target));
      m.style.visibility = seen.size ? "hidden" : "visible";
    });
    document.querySelectorAll(".cta .btn, #zapis, footer").forEach(el => io.observe(el));
  }

  document.addEventListener("DOMContentLoaded", () => { mobileCta(); static_(); render(); document.querySelectorAll("[data-year]").forEach(e => e.textContent = new Date().getFullYear()); });
})();
