/* =====================================================================
   quiz-data.js — Semua variabel / All variables
   Kelas Tadabbur Bacaan Shalat — Angkatan 2
   Kunci Jawaban Kuis Pertemuan 1 & 2 / Answer Key for Quizzes 1 & 2
   ===================================================================== */

/* ---------- Page meta ---------- */
const PAGE_META = {
    en: {
        title: "Tadabbur of the Prayer Recitations",
        subtitle: "Class 2 (Angkatan 2) · Ustadz Muhammad Setiawan · Ma'had Virtual At-Tabi'in Depok",
        tocTitle: "Table of Contents",
        tocClickable: "Click here first",
        groupTranscripts: "Lesson Transcripts",
        transcriptsInfo: "transcript(s) · PDF",
        openPdf: "Open PDF transcript",
        pagesWord: "pages",
        pageAbbr: "pg.",
        submitQuiz: "Submit Quiz w/ Google Form",
        tocSearch: "Search by word or surah:ayah…",
        tocNoResults: "No matching entries.",
        groupKeys: "Answer Keys",
        groupVerses: "Qur'anic Verses Cited",
        groupQA: "Q&A from the Group",
        answerLabel: "Correct answer",
        showAnswer: "Show answer",
        hideAnswer: "Hide answer",
        hideAllAnswers: "Hide answer key",
        openQuiz: "Open quiz",
        openWord: "Open",
        relatedWord: "related verse",
        versesWord: "verses",
        qaWord: "questions answered by the Ustadz",
        closeWord: "Close",
        questionsWord: "questions",
        showAllAnswers: "Show all answers (key)",
        right: "Correct!",
        wrong: "Not quite — you chose",
        whyLabel: "Why",
        refLabel: "Reference",
        backTop: "Go to the Top",
        keyTableQ: "No.",
        keyTableA: "Answer",
        keyTableTopic: "Topic",
        mainMenu: "Main Menu",
        note: "Tap an option to check it, or use the “Show answer” button. Answers are drawn from the class materials (slides, summary infographic and syllabus). The Arabic of every ayah was checked against the Uthmani mushaf. Hadith references were checked; where scholars differ on a grading, that difference is noted. Please ask the Ustadz about anything unclear."
    },
    id: {
        title: "Tadabbur Bacaan Shalat",
        subtitle: "Angkatan 2 · Ustadz Muhammad Setiawan · Ma'had Virtual At-Tabi'in Depok",
        tocTitle: "Daftar Isi",
        tocClickable: "Klik di sini dulu",
        groupTranscripts: "Transkrip Kajian",
        transcriptsInfo: "transkrip · PDF",
        openPdf: "Buka transkrip PDF",
        pagesWord: "halaman",
        pageAbbr: "hal.",
        submitQuiz: "Kirim Jawaban Kuis via Google Form",
        tocSearch: "Cari kata atau surah:ayat…",
        tocNoResults: "Tidak ada hasil.",
        groupKeys: "Kunci Jawaban",
        groupVerses: "Ayat Al-Qur'an yang Dirujuk",
        groupQA: "Tanya Jawab di Grup",
        answerLabel: "Jawaban benar",
        showAnswer: "Lihat jawaban",
        hideAnswer: "Sembunyikan jawaban",
        hideAllAnswers: "Sembunyikan kunci",
        openQuiz: "Buka kuis",
        openWord: "Buka",
        relatedWord: "ayat terkait",
        versesWord: "ayat",
        qaWord: "pertanyaan dijawab Ustadz",
        closeWord: "Tutup",
        questionsWord: "soal",
        showAllAnswers: "Lihat semua jawaban (kunci)",
        right: "Benar!",
        wrong: "Belum tepat — Anda memilih",
        whyLabel: "Penjelasan",
        refLabel: "Rujukan",
        backTop: "Kembali ke Atas",
        keyTableQ: "No.",
        keyTableA: "Jawaban",
        keyTableTopic: "Topik",
        mainMenu: "Menu Utama",
        note: "Ketuk salah satu pilihan untuk mengecek, atau tekan tombol “Lihat jawaban”. Jawaban disusun dari materi kelas (slide, infografis ringkasan, dan silabus). Teks Arab ayat telah dicocokkan dengan Mushaf Utsmani. Nomor hadits telah diperiksa; bila para ulama berbeda dalam menilai suatu hadits, perbedaan itu disebutkan. Tanyakan kepada Ustadz bila ada yang kurang jelas."
    }
};

/* ---------- Links ---------- */
const LINKS = {
    playlist: "https://www.youtube.com/playlist?list=PLaa8sNrlMwyQ",
    quiz1: "https://forms.gle/sKZt7Xw128qLJmLs7",
    quiz2: "https://forms.gle/GmgbLX8C4uNnZxev7",
    recording1: "https://youtu.be/3ULCR6VJK8g",
    recording2: "https://youtu.be/tGSU-rl0PFI",
    quranBase: "https://recitequran.com/"   // no longer used; see QURAN_LINKS
};

/* Qur'an verse links by page language.
   {s} = surah, {a1} = first ayah, {a2} = last ayah  */
const QURAN_LINKS = {
    en: "https://quran.com/{s}/{a1}-{a2}",                                       // English → Quran.com
    id: "https://quran.kemenag.go.id/quran/per-ayat/surah/{s}?from={a1}&to={a2}" // Indonesian → Qur'an Kemenag
};

/* Short links that cannot be framed directly → their embeddable addresses */
const EMBED_MAP = {
    "https://forms.gle/sKZt7Xw128qLJmLs7": "https://docs.google.com/forms/d/e/1FAIpQLSduK0gzfr0RjehbXROfhHbeIUNXYCgBTBk5Oy9dTISqBbBJHA/viewform?embedded=true",
    "https://forms.gle/GmgbLX8C4uNnZxev7": "https://docs.google.com/forms/d/e/1FAIpQLSd3JBiVzh6l7-SkdCDBIBiGQIcc5gSZNMaXKzvmunxzTs2ggg/viewform?embedded=true"
};

/* Pop-up viewer labels */
const POPUP_LABELS = {
    en: { enlarge: "Enlarge", shrink: "Smaller window", minimize: "Minimize", show: "Show", close: "Close", newTab: "Open in new tab", hint: "If the page stays blank, the site does not allow embedding — use the ↗ button." },
    id: { enlarge: "Perbesar", shrink: "Jendela kecil", minimize: "Perkecil", show: "Tampilkan", close: "Tutup", newTab: "Buka di tab baru", hint: "Jika halaman tetap kosong, situs tidak mengizinkan disematkan — gunakan tombol ↗." }
};

/* ---------- Qur'anic verses (Arabic · transliteration · translation) ----------
   Arabic: Mushaf Uthmani. Indonesian: Terjemah Kemenag RI. English: Saheeh International.
   Checked against api.alquran.cloud (editions quran-uthmani, id.indonesian, en.sahih). */
const TRANSLATION_CREDIT = { en: "Translation: Saheeh International", id: "Terjemah: Kementerian Agama RI" };
const VERSES = {
    "51:56": {
        page: 523,   // Mushaf Madinah (604 pages)
        surah: "Adz-Dzariyat", excerpt: false,
        arabic: "وَمَا خَلَقْتُ ٱلْجِنَّ وَٱلْإِنسَ إِلَّا لِيَعْبُدُونِ ﴿٥٦﴾",
        translit: "Wa mā khalaqtul-jinna wal-insa illā liya‘budūn.",
        en: "\"And I did not create the jinn and mankind except to worship Me.\"",
        id: "\"Dan Aku tidak menciptakan jin dan manusia melainkan supaya mereka mengabdi kepada-Ku.\""
    },
    "67:2": {
        page: 562,   // Mushaf Madinah (604 pages)
        surah: "Al-Mulk", excerpt: false,
        arabic: "ٱلَّذِى خَلَقَ ٱلْمَوْتَ وَٱلْحَيَوٰةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا ۚ وَهُوَ ٱلْعَزِيزُ ٱلْغَفُورُ ﴿٢﴾",
        translit: "Alladhī khalaqal-mawta wal-ḥayāta liyabluwakum ayyukum aḥsanu ‘amalā, wa huwal-‘Azīzul-Ghafūr.",
        en: "\"[He] who created death and life to test you [as to] which of you is best in deed — and He is the Exalted in Might, the Forgiving.\"",
        id: "\"Yang menjadikan mati dan hidup, supaya Dia menguji kamu, siapa di antara kamu yang lebih baik amalnya. Dan Dia Maha Perkasa lagi Maha Pengampun.\""
    },
    "2:31": {
        page: 6,   // Mushaf Madinah (604 pages)
        surah: "Al-Baqarah", excerpt: false,
        arabic: "وَعَلَّمَ ءَادَمَ ٱلْأَسْمَآءَ كُلَّهَا ثُمَّ عَرَضَهُمْ عَلَى ٱلْمَلَٰٓئِكَةِ فَقَالَ أَنۢبِـُٔونِى بِأَسْمَآءِ هَٰٓؤُلَآءِ إِن كُنتُمْ صَٰدِقِينَ ﴿٣١﴾",
        translit: "Wa ‘allama Ādamal-asmā'a kullahā thumma ‘araḍahum ‘alal-malā'ikati faqāla anbi'ūnī bi-asmā'i hā'ulā'i in kuntum ṣādiqīn.",
        en: "\"And He taught Adam the names — all of them. Then He showed them to the angels and said, 'Inform Me of the names of these, if you are truthful.'\"",
        id: "\"Dan Dia mengajarkan kepada Adam nama-nama (benda-benda) seluruhnya, kemudian mengemukakannya kepada para malaikat lalu berfirman: 'Sebutkanlah kepada-Ku nama benda-benda itu jika kamu memang orang-orang yang benar!'\""
    },
    "96:1-5": {
        page: 597,   // Mushaf Madinah (604 pages)
        surah: "Al-'Alaq", excerpt: false,
        arabic: "ٱقْرَأْ بِٱسْمِ رَبِّكَ ٱلَّذِى خَلَقَ ﴿١﴾ خَلَقَ ٱلْإِنسَٰنَ مِنْ عَلَقٍ ﴿٢﴾ ٱقْرَأْ وَرَبُّكَ ٱلْأَكْرَمُ ﴿٣﴾ ٱلَّذِى عَلَّمَ بِٱلْقَلَمِ ﴿٤﴾ عَلَّمَ ٱلْإِنسَٰنَ مَا لَمْ يَعْلَمْ ﴿٥﴾",
        translit: "Iqra' bismi Rabbikal-ladhī khalaq. Khalaqal-insāna min ‘alaq. Iqra' wa Rabbukal-akram. Alladhī ‘allama bil-qalam. ‘Allamal-insāna mā lam ya‘lam.",
        en: "\"Recite in the name of your Lord who created — created man from a clinging substance. Recite, and your Lord is the most Generous — who taught by the pen — taught man that which he knew not.\"",
        id: "\"Bacalah dengan (menyebut) nama Tuhanmu Yang menciptakan, Dia telah menciptakan manusia dari segumpal darah. Bacalah, dan Tuhanmulah Yang Maha Pemurah, Yang mengajar (manusia) dengan perantaran kalam, Dia mengajar kepada manusia apa yang tidak diketahuinya.\""
    },
    "19:59": {
        page: 309,   // Mushaf Madinah (604 pages)
        surah: "Maryam", excerpt: false,
        arabic: "۞ فَخَلَفَ مِنۢ بَعْدِهِمْ خَلْفٌ أَضَاعُوا۟ ٱلصَّلَوٰةَ وَٱتَّبَعُوا۟ ٱلشَّهَوَٰتِ ۖ فَسَوْفَ يَلْقَوْنَ غَيًّا ﴿٥٩﴾",
        translit: "Fa khalafa min ba‘dihim khalfun aḍā‘uṣ-ṣalāta wattaba‘ush-shahawāti fa sawfa yalqawna ghayyā.",
        en: "\"But there came after them successors who neglected prayer and pursued desires; so they are going to meet evil.\"",
        id: "\"Maka datanglah sesudah mereka, pengganti (yang jelek) yang menyia-nyiakan shalat dan memperturutkan hawa nafsunya, maka mereka kelak akan menemui kesesatan.\""
    },
    "2:238": {
        page: 39,   // Mushaf Madinah (604 pages)
        surah: "Al-Baqarah", excerpt: false,
        arabic: "حَٰفِظُوا۟ عَلَى ٱلصَّلَوَٰتِ وَٱلصَّلَوٰةِ ٱلْوُسْطَىٰ وَقُومُوا۟ لِلَّهِ قَٰنِتِينَ ﴿٢٣٨﴾",
        translit: "Ḥāfiẓū ‘alaṣ-ṣalawāti waṣ-ṣalātil-wusṭā wa qūmū lillāhi qānitīn.",
        en: "\"Maintain with care the [obligatory] prayers and [in particular] the middle prayer and stand before Allah, devoutly obedient.\"",
        id: "\"Peliharalah semua shalat(mu), dan (peliharalah) shalat wusthaa. Berdirilah untuk Allah (dalam shalatmu) dengan khusyu'.\"",
        note: {
            id: "<strong>Shalat wustha</strong> menurut pendapat mayoritas ulama adalah <strong>shalat Ashar</strong>. Disebut “wustha” (pertengahan) karena posisinya di pertengahan di antara lima waktu shalat. Dalilnya, Rasulullah ﷺ bersabda pada Perang Ahzab: “Mereka telah menyibukkan kami dari shalat wustha, yaitu shalat Ashar…” (HR. Muslim no. 627; lihat juga Al-Bukhari no. 6396). Ada juga ulama yang berpendapat lain, misalnya shalat Subuh; untuk pendalaman silakan merujuk kepada Ustadz.",
            en: "<strong>The middle prayer (aṣ-ṣalāt al-wusṭā)</strong>, according to the majority of scholars, is the <strong>‘Aṣr prayer</strong>. It is called “middle” because it sits in the middle of the five daily prayers. The evidence: on the day of al-Aḥzāb the Prophet ﷺ said, “They kept us from the middle prayer, the ‘Aṣr prayer…” (Muslim no. 627; see also al-Bukhārī no. 6396). Some scholars held other views, such as Fajr; please ask the Ustadz for more."
        }
    },
    "5:6": {
        page: 108,   // Mushaf Madinah (604 pages)
        surah: "Al-Ma'idah", excerpt: true,
        arabic: "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓا۟ إِذَا قُمْتُمْ إِلَى ٱلصَّلَوٰةِ فَٱغْسِلُوا۟ وُجُوهَكُمْ وَأَيْدِيَكُمْ إِلَى ٱلْمَرَافِقِ وَٱمْسَحُوا۟ بِرُءُوسِكُمْ وَأَرْجُلَكُمْ إِلَى ٱلْكَعْبَيْنِ ۚ …",
        translit: "Yā ayyuhal-ladhīna āmanū idhā qumtum ilaṣ-ṣalāti faghsilū wujūhakum wa aydiyakum ilal-marāfiqi wamsaḥū biru'ūsikum wa arjulakum ilal-ka‘bayn…",
        en: "\"O you who have believed, when you rise to [perform] prayer, wash your faces and your forearms to the elbows and wipe over your heads and wash your feet to the ankles…\" (opening portion of the verse)",
        id: "\"Hai orang-orang yang beriman, apabila kamu hendak mengerjakan shalat, maka basuhlah mukamu dan tanganmu sampai dengan siku, dan sapulah kepalamu dan (basuh) kakimu sampai dengan kedua mata kaki…\" (potongan awal ayat)"
    }
};

/* ---------- Quizzes ----------
   options: [letter, Indonesian text (as on the form), English gloss]
   answer: correct letter
   verse: key into VERSES (optional)
------------------------------------------------------------------ */
const QUIZZES = [
    {
        key: "kuis1",
        link: "https://forms.gle/sKZt7Xw128qLJmLs7",
        recording: "https://youtu.be/3ULCR6VJK8g",
        en: { title: "Quiz 1 — Improving the Quality of Deeds & the Reality of Worship" },
        id: { title: "Kuis 1 — Memperbaiki Kualitas Amal & Hakikat Ibadah" },
        questions: [
            {
                n: 1, verse: "51:56",
                q_id: "Tujuan sejati Allah menciptakan jin dan manusia (QS. Adz-Dzariyat: 56) adalah…",
                q_en: "The true purpose for which Allah created jinn and mankind (51:56) is…",
                options: [
                    ["A", "Untuk memakmurkan bumi dengan segala keindahan dan hiasannya.", "To develop the earth with all its beauty"],
                    ["B", "Untuk saling mengenal satu sama lain secara bersuku-suku.", "To know one another as tribes"],
                    ["C", "Tidaklah diciptakan kecuali semata-mata untuk beribadah kepada Allah", "Created for nothing except to worship Allah"],
                    ["D", "Untuk mengumpulkan harta kekayaan sebanyak-banyaknya di dunia.", "To gather as much wealth as possible"]
                ],
                answer: "C",
                why_id: "Ayat ini memakai pola “mā … illā” (tidaklah … melainkan): satu-satunya tujuan penciptaan adalah ibadah. Memakmurkan bumi dan saling mengenal adalah sarana, bukan tujuan.",
                why_en: "The verse uses the “mā … illā” (not … except) structure: worship is the sole purpose of creation. Developing the earth and knowing one another are means, not the goal.",
                ref: "QS. Adz-Dzariyat [51]: 56"
            },
            {
                n: 2, verse: "67:2",
                q_id: "Aspek yang paling diprioritaskan Allah dalam menguji manusia (QS. Al-Mulk: 2) adalah…",
                q_en: "What Allah prioritises when testing people (67:2) is…",
                options: [
                    ["A", "Kuantitas amal yang paling banyak (aktsaru 'amala).", "The greatest quantity of deeds"],
                    ["B", "Kualitas amal yang paling baik (ahsanu 'amala)", "The best quality of deeds"],
                    ["C", "Keutamaan kedudukan sosialnya (a'zhamu 'amala)", "Social standing"],
                    ["D", "Kekuatan fisik dan lamanya beribadah.", "Physical strength and length of worship"]
                ],
                answer: "B",
                why_id: "Allah berfirman “ayyukum aḥsanu ‘amalā” — siapa yang paling baik amalnya, bukan “aktsaru” (paling banyak).",
                why_en: "Allah says “ayyukum aḥsanu ‘amalā” — who is best in deed, not “aktharu” (most in number).",
                ref: "QS. Al-Mulk [67]: 2"
            },
            {
                n: 3,
                q_id: "Definisi ihsan menurut hadits riwayat Imam Bukhari adalah…",
                q_en: "The definition of iḥsān in the hadith reported by al-Bukhārī is…",
                options: [
                    ["A", "Engkau berbuat baik kepada manusia agar mereka senantiasa memuji kebaikanmu.", "Doing good so people praise you"],
                    ["B", "Engkau menyedekahkan seluruh hartamu tanpa menyisakan sedikit pun untuk diri sendiri.", "Giving away all your wealth"],
                    ["C", "Engkau menghafalkan seluruh isi Al-Qur'an beserta maknanya dalam waktu singkat", "Memorising the whole Qur'an quickly"],
                    ["D", "Engkau menyembah Allah seakan-akan engkau melihat-Nya, jika engkau tidak melihat-Nya maka sungguh Dia melihatmu", "Worshipping Allah as though you see Him; and if you do not see Him, He surely sees you"]
                ],
                answer: "D",
                why_id: "Inilah jawaban Nabi ﷺ kepada Jibril dalam hadits Jibril yang masyhur.",
                why_en: "This is the Prophet's ﷺ answer to Jibrīl in the well-known Hadith of Jibrīl.",
                ref: "HR. Al-Bukhari no. 50; Muslim no. 8–9 (Muttafaqun ‘alaih)"
            },
            {
                n: 4,
                q_id: "Alasan Sayyidah Aisyah r.a. memberi wewangian pada uang sedekah adalah…",
                q_en: "Why did ‘Ā'ishah (may Allah be pleased with her) perfume the money she gave in charity?",
                options: [
                    ["A", "Karena uang sedekah tersebut sudah kotor dan berbau tidak sedap", "The money was dirty and smelled bad"],
                    ["B", "Karena beliau ingin agar penerima sedekah mengetahui bahwa itu adalah pemberian dari beliau.", "So recipients would know it came from her"],
                    ["C", "Karena beliau menyadari bahwa sedekah tersebut jatuh ke \"tangan\" Allah sebelum sampai ke tangan fakir miskin", "She knew charity falls into Allah's “hand” before reaching the poor"],
                    ["D", "Sebagai tanda pembeda antara uang milik pribadi dan uang yang disedekahkan", "To tell personal money apart from charity money"]
                ],
                answer: "C",
                why_id: "Jawaban ini mengikuti slide pertemuan 1: sedekah jatuh ke “tangan” Allah sebelum sampai ke tangan peminta, maka beliau ingin memberikan yang terbaik dan harum — contoh ihsan dan itqan dalam beramal. Catatan sumber: ucapan “sedekah jatuh ke tangan Allah sebelum ke tangan peminta” diriwayatkan dari Ibnu Mas‘ud r.a. (Ath-Thabarani, Al-Mu‘jam Al-Kabir; Al-Haitsami menilai para perawinya tsiqah). Ada juga riwayat dari ‘Aisyah r.a. secara marfu‘, namun sanadnya diperbincangkan. Kami belum menemukan sumber kisah ‘Aisyah memberi wewangian pada uang sedekah — silakan tanyakan kepada Ustadz.",
                why_en: "This answer follows the Session 1 slide: charity falls into Allah's “hand” before it reaches the asker, so she wanted it to be the best and fragrant — an example of iḥsān and itqān. Source note: the words “charity falls into Allah's hand before the asker's” are reported from Ibn Mas‘ūd (aṭ-Ṭabarānī, al-Mu‘jam al-Kabīr; al-Haythamī said its narrators are reliable). A version from ‘Ā'ishah attributed to the Prophet ﷺ also exists, but its chain is discussed. We could not find the source of the report of ‘Ā'ishah perfuming her charity money — please ask the Ustadz.",
                ref: "Slide Pertemuan 1; atsar Ibnu Mas‘ud (Ath-Thabarani, Al-Kabir) — sumber kisah wewangian belum terverifikasi"
            },
            {
                n: 5,
                q_id: "Kualitas shalat dan khusyuk seseorang bergantung pada…",
                q_en: "The quality and khushū‘ of a person's prayer depends on…",
                options: [
                    ["A", "Pemahamannya yang mendalam terhadap gerakan dan bacaan shalat (ilmu)", "Deep understanding of the movements and recitations (knowledge)"],
                    ["B", "Panjangnya sajadah dan indahnya pakaian ibadah yang ia kenakan.", "Size of prayer mat and beauty of clothes"],
                    ["C", "Kecepatan dirinya dalam menyelesaikan rakaat demi rakaat shalat.", "Speed in finishing each rak‘ah"],
                    ["D", "Banyaknya jumlah rakaat shalat sunnah yang ia kerjakan dalam sehari.", "Number of voluntary rak‘ahs"]
                ],
                answer: "A",
                why_id: "Slide “Ihsan dan Itqan dicapai dengan ilmu” — tujuan kelas ini memang memahami makna bacaan agar hati hadir.",
                why_en: "Slide: “Iḥsān and itqān are reached through knowledge” — the very aim of this class is understanding the recitations so the heart is present.",
                ref: "Slide Pertemuan 1; QS. Fathir [35]: 28"
            },
            {
                n: 6,
                q_id: "Arti kata \"mutqin\" (itqan) dalam hadits riwayat Abu Ya'la adalah…",
                q_en: "The meaning of “mutqin” (itqān) in the hadith reported by Abū Ya‘lā is…",
                options: [
                    ["A", "Selesai dengan sangat cepat tanpa menunda-nunda waktu.", "Finished very quickly"],
                    ["B", "Profesional, sangat baik, berkualitas, dan dikerjakan dengan sungguh-sungguh", "Professional, excellent, high quality, done with full effort"],
                    ["C", "Mendatangkan keuntungan materiil yang melimpah ruah.", "Brings abundant material profit"],
                    ["D", "Sederhana dan tidak memerlukan banyak tenaga dalam mengerjakannya.", "Simple and effortless"]
                ],
                answer: "B",
                why_id: "“Sesungguhnya Allah menyukai apabila salah seorang dari kalian mengerjakan suatu pekerjaan, ia mengerjakannya dengan itqan (sungguh-sungguh, rapi, sempurna, berkualitas).”",
                why_en: "“Allah loves that when one of you does a task, he does it with itqān (diligently, neatly, perfectly, with quality).”",
                ref: "HR. Abu Ya'la no. 4386; Ath-Thabarani, Al-Mu‘jam Al-Awsath no. 897; Al-Baihaqi, Syu‘ab Al-Iman no. 4929 — dinilai hasan oleh Al-Albani (Shahih Al-Jami‘ 1880; Ash-Shahihah 1113); sebagian ulama (Al-Bushiri, Mughlathai) melemahkan sanadnya karena Mush‘ab bin Tsabit"
            },
            {
                n: 7, verse: "51:56",
                q_id: "Makna spiritual struktur negatif–pengecualian (Mā … Illā) sebagai Al-Hashr adalah…",
                q_en: "The spiritual meaning of the negation–exception structure (mā … illā) as al-ḥaṣr (restriction) is…",
                options: [
                    ["A", "Menunjukkan bahwa beribadah hanyalah salah satu dari sekian banyak tujuan manusia diciptakan", "Worship is just one of many purposes"],
                    ["B", "Memperbolehkan manusia mengabaikan ibadah jika urusan dunianya belum selesai", "Allows neglecting worship until worldly matters are done"],
                    ["C", "Mengindikasikan bahwa jin dan manusia memiliki tugas penciptaan yang berbeda-beda.", "Jinn and humans have different purposes"],
                    ["D", "Menafikan (menolak) semua tujuan kehidupan selain untuk menghambakan diri kepada Allah", "Negates every life-purpose other than servitude to Allah"]
                ],
                answer: "D",
                why_id: "Inilah jawaban pertanyaan slide: “Mengapa perlu memakai kata ‘tidaklah’?” — karena pola nafy + istitsna' membatasi (hashr): tidak ada tujuan lain kecuali ibadah.",
                why_en: "This answers the slide's question “Why use the word ‘not’?” — negation followed by exception restricts (ḥaṣr): there is no purpose except worship.",
                ref: "QS. Adz-Dzariyat [51]: 56; Slide Pertemuan 1"
            },
            {
                n: 8, verse: "2:31",
                q_id: "Perkara pertama yang diajarkan Allah kepada Nabi Adam a.s. (QS. Al-Baqarah: 31) adalah…",
                q_en: "The first thing Allah taught Prophet Ādam (2:31) was…",
                options: [
                    ["A", "Tata cara sujud dan rukuk yang benar.", "How to prostrate and bow"],
                    ["B", "Ilmu berupa nama-nama (al-asma') benda seluruhnya", "Knowledge: the names (al-asmā') of all things"],
                    ["C", "Perintah untuk langsung bercocok tanam di bumi.", "To farm the earth"],
                    ["D", "Larangan untuk mendekati semua pohon di surga.", "Not to approach any tree in Paradise"]
                ],
                answer: "B",
                why_id: "“Wa ‘allama Ādamal-asmā'a kullahā” — ilmu didahulukan; ibadah yang berkualitas dibangun di atas ilmu.",
                why_en: "“Wa ‘allama Ādamal-asmā'a kullahā” — knowledge came first; quality worship is built on knowledge.",
                ref: "QS. Al-Baqarah [2]: 31"
            },
            {
                n: 9, verse: "96:1-5",
                q_id: "Wahyu pertama yang melambangkan bahwa ibadah harus dilandasi ilmu adalah…",
                q_en: "The first revelation, showing that worship must be founded on knowledge, is…",
                options: [
                    ["A", "Perintah membaca (Iqra'/ilmu)", "The command to read (Iqra')"],
                    ["B", "Perintah mendirikan shalat (Aqimi-shalah).", "The command to establish prayer"],
                    ["C", "Perintah berpuasa (Kutiba 'alaikumus shiyam)", "The command to fast"],
                    ["D", "Perintah membersihkan pakaian (Wa tsiyabaka fathahhir).", "The command to purify clothing"]
                ],
                answer: "A",
                why_id: "Wahyu pertama adalah QS. Al-‘Alaq: 1–5, dimulai dengan “Iqra'”. (Wa tsiyābaka faṭahhir adalah QS. Al-Muddatstsir: 4, turun sesudahnya.)",
                why_en: "The first revelation is 96:1–5, beginning with “Iqra'”. (Wa thiyābaka faṭahhir is 74:4, revealed after it.)",
                ref: "QS. Al-‘Alaq [96]: 1–5"
            },
            {
                n: 10,
                q_id: "Maksud dari shalat muwaddi' adalah…",
                q_en: "What is meant by “ṣalāt muwaddi‘”?",
                options: [
                    ["A", "Shalat sunnah sepanjang malam", "Voluntary prayer all night"],
                    ["B", "Shalat di awal waktu", "Praying at the start of its time"],
                    ["C", "Shalat sunnah fajar", "The Fajr sunnah prayer"],
                    ["D", "Shalat perpisahan, seakan shalat terakhir", "A farewell prayer, as if it were your last"]
                ],
                answer: "D",
                why_id: "“Apabila engkau berdiri untuk shalat, shalatlah seperti shalatnya orang yang akan berpisah (meninggalkan dunia).”",
                why_en: "“When you stand to pray, pray the prayer of one bidding farewell (to this world).”",
                ref: "HR. Ibnu Majah no. 4171; Ahmad no. 23498 (dari Abu Ayyub r.a.) — dinilai hasan oleh Al-Albani, dikuatkan riwayat Ibnu Umar (Ash-Shahihah 1914); sebagian muhaqqiq melemahkan sanad Abu Ayyub karena ‘Utsman bin Jubair majhul"
            }
        ]
    },
    {
        key: "kuis2",
        link: "https://forms.gle/GmgbLX8C4uNnZxev7",
        recording: "https://youtu.be/tGSU-rl0PFI",
        en: { title: "Quiz 2 — Purification & the Call to Prayer: Tadabbur of Adhan & Wudu" },
        id: { title: "Kuis 2 — Bersuci & Panggilan Sholat: Tadabbur Adzan & Wudhu" },
        questions: [
            {
                n: 1, formNo: 3, verse: "19:59", related: ["2:238"],
                q_id: "Firman Allah dalam Surah Maryam ayat 59 menyebutkan ciri utama generasi yang buruk, yaitu…",
                q_en: "Maryam 19:59 mentions the main trait of a bad generation, which is…",
                options: [
                    ["A", "Menolak kewajiban sholat secara terang-terangan", "Openly rejecting the obligation of prayer"],
                    ["B", "Menunda-nunda pelaksanaan sholat hingga mendekati akhir waktu", "Delaying prayer until near the end of its time"],
                    ["C", "Melakukan gerakan sholat dengan sangat cepat", "Praying very fast"],
                    ["D", "Lupa membaca Surah Al-Fatihah ketika sholat", "Forgetting to recite al-Fātiḥah"]
                ],
                answer: "B",
                why_id: "“Aḍā‘uṣ-ṣalāh” (menyia-nyiakan shalat): Ibnu Katsir menukil dari Ibnu Mas‘ud r.a. dan sebagian salaf bahwa maksudnya mengakhirkan shalat dari waktunya, bukan meninggalkannya sama sekali; sebagian ulama lain menafsirkannya meninggalkan shalat. Pilihan B (“menunda-nunda hingga mendekati akhir waktu”) paling dekat dengan tafsir pertama dan itulah yang dimaksud materi — meskipun tafsir Ibnu Mas‘ud lebih tegas: sampai keluar dari waktunya. Ini perbedaan tafsir di kalangan ulama; untuk pendalaman silakan merujuk kepada Ustadz.",
                why_en: "“Aḍā‘uṣ-ṣalāh” (they neglected prayer): Ibn Kathīr reports from Ibn Mas‘ūd and some of the Salaf that it means delaying prayer from its time, not abandoning it altogether; other scholars said it means abandoning prayer. Option B (“delaying until near the end of its time”) is closest to the first view and is what the material intends — though Ibn Mas‘ūd's wording is stronger: delaying until the time has passed. This is a difference among the scholars of tafsir; please ask the Ustadz for more.",
                ref: "QS. Maryam [19]: 59; Tafsir Ibnu Katsir"
            },
            {
                n: 2, formNo: 4,
                q_id: "Menurut hadits riwayat Imam Abu Daud, syariat adzan pertama kali ditetapkan pada tahun…",
                q_en: "According to the hadith in Abū Dāwūd, the adhan was first legislated in…",
                options: [
                    ["A", "Tahun ke-1 kenabian di Makkah", "Year 1 of prophethood, Makkah"],
                    ["B", "Tahun ke-10 kenabian (saat Isra Mi'raj)", "Year 10 of prophethood (Isrā' & Mi‘rāj)"],
                    ["C", "Tahun ke-2 sesudah Hijrah di Madinah", "Year 2 after the Hijrah, Madinah"],
                    ["D", "Tahun terjadinya Perang Uhud", "The year of the Battle of Uḥud"]
                ],
                answer: "C",
                why_id: "Sesuai infografis ringkasan: disyariatkan tahun ke-2 H di Madinah. (Sebagian sejarawan menyebut tahun ke-1 H; yang jelas adzan disyariatkan di Madinah, bukan di Makkah.)",
                why_en: "Per the summary infographic: legislated in 2 AH in Madinah. (Some historians say 1 AH; either way it was in Madinah, not Makkah.)",
                ref: "HR. Abu Dawud no. 498–499; Infografis Pertemuan 2"
            },
            {
                n: 3, formNo: 5,
                q_id: "Lafadz adzan yang dikumandangkan Bilal bin Rabah pertama kali diperoleh melalui mimpi yang dialami oleh…",
                q_en: "The words of the adhan that Bilāl first called were received through a dream seen by…",
                options: [
                    ["A", "Abdullah bin Zaid dan Umar bin Khattab", "‘Abdullāh ibn Zayd and ‘Umar ibn al-Khaṭṭāb"],
                    ["B", "Abu Bakar Ash-Shiddiq dan Ali bin Abi Thalib", "Abū Bakr and ‘Alī"],
                    ["C", "Utsman bin Affan dan Mus'ab bin Umair", "‘Uthmān and Muṣ‘ab ibn ‘Umayr"],
                    ["D", "Abu Hurairah dan Bilal bin Rabah", "Abū Hurayrah and Bilāl"]
                ],
                answer: "A",
                why_id: "Abdullah bin Zaid r.a. bermimpi diajari lafadz adzan; Nabi ﷺ membenarkannya dan menyuruh Bilal (yang suaranya lebih lantang) mengumandangkannya. Umar r.a. datang dan berkata ia pun melihat mimpi yang sama.",
                why_en: "‘Abdullāh ibn Zayd dreamt he was taught the adhan; the Prophet ﷺ confirmed it and had Bilāl (whose voice was stronger) call it. ‘Umar then came saying he had seen the same dream.",
                ref: "HR. Abu Dawud no. 499"
            },
            {
                n: 4, formNo: 6,
                q_id: "Berikut ini yang BUKAN merupakan bentuk keajaiban struktur dan statistik angka dari lafadz adzan yang dijelaskan dalam materi adalah…",
                q_en: "Which of these is NOT one of the structural/numerical wonders of the adhan explained in the material?",
                options: [
                    ["A", "Bacaan adzan tersusun dari 50 kata", "The adhan is made of 50 words"],
                    ["B", "Kata adzan dan derivasinya disebutkan 5 kali dalam Al-Qur'an", "The word adhan and its derivatives appear 5 times in the Qur'an"],
                    ["C", "Seluruh bacaan adzan dibentuk hanya dari 17 huruf hijaiyah yang berbeda", "The whole adhan uses only 17 distinct Arabic letters"],
                    ["D", "Bacaan adzan terdiri dari 9 pengulangan kalimat", "The adhan consists of 9 repeated sentences"]
                ],
                answer: "D",
                why_id: "Infografis materi menyebut: diawali & diakhiri nama Allah, kata adzan 5 kali dalam Al-Qur'an (5 waktu), 17 huruf hijaiyah (17 rakaat), 12 kalimat dan 12 huruf pada kalimat penutup (12 bulan). Hitungan “50 kata” juga dikenal luas dalam pembahasan keajaiban angka adzan. “9 pengulangan kalimat” tidak termasuk. Catatan: hitungan-hitungan ini adalah renungan (tadabbur), bukan dalil syar‘i.",
                why_en: "The infographic lists: begins & ends with Allah's name, the word adhan 5 times in the Qur'an (5 prayers), 17 letters (17 rak‘ahs), 12 phrases and 12 letters in the closing phrase (12 months). The “50 words” count is also widely cited in writings on the adhan's numerical wonders. “9 repeated sentences” is not among them. Note: such counts are reflections, not legal proofs.",
                ref: "Infografis Pertemuan 2 — “Keajaiban Struktur Lafaz”"
            },
            {
                n: 5, formNo: 7,
                q_id: "Berdasarkan hadits riwayat Muslim, pahala bagi orang yang menyimak muadzin lalu membaca syahadat (dan “radhītu billāhi rabban…”) adalah…",
                q_en: "Per Muslim, the reward for one who hears the muezzin and then says the shahādah (and “raḍītu billāhi rabban…”) is…",
                options: [
                    ["A", "Diampuni dosa-dosanya", "His sins are forgiven"],
                    ["B", "Diberikan kekayaan berlimpah", "Abundant wealth"],
                    ["C", "Dihindarkan dari kemiskinan", "Protection from poverty"],
                    ["D", "Dicatat pahala seperti sholat semalam suntuk", "Reward of praying all night"]
                ],
                answer: "A",
                why_id: "“…ghufira lahu dzanbuhu” — diampuni dosanya.",
                why_en: "“…ghufira lahu dhanbuhu” — his sins are forgiven.",
                ref: "HR. Muslim no. 386"
            },
            {
                n: 6, formNo: 8,
                q_id: "Apa yang dimaksud dengan kedudukan Al-Wasilah yang dianjurkan dimohonkan bagi Nabi Muhammad ﷺ setelah adzan?",
                q_en: "What is al-Wasīlah, which we ask for the Prophet ﷺ after the adhan?",
                options: [
                    ["A", "Pintu gerbang utama menuju surga", "The main gate of Paradise"],
                    ["B", "Telaga di surga yang airnya manis", "A sweet-water pool in Paradise"],
                    ["C", "Kedudukan tertinggi di surga yang hanya diperoleh oleh satu hamba Allah", "The highest rank in Paradise, for only one servant of Allah"],
                    ["D", "Mahkota emas yang dipakai para nabi pada hari kiamat", "A golden crown worn by prophets"]
                ],
                answer: "C",
                why_id: "Nabi ﷺ bersabda bahwa al-wasilah adalah satu kedudukan di surga yang tidak layak kecuali bagi satu hamba Allah, dan beliau berharap dialah hamba itu; siapa yang memohonkannya untuk beliau, ia berhak mendapat syafaat.",
                why_en: "The Prophet ﷺ said al-Wasīlah is a station in Paradise befitting only one servant of Allah, and he hoped to be that servant; whoever asks it for him will be granted his intercession.",
                ref: "HR. Muslim no. 384; Al-Bukhari no. 614"
            },
            {
                n: 7, formNo: 9, verse: "5:6",
                q_id: "Berdasarkan Surah Al-Ma'idah ayat 6, anggota tubuh yang wajib diusap (bukan dibasuh) saat berwudhu adalah…",
                q_en: "Per al-Mā'idah 5:6, the body part that is wiped (not washed) in wudu is…",
                options: [
                    ["A", "Wajah", "Face"],
                    ["B", "Tangan sampai siku", "Hands to the elbows"],
                    ["C", "Kepala", "Head"],
                    ["D", "Kaki sampai mata kaki", "Feet to the ankles"]
                ],
                answer: "C",
                why_id: "“Wamsaḥū biru'ūsikum” — dan usaplah kepalamu. Wajah dan tangan dibasuh (ghusl); kaki juga dibasuh.",
                why_en: "“Wamsaḥū biru'ūsikum” — and wipe your heads. Face and hands are washed; the feet are washed too.",
                ref: "QS. Al-Ma'idah [5]: 6"
            },
            {
                n: 8, formNo: 10,
                q_id: "Sahabat Nabi yang memperagakan tata cara wudhu Rasulullah ﷺ secara sempurna (dalam materi) adalah…",
                q_en: "The Companion who demonstrated the Prophet's ﷺ complete wudu (in the material) is…",
                options: [
                    ["A", "Utsman bin Affan RA", "‘Uthmān ibn ‘Affān"],
                    ["B", "Ali bin Abi Thalib RA", "‘Alī ibn Abī Ṭālib"],
                    ["C", "Umar bin Khattab RA", "‘Umar ibn al-Khaṭṭāb"],
                    ["D", "Abu Bakar Ash-Shiddiq RA", "Abū Bakr aṣ-Ṣiddīq"]
                ],
                answer: "A",
                why_id: "Utsman r.a. meminta air lalu berwudhu tiga kali-tiga kali dan berkata: “Aku melihat Rasulullah ﷺ berwudhu seperti wudhuku ini.”",
                why_en: "‘Uthmān called for water, washed each part three times and said: “I saw the Messenger of Allah ﷺ perform wudu like this wudu of mine.”",
                ref: "HR. Al-Bukhari no. 159; Muslim no. 226"
            },
            {
                n: 9, formNo: 11,
                q_id: "Perumpamaan Ghurran Muhajjalin bagi umat Nabi Muhammad ﷺ pada hari kiamat diibaratkan seperti…",
                q_en: "The likeness of “ghurran muḥajjalīn” for the Prophet's ﷺ ummah on the Day of Judgement is…",
                options: [
                    ["A", "Mahkota bercahaya yang dikenakan para raja", "A shining crown worn by kings"],
                    ["B", "Bercak putih pada jidat dan kaki kuda hitam yang menambah keindahannya", "White blazes on the forehead and legs of a black horse"],
                    ["C", "Bintang yang bersinar paling terang di langit malam", "The brightest star"],
                    ["D", "Pakaian putih bersih tanpa noda sedikit pun", "Spotless white clothing"]
                ],
                answer: "B",
                why_id: "Nabi ﷺ bertanya: bukankah seseorang yang punya kuda bertanda putih di dahi dan kakinya di antara kuda-kuda hitam pekat akan mengenali kudanya? Demikianlah umatnya dikenali dari bekas wudhu.",
                why_en: "The Prophet ﷺ asked: would not a man with white-blazed, white-footed horses among jet-black horses recognise his own? So will his ummah be known by the traces of wudu.",
                ref: "HR. Muslim no. 249; lihat juga Al-Bukhari no. 136, Muslim no. 246"
            },
            {
                n: 10, formNo: 12,
                q_id: "Jika seorang hamba berwudhu dengan sempurna lalu membaca syahadat setelah wudhu, keutamaan khusus yang dijanjikan adalah…",
                q_en: "If one performs wudu perfectly and then says the shahādah, the special reward promised is…",
                options: [
                    ["A", "Dibukakan baginya 8 pintu surga dan bebas masuk dari pintu mana saja", "The 8 gates of Paradise are opened; he may enter by any"],
                    ["B", "Langsung diangkat menjadi kekasih Allah (Waliyullah)", "Made a walī of Allah"],
                    ["C", "Dikabulkan 100 doa yang dipanjatkannya hari itu", "100 supplications answered that day"],
                    ["D", "Dijaga dari godaan setan selama 24 jam", "Protected from Shayṭān for 24 hours"]
                ],
                answer: "A",
                why_id: "“…futiḥat lahu abwābul-jannatith-thamāniyah, yadkhulu min ayyihā syā'” — dibukakan delapan pintu surga, ia masuk dari mana saja yang ia kehendaki.",
                why_en: "“…the eight gates of Paradise are opened for him; he may enter through whichever he wishes.”",
                ref: "HR. Muslim no. 234"
            }
        ]
    }
];

/* ---------- Q&A from the WhatsApp group (answers given by the Ustadz) ---------- */
const QA = [
    {
        id: "qa1",
        q_id: "Setelah mandi junub, apakah harus berwudhu lagi sebelum shalat, atau mandi junub sudah menggantikan wudhu?",
        q_en: "After ghusl for janābah, must one perform wudu again before praying, or does the ghusl replace wudu?",
        a_id: "Urutan mandi junub yang sempurna: mencuci tangan, membersihkan kemaluan, lalu berwudhu, baru kemudian mandi. Jika wudhu di awal mandi itu belum batal, tidak perlu wudhu lagi di akhir.",
        a_en: "The complete order of ghusl: wash the hands, clean the private parts, then perform wudu, and then bathe. If that wudu at the start has not been broken, there is no need to repeat it at the end."
    },
    {
        id: "qa2",
        q_id: "Keutamaan menjawab adzan hanya untuk adzan yang didengar langsung. Bagaimana dengan kami di luar negeri yang hanya mendengar adzan dari HP atau jam adzan di rumah?",
        q_en: "The virtue of answering the adhan is for an adhan heard live. What about those of us abroad who only hear it from a phone or an adhan clock at home?",
        a_id: "Sebaiknya sering hadir di masjid untuk mendapatkan keutamaan menjawab adzan. Ada kaidah umum “al-ajru ma‘a qadril-masyaqqah” — besarnya pahala sesuai besarnya kesulitan; di negeri minoritas Muslim kesempatan mendengar adzan lebih sulit didapat. Adzan juga tidak hanya di masjid: jika rumah jauh dari masjid, boleh mengumandangkan adzan di rumah untuk shalat berjamaah bersama keluarga, dan tetap mendapat keutamaan mendengar dan menjawab adzan.",
        a_en: "Try to attend the masjid often to gain the virtue of answering the adhan. There is a general maxim, “the reward is according to the hardship”; in Muslim-minority countries the chance to hear the adhan is harder to come by. The adhan is also not limited to the masjid: if you live far from one, you may call the adhan at home and pray in congregation with your family, and you still gain the virtue of hearing and answering it."
    },
    {
        id: "qa3",
        q_id: "Maaf, saya ada kebingungan dalam menerima info tentang waktu syuruq dan awal Dhuha. Dari satu sumber, ada info tentang waktu terbit, lalu ±15 menit kemudian syuruq/Dhuha. Shalat syuruqnya pada jam berapa?",
        q_en: "I'm confused about the times of syurūq and the start of Ḍuḥā. One source gives the sunrise time, then syurūq/Ḍuḥā about 15 minutes later. At what time is the syurūq prayer?",
        a_id: "Syuruq = waktu terbit matahari, dan waktu syuruq adalah waktu terlarang shalat. Waktu-waktu terlarang shalat adalah: saat syuruq (matahari terbit), saat matahari di atas kepala, dan saat cahaya matahari menguning menjelang Maghrib. Shalat sunnah syuruq atau shalat Dhuha awal dilaksanakan sekitar 10–15 menit setelah waktu syuruq — ikuti jadwal shalat setempat. Adapun shalat sunnah mutlak adalah shalat sunnah 2 rakaat yang bisa dilakukan kapan saja, di luar waktu-waktu terlarang tersebut.",
        a_en: "Syurūq means sunrise, and the time of sunrise is a time when prayer is forbidden. The forbidden times are: at sunrise, when the sun is directly overhead, and when the sunlight turns yellow before Maghrib. The syurūq prayer, i.e. early Ḍuḥā, is prayed about 10–15 minutes after sunrise — follow your local prayer timetable. As for a general voluntary prayer (sunnah muṭlaqah), it is 2 rak‘ahs that may be prayed at any time outside those forbidden times."
    }
];

/* ---------- Sessions: YouTube recordings & infographics ----------
   infographic: relative path to an image in the same folder (null = not available yet)
------------------------------------------------------------------ */
const SESSIONS = [
    {
        n: 1, quiz: "kuis1",
        youtubeId: "3ULCR6VJK8g",
        infographic: null,   // add e.g. "infografis-pertemuan-1.jpg" when available
        en: { title: "Session 1 — Improving the Quality of Deeds & the Reality of Worship", infoMissing: "Session 1 infographic not added yet." },
        id: { title: "Pertemuan 1 — Memperbaiki Kualitas Amal & Hakikat Ibadah", infoMissing: "Infografis pertemuan 1 belum ditambahkan." }
    },
    {
        n: 2, quiz: "kuis2",
        youtubeId: "tGSU-rl0PFI",
        infographic: "infografis-pertemuan-2.jpg",
        en: { title: "Session 2 — The Greatness of the Adhan & Wudu", infoMissing: "" },
        id: { title: "Pertemuan 2 — Keagungan Adzan dan Wudhu", infoMissing: "" }
    }
];

const POSTER = {
    image: "poster-kelas-angkatan-2.jpg",
    en: { title: "Class Poster — Angkatan 2", caption: "Online via Zoom · Wednesday 08.30–09.30 WIB or Monday 20.00–21.00 WIB · 9 sessions · Recordings: YouTube playlist (link below) · WA 0812 1088 7070" },
    id: { title: "Poster Kelas — Angkatan 2", caption: "Online via Zoom · Rabu 08.30–09.30 WIB atau Senin 20.00–21.00 WIB · 9 pertemuan · Rekaman: playlist YouTube (tautan di bawah) · WA 0812 1088 7070" }
};

const MEDIA_LABELS = {
    en: { group: "Recordings & Infographics", recording: "Lesson recording", watch: "Watch the lesson recording", infographic: "Summary infographic", openYT: "Open on YouTube", enlarge: "Click to enlarge", playlist: "Full playlist" },
    id: { group: "Rekaman & Infografis", recording: "Rekaman pelajaran", watch: "Tonton rekaman pelajaran", infographic: "Infografis ringkasan", openYT: "Buka di YouTube", enlarge: "Klik untuk memperbesar", playlist: "Playlist lengkap" }
};

/* ---------- "About the class" pop-up (opens from the page title, like "About" in index.html) ---------- */
const ABOUT = {
    en: {
        title: "About the Class",
        hint: "Tap the title for details about the class",
        paras: [
            "Have we ever recited <em>Alḥamdu lillāhi Rabbil-‘ālamīn</em> without truly taking in its meaning? Have our tongues said the takbīr, the supplications and the praise of Allah while our hearts and minds wandered elsewhere?",
            "Prayer is not only movements and recitations. Within it are praise, supplication, glorification, servitude, and a beautiful conversation between a servant and his Lord.",
            "<strong>Kelas Tadabbur Bacaan Shalat — Angkatan 2</strong> helps us understand the meaning of the prayer recitations in depth, so our worship becomes more meaningful, our hearts more present, and we can taste <em>khushū‘</em> and the sweetness of prayer.",
            "<strong>Online via Zoom · 9 sessions</strong> — every Wednesday 08.30–09.30 WIB or Monday 20.00–21.00 WIB. Taught by <strong>Ustadz Muhammad Setiawan</strong>, Ma'had Virtual At-Tabi'in Depok. More than 100 participants took part in the first cohort."
        ]
    },
    id: {
        title: "Tentang Kelas",
        hint: "Ketuk judul untuk keterangan tentang kelas",
        paras: [
            "Pernahkah kita membaca <em>Alhamdulillahi Rabbil ‘alamin</em>, tetapi belum benar-benar meresapi maknanya? Pernahkah lisan kita mengucapkan takbir, doa dan pujian kepada Allah, sementara hati dan pikiran justru melayang ke mana-mana?",
            "Padahal, shalat bukan sekadar gerakan dan bacaan. Di dalamnya ada pujian, doa, pengagungan, penghambaan, dan dialog indah antara seorang hamba dengan Rabb-nya.",
            "<strong>Kelas Tadabbur Bacaan Shalat Angkatan 2</strong> mengajak kita memahami makna bacaan shalat secara mendalam, agar ibadah semakin bermakna, hati lebih hadir, dan kita bisa merasakan kekhusyukan serta kelezatan dalam shalat.",
            "<strong>Online via Zoom · 9 kali pertemuan</strong> — setiap Rabu pukul 08.30–09.30 WIB atau Senin 20.00–21.00 WIB. Bersama <strong>Ustadz Muhammad Setiawan</strong>, Ma'had Virtual At-Tabi'in Depok. Lebih dari 100 peserta telah mengikuti angkatan pertama."
        ]
    }
};

/* ---------- Footer (same style as Arrahman_Umrah.html) ---------- */
const FOOTER = {
    en: "With kind permission of Ustadz Muhammad Setiawan — Kelas Tadabbur Bacaan Shalat — Ma'had Virtual At-Tabi'in Depok",
    id: "Dengan izin Ustadz Muhammad Setiawan — Kelas Tadabbur Bacaan Shalat — Ma'had Virtual At-Tabi'in Depok",
    hijriFallback: 1448,
    hijriSuffix: { en: "AH", id: "H" },
    gregSuffix: { en: "AD", id: "M" }
};

/* ---------- Closing du'a (same as index.html / Arrahman_Umrah.html, worded for this class) ---------- */
const CLOSING = {
    en: [
        "We humbly ask Allah to accept this effort from us, forgive any human shortcomings or errors within these pages, and make it a source of benefit for all students of knowledge (<em>ṭullāb al-ʿilm</em>, <span class=\"ar-word\" lang=\"ar\" dir=\"rtl\">طُلَّابُ الْعِلْمِ</span>).",
        "Feedback and advice are always welcomed as we strive to improve."
    ],
    id: [
        "Dengan rendah hati kami memohon kepada Allah agar menerima usaha ini dari kami, mengampuni segala kekurangan dan kesalahan manusiawi di dalam halaman-halaman ini, serta menjadikannya sumber manfaat bagi seluruh penuntut ilmu (<span class=\"ar-word\" lang=\"ar\" dir=\"rtl\">طُلَّابُ الْعِلْمِ</span>, <em>ṭullāb al-ʿilm</em>).",
        "Masukan dan saran selalu kami sambut dengan senang hati demi perbaikan yang berkelanjutan."
    ]
};

/* ---------- Lesson transcripts (PDF files in the same folder; open in a new tab) ---------- */
const TRANSCRIPTS = [
    {
        n: 3,
        file: "Transkrip-Pertemuan-3-Dahsyatnya-Niat.pdf",
        pages: 27,
        id: {
            title: "Pertemuan 3 — Dahsyatnya Niat",
            date: "Rabu, 10 Desember 2026",
            topics: "Rukun & syarat ibadah · refleksi adzan & shalat berjamaah · niat dalam Mazhab Syafi'i (Safinatun Najah) · hadits-hadits tentang niat · tiga golongan pertama yang masuk neraka · empat golongan manusia · tanya jawab (jamak, qashar, niat)"
        },
        en: {
            title: "Session 3 — The Power of Intention",
            date: "Wednesday, 10 December 2026",
            topics: "Pillars & conditions of worship · review of the adhan & congregational prayer · intention in the Shafi'i school (Safinat an-Najah) · hadiths on intention · the first three into the Fire · the four kinds of people · Q&A (combining, shortening, intention)"
        }
    }
];
