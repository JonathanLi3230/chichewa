/* Content for the site.
   Lessons 1–13 and the dialogues come from Peace Corps/Malawi's
   "Pre-departure Chichewa Language Materials" and match the recordings in /audio.
   Where the booklet had a typo or a mismatched translation, it's fixed here and
   the change is listed in that lesson's `fixes`, so you can compare with the PDF.

   Row format: [english, chichewa, optional note]
*/
window.CHICHEWA = {
  lessons: [
    {
      id: "intro",
      title: "Introduction",
      ny: "Mawu oyamba",
      audio: "audio/introduction.mp3",
      blurb: "Where Chichewa is spoken and how it's written.",
      body: [
        "Chichewa is spoken in almost every part of Malawi, and it's the language you'll hear most in Blantyre's markets and minibuses. Malawi has other languages too (Chitumbuka, Chiyao, Chilomwe, Chitonga, Chisena, Chilambya, Chinkhonde), and around Blantyre you'll also hear Chiyao and Chilomwe. Their grammar works in much the same way; vocabulary and pronunciation differ.",
        "The alphabet has no Q or X, and C is always followed by H (ch). Spelling is very regular: once you know the sounds, you can read anything aloud."
      ],
      sections: []
    },
    {
      id: "l1",
      title: "Sounds",
      ny: "Kalembedwe",
      audio: "audio/lesson_1.mp3",
      blurb: "Five vowels and the two sounds English speakers trip on.",
      body: [
        "Chichewa has only five vowel sounds, and each one always sounds the same. Every vowel is pronounced, even at the end of a word: zikomo is zee-KO-mo, three full syllables."
      ],
      sections: [
        {
          heading: "Vowels",
          rows: [
            ["a — as in father", "kaya (what about), ana (children)"],
            ["e — as in made, weigh", "bwera (come), chemwali (sister)"],
            ["i — as in easy", "ichi (this), liti (when)"],
            ["o — as in only, over", "moni (hello), zikomo (thank you)"],
            ["u — as in food", "uchi (honey), ulimi (farming)"]
          ],
          nodeck: true
        },
        {
          heading: "Tricky sounds",
          rows: [
            ["a little", "pang'ono", "ng' is the ng in singer, starting the syllable: pa-ng'o-no"],
            ["look", "yang'ana", "ya-ng'a-na"],
            ["to be dangerous", "kuwopsya", "psy blends p + s + y quickly"]
          ]
        }
      ],
      notes: [
        "Words that start with m or n before a consonant (mphasa, nsima, ndalama) start with a short hum. Don't add a vowel before it: say n-SEE-ma, not en-SEE-ma.",
        "Stress usually falls on the second-to-last syllable: ZIkomo is wrong, ziKOmo is right."
      ]
    },
    {
      id: "l2",
      title: "Greetings",
      ny: "Moni",
      audio: "audio/lesson_2.mp3",
      blurb: "The most important lesson for your trip. Greet before anything else.",
      sections: [
        {
          heading: "Everyday",
          rows: [
            ["Hello!", "Moni!"],
            ["What's up?", "Zikuyenda bwanji?", "literally: How are things going?"],
            ["Nothing special", "Palibe chapadera"],
            ["How are you?", "Muli bwanji?", "literally: You are how?"],
            ["I'm fine, and you?", "Ndili bwino, kaya inu?"],
            ["You're most welcome!", "Mwalandiridwa!", "also spelled mwalandilidwa"],
            ["See you later", "Tiwonana", "literally: we'll see each other"],
            ["Thanks", "Zikomo!"],
            ["Sorry / excuse me", "Pepani", "the booklet has chonde pepani (please, sorry)"]
          ]
        },
        {
          heading: "Morning (before noon)",
          rows: [
            ["How did you wake up?", "Mwadzuka bwanji?"],
            ["I woke up well, and you?", "Ndadzuka bwino, kaya inu?"],
            ["I woke up well too, thanks", "Ndadzuka bwinonso, zikomo"]
          ]
        },
        {
          heading: "Afternoon and evening",
          rows: [
            ["How has your day been?", "Mwaswera bwanji?", "the booklet spells it mwaswela; l and r are interchangeable here"],
            ["My day has been good, and you?", "Ndaswera bwino, kaya inu?"],
            ["Mine's been good too, thanks", "Ndaswera bwinonso, zikomo"]
          ]
        },
        {
          heading: "Asking after people",
          rows: [
            ["How was the night?", "Usiku unali bwanji?"],
            ["The night was good, thanks", "Usiku unali bwino, zikomo"],
            ["How was the day?", "Tsiku linali bwanji?"],
            ["The day was good, thanks", "Tsiku linali bwino, zikomo"],
            ["How is your father?", "Abambo anu ali bwanji?"],
            ["My father is fine, thanks", "Abambo anga ali bwino, zikomo"]
          ]
        }
      ],
      notes: [
        "Mu- (muli, mwadzuka) is the polite \"you\". Use it with everyone you don't know well. It's also the plural \"you\".",
        "Adding -nso means \"too / also\": bwino → bwinonso."
      ],
      fixes: ["\"Sorry\" changed from chonde pepani to pepani, the everyday form.", "Mwaswela shown as mwaswera, the more common spelling."]
    },
    {
      id: "l3",
      title: "Introductions",
      ny: "Kudziwana",
      audio: "audio/lesson_3.mp3",
      blurb: "Your name, where you're from, what you do.",
      sections: [
        {
          heading: "Meeting someone",
          rows: [
            ["What is your name?", "Dzina lanu ndani?"],
            ["My name is ___, and yours?", "Dzina langa ndi ___, nanga inu?"],
            ["Happy to meet you!", "Ndakondwa kukumana ndi inu"],
            ["Happy to meet you too!", "Ndakondwa kukumananso ndi inu"],
            ["Where are you from?", "Mumachokera kuti?"],
            ["I'm from the USA", "Ndimachokera ku USA"],
            ["What work do you do?", "Mumagwira ntchito yanji?"],
            ["I do volunteer work", "Ndimagwira ntchito yodzipereka"],
            ["I'm learning to speak Chichewa", "Ndikuphunzira kulankhula Chichewa"],
            ["Where will you stay?", "Mudzakhala kuti?"],
            ["I will stay in Blantyre", "Ndidzakhala ku Blantyre", "the recording says Dedza; swap in any place"],
            ["Thanks, see you later", "Zikomo, tiwonana"]
          ]
        }
      ],
      notes: [
        "Ku means \"to / at / from\" a place: ku Blantyre, ku Limbe, ku msika (at the market).",
        "Nanga inu? (and you?) works after almost any answer to turn the question back."
      ],
      fixes: ["The booklet pairs \"My name is Cedric and yours?\" with \"Dzina langa ndi Susan\". Shown here as a fill-in pattern with nanga inu (and you?)."]
    },
    {
      id: "l4",
      title: "Family",
      ny: "Banja",
      audio: "audio/lesson_4.mp3",
      blurb: "People will ask about your family. Here's how to answer.",
      sections: [
        {
          heading: "Family words",
          rows: [
            ["Family", "Banja"],
            ["Father", "Bambo", "abambo is the respectful form"],
            ["Mother", "Mayi", "amayi is the respectful form"],
            ["Brother", "Achimwene", "said by a woman about her brother"],
            ["Sister", "Achemwali", "said by a man about his sister"],
            ["Grandfather", "Agogo amuna"],
            ["Grandmother", "Agogo akazi"],
            ["Children", "Ana"],
            ["To marry", "Kukwatira / kukwatiwa", "kukwatira: a man marries; kukwatiwa: a woman is married"],
            ["Only child", "Mwana m'modzi"],
            ["Twins", "Mapasa"],
            ["Boyfriend / girlfriend", "Chibwenzi"],
            ["My friend", "Mnzanga", "the booklet spells it mzanga"],
            ["To separate", "Kulekana"],
            ["To have", "Kukhala ndi"],
            ["Uncle (mother's brother)", "Amalume"],
            ["Aunt (father's sister)", "Azakhali"]
          ]
        },
        {
          heading: "Asking",
          rows: [
            ["How is your family?", "Banja lanu lili bwanji?"],
            ["Our family is fine, thanks", "Banja lathu lili bwino, zikomo"]
          ]
        }
      ],
      fixes: ["Mzanga shown as mnzanga, the standard spelling."]
    },
    {
      id: "l5",
      title: "Building sentences",
      ny: "Kalankhulidwe",
      audio: "audio/lesson_5.mp3",
      blurb: "One verb, three pieces: who + when + what.",
      body: [
        "A Chichewa verb is built in one word: subject prefix + tense marker + verb root. Drop the ku- from the dictionary form (kupita, to go) and snap the pieces together."
      ],
      sections: [
        {
          heading: "Who: subject prefixes",
          rows: [
            ["I", "ndi-"],
            ["you (polite, or more than one)", "mu-"],
            ["he / she", "a-"],
            ["we", "ti-"],
            ["you (to a child or close friend)", "u-", "rarely used with adults"],
            ["they", "a-"]
          ],
          nodeck: true
        },
        {
          heading: "Putting it together",
          rows: [
            ["I am going", "Ndikupita", "ndi + ku (now) + pita"],
            ["You always eat / you eat", "Mumadya", "mu + ma (habitually) + dya"],
            ["We woke up", "Tinadzuka", "ti + na (past) + dzuka"]
          ]
        },
        {
          heading: "Saying no: add si-",
          rows: [
            ["I don't eat meat", "Sindimadya nyama"],
            ["You don't drink water", "Simumamwa madzi"],
            ["He doesn't like Coke", "Samakonda Coke", "si + a → sa: two vowels can't sit side by side"],
            ["She is not happy", "Sakusangalala"]
          ]
        }
      ],
      notes: [
        "Tense markers: -ku- happening now, -ma- happens regularly, -na- happened (past), -dza- will happen.",
        "Ndi- becomes ndi in the negative too: sindi-. Every other prefix just takes si- in front: si + mu = simu-, si + ti = siti-."
      ],
      fixes: ["\"Sindimadya nyama\" is translated as \"I don't eat rice\" in the booklet; nyama means meat."]
    },
    {
      id: "l6",
      title: "Basic needs",
      ny: "Zofunika",
      audio: "audio/lesson_6.mp3",
      blurb: "Hungry, tired, where's the toilet.",
      sections: [
        {
          heading: "How you feel",
          rows: [
            ["I am tired", "Ndatopa"],
            ["I am hungry", "Ndili ndi njala", "literally: I am with hunger"],
            ["I am full", "Ndakhuta"],
            ["I am thirsty", "Ndili ndi ludzu"],
            ["I feel hot", "Ndikumva kutentha"],
            ["I feel cold", "Ndikumva kuzizira"]
          ]
        },
        {
          heading: "What you want",
          rows: [
            ["Where is the toilet?", "Chimbudzi chili kuti?"],
            ["I want to drink water", "Ndikufuna kumwa madzi"],
            ["I want to sleep", "Ndikufuna kugona"],
            ["I want to eat", "Ndikufuna kudya"],
            ["I want to bathe", "Ndikufuna kusamba"],
            ["I don't like meat", "Sindimakonda nyama"],
            ["How do you say ___ in Chichewa?", "Mumati chiyani ___ mu Chichewa?"]
          ]
        },
        {
          heading: "Words",
          rows: [
            ["Toilet", "Chimbudzi"],
            ["Bathroom (for washing)", "Bafa"]
          ]
        }
      ],
      notes: ["Ndikufuna (I want) + any ku- verb is the most useful pattern you'll learn: ndikufuna kupita, ndikufuna kugula, ndikufuna kudya."]
    },
    {
      id: "l7",
      title: "Question words",
      ny: "Mafunso",
      audio: "audio/lesson_7.mp3",
      blurb: "Who, what, where, how much.",
      sections: [
        {
          heading: "Questions",
          rows: [
            ["Yes", "Inde"],
            ["No", "Iyayi / ayi"],
            ["Who?", "Ndani?"],
            ["Where?", "Kuti?"],
            ["What?", "Chiyani?"],
            ["How many?", "Angati?", "the start changes to match the noun: ana angati, ndalama zingati"],
            ["What time?", "Nthawi yanji?"],
            ["When?", "Liti?"],
            ["How much (money)?", "Ndalama zingati?"],
            ["Why?", "Chifukwa chiyani?"],
            ["How?", "Bwanji?"],
            ["Because", "Chifukwa"]
          ]
        }
      ],
      notes: [
        "\"To have\" is kukhala ndi, \"to be with\": ndili ndi njala, I am with hunger (I'm hungry).",
        "Starting a question with kodi is polite and signals that a question is coming: Kodi, chimbudzi chili kuti?"
      ]
    },
    {
      id: "l8",
      title: "Requests",
      ny: "Kupempha",
      audio: "audio/lesson_8.mp3",
      blurb: "Polite commands: come, sit, wait, let's go.",
      sections: [
        {
          heading: "Requests and replies",
          rows: [
            ["Please eat", "Idyani"],
            ["Please sit", "Khalani"],
            ["Come here!", "Bwerani kuno!"],
            ["Please wait", "Dikirani"],
            ["Let's go!", "Tiyeni!"],
            ["False / a lie", "Bodza"],
            ["True", "Zowona"],
            ["That's enough!", "Basi!"],
            ["Do you understand?", "Mukumvetsa?"],
            ["I'd like a Coke, please", "Ndikufuna Coke, chonde"],
            ["Give me water, please", "Ndipatseni madzi, chonde"],
            ["Go well (to someone leaving)", "Pitani bwino"],
            ["Stay well (to someone staying)", "Tsalani bwino"]
          ]
        }
      ],
      notes: [
        "Polite commands: drop ku- and add -ni: kudikira → dikirani, kubwera → bwerani.",
        "One-syllable verbs add i- in front as well: kudya → idyani, kumwa → imwani."
      ],
      fixes: ["The booklet's English and Chichewa for \"Give me water, please\" were swapped between columns."]
    },
    {
      id: "l9",
      title: "Numbers",
      ny: "Manambala",
      audio: "audio/lesson_9.mp3",
      blurb: "One to ten, and why they change shape.",
      sections: [
        {
          heading: "1 to 10",
          rows: [
            ["one (1)", "-modzi"],
            ["two (2)", "-wiri"],
            ["three (3)", "-tatu"],
            ["four (4)", "-nayi"],
            ["five (5)", "-sanu"],
            ["six (6)", "-sanu ndi -modzi", "five and one"],
            ["seven (7)", "-sanu ndi -wiri", "five and two"],
            ["eight (8)", "-sanu ndi -tatu"],
            ["nine (9)", "-sanu ndi -nayi"],
            ["ten (10)", "khumi"]
          ]
        },
        {
          heading: "Agreement",
          rows: [
            ["two children", "ana awiri"],
            ["two houses", "nyumba ziwiri"],
            ["two (Kwacha) notes / two of these", "ziwiri"]
          ]
        }
      ],
      notes: [
        "The dash means the start of the number changes to match the noun's class, as in ana awiri but nyumba ziwiri.",
        "For prices, you'll often hear numbers in English (\"two thousand\") even in the middle of Chichewa. That's normal."
      ]
    },
    {
      id: "l10",
      title: "Food",
      ny: "Chakudya",
      audio: "audio/lesson_10.mp3",
      blurb: "Nsima, ndiwo, and everything at the market.",
      sections: [
        {
          heading: "Meals",
          rows: [
            ["Food", "Chakudya"],
            ["Rice", "Mpunga"],
            ["Side dish (eaten with nsima)", "Ndiwo"],
            ["Meat", "Nyama"],
            ["Pork", "Nyama ya nkhumba"],
            ["Beef", "Nyama ya ng'ombe"],
            ["Chicken", "Nkhuku"],
            ["Fish", "Nsomba"],
            ["Eggs", "Mazira"],
            ["Greens", "Masamba"],
            ["Pumpkin leaves", "Masamba a nkhwani"],
            ["Beans", "Nyemba"],
            ["Pigeon peas", "Nsawawa"],
            ["Peanut butter / ground peanuts", "Chiponde"],
            ["Peanuts", "Mtedza"],
            ["Oil", "Mafuta"],
            ["Salt", "Mchere"],
            ["Pepper / chilli", "Tsabola"],
            ["Irish potatoes", "Mbatatesi"],
            ["Sweet potatoes", "Mbatata"],
            ["Tomato", "Matimati", "phwetekere is also common"],
            ["Cassava", "Chinangwa"],
            ["Maize / corn", "Chimanga"],
            ["Cucumber", "Nkhaka"]
          ]
        },
        {
          heading: "Fruit and drinks",
          rows: [
            ["Fruits", "Zipatso"],
            ["Pawpaw / papaya", "Papaya"],
            ["Pineapple", "Chinanazi", "the booklet spells it chinananzi"],
            ["Mango", "Mango"],
            ["Drinks", "Zakumwa"],
            ["Water", "Madzi"],
            ["Rice water", "Madzi a mpunga"],
            ["Tea", "Tiyi"],
            ["Beer", "Mowa"],
            ["Milk", "Mkaka"]
          ]
        }
      ]
    },
    {
      id: "l11",
      title: "Days and time",
      ny: "Masiku",
      audio: "audio/lesson_11.mp3",
      blurb: "Days of the week, today, tomorrow.",
      sections: [
        {
          heading: "Days of the week",
          rows: [
            ["Monday", "Lolemba"],
            ["Tuesday", "Lachiwiri", "day two"],
            ["Wednesday", "Lachitatu", "day three"],
            ["Thursday", "Lachinayi", "day four"],
            ["Friday", "Lachisanu", "day five"],
            ["Saturday", "Loweruka", "the booklet spells it loweluka"],
            ["Sunday", "Lamulungu"]
          ]
        },
        {
          heading: "Days and parts of the day",
          rows: [
            ["Yesterday", "Dzulo"],
            ["Today", "Lero"],
            ["Tomorrow", "Mawa"],
            ["Morning", "M'mawa"],
            ["Afternoon / midday", "Masana"],
            ["Evening", "Madzulo"],
            ["Night", "Usiku"]
          ]
        }
      ],
      fixes: ["The booklet gives usiku as \"evening\"; usiku is night and madzulo is evening. Both are included."]
    },
    {
      id: "l12",
      title: "Feelings",
      ny: "Mmene ndikumvera",
      audio: "audio/lesson_12.mp3",
      blurb: "Reacting to things: that's sad, that's surprising.",
      sections: [
        {
          heading: "Reactions",
          rows: [
            ["That makes me happy", "Chimandisangalatsa"],
            ["That's sad", "Zomvetsa chisoni"],
            ["That's surprising", "Zodabwitsa"],
            ["That's frightening!", "Zochititsa mantha"],
            ["It's tiring", "Zotopetsa"],
            ["That's annoying", "Zokwiyitsa"],
            ["That's doubtful", "Zokayikitsa"]
          ]
        },
        {
          heading: "Sentences",
          rows: [
            ["He / she is happy", "Ndiwosangalala"],
            ["You are surprised", "Muli wodabwa"],
            ["I'm not happy", "Sindili wosangalala"],
            ["They are afraid", "Ali ndi mantha"],
            ["He / she is lazy", "Ndiwaulesi"],
            ["I hate it", "Ndimadana nazo"],
            ["I trust you", "Ndimakukhulupirira"]
          ]
        }
      ],
      fixes: ["\"Sindili wosangalala\" is literally \"I'm not happy\" (the booklet says \"I am sad\")."]
    },
    {
      id: "l13",
      title: "In the house",
      ny: "M'nyumba",
      audio: "audio/lesson_13.mp3",
      blurb: "Bed, mosquito net, door, window.",
      sections: [
        {
          heading: "Household words",
          rows: [
            ["Chair", "Mpando"],
            ["Table", "Tebulo"],
            ["Bed", "Kama"],
            ["Blankets / bedding", "Zofunda"],
            ["Door", "Chitseko"],
            ["Window", "Zenera"],
            ["Mosquito net", "Chotetezera udzudzu", "literally: protector against mosquitoes; many people just say neti"],
            ["Mat", "Mphasa"],
            ["Broom", "Tsache"]
          ]
        }
      ]
    }
  ],

  dialogues: [
    {
      id: "d1",
      title: "A morning greeting",
      audio: "audio/dialogue_1.mp3",
      lines: [
        ["A", "Moni Mayi!", "Hello, madam!"],
        ["B", "Moni Bambo!", "Hello, sir!"],
        ["A", "Mwadzuka bwanji?", "Good morning? (How did you wake up?)"],
        ["B", "Ndadzuka bwino, kaya inu?", "I woke up well, and you?"],
        ["A", "Ndadzuka bwinonso, zikomo.", "I woke up well too, thanks."],
        ["B", "Zikomo.", "Thank you."],
        ["B", "Dzina langa ndi Susan, nanga inu?", "My name is Susan, and you?"],
        ["A", "Zikomo, tiwonana.", "Thanks, see you later."]
      ],
      note: "Mayi and bambo (mother, father) are the polite way to address any adult woman or man."
    },
    {
      id: "d2",
      title: "How many in your family?",
      audio: "audio/dialogue_2.mp3",
      lines: [
        ["Joyce", "M'banja mwanu mulipo angati?", "How many are you in your family?"],
        ["Alice", "M'banja mwathu tilipo anayi.", "There are four of us in our family."],
        ["Joyce", "Kodi woyamba kubadwa ndani?", "Who is the first born?"],
        ["Alice", "Ine ndine woyamba kubadwa.", "I am the first born."],
        ["Joyce", "Nanga wachiwiri ndani?", "And who is the second born?"],
        ["Alice", "Wachiwiri ndi mchemwali wanga.", "The second born is my sister."]
      ]
    },
    {
      id: "d3",
      title: "Cedric meets Susan",
      audio: "audio/dialogue_3.mp3",
      lines: [
        ["Cedric", "Moni Mayi.", "Hello, madam."],
        ["Susan", "Moni Bambo.", "Hello, sir."],
        ["Cedric", "Muli bwanji?", "How are you?"],
        ["Susan", "Ndili bwino, kaya inu?", "I'm fine, and you?"],
        ["Cedric", "Ndili bwinonso, zikomo.", "I'm fine too, thanks."],
        ["Susan", "Zikomo.", "Thanks."],
        ["Cedric", "Kodi dzina lanu ndani?", "What's your name?"],
        ["Susan", "Ine dzina langa ndi Susan, nanga inu?", "My name is Susan, and yours?"],
        ["Cedric", "Aah! Ine dzina langa ndi Cedric.", "Ah! My name is Cedric."],
        ["Cedric", "Mumachokera kuti, Susan?", "Where are you from, Susan?"],
        ["Susan", "Ndimachokera kuno ku Malawi, ku Nkhata Bay, nanga inu?", "I'm from here in Malawi, from Nkhata Bay. And you?"],
        ["Cedric", "Ndimachokera ku Malawinso, ku Blantyre.", "I'm from Malawi too, from Blantyre."],
        ["Susan", "Oooh! Zikomo.", "Oh! Thanks."],
        ["Cedric", "Tiwonana a Susan.", "See you, Susan."],
        ["Susan", "Tiwonana a Cedric.", "See you, Cedric."]
      ],
      note: "Putting a- before a name (a Susan, a Cedric) is a mark of respect."
    }
  ],

  /* Added for the trip. Not in the Peace Corps recordings; built from standard
     Chichewa and checked against the sources listed on the Resources page.
     Worth confirming pronunciation with someone once you're there. */
  phrasebook: [
    {
      id: "around",
      title: "Getting around",
      rows: [
        ["I want to go to Limbe", "Ndikufuna kupita ku Limbe", "swap in any place: ku tawuni (to town), ku msika (to the market)"],
        ["Where is this minibus going?", "Kodi minibasi iyi ikupita kuti?"],
        ["How much to go to town?", "Ndi ndalama zingati kupita ku tawuni?"],
        ["Where is the market?", "Kodi msika uli kuti?"],
        ["Is it far?", "Ndi kutali?"],
        ["It's near", "Ndi pafupi"],
        ["Left", "Kumanzere"],
        ["Right", "Kumanja"],
        ["Straight ahead", "Molunjika"],
        ["Stop here, please", "Imani pano, chonde"],
        ["I'm getting off here", "Nditsika pano"],
        ["I'm lost", "Ndasokera"],
        ["Please help me", "Chonde, mundithandize"],
        ["Bicycle or motorbike taxi", "Kabaza"]
      ]
    },
    {
      id: "market",
      title: "Market and money",
      rows: [
        ["How much is it?", "Ndi zingati?", "or: ndalama zingati?"],
        ["Tell me the price", "Mundiuze mtengo"],
        ["Money", "Ndalama"],
        ["Change (coins, small notes)", "Chenji"],
        ["It's expensive", "Ndi zodula"],
        ["It's cheap", "Ndi zotsika mtengo"],
        ["Please lower it a little", "Chepetsani pang'ono, chonde"],
        ["I want this", "Ndikufuna ichi"],
        ["I don't want it", "Sindikufuna"],
        ["No, thank you", "Ayi, zikomo"],
        ["I'm just looking", "Ndikungoyang'ana"],
        ["I want to buy tomatoes", "Ndikufuna kugula matimati"]
      ]
    },
    {
      id: "eating",
      title: "Eating",
      rows: [
        ["Thick maize porridge (the staple)", "Nsima"],
        ["Lake Malawi fish, a favourite", "Chambo"],
        ["Fried dough snack", "Mandasi"],
        ["The food is delicious", "Chakudya ndi chokoma"],
        ["I'm full", "Ndakhuta"],
        ["Give me some water, please", "Ndipatseni madzi, chonde"],
        ["I don't eat meat", "Sindidya nyama"],
        ["Thank you for the food", "Zikomo chifukwa cha chakudya"]
      ]
    },
    {
      id: "talk",
      title: "Talking and understanding",
      rows: [
        ["I speak a little Chichewa", "Ndimalankhula Chichewa pang'ono"],
        ["I don't understand", "Sindikumva", "also means \"I don't hear\""],
        ["Please speak slowly", "Lankhulani pang'onopang'ono, chonde"],
        ["Please say it again", "Bwerezani, chonde"],
        ["Do you speak English?", "Kodi mumalankhula Chingerezi?"],
        ["I'm here for ten days", "Ndili kuno kwa masiku khumi"],
        ["Malawi is a beautiful country", "Malawi ndi dziko lokongola"],
        ["Thank you very much", "Zikomo kwambiri"]
      ]
    },
    {
      id: "visiting",
      title: "Visiting a home",
      rows: [
        ["May I come in? (call this at the door)", "Odi!", "say it two or three times as you arrive"],
        ["Come in!", "Lowani!", "what you'll hear back"],
        ["Please sit down", "Khalani pansi"],
        ["I'm going, but I'll be back", "Ndikubwera", "literally: I'm coming"],
        ["Goodnight / sleep well", "Gonani bwino"],
        ["Stay well (when you leave)", "Tsalani bwino"],
        ["Go well (to someone leaving)", "Pitani bwino"]
      ]
    },
    {
      id: "help",
      title: "Help and health",
      rows: [
        ["Help!", "Thandizani!"],
        ["I'm sick", "Ndikudwala"],
        ["Hospital / clinic", "Chipatala"],
        ["Police", "Apolisi"],
        ["I feel pain here", "Ndikumva kupweteka apa"],
        ["Call a doctor", "Itanani dokotala"]
      ]
    },
    {
      id: "street",
      title: "Words you'll hear",
      rows: [
        ["Thanks / excuse me / you're welcome", "Zikomo", "used constantly, including when you squeeze past someone"],
        ["Good! (casual, with a thumbs-up)", "Boh!", "reply with boh!"],
        ["Enough / that's it / only", "Basi"],
        ["Indeed, truly", "Ndithu", "very common in the Southern Region"],
        ["Little by little", "Pang'ono pang'ono"],
        ["Foreigners (often white foreigners)", "Azungu", "one person: mzungu; you'll hear children call it out"],
        ["Whatchamacallit", "Ujeni", "a stand-in for a word you can't remember"],
        ["Hey! / you there", "Iwe", "informal; don't use it with adults"]
      ]
    }
  ],

  plan: [
    { title: "Sounds and greetings", items: ["Listen to the Introduction", "Lesson 1: Sounds", "Lesson 2: Greetings", "Say the morning and afternoon greetings out loud daily"], links: ["intro", "l1", "l2"] },
    { title: "Introducing yourself", items: ["Lesson 3: Introductions", "Dialogue 1: A morning greeting", "Practise your own name and where you're from"], links: ["l3", "d1"] },
    { title: "Family and the first full conversation", items: ["Lesson 4: Family", "Dialogue 2: How many in your family?", "Dialogue 3: Cedric meets Susan"], links: ["l4", "d2", "d3"] },
    { title: "How sentences work", items: ["Lesson 5: Building sentences", "Build five sentences with ndikufuna (I want)"], links: ["l5"] },
    { title: "Needs and questions", items: ["Lesson 6: Basic needs", "Lesson 7: Question words", "Quiz: Lessons 2–7"], links: ["l6", "l7"] },
    { title: "Requests and numbers", items: ["Lesson 8: Requests", "Lesson 9: Numbers"], links: ["l8", "l9"] },
    { title: "Food", items: ["Lesson 10: Food", "Flashcards: food deck until it's easy"], links: ["l10"] },
    { title: "Time, feelings, the house", items: ["Lesson 11: Days and time", "Lesson 12: Feelings", "Lesson 13: In the house"], links: ["l11", "l12", "l13"] },
    { title: "Trip phrases: around Blantyre", items: ["Phrasebook: Getting around", "Phrasebook: Market and money", "Phrasebook: Talking and understanding"], links: [] },
    { title: "Trip phrases: people and homes", items: ["Phrasebook: Eating", "Phrasebook: Visiting a home", "Phrasebook: Help and health", "Read the culture notes"], links: [] },
    { title: "Review until you fly", items: ["Flashcards a few minutes most days", "Shadow Dialogue 3 at 0.75× speed until you can keep up", "Open this site on your phone so it's saved for offline use"], links: ["d3"] }
  ]
};
