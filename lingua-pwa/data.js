const DEFAULT_WORDS = {
  ko: [
    { id: "ko-1", word: "안녕하세요", roman: "Annyeonghaseyo", translation: "Bonjour", category: "Salutations", note: "Forme polie standard" },
    { id: "ko-2", word: "감사합니다", roman: "Gamsahamnida", translation: "Merci beaucoup", category: "Politesse", note: "Forme très polie" },
    { id: "ko-3", word: "죄송합니다", roman: "Joesonghamnida", translation: "Je suis désolé(e)", category: "Politesse", note: "Formel / poli" },
    { id: "ko-4", word: "네", roman: "Ne", translation: "Oui", category: "Quotidien", note: "Poli" },
    { id: "ko-5", word: "아니요", roman: "Aniyo", translation: "Non", category: "Quotidien", note: "Poli" },
    { id: "ko-6", word: "물 주세요", roman: "Mul juseyo", translation: "De l'eau, s'il vous plaît", category: "Restaurant", note: "Commander" },
    { id: "ko-7", word: "얼마예요?", roman: "Eolmayeyo?", translation: "Combien ça coûte ?", category: "Shopping", note: "Poli" },
    { id: "ko-8", word: "맛있어요", roman: "Masisseoyo", translation: "C'est délicieux", category: "Restaurant", note: "Compliment" },
    { id: "ko-9", word: "화장실이 어디예요?", roman: "Hwajangsiri eodiyeyo?", translation: "Où sont les toilettes ?", category: "Quotidien", note: "Essentiel" },
    { id: "ko-10", word: "잠시만요", roman: "Jamsimanyo", translation: "Un instant / Excusez-moi", category: "Politesse", note: "Très utile" },
    { id: "ko-11", word: "안녕히 가세요", roman: "Annyeonghi gaseyo", translation: "Au revoir (à celui qui part)", category: "Salutations", note: "Poli" },
    { id: "ko-12", word: "괜찮아요", roman: "Gwaenchanayo", translation: "Ça va / C'est bon", category: "Quotidien", note: "Poli" }
  ],
  zh: [
    { id: "zh-1", word: "你好", roman: "Nǐ hǎo", translation: "Bonjour", category: "Salutations", note: "Standard" },
    { id: "zh-2", word: "谢谢", roman: "Xièxie", translation: "Merci", category: "Politesse", note: "Standard" },
    { id: "zh-3", word: "对不起", roman: "Duìbuqǐ", translation: "Désolé(e)", category: "Politesse", note: "S'excuser" },
    { id: "zh-4", word: "不客气", roman: "Bú kèqi", translation: "De rien", category: "Politesse", note: "Réponse à merci" },
    { id: "zh-5", word: "多少钱？", roman: "Duōshao qián?", translation: "Combien ça coûte ?", category: "Shopping", note: "Essentiel" },
    { id: "zh-6", word: "我要一杯水", roman: "Wǒ yào yì bēi shuǐ", translation: "Je voudrais un verre d'eau", category: "Restaurant", note: "Commander" },
    { id: "zh-7", word: "很好吃", roman: "Hěn hǎochī", translation: "C'est très bon", category: "Restaurant", note: "Compliment" },
    { id: "zh-8", word: "请问", roman: "Qǐngwèn", translation: "Excusez-moi (pour demander)", category: "Politesse", note: "Avant une question" },
    { id: "zh-9", word: "再见", roman: "Zàijiàn", translation: "Au revoir", category: "Salutations", note: "Standard" },
    { id: "zh-10", word: "洗手间在哪里？", roman: "Xǐshǒujiān zài nǎlǐ?", translation: "Où sont les toilettes ?", category: "Quotidien", note: "Essentiel" },
    { id: "zh-11", word: "没关系", roman: "Méi guānxi", translation: "Ce n'est pas grave", category: "Quotidien", note: "Réponse à désolé" },
    { id: "zh-12", word: "我听不懂", roman: "Wǒ tīng bù dǒng", translation: "Je ne comprends pas", category: "Quotidien", note: "Pratique" }
  ],
  en: [
    { id: "en-1", word: "How are you?", roman: "/haʊ ɑːr juː/", translation: "Comment ça va ?", category: "Salutations", note: "Naturel" },
    { id: "en-2", word: "Thank you so much", roman: "/θæŋk juː soʊ mʌtʃ/", translation: "Merci beaucoup", category: "Politesse", note: "Chaleureux" },
    { id: "en-3", word: "Excuse me", roman: "/ɪkˈskjuːz miː/", translation: "Excusez-moi", category: "Politesse", note: "Passer ou demander" },
    { id: "en-4", word: "Could I have the bill?", roman: "/kʊd aɪ hæv ðə bɪl/", translation: "Puis-je avoir l'addition ?", category: "Restaurant", note: "Poli" },
    { id: "en-5", word: "How much is this?", roman: "/haʊ mʌtʃ ɪz ðɪs/", translation: "Combien ça coûte ?", category: "Shopping", note: "Essentiel" },
    { id: "en-6", word: "Where is the restroom?", roman: "/weər ɪz ðə ˈrɛstruːm/", translation: "Où sont les toilettes ?", category: "Quotidien", note: "US standard" },
    { id: "en-7", word: "No worries", roman: "/noʊ ˈwɜːriz/", translation: "Pas de souci", category: "Quotidien", note: "Décontracté" },
    { id: "en-8", word: "Could you repeat that?", roman: "/kʊd juː rɪˈpiːt ðæt/", translation: "Pouvez-vous répéter ?", category: "Quotidien", note: "Très utile" },
    { id: "en-9", word: "Nice to meet you", roman: "/naɪs tə miːt juː/", translation: "Enchanté(e)", category: "Salutations", note: "Première rencontre" },
    { id: "en-10", word: "It's delicious", roman: "/ɪts dɪˈlɪʃəs/", translation: "C'est délicieux", category: "Restaurant", note: "Compliment" },
    { id: "en-11", word: "I'm on my way", roman: "/aɪm ɑːn maɪ weɪ/", translation: "J'arrive / Je suis en route", category: "Quotidien", note: "Très courant" },
    { id: "en-12", word: "Take care", roman: "/teɪk kɛər/", translation: "Prends soin de toi", category: "Salutations", note: "Au revoir" }
  ]
};

const LANG_META = {
  ko: { label: "Coréen", flag: "🇰🇷", bcp47: "ko-KR" },
  zh: { label: "Chinois", flag: "🇨🇳", bcp47: "zh-CN" },
  en: { label: "Anglais", flag: "🇬🇧", bcp47: "en-US" }
};