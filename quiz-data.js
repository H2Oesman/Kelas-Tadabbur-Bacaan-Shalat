/* =====================================================================
   quiz-data.js — Semua variabel / All variables
   Kelas Tadabbur Bacaan Shalat — Angkatan 2
   Kunci Jawaban Kuis Pertemuan 1 & 2 / Answer Key for Quizzes 1 & 2
   ===================================================================== */

/* ---------- Page meta ---------- */
const PAGE_META = {
    en: {
        title: "Tadabbur of the Prayer Recitations",
        subtitle: "Class 2 · Ustadh Muhammad Setiawan · Ma'had Virtual At-Tabi'in Depok",
        tocTitle: "Table of Contents",
        tocClickable: "Start Here",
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
        qaWord: "questions answered by the Ustadh",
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
        note: "Tap an option to check it, or use the “Show answer” button. Answers are drawn from the class materials (slides, summary infographic and syllabus). The Arabic of every ayah was checked against the Uthmani mushaf. Hadith references were checked; where scholars differ on a grading, that difference is noted. Please ask the Ustadh about anything unclear."
    },
    id: {
        title: "Tadabbur Bacaan Shalat",
        subtitle: "Angkatan 2 · Ustadz Muhammad Setiawan · Ma'had Virtual At-Tabi'in Depok",
        tocTitle: "Daftar Isi",
        tocClickable: "Mulai di Sini",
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
    quiz3: "https://forms.gle/MP2Lr4m4XHh7g7tBA",
    quiz4: "https://forms.gle/RpsKavPszaXJAFrU6",
    recording4: "https://youtu.be/Ex-fJAbJCfU",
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
    "https://forms.gle/GmgbLX8C4uNnZxev7": "https://docs.google.com/forms/d/e/1FAIpQLSd3JBiVzh6l7-SkdCDBIBiGQIcc5gSZNMaXKzvmunxzTs2ggg/viewform?embedded=true",
    "https://forms.gle/MP2Lr4m4XHh7g7tBA": "https://docs.google.com/forms/d/e/1FAIpQLSe8RJEKf3zJbH4nbELGJLSRYZ1rxad7Fs0m8diJaVSqBi0z7g/viewform?embedded=true",
    "https://forms.gle/RpsKavPszaXJAFrU6": "https://docs.google.com/forms/d/e/1FAIpQLScHBEfQZoKRcFEvbAyhz2DuPico-OItoratOarUZ_KnppOUDQ/viewform?embedded=true"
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
            en: "<strong>The middle prayer (aṣ-ṣalāt al-wusṭā)</strong>, according to the majority of scholars, is the <strong>‘Aṣr prayer</strong>. It is called “middle” because it sits in the middle of the five daily prayers. The evidence: on the day of al-Aḥzāb the Prophet ﷺ said, “They kept us from the middle prayer, the ‘Aṣr prayer…” (Muslim no. 627; see also al-Bukhārī no. 6396). Some scholars held other views, such as Fajr; please ask the Ustadh for more."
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
                why_en: "This answer follows the Session 1 slide: charity falls into Allah's “hand” before it reaches the asker, so she wanted it to be the best and fragrant — an example of iḥsān and itqān. Source note: the words “charity falls into Allah's hand before the asker's” are reported from Ibn Mas‘ūd (aṭ-Ṭabarānī, al-Mu‘jam al-Kabīr; al-Haythamī said its narrators are reliable). A version from ‘Ā'ishah attributed to the Prophet ﷺ also exists, but its chain is discussed. We could not find the source of the report of ‘Ā'ishah perfuming her charity money — please ask the Ustadh.",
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
                why_en: "“Aḍā‘uṣ-ṣalāh” (they neglected prayer): Ibn Kathīr reports from Ibn Mas‘ūd and some of the Salaf that it means delaying prayer from its time, not abandoning it altogether; other scholars said it means abandoning prayer. Option B (“delaying until near the end of its time”) is closest to the first view and is what the material intends — though Ibn Mas‘ūd's wording is stronger: delaying until the time has passed. This is a difference among the scholars of tafsir; please ask the Ustadh for more.",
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
    },
    {
        "key": "kuis3",
        "link": "https://forms.gle/MP2Lr4m4XHh7g7tBA",
        "recording": null,
        "transcript": 3,
        "en": {
            "title": "Quiz 3 — The Power of Intention"
        },
        "id": {
            "title": "Kuis 3 — Dahsyatnya Niat"
        },
        "questions": [
            {
                "n": 1,
                "q_id": "Apakah kedudukan niat dalam ibadah shalat?",
                "q_en": "What is the status of the intention (niyyah) in the prayer?",
                "options": [
                    [
                        "A",
                        "Syarat sah shalat",
                        "A condition for the prayer's validity"
                    ],
                    [
                        "B",
                        "Rukun shalat",
                        "A pillar of the prayer"
                    ],
                    [
                        "C",
                        "Sunnah muakkadah",
                        "An emphasised sunnah"
                    ],
                    [
                        "D",
                        "Syarat wajib shalat",
                        "A condition for the prayer being obligatory"
                    ]
                ],
                "answer": "B",
                "why_id": "Ustadz menegaskan niat adalah rukun pertama shalat (Pertemuan 3), dan mengulanginya saat menjawab pertanyaan di Pertemuan 4: “Niat itu rukun, Pak!” Ini pendapat madzhab Syafi'i yang menjadi rujukan kelas. Catatan: sebagian ulama (antara lain madzhab Hanafi) menggolongkan niat sebagai syarat; keduanya sepakat shalat tidak sah tanpa niat.",
                "why_en": "The Ustadh stated that the intention is the first pillar of the prayer (Session 3), and repeated it when answering a question in Session 4: “The intention is a pillar.” This is the Shafi'i view the class follows. Note: some scholars (including the Hanafi school) class the intention as a condition; all agree the prayer is not valid without it.",
                "ref": "Transkrip Pertemuan 3 & 4"
            },
            {
                "n": 2,
                "q_id": "Apakah perbedaan mendasar antara rukun dan syarat sah dalam ibadah shalat?",
                "q_en": "What is the basic difference between a pillar and a condition of validity in the prayer?",
                "options": [
                    [
                        "A",
                        "Rukun dilaksanakan sebelum shalat, sedangkan syarat saat shalat",
                        "Pillars are done before the prayer, conditions during it"
                    ],
                    [
                        "B",
                        "Syarat wajib dikerjakan berurutan, sedangkan rukun tidak harus berurutan",
                        "Conditions must be done in order, pillars need not be"
                    ],
                    [
                        "C",
                        "Rukun merupakan bagian/internal dari ibadah, sedangkan syarat di luar ibadah",
                        "A pillar is a part of the act of worship itself; a condition lies outside it"
                    ],
                    [
                        "D",
                        "Rukun boleh ditinggalkan jika lupa, sedangkan syarat wajib ada",
                        "A pillar may be left out if forgotten, a condition must be present"
                    ]
                ],
                "answer": "C",
                "why_id": "Keduanya menentukan sah tidaknya ibadah; bedanya, rukun adalah bagian dari ibadah itu sendiri (mis. takbiratul ihram), sedangkan syarat berada di luarnya (mis. wudhu, menutup aurat, menghadap kiblat).",
                "why_en": "Both decide whether the worship is valid; the difference is that a pillar is part of the worship itself (e.g. the opening takbir), while a condition lies outside it (e.g. wudu, covering the ʿawrah, facing the qiblah).",
                "ref": "Transkrip Pertemuan 3"
            },
            {
                "n": 3,
                "q_id": "Sahabat Rasul yang buta dan sudah tua yang meminta izin untuk tidak shalat berjamaah di masjid tetapi tetap diperintahkan hadir selama mendengar azan adalah…",
                "q_en": "The elderly blind Companion who asked permission to miss congregational prayer at the mosque, but was told to come as long as he could hear the adhan, was…",
                "options": [
                    [
                        "A",
                        "Abdullah bin Mas'ud RA",
                        "ʿAbdullāh ibn Masʿūd"
                    ],
                    [
                        "B",
                        "Bilal bin Rabah RA",
                        "Bilāl ibn Rabāḥ"
                    ],
                    [
                        "C",
                        "Ali bin Abi Thalib RA",
                        "ʿAlī ibn Abī Ṭālib"
                    ],
                    [
                        "D",
                        "Abdullah bin Ummi Maktum RA",
                        "ʿAbdullāh ibn Umm Maktūm"
                    ]
                ],
                "answer": "D",
                "why_id": "Ibnu Ummi Maktum r.a. mengajukan alasan: sudah tua, sakit-sakitan, buta, rumahnya jauh, tidak ada penuntun, dan jalannya penuh semak. Nabi ﷺ bertanya, “Apakah engkau mendengar azan?” Ia menjawab ya. Beliau bersabda, “Maka datangilah.”",
                "why_en": "Ibn Umm Maktūm gave his reasons: old, often ill, blind, living far away, with no one to lead him, and a path full of brush. The Prophet ﷺ asked, “Do you hear the call?” He said yes. The Prophet said, “Then answer it.”",
                "ref": "HR. Abu Dawud no. 552; HR. Muslim no. 653"
            },
            {
                "n": 4,
                "q_id": "Bagaimanakah pandangan para sahabat Nabi ﷺ di zaman Rasulullah terhadap orang laki-laki yang enggan shalat berjamaah di masjid tanpa uzur?",
                "q_en": "How did the Companions, in the Prophet's ﷺ time, view a man who avoided congregational prayer at the mosque without an excuse?",
                "options": [
                    [
                        "A",
                        "Dianggap orang yang sedang khilaf",
                        "As someone making an honest mistake"
                    ],
                    [
                        "B",
                        "Dianggap sebagai orang munafik yang jelas kemunafikannya",
                        "As a hypocrite whose hypocrisy was plain"
                    ],
                    [
                        "C",
                        "Dianggap orang yang mencari keringanan (rukhshah)",
                        "As someone taking a concession (rukhṣah)"
                    ],
                    [
                        "D",
                        "Dianggap sebagai orang awam yang belum paham hukum",
                        "As a layman who did not yet know the ruling"
                    ]
                ],
                "answer": "B",
                "why_id": "Abdullah bin Mas'ud r.a. berkata bahwa tidak ada yang tertinggal dari shalat berjamaah kecuali orang munafik yang jelas kemunafikannya, bahkan orang sakit pun dipapah dua orang hingga berdiri di shaf.",
                "why_en": "ʿAbdullāh ibn Masʿūd said that no one stayed away from congregational prayer except a hypocrite whose hypocrisy was known; even a sick man would be brought, supported between two men, until he stood in the row.",
                "ref": "HR. Muslim no. 654"
            },
            {
                "n": 5,
                "q_id": "Dalam Surah Az-Zumar ayat 65, Allah ﷻ menegaskan bahwa jika seseorang berbuat syirik (termasuk syirik dalam niat/riya), maka akibatnya adalah…",
                "q_en": "In Surah Az-Zumar, verse 65, Allah states that if someone commits shirk (including shirk in intention, i.e. showing off), the result is…",
                "options": [
                    [
                        "A",
                        "Terhapus seluruh amal perbuatannya dan menjadi orang merugi",
                        "All their deeds are wiped out and they are among the losers"
                    ],
                    [
                        "B",
                        "Pahala amalnya dikurangi setengah",
                        "The reward of their deeds is halved"
                    ],
                    [
                        "C",
                        "Amalnya ditangguhkan hingga ia bertaubat",
                        "Their deeds are held back until they repent"
                    ],
                    [
                        "D",
                        "Wajib membayar fidyah dan kaffarah",
                        "They must pay fidyah and kaffārah"
                    ]
                ],
                "answer": "A",
                "why_id": "“La'in asyrakta layaḥbaṭanna ‘amaluka wa latakūnanna minal-khāsirīn” — jika engkau mempersekutukan Allah, niscaya terhapuslah amalmu dan engkau termasuk orang yang merugi. Yang diajak bicara adalah Rasulullah ﷺ, untuk menunjukkan betapa berbahayanya syirik; riya termasuk syirik yang tersembunyi.",
                "why_en": "“If you associate partners with Allah, your deeds will surely become worthless and you will surely be among the losers.” It is addressed to the Prophet ﷺ himself, to show how grave shirk is; showing off (riyāʾ) is a hidden form of it.",
                "ref": "QS. Az-Zumar [39]: 65"
            },
            {
                "n": 6,
                "q_id": "Berdasarkan hadis riwayat At-Tirmidzi tentang 4 golongan manusia dalam hal harta dan ilmu, siapakah yang berada pada kedudukan paling utama?",
                "q_en": "Per the hadith in At-Tirmidhī about the four kinds of people regarding wealth and knowledge, who holds the highest rank?",
                "options": [
                    [
                        "A",
                        "Hamba yang diberi ilmu tetapi tidak diberi harta",
                        "A servant given knowledge but not wealth"
                    ],
                    [
                        "B",
                        "Hamba yang diberi harta dan ilmu lalu bertakwa dan memanfaatkan hartanya dengan benar",
                        "A servant given wealth and knowledge who fears Allah and uses the wealth rightly"
                    ],
                    [
                        "C",
                        "Hamba yang tidak diberi harta maupun ilmu namun rajin beribadah",
                        "A servant given neither wealth nor knowledge but diligent in worship"
                    ],
                    [
                        "D",
                        "Hamba yang kaya raya dan sering membagikan hartanya tanpa ilmu",
                        "A rich servant who often gives away wealth without knowledge"
                    ]
                ],
                "answer": "B",
                "why_id": "Golongan pertama: diberi harta dan ilmu, bertakwa kepada Rabb-nya dengan hartanya, menyambung silaturahmi, dan mengetahui hak Allah di dalamnya — “fa hādzā bi-afḍalil-manāzil”, inilah kedudukan paling utama.",
                "why_en": "The first kind: given wealth and knowledge, fearing his Lord in it, keeping family ties, and knowing Allah's right in it — “this is the best of ranks.”",
                "ref": "HR. At-Tirmidzi no. 2325; Ibnu Majah no. 4228"
            },
            {
                "n": 7,
                "q_id": "Mengapa hamba golongan kedua (diberi ilmu tetapi tidak diberi harta) bisa mendapatkan pahala yang sama dengan golongan pertama yang kaya dan dermawan?",
                "q_en": "Why can the servant of the second kind (given knowledge but not wealth) earn the same reward as the first, rich and generous one?",
                "options": [
                    [
                        "A",
                        "Karena ia rajin berpuasa sunnah",
                        "Because he often fasts voluntary fasts"
                    ],
                    [
                        "B",
                        "Karena ia meminjam uang untuk bersedekah",
                        "Because he borrows money to give in charity"
                    ],
                    [
                        "C",
                        "Karena ia mendoakan keburukan bagi hamba yang kaya",
                        "Because he prays for harm to the rich servant"
                    ],
                    [
                        "D",
                        "Karena niatnya yang jujur dan benar diikat oleh ilmunya",
                        "Because his honest, sound intention is anchored by his knowledge"
                    ]
                ],
                "answer": "D",
                "why_id": "Ia “ṣādiqun-niyyah” — jujur niatnya: “Andai aku punya harta, aku akan beramal seperti si fulan.” Maka “fahuwa biniyyatihi fa ajruhumā sawā'” — dengan niatnya, pahala keduanya sama. Ustadz menekankan: ilmulah yang meluruskan niat.",
                "why_en": "He is “true in intention”: “If I had wealth, I would do as so-and-so does.” So “by his intention, their reward is the same.” The Ustadh stressed that it is knowledge that sets the intention right.",
                "ref": "HR. At-Tirmidzi no. 2325; Ibnu Majah no. 4228"
            },
            {
                "n": 8,
                "q_id": "Di manakah tempat niat yang sesungguhnya dan menjadi penentu sahnya ibadah?",
                "q_en": "Where does the intention truly reside, the one that decides whether worship is valid?",
                "options": [
                    [
                        "A",
                        "Di lisan",
                        "On the tongue"
                    ],
                    [
                        "B",
                        "Di pikiran",
                        "In the mind"
                    ],
                    [
                        "C",
                        "Di hati",
                        "In the heart"
                    ],
                    [
                        "D",
                        "Pada gerakan takbiratul ihram",
                        "In the movement of the opening takbir"
                    ]
                ],
                "answer": "C",
                "why_id": "Niat tempatnya di hati. Contoh dari Ustadz: jika lisan keliru mengucapkan “zuhur” padahal hati berniat shalat subuh, yang berlaku adalah niat di hati. Dalam madzhab Syafi'i melafalkan niat hukumnya sunnah, untuk menguatkan niat di hati.",
                "why_en": "The intention resides in the heart. The Ustadh's example: if the tongue mistakenly says “Ẓuhr” while the heart intends Fajr, the intention in the heart counts. In the Shafi'i school saying the intention aloud is recommended, to support the intention in the heart.",
                "ref": "Transkrip Pertemuan 3"
            },
            {
                "n": 9,
                "q_id": "Untuk shalat fardhu (seperti shalat Zuhur), berapakah kata minimal yang harus ada dalam lafaz niat menurut aturan rinci Mazhab Syafi'i?",
                "q_en": "For an obligatory prayer (such as Ẓuhr), what is the minimum number of words in the spoken intention under the detailed rules of the Shafi'i school?",
                "options": [
                    [
                        "A",
                        "1 kata (Ushalli)",
                        "1 word (uṣallī)"
                    ],
                    [
                        "B",
                        "2 kata (Ushalli + Nama Shalat)",
                        "2 words (uṣallī + name of the prayer)"
                    ],
                    [
                        "C",
                        "3 kata (Ushalli + Fardha + Nama Shalat)",
                        "3 words (uṣallī + farḍa + name of the prayer)"
                    ],
                    [
                        "D",
                        "5 kata lengkap dengan rakaat dan kiblat",
                        "5 words, with the rak'ahs and the qiblah"
                    ]
                ],
                "answer": "C",
                "why_id": "Safinatun Najah: untuk shalat fardhu wajib ada qashdul-fi'l (“ushalli”), ta'yin (“zhuhri”) dan fardhiyyah (“fardha”) — cukup “Ushalli fardha zhuhri”. Tambahan jumlah rakaat, menghadap kiblat, dst. tidak wajib. Shalat sunnah yang terikat waktu cukup 2 komponen, sunnah mutlak cukup “ushalli”.",
                "why_en": "Safīnat an-Najāh: an obligatory prayer needs the intent to do it (“uṣallī”), its identity (“ẓuhri”) and its obligatoriness (“farḍa”) — “Uṣallī farḍa ẓ-ẓuhri” is enough. Adding the number of rak'ahs, facing the qiblah, etc. is not required. A timed voluntary prayer needs two parts; a general voluntary prayer just “uṣallī”.",
                "ref": "Safinatun Najah; Transkrip Pertemuan 3"
            },
            {
                "n": 10,
                "q_id": "Menjaga keikhlasan niat harus dilakukan pada tiga keadaan, yaitu…",
                "q_en": "Keeping the intention sincere must be done at three points, namely…",
                "options": [
                    [
                        "A",
                        "Sebelum beramal, ketika beramal, dan setelah beramal",
                        "Before the deed, during it, and after it"
                    ],
                    [
                        "B",
                        "Saat azan, saat iqamah, dan saat takbir",
                        "At the adhan, the iqamah and the takbir"
                    ],
                    [
                        "C",
                        "Di masjid, di rumah, dan di tempat kerja",
                        "At the mosque, at home and at work"
                    ],
                    [
                        "D",
                        "Ketika sehat, ketika sakit, dan ketika safar",
                        "In health, in illness and while travelling"
                    ]
                ],
                "answer": "A",
                "why_id": "“Niat ini harus kita jaga di awal, di tengah, dan di akhir.” Di tengah: jangan memperbagus shalat karena dilihat orang yang dihormati. Di akhir: jangan menceritakan ibadah demi pujian, agar amal tidak gugur.",
                "why_en": "“We must guard this intention at the start, in the middle and at the end.” In the middle: don't beautify the prayer because someone you respect is watching. At the end: don't tell people about your worship to be praised, so the deed is not lost.",
                "ref": "Transkrip Pertemuan 3"
            }
        ]
    },
    {
        "key": "kuis4",
        "link": "https://forms.gle/RpsKavPszaXJAFrU6",
        "recording": "https://youtu.be/Ex-fJAbJCfU",
        "transcript": 4,
        "en": {
            "title": "Quiz 4 — Takbir and the Opening Supplication"
        },
        "id": {
            "title": "Kuis 4 — Takbir dan Doa Iftitah"
        },
        "questions": [
            {
                "n": 1,
                "q_id": "Apakah kedudukan Takbiratul Ihram di dalam ibadah shalat?",
                "q_en": "What is the status of the opening takbir (takbīrat al-iḥrām) in the prayer?",
                "options": [
                    [
                        "A",
                        "Rukun kedua shalat",
                        "The second pillar of the prayer"
                    ],
                    [
                        "B",
                        "Syarat sah shalat",
                        "A condition for the prayer's validity"
                    ],
                    [
                        "C",
                        "Sunnah muakkadah",
                        "An emphasised sunnah"
                    ],
                    [
                        "D",
                        "Rukun qabliyah shalat",
                        "A pillar done before the prayer"
                    ]
                ],
                "answer": "A",
                "why_id": "Takbiratul ihram adalah rukun: dengannya seseorang mulai masuk ke dalam shalat (bukan syarat, karena ia bagian dari shalat). Dalam urutan madzhab Syafi'i yang dipakai kelas, niat adalah rukun pertama (Pertemuan 3), sehingga takbiratul ihram rukun kedua. Di Pertemuan 4 Ustadz menyebutnya “rukun pertama” dalam arti gerakan/ucapan pertama yang tampak. Catatan: madzhab yang menggolongkan niat sebagai syarat menghitung takbiratul ihram sebagai rukun pertama, dan madzhab Hanafi bahkan menggolongkannya sebagai syarat.",
                "why_en": "The opening takbir is a pillar: with it one enters the prayer (not a condition, since it is part of the prayer). In the Shafi'i order the class follows, the intention is the first pillar (Session 3), so the opening takbir is the second. In Session 4 the Ustadh called it “the first pillar” in the sense of the first visible act. Note: schools that count the intention as a condition make the opening takbir the first pillar, and the Hanafi school even counts it as a condition.",
                "ref": "Transkrip Pertemuan 3 & 4"
            },
            {
                "n": 2,
                "q_id": "Mengapa takbir pertama di dalam shalat dinamakan Takbiratul “Ihram”?",
                "q_en": "Why is the first takbir of the prayer called the takbir of “iḥrām”?",
                "options": [
                    [
                        "A",
                        "Wajib dilaksanakan dengan mengenakan pakaian kain ihram putih",
                        "It must be done wearing white iḥrām cloth"
                    ],
                    [
                        "B",
                        "Merupakan takbir yang dibaca saat memasuki wilayah tanah haram",
                        "It is the takbir said on entering the Sacred Precinct"
                    ],
                    [
                        "C",
                        "Menandai terputusnya diri dari seluruh aktivitas dan atribut keduniawian",
                        "It marks being cut off from all worldly activity and concerns"
                    ],
                    [
                        "D",
                        "Menandai dimulainya kewajiban membayar fidyah jika terjadi kesalahan",
                        "It marks the start of an obligation to pay fidyah for mistakes"
                    ]
                ],
                "answer": "C",
                "why_id": "“Ihram” dari kata ḥarām: dengan takbir ini, hal-hal yang tadinya boleh (berbicara, makan, minum, aktivitas dunia) menjadi terlarang hingga salam. Ustadz menggambarkannya sebagai melepaskan dan melemparkan seluruh urusan dunia ke belakang sambil berkata “Allāhu akbar”.",
                "why_en": "“Iḥrām” comes from ḥarām: with this takbir, things that were allowed (talking, eating, drinking, worldly activity) become forbidden until the taslim. The Ustadh described it as letting go of every worldly concern and casting it behind you as you say “Allāhu akbar”.",
                "ref": "Transkrip & Slide Pertemuan 4"
            },
            {
                "n": 3,
                "q_id": "Kapan setan kembali datang untuk mengganggu dan membisikkan pikiran manusia saat hendak shalat?",
                "q_en": "When does Satan come back to disturb a person and whisper to them as they are about to pray?",
                "options": [
                    [
                        "A",
                        "Tepat saat ruku' pertama dimulai",
                        "Just as the first bowing begins"
                    ],
                    [
                        "B",
                        "Ketika imam membaca ayat Al-Fatihah",
                        "When the imam recites al-Fātiḥah"
                    ],
                    [
                        "C",
                        "Setelah kumandang iqamah selesai",
                        "Once the iqāmah has been called"
                    ],
                    [
                        "D",
                        "Saat memasuki tahiyat akhir",
                        "On reaching the final tashahhud"
                    ]
                ],
                "answer": "C",
                "why_id": "Setan lari saat azan, kembali setelah azan selesai, lari lagi saat iqamah, lalu kembali setelah iqamah selesai untuk membisikkan “ingatlah ini, ingatlah itu” hingga orang tidak tahu berapa rakaat ia shalat.",
                "why_en": "Satan flees at the adhan, returns when it ends, flees again at the iqāmah, then returns once the iqāmah is over to whisper “remember this, remember that”, until the person no longer knows how many rak'ahs he has prayed.",
                "ref": "HR. Bukhari no. 608; Muslim no. 389"
            },
            {
                "n": 4,
                "q_id": "Bagaimanakah sunnah membaca doa iftitah jika seseorang sedang bertindak sebagai imam shalat berjamaah?",
                "q_en": "What is the sunnah for the opening supplication when one is leading a congregational prayer as imam?",
                "options": [
                    [
                        "A",
                        "Membaca doa iftitah yang paling pendek",
                        "Recite the shortest opening supplication"
                    ],
                    [
                        "B",
                        "Menggabungkan seluruh variasi doa iftitah sekaligus",
                        "Combine every version of the opening supplication"
                    ],
                    [
                        "C",
                        "Membaca doa iftitah dengan suara jahr keras",
                        "Recite the opening supplication aloud"
                    ],
                    [
                        "D",
                        "Meninggalkan doa iftitah secara mutlak",
                        "Leave the opening supplication out altogether"
                    ]
                ],
                "answer": "A",
                "why_id": "Imam hendaknya membaca yang pendek, seperti “Subḥānakallāhumma wa biḥamdika…”, agar tidak memberatkan makmum. Menggabung beberapa doa iftitah disunnahkan bila shalat sendirian, atau bagi imam bila makmum mengizinkan.",
                "why_en": "The imam should recite a short one, such as “Subḥānakallāhumma wa biḥamdika…”, so as not to burden those behind him. Combining several versions is recommended when praying alone, or for an imam whose congregation agrees to it.",
                "ref": "Transkrip & Slide Pertemuan 4"
            },
            {
                "n": 5,
                "q_id": "Bagaimana hukum membaca doa iftitah bagi seorang makmum masbuq jika imam sudah berdiri membaca Al-Fatihah secara jahr (keras)?",
                "q_en": "What is the ruling on the opening supplication for a latecomer when the imam is already standing and reciting al-Fātiḥah aloud?",
                "options": [
                    [
                        "A",
                        "Membaca doa iftitah dengan menyaringkan suara",
                        "Recite the opening supplication in a raised voice"
                    ],
                    [
                        "B",
                        "Tetap wajib membaca doa iftitah sampai selesai",
                        "He must still recite the whole opening supplication"
                    ],
                    [
                        "C",
                        "Wajib melakukan sujud sahwi di akhir shalat",
                        "He must make the prostration of forgetfulness at the end"
                    ],
                    [
                        "D",
                        "Tidak perlu membaca iftitah dan wajib mendengarkan bacaan imam",
                        "No need for the opening supplication; listen to the imam's recitation"
                    ]
                ],
                "answer": "D",
                "why_id": "Menurut materi: jika setelah takbir langsung mendengar bacaan imam, doa iftitah tidak perlu dibaca, langsung mendengarkan bacaan imam. Iftitah hukumnya sunnah, dan meninggalkannya tidak perlu sujud sahwi.",
                "why_en": "Per the material: if after the takbir you immediately hear the imam reciting, there is no need for the opening supplication; listen to the imam's recitation. The supplication is a sunnah, and leaving it out needs no prostration of forgetfulness.",
                "ref": "Transkrip & Slide Pertemuan 4"
            },
            {
                "n": 6,
                "q_id": "Pada shalat Idul Fitri atau Idul Adha, kapan doa iftitah disunnahkan untuk dibaca?",
                "q_en": "In the ʿĪd al-Fiṭr or ʿĪd al-Aḍḥā prayer, when is the opening supplication recommended?",
                "options": [
                    [
                        "A",
                        "Sebelum Takbiratul Ihram pertama",
                        "Before the first opening takbir"
                    ],
                    [
                        "B",
                        "Setelah takbir tambahan yang ketujuh",
                        "After the seventh extra takbir"
                    ],
                    [
                        "C",
                        "Di antara setiap sela-sela takbir tambahan",
                        "Between each of the extra takbirs"
                    ],
                    [
                        "D",
                        "Setelah selesai membaca surat pendek",
                        "After reciting the short surah"
                    ]
                ],
                "answer": "B",
                "why_id": "Sesuai materi kelas: dibaca setelah takbir ketujuh, sebelum Al-Fatihah. Catatan: ini masalah khilaf. Dalam madzhab Syafi'i dan pendapat yang masyhur dari madzhab Hanbali, iftitah dibaca langsung setelah takbiratul ihram, sebelum takbir-takbir tambahan; pendapat lain (salah satu riwayat dari Imam Ahmad) setelah takbir tambahan. Ikuti guru Anda.",
                "why_en": "Per the class material: after the seventh takbir, before al-Fātiḥah. Note that scholars differ here. In the Shafi'i school and the better-known Hanbali view, it is recited straight after the opening takbir, before the extra takbirs; another view (one narration from Imam Ahmad) puts it after them. Follow your teacher.",
                "ref": "Transkrip & Slide Pertemuan 4"
            },
            {
                "n": 7,
                "q_id": "Apakah definisi yang tepat mengenai bacaan “sirr” dalam shalat menurut fiqih Islam?",
                "q_en": "What is the correct definition of a “sirr” (quiet) recitation in the prayer, in fiqh?",
                "options": [
                    [
                        "A",
                        "Tetap menggerakkan bibir dan lisan dengan suara lirih",
                        "Still moving the lips and tongue, in a low voice"
                    ],
                    [
                        "B",
                        "Membaca bacaan di dalam hati tanpa menggerakkan bibir",
                        "Reciting in the heart without moving the lips"
                    ],
                    [
                        "C",
                        "Membaca dengan suara yang dapat didengar seluruh jamaah masjid",
                        "Reciting so the whole mosque can hear"
                    ],
                    [
                        "D",
                        "Membaca bacaan shalat dengan hanya menggunakan isyarat mata",
                        "Reciting by eye signals only"
                    ]
                ],
                "answer": "A",
                "why_id": "Ustadz menegaskan: sirr tetap menggerakkan bibir dan lisan, suaranya lirih hanya terdengar oleh diri sendiri. Membaca dalam hati tanpa menggerakkan bibir itu keliru.",
                "why_en": "The Ustadh stressed that a quiet recitation still moves the lips and tongue, in a voice only you can hear. Reciting in the heart without moving the lips is a mistake.",
                "ref": "Transkrip & Slide Pertemuan 4"
            },
            {
                "n": 8,
                "q_id": "Doa iftitah model pertama (“Allahumma baa'id bainii…”) berfokus pada permohonan berupa…",
                "q_en": "The first opening supplication (“Allāhumma bāʿid baynī…”) centres on a request for…",
                "options": [
                    [
                        "A",
                        "Permintaan kelancaran rezeki dan harta kekayaan",
                        "Easy provision and wealth"
                    ],
                    [
                        "B",
                        "Pujian atas kemegahan alam semesta dan seisinya",
                        "Praise for the splendour of the universe"
                    ],
                    [
                        "C",
                        "Pembersihan dan penyucian diri dari dosa-dosa kesalahan",
                        "Cleansing and purification from one's sins"
                    ],
                    [
                        "D",
                        "Perlindungan dari kejahatan musuh saat berperang",
                        "Protection from enemies in battle"
                    ]
                ],
                "answer": "C",
                "why_id": "Isinya tiga permohonan: dijauhkan dari kesalahan sejauh timur dan barat, dibersihkan seperti kain putih dari kotoran, dan dicuci dengan air, salju dan embun.",
                "why_en": "It holds three requests: to be kept as far from sin as east is from west, to be cleaned like a white cloth from dirt, and to be washed with water, snow and hail.",
                "ref": "HR. Bukhari no. 744; Muslim no. 598"
            },
            {
                "n": 9,
                "q_id": "Dalam doa iftitah “Allahumma baa'id”, mengapa digunakan analogi pencucian dengan “air, salju, dan embun”?",
                "q_en": "In “Allāhumma bāʿid”, why the image of washing with “water, snow and hail”?",
                "options": [
                    [
                        "A",
                        "Karena salju dan embun adalah air yang paling langka di Jazirah Arab",
                        "Because snow and hail are the rarest water in Arabia"
                    ],
                    [
                        "B",
                        "Sebagai simbol bahwa shalat wajib dilakukan di daerah bersalju",
                        "As a sign that prayer must be done in snowy lands"
                    ],
                    [
                        "C",
                        "Menunjukkan bahwa dosa hanya bisa hilang saat musim dingin tiba",
                        "To show sins only go away in winter"
                    ],
                    [
                        "D",
                        "Dosa bersifat panas dan meresahkan, sehingga butuh mendinginkan dan menyembuhkan hati",
                        "Sin is hot and unsettling, so the heart needs cooling and healing"
                    ]
                ],
                "answer": "D",
                "why_id": "Ustadz: dosa itu sifatnya panas, bersumber dari hawa nafsu yang membakar, maka bukan hanya minta dibersihkan tetapi juga didinginkan; dan dosa yang “keras” digosok dengan salju dan es agar bersih dan dingin.",
                "why_en": "The Ustadh: sin is hot by nature, springing from burning desire, so we ask not only to be cleaned but also cooled; and a “stubborn” sin is scrubbed with snow and ice so it becomes clean and cool.",
                "ref": "Transkrip & Slide Pertemuan 4"
            },
            {
                "n": 10,
                "q_id": "Doa iftitah yang diawali menyebut nama-nama malaikat (“Allahumma rabba Jibriila wa Miikaa'iila wa Israafiila…”) berisi permohonan khusus berupa…",
                "q_en": "The opening supplication that begins by naming angels (“Allāhumma rabba Jibrīla wa Mīkāʾīla wa Isrāfīla…”) asks especially for…",
                "options": [
                    [
                        "A",
                        "Kemenangan dalam pertempuran melawan musuh",
                        "Victory in battle against enemies"
                    ],
                    [
                        "B",
                        "Petunjuk menuju kebenaran di tengah perselisihan dan kebingungan",
                        "Guidance to the truth amid disagreement and confusion"
                    ],
                    [
                        "C",
                        "Kesembuhan dari penyakit fisik yang menahun",
                        "Healing from a long-standing illness"
                    ],
                    [
                        "D",
                        "Perlindungan harta benda dari musibah bencana alam",
                        "Protection of property from natural disasters"
                    ]
                ],
                "answer": "B",
                "why_id": "“Ihdinī limakhtulifa fīhi minal-ḥaqqi bi'idznik” — tunjukkanlah aku kepada kebenaran dalam apa yang diperselisihkan, dengan izin-Mu. Doa ini biasa dibaca Nabi ﷺ saat shalat malam.",
                "why_en": "“Guide me, by Your leave, to the truth in what they differ over.” The Prophet ﷺ used to recite it in the night prayer.",
                "ref": "HR. Muslim no. 770"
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
    },
    {
        n: 3, quiz: "kuis3",
        youtubeId: null,   // add the YouTube id when the Session 3 recording is available
        infographic: null,
        transcript: 3,
        en: { title: "Session 3 — The Power of Intention", infoMissing: "No summary infographic for session 3 yet.", recMissing: "The session 3 recording is not on the page yet — the transcript has the full lesson." },
        id: { title: "Pertemuan 3 — Dahsyatnya Niat", infoMissing: "Infografis pertemuan 3 belum ada.", recMissing: "Rekaman pertemuan 3 belum dicantumkan — transkrip memuat seluruh kajian." }
    },
    {
        n: 4, quiz: "kuis4",
        youtubeId: "Ex-fJAbJCfU",
        infographic: null,
        slides: { id: "Slide-Pertemuan-4-Takbir-dan-Doa-Iftitah.pdf", en: "Slides-Session-4-Takbir-and-the-Iftitah-Dua-English.pdf" },   // one PDF per language
        duas: "iftitah",   // the du'as from the slides, with audio: see DUAS below
        transcript: 4,
        en: { title: "Session 4 — Takbir and the Opening Supplication (Iftitāḥ)", infoMissing: "No summary infographic for session 4 yet." },
        id: { title: "Pertemuan 4 — Takbir dan Doa Iftitah", infoMissing: "Infografis pertemuan 4 belum ada." }
    }
];

const POSTER = {
    image: "poster-kelas-angkatan-2.jpg",
    en: { title: "Class Poster — Angkatan 2", caption: "Online via Zoom · Wednesday 08.30–09.30 WIB or Monday 20.00–21.00 WIB · 9 sessions · Recordings: YouTube playlist (link below) · WA 0812 1088 7070" },
    id: { title: "Poster Kelas — Angkatan 2", caption: "Online via Zoom · Rabu 08.30–09.30 WIB atau Senin 20.00–21.00 WIB · 9 pertemuan · Rekaman: playlist YouTube (tautan di bawah) · WA 0812 1088 7070" }
};

const MEDIA_LABELS = {
    en: { group: "Recordings & Infographics", recording: "Lesson recording", watch: "Watch the lesson recording", infographic: "Summary infographic", openYT: "Open on YouTube", enlarge: "Click to enlarge", playlist: "Full playlist", slides: "Lesson slides (PDF)", transcript: "Transcript (PDF)", sessionInfo: "Recording · slides · transcript" },
    id: { group: "Rekaman & Infografis", recording: "Rekaman pelajaran", watch: "Tonton rekaman pelajaran", infographic: "Infografis ringkasan", openYT: "Buka di YouTube", enlarge: "Klik untuk memperbesar", playlist: "Playlist lengkap", slides: "Slide materi (PDF)", transcript: "Transkrip (PDF)", sessionInfo: "Rekaman · slide · transkrip" }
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
            "<strong>Online via Zoom · 9 sessions</strong> — every Wednesday 08.30–09.30 WIB or Monday 20.00–21.00 WIB. Taught by <strong>Ustadh Muhammad Setiawan</strong>, Ma'had Virtual At-Tabi'in Depok. More than 100 participants took part in the first cohort."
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
    en: "With kind permission of Ustadh Muhammad Setiawan — Kelas Tadabbur Bacaan Shalat — Ma'had Virtual At-Tabi'in Depok",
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
    },
    {
        n: 4,
        file: "Transkrip-Pertemuan-4-Takbir-dan-Iftitah.pdf",
        pages: 12,
        id: {
            title: "Pertemuan 4 — Takbir dan Iftitah",
            date: "Rabu, 23 Desember 2026",
            topics: "Rukun & syarat shalat · makna takbiratul ihram & hakikat dunia · sabar dan dunia sebagai tangga menuju surga · godaan setan saat takbir · hukum & tata cara doa iftitah · lima versi doa iftitah · tanya jawab (inni wajjahtu, menggabung iftitah, iftitah di shalat sunnah & tarawih)"
        },
        en: {
            title: "Session 4 — Takbir and the Opening Supplication",
            date: "Wednesday, 23 December 2026",
            topics: "Pillars & conditions of prayer · the meaning of the opening takbir & the true worth of this world · patience, and this world as a ladder to Paradise · Satan's whispers at the takbir · rulings & manner of the opening supplication · five versions of the opening supplication · Q&A (“innī wajjahtu”, combining versions, the opening supplication in voluntary prayers & tarawih)"
        }
    }
];

/* ---------- Du'as from the session slides, with audio (Hisnul Muslim recordings, myislam.org) ---------- */
const DUAS = {
    iftitah: {
        session: 4,   // slide numbers below are pages of this session's slides PDF
        id: { title: "Doa Iftitah (Pertemuan 4)", info: "5 doa · Arab, transliterasi, terjemah & audio", button: "Doa Iftitah + audio" },
        en: { title: "The Iftitah Du'as (Session 4)", info: "5 du'as · Arabic, transliteration, translation & audio", button: "Iftitah du'as + audio" },
        items: [
            {
                "id": "doa4-1",
                "slide": 9,
                "title": {
                    "id": "1. Doa pembersihan — Allāhumma bāʿid",
                    "en": "1. The du'a of cleansing — Allāhumma bāʿid"
                },
                "ar": "اللّهُمَّ باعِدْ بَيني وَبَيْنَ خَطايايَ كَما باعَدْتَ بَيْنَ المَشْرِقِ وَالمَغْرِبْ، اللّهُمَّ نَقِّني مِنْ خَطايايَ كَما يُنَقَّى الثَّوْبُ الأَبْيَضُ مِنَ الدَّنَسْ، اللّهُمَّ اغْسِلْني مِنْ خَطايايَ بِالثَّلجِ وَالماءِ وَالْبَرَدْ",
                "tr": "Allāhumma bāʿid baynī wa bayna khaṭāyāya kamā bāʿadta baynal-mashriqi wal-maghrib. Allāhumma naqqinī min khaṭāyāya kamā yunaqqath-thawbul-abyaḍu minad-danas. Allāhummaghsilnī min khaṭāyāya bith-thalji wal-māʾi wal-barad.",
                "tid": "Ya Allah, jauhkanlah antara aku dan kesalahan-kesalahanku sebagaimana Engkau menjauhkan antara timur dan barat. Ya Allah, bersihkanlah aku dari kesalahan-kesalahanku sebagaimana kain putih dibersihkan dari kotoran. Ya Allah, cucilah aku dari kesalahan-kesalahanku dengan salju, air, dan es (embun beku).",
                "ten": "O Allah, put as much distance between me and my sins as You have put between the East and the West. O Allah, cleanse me of my sins as a white garment is cleansed of dirt. O Allah, wash me of my sins with snow, water and hail.",
                "ref": {
                    "id": "HR. Bukhari no. 744; Muslim no. 598",
                    "en": "Sahih al-Bukhari 744; Sahih Muslim 598"
                },
                "note": {
                    "id": "Biasa dibaca Nabi ﷺ dalam shalat fardhu (siang).",
                    "en": "The Prophet ﷺ usually recited it in the obligatory (daytime) prayers."
                },
                "audio": "https://myislam.sfo3.digitaloceanspaces.com/hisnul-muslim/27.mp3"
            },
            {
                "id": "doa4-2",
                "slide": 13,
                "title": {
                    "id": "2. Doa pengukuhan — Wajjahtu wajhiya",
                    "en": "2. The du'a of affirmation — Wajjahtu wajhiya"
                },
                "ar": "وَجَّهتُ وَجْهِيَ لِلَّذي فَطَرَ السَّمواتِ وَالأَرْضَ حَنيفَاً وَما أَنا مِنَ المشْرِكين، إِنَّ صَلاتي وَنُسُكي وَمَحْيايَ وَمَماتي للهِ رَبِّ العالَمين، لا شَريكَ لَهُ وَبِذلكَ أُمِرْتُ وَأَنا مِنَ المسْلِمين. اللّهُمَّ أَنْتَ المَلِكُ لا إِلهَ إِلاّ أَنْت، أَنْتَ رَبِّي وَأَنا عَبْدُك، ظَلَمْتُ نَفْسي وَاعْتَرَفْتُ بِذَنْبي فَاغْفِرْ لي ذُنوبي جَميعاً إِنَّه لا يَغْفِرُ الذُّنوبَ إلاّ أَنْت، وَاهْدِني لأَحْسَنِ الأَخْلاقِ لا يَهْدي لأَحْسَنِها إِلاّ أَنْت، وَاصْرِف عَنّي سَيِّئَها لا يَصْرِفُ عَنّي سَيِّئَها إِلاّ أَنْت، لَبَّيْكَ وَسَعْدَيْك، وَالخَيْرُ كُلُّهُ بِيَدَيْك، وَالشَّرُّ لَيْسَ إِلَيْك، أَنا بِكَ وَإِلَيْك، تَبارَكْتَ وَتَعالَيتَ، أَسْتَغْفِرُكَ وَأَتوبُ إِلَيك",
                "tr": "Wajjahtu wajhiya lilladhī faṭaras-samāwāti wal-arḍa ḥanīfan wa mā ana minal-mushrikīn. Inna ṣalātī wa nusukī wa maḥyāya wa mamātī lillāhi rabbil-ʿālamīn, lā sharīka lahu wa bidhālika umirtu wa ana minal-muslimīn. Allāhumma antal-maliku lā ilāha illā ant. Anta rabbī wa ana ʿabduk, ẓalamtu nafsī waʿtaraftu bidhanbī faghfir lī dhunūbī jamīʿan, innahu lā yaghfirudh-dhunūba illā ant. Wahdinī li-aḥsanil-akhlāqi lā yahdī li-aḥsanihā illā ant, waṣrif ʿannī sayyiʾahā lā yaṣrifu ʿannī sayyiʾahā illā ant. Labbayka wa saʿdayk, wal-khayru kulluhu biyadayk, wash-sharru laysa ilayk. Ana bika wa ilayk, tabārakta wa taʿālayt, astaghfiruka wa atūbu ilayk.",
                "tid": "Aku hadapkan wajahku kepada Dzat yang telah menciptakan langit dan bumi dengan lurus dan berserah diri, dan aku bukanlah termasuk orang-orang yang menyekutukan-Nya. Sesungguhnya shalatku, ibadahku, hidupku, dan matiku adalah untuk Allah, Tuhan semesta alam. Tiada sekutu bagi-Nya, dan dengan demikianlah aku diperintahkan, dan aku termasuk orang-orang yang berserah diri. Ya Allah, Engkaulah Raja, tiada ilah (sesembahan) selain Engkau. Engkaulah Tuhanku, dan aku adalah hamba-Mu. Aku telah menzalimi diriku sendiri dan aku mengakui dosaku, maka ampunilah seluruh dosaku, sesungguhnya tidak ada yang dapat mengampuni dosa kecuali Engkau. Tunjukkanlah aku kepada akhlak yang terbaik, karena tidak ada yang dapat menunjukkannya kecuali Engkau. Dan jauhkanlah aku dari akhlak yang buruk, karena tidak ada yang dapat menjauhkannya dariku kecuali Engkau. Aku memenuhi panggilan-Mu dan bersiap sedia untuk-Mu. Seluruh kebaikan ada di tangan-Mu, dan keburukan tidak berasal dari-Mu. Aku bergantung kepada-Mu dan akan kembali kepada-Mu. Maha Suci Engkau dan Maha Tinggi Engkau. Aku memohon ampunan kepada-Mu dan bertaubat kepada-Mu.",
                "ten": "I have turned my face to the One who created the heavens and the earth, upright, and I am not one of those who associate partners with Him. Indeed my prayer, my worship, my life and my death are for Allah, Lord of the worlds. He has no partner; with this I have been commanded, and I am one of those who submit. O Allah, You are the King; there is no god but You. You are my Lord and I am Your servant. I have wronged myself and I admit my sin, so forgive all my sins, for none forgives sins but You. Guide me to the best of character, for none guides to it but You, and turn bad character away from me, for none turns it away from me but You. Here I am at Your service and at Your call. All good is in Your hands, and evil does not come from You. I rely on You and return to You. Blessed and exalted are You. I ask Your forgiveness and turn to You in repentance.",
                "ref": {
                    "id": "HR. Muslim no. 771",
                    "en": "Sahih Muslim 771"
                },
                "note": {
                    "id": "Sering dibaca Nabi ﷺ dalam shalat malam.",
                    "en": "The Prophet ﷺ often recited it in the night prayer."
                },
                "audio": "https://myislam.sfo3.digitaloceanspaces.com/hisnul-muslim/29.mp3"
            },
            {
                "id": "doa4-3",
                "slide": 20,
                "title": {
                    "id": "3. Subḥānakallāhumma",
                    "en": "3. Subḥānakallāhumma"
                },
                "ar": "سُبْحانَكَ اللّهُمَّ وَبِحَمْدِكَ، وَتَبارَكَ اسْمُكَ، وَتَعالى جَدُّكَ، وَلا إِلهَ غَيْرُك",
                "tr": "Subḥānakallāhumma wa biḥamdika, wa tabārakasmuka, wa taʿālā jadduka, wa lā ilāha ghayruk.",
                "tid": "Maha Suci Engkau ya Allah dan dengan memuji-Mu, Maha Agung nama-Mu dan Maha Tinggi keagungan-Mu, dan tiada Tuhan selain Engkau.",
                "ten": "Glory be to You, O Allah, and with Your praise. Blessed is Your Name, exalted is Your majesty, and there is no god but You.",
                "ref": {
                    "id": "HR. Muslim no. 399 (dari ‘Umar r.a.); Abu Dawud no. 775; At-Tirmidzi no. 242",
                    "en": "Sahih Muslim 399 (from ‘Umar); Sunan Abi Dawud 775; Jami‘ at-Tirmidhi 242"
                },
                "note": {
                    "id": "Doa pendek — cocok bagi imam agar tidak memberatkan makmum.",
                    "en": "A short one — suited to an imam, so as not to burden those behind him."
                },
                "audio": "https://myislam.sfo3.digitaloceanspaces.com/hisnul-muslim/28.mp3"
            },
            {
                "id": "doa4-4",
                "slide": 21,
                "title": {
                    "id": "4. Allāhu akbaru kabīrā",
                    "en": "4. Allāhu akbaru kabīrā"
                },
                "ar": "اللَّهُ أَكْبَرُ كَبِيرًا، وَالْحَمْدُ لِلَّهِ كَثِيرًا، وَسُبْحَانَ اللَّهِ بُكْرَةً وَأَصِيلًا",
                "tr": "Allāhu akbaru kabīrā, wal-ḥamdu lillāhi kathīrā, wa subḥānallāhi bukratan wa aṣīlā.",
                "tid": "Allah Maha Besar dengan sebesar-besarnya, segala puji bagi Allah dengan pujian yang banyak, dan Maha Suci Allah di waktu pagi dan petang.",
                "ten": "Allah is the Greatest, greatly; much praise be to Allah; and glory be to Allah morning and evening.",
                "ref": {
                    "id": "HR. Muslim no. 601",
                    "en": "Sahih Muslim 601"
                },
                "note": {
                    "id": "Rekaman mengikuti lafaz Hisnul Muslim no. 31: setiap kalimat dibaca 3×, lalu ditutup ta‘awwudh (A‘ūdhu billāhi minasy-syaiṭān…).",
                    "en": "The recording follows the wording of Hisnul Muslim no. 31: each phrase three times, then the ta‘awwudh (A‘ūdhu billāhi minash-shayṭān…)."
                },
                "audio": "https://myislam.sfo3.digitaloceanspaces.com/hisnul-muslim/31.mp3"
            },
            {
                "id": "doa4-5",
                "slide": 22,
                "title": {
                    "id": "5. Allāhumma rabba Jibrīla",
                    "en": "5. Allāhumma rabba Jibrīla"
                },
                "ar": "اللّهُمَّ رَبَّ جِبْرائيلَ وَميكائيلَ وَإِسْرافيلَ، فاطِرَ السَّمواتِ وَالأَرْضِ، عالِمَ الغَيْبِ وَالشَّهادَةِ، أَنْتَ تَحْكُمُ بَيْنَ عِبادِكَ فيما كانوا فيهِ يَخْتَلِفون، اهدِني لِما اخْتُلِفَ فيهِ مِنَ الْحَقِّ بِإِذْنِك، إِنَّكَ تَهْدي مَنْ تَشاءُ إِلى صِراطٍ مُسْتَقيم",
                "tr": "Allāhumma rabba Jibrīla wa Mīkāʾīla wa Isrāfīl, fāṭiras-samāwāti wal-arḍ, ʿālimal-ghaybi wash-shahādah, anta taḥkumu bayna ʿibādika fīmā kānū fīhi yakhtalifūn. Ihdinī limakhtulifa fīhi minal-ḥaqqi bi-idhnik, innaka tahdī man tashāʾu ilā ṣirāṭin mustaqīm.",
                "tid": "Ya Allah, Rabb malaikat Jibril, Mikail, dan Israfil, Pencipta langit dan bumi, Yang mengetahui yang ghaib dan yang nyata. Engkaulah hakim di antara hamba-hamba-Mu dalam hal-hal yang mereka perselisihkan. Tunjukkanlah aku kebenaran dalam apa yang diperselisihkan, dengan izin-Mu. Sesungguhnya Engkau memberi petunjuk menuju jalan yang lurus kepada siapa saja yang Engkau kehendaki.",
                "ten": "O Allah, Lord of Jibril, Mika'il and Israfil, Creator of the heavens and the earth, Knower of the unseen and the seen. You judge between Your servants in what they used to differ over. Guide me, by Your leave, to the truth in what they differ over. Indeed, You guide whom You will to a straight path.",
                "ref": {
                    "id": "HR. Muslim no. 770",
                    "en": "Sahih Muslim 770"
                },
                "note": {
                    "id": "Dibaca Nabi ﷺ saat membuka shalat malam.",
                    "en": "The Prophet ﷺ opened his night prayer with it."
                },
                "audio": "https://myislam.sfo3.digitaloceanspaces.com/hisnul-muslim/30.mp3"
            }
        ]
    }
};
