/* ════ DATA.JS — Barcha ma'lumotlar ════ */

const INGREDIENTS_DB = [
    { n: "Tuxum", e: "🥚", c: "Oqsil", kcal: 155, prot: 13, fat: 11, carb: 1 },
    { n: "Tovuq", e: "🍗", c: "Go'sht", kcal: 165, prot: 31, fat: 3.6, carb: 0 },
    { n: "Mol go'shti", e: "🥩", c: "Go'sht", kcal: 250, prot: 26, fat: 17, carb: 0 },
    { n: "Qo'y go'shti", e: "🥩", c: "Go'sht", kcal: 294, prot: 25, fat: 21, carb: 0 },
    { n: "Baliq", e: "🐟", c: "Dengiz", kcal: 136, prot: 22, fat: 5, carb: 0 },
    { n: "Losos", e: "🐟", c: "Dengiz", kcal: 208, prot: 20, fat: 13, carb: 0 },
    { n: "Krevetek", e: "🦐", c: "Dengiz", kcal: 99, prot: 24, fat: 0.3, carb: 0.2 },
    { n: "Sut", e: "🥛", c: "Sut", kcal: 61, prot: 3.2, fat: 3.3, carb: 4.8 },
    { n: "Sariyog'", e: "🧈", c: "Yog'", kcal: 717, prot: 0.9, fat: 81, carb: 0.1 },
    { n: "Qatiq", e: "🫙", c: "Sut", kcal: 59, prot: 3.5, fat: 3.3, carb: 4.7 },
    { n: "Qaymoq", e: "🥛", c: "Sut", kcal: 340, prot: 2.1, fat: 36, carb: 3.4 },
    { n: "Pishloq", e: "🧀", c: "Sut", kcal: 402, prot: 25, fat: 33, carb: 1.3 },
    { n: "Tvorog", e: "🧀", c: "Sut", kcal: 98, prot: 11, fat: 4, carb: 3 },
    { n: "Qo'ziqorin", e: "🍄", c: "Sabzavot", kcal: 22, prot: 3.1, fat: 0.3, carb: 3.3 },
    { n: "Un", e: "🌾", c: "Don", kcal: 364, prot: 10, fat: 1, carb: 76 },
    { n: "Guruch", e: "🍚", c: "Don", kcal: 130, prot: 2.7, fat: 0.3, carb: 28 },
    { n: "Makaron", e: "🍝", c: "Don", kcal: 158, prot: 5.8, fat: 0.9, carb: 31 },
    { n: "Non", e: "🍞", c: "Don", kcal: 265, prot: 9, fat: 3.2, carb: 49 },
    { n: "Pomidor", e: "🍅", c: "Sabzavot", kcal: 18, prot: 0.9, fat: 0.2, carb: 3.9 },
    { n: "Kartoshka", e: "🥔", c: "Sabzavot", kcal: 77, prot: 2, fat: 0.1, carb: 17 },
    { n: "Piyoz", e: "🧅", c: "Sabzavot", kcal: 40, prot: 1.1, fat: 0.1, carb: 9.3 },
    { n: "Sarimsoq", e: "🧄", c: "Sabzavot", kcal: 149, prot: 6.4, fat: 0.5, carb: 33 },
    { n: "Sabzi", e: "🥕", c: "Sabzavot", kcal: 41, prot: 0.9, fat: 0.2, carb: 10 },
    { n: "Baqlajon", e: "🍆", c: "Sabzavot", kcal: 25, prot: 1, fat: 0.2, carb: 6 },
    { n: "Bulg'or qalampiri", e: "🫑", c: "Sabzavot", kcal: 31, prot: 1, fat: 0.3, carb: 6 },
    { n: "Kabachok", e: "🥒", c: "Sabzavot", kcal: 17, prot: 1.2, fat: 0.3, carb: 3.1 },
    { n: "Ismaloq", e: "🥬", c: "Sabzavot", kcal: 23, prot: 2.9, fat: 0.4, carb: 3.6 },
    { n: "Karam", e: "🥬", c: "Sabzavot", kcal: 25, prot: 1.3, fat: 0.1, carb: 6 },
    { n: "Bodring", e: "🥒", c: "Sabzavot", kcal: 15, prot: 0.7, fat: 0.1, carb: 3.6 },
    { n: "Lavlagi", e: "🟣", c: "Sabzavot", kcal: 43, prot: 1.6, fat: 0.2, carb: 10 },
    { n: "Brokkoli", e: "🥦", c: "Sabzavot", kcal: 34, prot: 2.8, fat: 0.4, carb: 7 },
    { n: "Limon", e: "🍋", c: "Meva", kcal: 29, prot: 1.1, fat: 0.3, carb: 9.3 },
    { n: "Olma", e: "🍎", c: "Meva", kcal: 52, prot: 0.3, fat: 0.2, carb: 14 },
    { n: "Banan", e: "🍌", c: "Meva", kcal: 89, prot: 1.1, fat: 0.3, carb: 23 },
    { n: "Avokado", e: "🥑", c: "Meva", kcal: 160, prot: 2, fat: 15, carb: 9 },
    { n: "Mango", e: "🥭", c: "Meva", kcal: 65, prot: 0.5, fat: 0.3, carb: 17 },
    { n: "Kokos suti", e: "🥥", c: "Sut", kcal: 230, prot: 2.3, fat: 24, carb: 5.5 },
    { n: "Nohut", e: "🫘", c: "Dukkakli", kcal: 364, prot: 19, fat: 6, carb: 61 },
    { n: "Loviya", e: "🫘", c: "Dukkakli", kcal: 127, prot: 8.7, fat: 0.5, carb: 23 },
    { n: "Zaytun yog'i", e: "🫙", c: "Yog'", kcal: 884, prot: 0, fat: 100, carb: 0 },
    { n: "O'simlik yog'i", e: "🫙", c: "Yog'", kcal: 900, prot: 0, fat: 100, carb: 0 },
    { n: "Tuz", e: "🧂", c: "Ziravorlar", kcal: 0, prot: 0, fat: 0, carb: 0 },
    { n: "Qalampir", e: "🌶️", c: "Ziravorlar", kcal: 40, prot: 2, fat: 0.4, carb: 9 },
    { n: "Zira", e: "🌱", c: "Ziravorlar", kcal: 375, prot: 18, fat: 22, carb: 44 },
    { n: "Paprika", e: "🧡", c: "Ziravorlar", kcal: 282, prot: 14, fat: 13, carb: 54 },
    { n: "Zerdeçal", e: "🟡", c: "Ziravorlar", kcal: 354, prot: 8, fat: 10, carb: 65 },
    { n: "Zanjabil", e: "🫚", c: "Ziravorlar", kcal: 80, prot: 1.8, fat: 0.8, carb: 18 },
    { n: "Koriander", e: "🌿", c: "O't", kcal: 23, prot: 2.1, fat: 0.5, carb: 3.7 },
    { n: "Maydanoz", e: "🌿", c: "O't", kcal: 36, prot: 3, fat: 0.8, carb: 6.3 },
    { n: "Reyhan", e: "🌿", c: "O't", kcal: 23, prot: 3.2, fat: 0.6, carb: 2.7 },
    { n: "Qorabiber", e: "⚫", c: "Ziravorlar", kcal: 251, prot: 10, fat: 3.3, carb: 64 },
    { n: "Shakar", e: "🍬", c: "Shirin", kcal: 387, prot: 0, fat: 0, carb: 100 },
    { n: "Asal", e: "🍯", c: "Shirin", kcal: 304, prot: 0.3, fat: 0, carb: 82 },
    { n: "Yong'oq", e: "🥜", c: "Yong'oq", kcal: 654, prot: 15, fat: 65, carb: 14 },
    { n: "Tofu", e: "🧀", c: "Sut", kcal: 76, prot: 8, fat: 4.8, carb: 1.9 },
    { n: "Soya sousi", e: "🫗", c: "Sous", kcal: 53, prot: 8.1, fat: 0.1, carb: 4.9 },
    { n: "Tomat pastasi", e: "🍅", c: "Sous", kcal: 82, prot: 4.3, fat: 0.4, carb: 18 },
];

const QUICK_ADD = [
    "Tuxum", "Un", "Tuz", "Zaytun yog'i", "Sarimsoq", "Piyoz",
    "Guruch", "Sariyog'", "Sut", "Shakar", "Pomidor", "Kartoshka",
    "Tovuq", "Mol go'shti", "Sabzi", "Qatiq", "Maydanoz", "Koriander"
];

/* Carousel — har kuni 5 ta taom, kun tartibiga qarab o'zgaradi */
const CAROUSEL_ALL = [
    { id: 1, name: "Osh (Plov)", flag: "🇺🇿", emoji: "🍚", cal: 420, time: "90 daq", diff: "O'rta", bg: "linear-gradient(135deg,#7c3a00 0%,#1a0800 100%)", accent: "#f59e0b" },
    { id: 6, name: "Shakshuka", flag: "🇹🇳", emoji: "🍳", cal: 210, time: "25 daq", diff: "Oson", bg: "linear-gradient(135deg,#7c1a00 0%,#1a0400 100%)", accent: "#f87171" },
    { id: 13, name: "Carbonara", flag: "🇮🇹", emoji: "🍝", cal: 520, time: "25 daq", diff: "O'rta", bg: "linear-gradient(135deg,#3a2800 0%,#0d0700 100%)", accent: "#fdba74" },
    { id: 9, name: "Green Curry", flag: "🇹🇭", emoji: "🍛", cal: 380, time: "30 daq", diff: "Oson", bg: "linear-gradient(135deg,#003a1a 0%,#000e06 100%)", accent: "#34d399" },
    { id: 10, name: "Palak Paneer", flag: "🇮🇳", emoji: "🥘", cal: 280, time: "40 daq", diff: "O'rta", bg: "linear-gradient(135deg,#1a3a00 0%,#060d00 100%)", accent: "#a3e635" },
    { id: 4, name: "Lag'mon", flag: "🇺🇿", emoji: "🍜", cal: 360, time: "75 daq", diff: "O'rta", bg: "linear-gradient(135deg,#1a4a1a 0%,#051005 100%)", accent: "#4ade80" },
    { id: 8, name: "Chicken Tagine", flag: "🇲🇦", emoji: "🫕", cal: 340, time: "60 daq", diff: "O'rta", bg: "linear-gradient(135deg,#1a3a1a 0%,#071207 100%)", accent: "#86efac" },
    { id: 2, name: "Manti", flag: "🇺🇿", emoji: "🥟", cal: 320, time: "70 daq", diff: "O'rta", bg: "linear-gradient(135deg,#1a3a5c 0%,#050f1a 100%)", accent: "#60a5fa" },
    { id: 7, name: "Aglio e Olio", flag: "🇮🇹", emoji: "🍝", cal: 420, time: "20 daq", diff: "Oson", bg: "linear-gradient(135deg,#3a2800 0%,#0d0800 100%)", accent: "#fbbf24" },
    { id: 14, name: "Sho'rva", flag: "🇺🇿", emoji: "🍲", cal: 180, time: "90 daq", diff: "Oson", bg: "linear-gradient(135deg,#001a3a 0%,#00050f 100%)", accent: "#7dd3fc" },
    { id: 3, name: "Samsa", flag: "🇺🇿", emoji: "🥐", cal: 380, time: "60 daq", diff: "O'rta", bg: "linear-gradient(135deg,#5c3200 0%,#1a0d00 100%)", accent: "#fb923c" },
    { id: 11, name: "Ratatouille", flag: "🇫🇷", emoji: "🥘", cal: 150, time: "55 daq", diff: "O'rta", bg: "linear-gradient(135deg,#3a001a 0%,#100007 100%)", accent: "#fb7185" },
];

/* Bugungi 5 ta carousel — kun tartibiga qarab */
function getTodayCarousel() {
    const dayOfYear = Math.floor(
        (Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000
    );
    const start = dayOfYear % CAROUSEL_ALL.length;
    const result = [];
    for (let i = 0; i < 5; i++) {
        result.push(CAROUSEL_ALL[(start + i) % CAROUSEL_ALL.length]);
    }
    return result;
}

const RECIPES = [
    {
        id: 1, name: "Osh (Plov)", country: "O'zbekiston", flag: "🇺🇿", emoji: "🍚",
        time: "90 daq", timeMin: 90, diff: "O'rta", cal: 420, prot: 18, fat: 16, carb: 52,
        featured: true, popular: true,
        heritage: "O'zbek plovi — UNESCO nomoddiy merosi (2016). Markaziy Osiyoning ramzi.",
        ingredients: [
            { n: "Guruch", m: "500g" }, { n: "Mol go'shti", m: "500g" }, { n: "Sabzi", m: "500g" },
            { n: "Piyoz", m: "3 dona" }, { n: "O'simlik yog'i", m: "150ml" }, { n: "Zira", m: "1 osh.q." },
            { n: "Tuz", m: "1.5 ch.q." }, { n: "Sarimsoq", m: "1 bosh" }
        ]
    },
    {
        id: 2, name: "Manti", country: "O'zbekiston", flag: "🇺🇿", emoji: "🥟",
        time: "70 daq", timeMin: 70, diff: "O'rta", cal: 320, prot: 16, fat: 12, carb: 38,
        featured: true, popular: false,
        heritage: "Ipak Yo'li orqali tarqalgan. Bug'da pishiriladi.",
        ingredients: [
            { n: "Un", m: "500g" }, { n: "Tuxum", m: "2 dona" }, { n: "Mol go'shti", m: "400g" },
            { n: "Piyoz", m: "4 dona" }, { n: "Tuz", m: "1 ch.q." }, { n: "Qatiq", m: "200g" },
            { n: "Zira", m: "1 ch.q." }, { n: "Sariyog'", m: "50g" }
        ]
    },
    {
        id: 3, name: "Samsa", country: "O'zbekiston", flag: "🇺🇿", emoji: "🥐",
        time: "60 daq", timeMin: 60, diff: "O'rta", cal: 380, prot: 14, fat: 18, carb: 42,
        featured: false, popular: true,
        heritage: "Ko'cha taomlarining shohi. Tandirda pishiriladi.",
        ingredients: [
            { n: "Un", m: "500g" }, { n: "Sariyog'", m: "200g" }, { n: "Mol go'shti", m: "400g" },
            { n: "Piyoz", m: "3 dona" }, { n: "Tuz", m: "1 ch.q." }, { n: "Zira", m: "1 ch.q." },
            { n: "Qalampir", m: "0.5 ch.q." }, { n: "Tuxum", m: "1 dona" }
        ]
    },
    {
        id: 4, name: "Lag'mon", country: "O'zbekiston", flag: "🇺🇿", emoji: "🍜",
        time: "75 daq", timeMin: 75, diff: "O'rta", cal: 360, prot: 20, fat: 14, carb: 40,
        featured: true, popular: true,
        heritage: "Uyg'ur xalqidan. Qo'lda cho'zilgan xamir — bu san'at.",
        ingredients: [
            { n: "Un", m: "400g" }, { n: "Tuxum", m: "2 dona" }, { n: "Mol go'shti", m: "400g" },
            { n: "Piyoz", m: "2 dona" }, { n: "Pomidor", m: "3 dona" }, { n: "Bulg'or qalampiri", m: "2 dona" },
            { n: "Sarimsoq", m: "4 tish" }, { n: "Zaytun yog'i", m: "50ml" },
            { n: "Tuz", m: "1 ch.q." }, { n: "Zira", m: "1 ch.q." }
        ]
    },
    {
        id: 5, name: "Chuchvara", country: "O'zbekiston", flag: "🇺🇿", emoji: "🫕",
        time: "60 daq", timeMin: 60, diff: "Oson", cal: 280, prot: 14, fat: 10, carb: 34,
        featured: false, popular: false,
        heritage: "Milliy oshpazlikning nozik taomi.",
        ingredients: [
            { n: "Un", m: "400g" }, { n: "Tuxum", m: "2 dona" }, { n: "Mol go'shti", m: "300g" },
            { n: "Piyoz", m: "2 dona" }, { n: "Tuz", m: "1 ch.q." }, { n: "Qatiq", m: "200g" }
        ]
    },
    {
        id: 6, name: "Shakshuka", country: "Tunis", flag: "🇹🇳", emoji: "🍳",
        time: "25 daq", timeMin: 25, diff: "Oson", cal: 210, prot: 12, fat: 14, carb: 10,
        featured: true, popular: true,
        heritage: "Shimoliy Afrika taomi. Ziravorlarda dimlab pishirilgan tuxum.",
        ingredients: [
            { n: "Tuxum", m: "4 dona" }, { n: "Pomidor", m: "6 dona" }, { n: "Piyoz", m: "1 dona" },
            { n: "Sarimsoq", m: "3 tish" }, { n: "Bulg'or qalampiri", m: "1 dona" },
            { n: "Zira", m: "1 ch.q." }, { n: "Paprika", m: "1 ch.q." },
            { n: "Zaytun yog'i", m: "3 osh.q." }, { n: "Tuz", m: "ta'mga qarab" }
        ]
    },
    {
        id: 7, name: "Spaghetti Aglio e Olio", country: "Italiya", flag: "🇮🇹", emoji: "🍝",
        time: "20 daq", timeMin: 20, diff: "Oson", cal: 420, prot: 12, fat: 18, carb: 55,
        featured: false, popular: true,
        heritage: "Neapol oshxonasining toji. Faqat 4 ta ingredient.",
        ingredients: [
            { n: "Makaron", m: "400g" }, { n: "Sarimsoq", m: "6 tish" }, { n: "Zaytun yog'i", m: "80ml" },
            { n: "Maydanoz", m: "bir dasta" }, { n: "Tuz", m: "ta'mga qarab" }, { n: "Qalampir", m: "ta'mga qarab" }
        ]
    },
    {
        id: 8, name: "Chicken Tagine", country: "Marokash", flag: "🇲🇦", emoji: "🫕",
        time: "60 daq", timeMin: 60, diff: "O'rta", cal: 340, prot: 28, fat: 16, carb: 18,
        featured: true, popular: false,
        heritage: "Marokash an'anaviy taomi. Limon va zaytun — Ipak Yo'li ta'siri.",
        ingredients: [
            { n: "Tovuq", m: "1 kg" }, { n: "Piyoz", m: "2 dona" }, { n: "Sarimsoq", m: "4 tish" },
            { n: "Zanjabil", m: "1 ch.q." }, { n: "Zira", m: "1 ch.q." }, { n: "Zerdeçal", m: "0.5 ch.q." },
            { n: "Limon", m: "1 dona" }, { n: "Zaytun yog'i", m: "3 osh.q." },
            { n: "Tuz", m: "ta'mga qarab" }, { n: "Koriander", m: "bir dasta" }
        ]
    },
    {
        id: 9, name: "Green Curry", country: "Tailand", flag: "🇹🇭", emoji: "🍛",
        time: "30 daq", timeMin: 30, diff: "Oson", cal: 380, prot: 22, fat: 24, carb: 18,
        featured: false, popular: true,
        heritage: "Tailand yashil karri — dunyodagi eng xushbo'y taomlardan.",
        ingredients: [
            { n: "Tovuq", m: "500g" }, { n: "Kokos suti", m: "400ml" }, { n: "Sarimsoq", m: "3 tish" },
            { n: "Zanjabil", m: "2 sm" }, { n: "Reyhan", m: "bir dasta" }, { n: "Qalampir", m: "2 dona" },
            { n: "Guruch", m: "300g" }, { n: "Tuz", m: "ta'mga qarab" }
        ]
    },
    {
        id: 10, name: "Palak Paneer", country: "Hindiston", flag: "🇮🇳", emoji: "🥘",
        time: "40 daq", timeMin: 40, diff: "O'rta", cal: 280, prot: 14, fat: 18, carb: 16,
        featured: true, popular: false,
        heritage: "Shimoliy Hindiston Mug'al oshxonasidan yorqin yashil taom.",
        ingredients: [
            { n: "Ismaloq", m: "500g" }, { n: "Pishloq", m: "200g" }, { n: "Piyoz", m: "2 dona" },
            { n: "Sarimsoq", m: "4 tish" }, { n: "Zanjabil", m: "1 sm" }, { n: "Zira", m: "1 ch.q." },
            { n: "Zerdeçal", m: "0.5 ch.q." }, { n: "Qaymoq", m: "50ml" },
            { n: "Tuz", m: "ta'mga qarab" }, { n: "Sariyog'", m: "2 osh.q." }
        ]
    },
    {
        id: 11, name: "Ratatouille", country: "Fransiya", flag: "🇫🇷", emoji: "🥘",
        time: "55 daq", timeMin: 55, diff: "O'rta", cal: 150, prot: 4, fat: 8, carb: 18,
        featured: false, popular: false,
        heritage: "Provans dehqonlar taomi. Yozgi sabzavotlardan.",
        ingredients: [
            { n: "Baqlajon", m: "2 dona" }, { n: "Kabachok", m: "2 dona" }, { n: "Pomidor", m: "4 dona" },
            { n: "Bulg'or qalampiri", m: "2 dona" }, { n: "Sarimsoq", m: "4 tish" },
            { n: "Piyoz", m: "1 dona" }, { n: "Reyhan", m: "bir dasta" },
            { n: "Zaytun yog'i", m: "60ml" }, { n: "Tuz", m: "ta'mga qarab" }
        ]
    },
    {
        id: 12, name: "Dimlama", country: "O'zbekiston", flag: "🇺🇿", emoji: "🍲",
        time: "80 daq", timeMin: 80, diff: "Oson", cal: 220, prot: 16, fat: 12, carb: 14,
        featured: false, popular: true,
        heritage: "O'zbek oshxonasining sog'lom taomi. O'z suvida dimlanadi.",
        ingredients: [
            { n: "Mol go'shti", m: "500g" }, { n: "Kartoshka", m: "4 dona" }, { n: "Karam", m: "0.5 bosh" },
            { n: "Piyoz", m: "3 dona" }, { n: "Pomidor", m: "3 dona" }, { n: "Sabzi", m: "2 dona" },
            { n: "Bulg'or qalampiri", m: "2 dona" }, { n: "Tuz", m: "1 ch.q." }, { n: "Zira", m: "1 ch.q." }
        ]
    },
    {
        id: 13, name: "Carbonara", country: "Italiya", flag: "🇮🇹", emoji: "🍝",
        time: "25 daq", timeMin: 25, diff: "O'rta", cal: 520, prot: 22, fat: 24, carb: 55,
        featured: true, popular: true,
        heritage: "Rim taomlari ichida eng mashhuri. Kremli sous.",
        ingredients: [
            { n: "Makaron", m: "400g" }, { n: "Tuxum", m: "3 dona" }, { n: "Pishloq", m: "100g" },
            { n: "Sariyog'", m: "30g" }, { n: "Sarimsoq", m: "2 tish" },
            { n: "Tuz", m: "ta'mga qarab" }, { n: "Qorabiber", m: "ta'mga qarab" }
        ]
    },
    {
        id: 14, name: "Sho'rva", country: "O'zbekiston", flag: "🇺🇿", emoji: "🍲",
        time: "90 daq", timeMin: 90, diff: "Oson", cal: 180, prot: 14, fat: 10, carb: 12,
        featured: false, popular: true,
        heritage: "O'zbek milliy sho'rvasi — har bir uy dasturxonining asosi.",
        ingredients: [
            { n: "Qo'y go'shti", m: "500g" }, { n: "Kartoshka", m: "4 dona" }, { n: "Piyoz", m: "2 dona" },
            { n: "Pomidor", m: "2 dona" }, { n: "Sabzi", m: "2 dona" }, { n: "Tuz", m: "1 ch.q." },
            { n: "Zira", m: "1 ch.q." }, { n: "Maydanoz", m: "bir dasta" }
        ]
    },
    {
        id: 15, name: "Borscht", country: "Ukraina", flag: "🇺🇦", emoji: "🍲",
        time: "70 daq", timeMin: 70, diff: "O'rta", cal: 120, prot: 7, fat: 4, carb: 16,
        featured: false, popular: false,
        heritage: "Ukraina milliy taomi. Lavlagi bilan rangli sho'rva.",
        ingredients: [
            { n: "Mol go'shti", m: "400g" }, { n: "Lavlagi", m: "2 dona" }, { n: "Karam", m: "0.3 bosh" },
            { n: "Kartoshka", m: "3 dona" }, { n: "Sabzi", m: "1 dona" }, { n: "Piyoz", m: "1 dona" },
            { n: "Pomidor", m: "2 dona" }, { n: "Tuz", m: "ta'mga qarab" }, { n: "Maydanoz", m: "bir dasta" }
        ]
    },
    {
        id: 16, name: "Mushroom Risotto", country: "Italiya", flag: "🇮🇹", emoji: "🍚",
        time: "45 daq", timeMin: 45, diff: "O'rta", cal: 380, prot: 10, fat: 12, carb: 58,
        featured: false, popular: false,
        heritage: "Italiya shimolidan — kremli guruch taomi.",
        ingredients: [
            { n: "Guruch", m: "300g" }, { n: "Qo'ziqorin", m: "300g" }, { n: "Piyoz", m: "1 dona" },
            { n: "Sarimsoq", m: "2 tish" }, { n: "Sariyog'", m: "50g" }, { n: "Pishloq", m: "60g" },
            { n: "Tuz", m: "ta'mga qarab" }, { n: "Maydanoz", m: "bir dasta" }
        ]
    },
];