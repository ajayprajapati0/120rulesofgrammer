const rules = [
{
  id: 1,
  title: "Each vs Every",
  explanation: "Both take singular verb. 'Each' focuses on individuals, 'Every' on group. 'Every' is not used for two.",
  quiz: [
    {
      question: "Choose the correct sentence:",
      options: [
        "Each of the boys are playing",
        "Each of the boys is playing",
        "Each of the boys were playing",
        "Each of the boys have been playing"
      ],
      answer: 1
    },
    {
      question: "Identify the incorrect sentence:",
      options: [
        "Every student is present",
        "Each student is present",
        "Every of the students is present",
        "Each of the students is present"
      ],
      answer: 2
    },
    {
      question: "Fill in the blank: He has a book in ___ hand.",
      options: [
        "every",
        "each",
        "both",
        "many"
      ],
      answer: 1
    }
  ]
},

{
  id: 2,
  title: "Both vs Neither",
  explanation: "'Both' cannot be used with 'not'. Use 'Neither...nor' for negative meaning.",
  quiz: [
    {
      question: "Choose the correct sentence:",
      options: [
        "Both Ram and Shyam are not coming",
        "Neither Ram nor Shyam is coming",
        "Both Ram nor Shyam is coming",
        "Neither Ram and Shyam are coming"
      ],
      answer: 1
    },
    {
      question: "Identify the incorrect sentence:",
      options: [
        "Neither of the two boys is present",
        "Neither Ram nor Shyam is ready",
        "Both of them are coming",
        "Both of them are not coming"
      ],
      answer: 3
    },
    {
      question: "Fill in the blank: ___ of the answers is correct.",
      options: [
        "Both",
        "Neither",
        "Many",
        "Several"
      ],
      answer: 1
    }
  ]
},

{
  id: 3,
  title: "Relative Pronouns (Who, Whom, Which, That)",
  explanation: "'Who/Whom' for people, 'Which' for things/animals, 'That' for all. After 'the same, all, none' use 'that'.",
  quiz: [
    {
      question: "Choose the correct sentence:",
      options: [
        "This is the same book which I read",
        "This is the same book that I read",
        "This is the same book who I read",
        "This is the same book whom I read"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: The boy ___ is playing is my brother.",
      options: [
        "which",
        "who",
        "whom",
        "what"
      ],
      answer: 1
    },
    {
      question: "Identify the correct sentence:",
      options: [
        "The dog who is barking is mine",
        "The dog which is barking is mine",
        "The dog whom is barking is mine",
        "The dog whose is barking is mine"
      ],
      answer: 1
    }
  ]
},

{
  id: 4,
  title: "Conditional Sentences",
  explanation: "Type 1: If + present → will. Type 2: If + past → would. Type 3: If + past perfect → would have.",
  quiz: [
    {
      question: "Choose the correct sentence:",
      options: [
        "If I study, I would pass",
        "If I studied, I will pass",
        "If I study, I will pass",
        "If I studied, I will have passed"
      ],
      answer: 2
    },
    {
      question: "Fill in the blank: If I ___ rich, I would travel.",
      options: [
        "am",
        "was",
        "were",
        "be"
      ],
      answer: 2
    },
    {
      question: "Choose correct Type 3:",
      options: [
        "If I study, I will pass",
        "If I studied, I would pass",
        "If I had studied, I would have passed",
        "If I study, I would pass"
      ],
      answer: 2
    }
  ]
},

{
  id: 5,
  title: "One of the + Plural Noun",
  explanation: "'One of the' always takes plural noun. Verb depends on clause. 'The only one of the' takes singular verb.",
  quiz: [
    {
      question: "Choose the correct sentence:",
      options: [
        "One of the boys are playing",
        "One of the boys is playing",
        "One of the boy is playing",
        "One of the boys have playing"
      ],
      answer: 1
    },
    {
      question: "Choose the correct sentence:",
      options: [
        "She is one of the girls who works hard",
        "She is one of the girls who work hard",
        "She is one of the girls who working hard",
        "She is one of the girl who work hard"
      ],
      answer: 1
    },
    {
      question: "Choose the correct sentence:",
      options: [
        "She is the only one of the girls who work hard",
        "She is the only one of the girls who works hard",
        "She is the only one of the girl who works hard",
        "She is the only one of the girls who working hard"
      ],
      answer: 1
    },
    
    
    
    
    //     
    
    
    
    {
  id: 6,
  title: "Number + Unit Usage",
  explanation: "In 'number + unit + noun/adjective', the unit stays singular (e.g., ten-inch snake).",
  quiz: [
    {
      question: "Choose the correct sentence:",
      options: [
        "He saw a ten inches snake",
        "He saw a ten inch snake",
        "He saw ten inches snake",
        "He saw a ten-inchs snake"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: She bought two ___ notes.",
      options: [
        "five hundreds rupee",
        "five hundred rupees",
        "five hundred rupee",
        "five hundreds rupees"
      ],
      answer: 2
    },
    {
      question: "Identify correct usage:",
      options: [
        "a five meters rope",
        "a five meter rope",
        "a five meters rope length",
        "a five meter ropes"
      ],
      answer: 1
    }
  ]
},

{
  id: 7,
  title: "Expressions of Time, Money, Distance",
  explanation: "When treated as a whole → singular verb; when split → plural verb.",
  quiz: [
    {
      question: "Choose the correct sentence:",
      options: [
        "Ten miles need to be covered",
        "Ten miles needs to be covered",
        "Ten mile need to be covered",
        "Ten mile needs to be covered"
      ],
      answer: 1
    },
    {
      question: "Choose correct sentence:",
      options: [
        "Five thousand rupees are his salary",
        "Five thousand rupees is his salary",
        "Five thousand rupee are his salary",
        "Five thousand rupees have his salary"
      ],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "Ten miles need to be covered partly by car",
        "Ten miles needs to be covered partly by car",
        "Ten mile needs to be covered partly by car",
        "Ten mile need to be covered partly by car"
      ],
      answer: 0
    }
  ]
},

{
  id: 8,
  title: "Comparison Errors",
  explanation: "Avoid comparing something with its own group. Use 'any other' when needed.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "Gold is more precious than all metals",
        "Gold is more precious than any other metals",
        "Gold is more precious than any metal",
        "Gold is more precious than other metals"
      ],
      answer: 1
    },
    {
      question: "Identify incorrect sentence:",
      options: [
        "Diamond is more precious than all metals",
        "Kalidasa was more famous than all poets",
        "Kalidasa was more famous than all English poets",
        "Gold is more precious than any other metals"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: She is smarter than ___ girl in the class.",
      options: [
        "any",
        "any other",
        "all",
        "many"
      ],
      answer: 1
    }
  ]
},

{
  id: 9,
  title: "Since vs For",
  explanation: "'Since' = point of time; 'For' = duration. Used with perfect tenses.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He has been here since 5 hours",
        "He has been here for 5 hours",
        "He was here for 5 hours since",
        "He has been here since 5 hours ago"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: I have known her ___ childhood.",
      options: [
        "for",
        "since",
        "from",
        "during"
      ],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "It has been raining for 8 a.m.",
        "It has been raining since 8 a.m.",
        "It was raining since 8 a.m.",
        "It has raining since 8 a.m."
      ],
      answer: 1
    }
  ]
},

{
  id: 10,
  title: "Past Perfect vs Simple Past",
  explanation: "Earlier past action → past perfect; later action → simple past.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He had finished the work after we had met him",
        "He finished the work after we had met him",
        "He finished the work after we meet him",
        "He had finished the work after we meet him"
      ],
      answer: 1
    },
    {
      question: "Choose correct sentence:",
      options: [
        "The patient died before the doctor arrived",
        "The patient had died before the doctor arrived",
        "The patient had died before the doctor arrives",
        "The patient died before the doctor had arrived"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: I ___ the book after I had returned.",
      options: [
        "finish",
        "finished",
        "had finished",
        "finishing"
      ],
      answer: 1
    }
  ]
},


//



{
  id: 11,
  title: "Possessive before Gerund",
  explanation: "Gerund (V+ing as noun) se pehle possessive adjective use hota hai (my, his, their).",
  quiz: [
    {
      question: "Choose the correct sentence:",
      options: [
        "I don't mind me waiting",
        "I don't mind my waiting",
        "I don't mind me wait",
        "I don't mind my wait"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: She dislikes ___ coming late.",
      options: [
        "him",
        "his",
        "he",
        "himself"
      ],
      answer: 1
    },
    {
      question: "Identify correct sentence:",
      options: [
        "I appreciate you helping me",
        "I appreciate your helping me",
        "I appreciate you help me",
        "I appreciate your help me"
      ],
      answer: 1
    }
  ]
},

{
  id: 12,
  title: "Inversion",
  explanation: "Adverb ya negative se sentence start ho to helping verb pehle aata hai.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "Never I have seen this",
        "Never have I seen this",
        "Never I seen this",
        "Never have seen I this"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: Rarely ___ he go there.",
      options: [
        "he does",
        "does he",
        "he do",
        "did he"
      ],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "Seldom I have seen such beauty",
        "Seldom have I seen such beauty",
        "Seldom I seen such beauty",
        "Seldom have seen I such beauty"
      ],
      answer: 1
    }
  ]
},

{
  id: 13,
  title: "Articles (A, An, The)",
  explanation: "'A/An' indefinite, 'The' definite. 'An' vowel sound se pehle use hota hai.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He is an university student",
        "He is a university student",
        "He is the university student",
        "He is university student"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: She is ___ honest girl.",
      options: [
        "a",
        "an",
        "the",
        "no article"
      ],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "The sun rises in east",
        "Sun rises in the east",
        "The sun rises in the east",
        "Sun rises in east"
      ],
      answer: 2
    }
  ]
},

{
  id: 14,
  title: "Adjective vs Adverb",
  explanation: "Adjective noun/pronoun ko modify karta hai, adverb verb/adjective ko.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "She sings beautiful",
        "She sings beautifully",
        "She sings beauty",
        "She sings beautify"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: He is a ___ player.",
      options: [
        "quickly",
        "quick",
        "quicker",
        "quickest"
      ],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "He runs very fastly",
        "He runs very fast",
        "He runs very faster",
        "He runs very fastest"
      ],
      answer: 1
    }
  ]
},

{
  id: 15,
  title: "Subject-Verb Agreement",
  explanation: "Subject singular ho to verb singular, plural ho to plural. Intervening phrases ignore karo.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "The list of items are on the table",
        "The list of items is on the table",
        "The list of items were on the table",
        "The list of items have on the table"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: Each of the boys ___ playing.",
      options: [
        "are",
        "is",
        "were",
        "have"
      ],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "A number of students is absent",
        "A number of students are absent",
        "A number of student are absent",
        "A number of students was absent"
      ],
      answer: 1
    }
  ]
},

{
  id: 16,
  title: "Either / Neither",
  explanation: "'Either' = one of two, 'Neither' = none of two. Verb singular hota hai.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "Neither of the boys are present",
        "Neither of the boys is present",
        "Neither of the boys were present",
        "Neither of the boys have present"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: ___ of the two options is correct.",
      options: [
        "Either",
        "Both",
        "Many",
        "Several"
      ],
      answer: 0
    },
    {
      question: "Identify correct usage:",
      options: [
        "Either Ram or Shyam are coming",
        "Either Ram or Shyam is coming",
        "Either Ram or Shyam were coming",
        "Either Ram or Shyam have coming"
      ],
      answer: 1
    }
  ]
},

{
  id: 17,
  title: "Too vs Very",
  explanation: "'Too' = excess (negative sense), 'Very' = degree (neutral/positive).",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He is too happy",
        "He is very happy",
        "He is too much happy",
        "He is very much happy"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: This box is ___ heavy to lift.",
      options: [
        "very",
        "too",
        "so",
        "much"
      ],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "The water is too cold to drink",
        "The water is very cold to drink",
        "The water is too much cold to drink",
        "The water is very much cold"
      ],
      answer: 0
    }
  ]
},

{
  id: 18,
  title: "Much vs Many",
  explanation: "'Much' uncountable ke liye, 'Many' countable ke liye.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "Much students are present",
        "Many students are present",
        "Much student is present",
        "Many student is present"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: How ___ water do you need?",
      options: [
        "many",
        "much",
        "more",
        "few"
      ],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "Much people attended",
        "Many people attended",
        "Much person attended",
        "Many persons attendeds"
      ],
      answer: 1
    }
  ]
},

{
  id: 19,
  title: "Few vs Little",
  explanation: "'Few' countable ke liye, 'Little' uncountable ke liye. 'A few' positive sense deta hai.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "Few water is left",
        "Little water is left",
        "Few waters are left",
        "Little waters is left"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: I have ___ friends.",
      options: [
        "little",
        "few",
        "much",
        "less"
      ],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "A little students came",
        "A few students came",
        "A few student came",
        "A little student came"
      ],
      answer: 1
    }
  ]
},

{
  id: 20,
  title: "Lest",
  explanation: "'Lest' ke baad 'should' + V1 use hota hai (fear prevention).",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "Study hard lest you fail",
        "Study hard lest you should fail",
        "Study hard lest you failed",
        "Study hard lest you will fail"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: Walk carefully lest you ___ fall.",
      options: [
        "will",
        "should",
        "would",
        "can"
      ],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "He ran lest he should miss the train",
        "He ran lest he misses the train",
        "He ran lest he miss the train",
        "He ran lest he will miss the train"
      ],
      answer: 0
    }
  ]
},


//    
{
  id: 21,
  title: "So…that vs Such…that",
  explanation: "'So + adjective + that' and 'Such + noun + that' are used for result.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He is so a good boy that everyone likes him",
        "He is such a good boy that everyone likes him",
        "He is so good boy that everyone likes him",
        "He is such good that everyone likes him"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: It was ___ hot that we stayed inside.",
      options: ["such", "so", "very", "too"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "She is such intelligent that she wins",
        "She is so intelligent that she wins",
        "She is such an intelligent that she wins",
        "She is so an intelligent that she wins"
      ],
      answer: 1
    }
  ]
},

{
  id: 22,
  title: "Enough Usage",
  explanation: "'Enough' noun se pehle, adjective ke baad aata hai.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He is enough strong",
        "He is strong enough",
        "He enough is strong",
        "He is strong very enough"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: We have ___ money.",
      options: ["enough", "enough of", "very", "too"],
      answer: 0
    },
    {
      question: "Identify correct usage:",
      options: [
        "She is enough tall",
        "She is tall enough",
        "She enough is tall",
        "She is very enough tall"
      ],
      answer: 1
    }
  ]
},

{
  id: 23,
  title: "Because vs Because of",
  explanation: "'Because' + clause, 'Because of' + noun/pronoun.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He failed because his laziness",
        "He failed because of his laziness",
        "He failed because of he was lazy",
        "He failed because of he laziness"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: She stayed home ___ she was ill.",
      options: ["because", "because of", "due", "owing"],
      answer: 0
    },
    {
      question: "Identify correct usage:",
      options: [
        "They canceled due to rain",
        "They canceled because rain",
        "They canceled because of rain",
        "They canceled because of it was raining"
      ],
      answer: 2
    }
  ]
},

{
  id: 24,
  title: "Despite vs Although",
  explanation: "'Although' + clause, 'Despite/In spite of' + noun/gerund.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "Despite he was tired, he worked",
        "Although he was tired, he worked",
        "Despite of he was tired, he worked",
        "Although of he was tired, he worked"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: ___ the rain, we played.",
      options: ["Although", "Despite", "Because", "Since"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "Despite of rain, we went out",
        "Despite the rain, we went out",
        "Although the rain, we went out",
        "Although of rain, we went out"
      ],
      answer: 1
    }
  ]
},

{
  id: 25,
  title: "Between vs Among",
  explanation: "'Between' for two, 'Among' for more than two.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "Divide this between three people",
        "Divide this among three people",
        "Divide this between many people",
        "Divide this among two people"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: The match is ___ India and Pakistan.",
      options: ["between", "among", "within", "inside"],
      answer: 0
    },
    {
      question: "Identify correct usage:",
      options: [
        "He shared sweets among his two friends",
        "He shared sweets between his two friends",
        "He shared sweets among two friend",
        "He shared sweets between many friends"
      ],
      answer: 1
    }
  ]
},

{
  id: 26,
  title: "Either…or / Neither…nor Agreement",
  explanation: "Verb agrees with nearest subject (proximity rule).",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "Either Ram or his friends is coming",
        "Either Ram or his friends are coming",
        "Either Ram or his friends was coming",
        "Either Ram or his friends has coming"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: Neither the boys nor the teacher ___ present.",
      options: ["are", "is", "were", "have"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "Either the boys or the teacher are coming",
        "Either the boys or the teacher is coming",
        "Either the boys or the teacher were coming",
        "Either the boys or the teacher have coming"
      ],
      answer: 1
    }
  ]
},

{
  id: 27,
  title: "Gerund vs Infinitive",
  explanation: "Some verbs take gerund (enjoy), some infinitive (want), some both.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "I enjoy to play cricket",
        "I enjoy playing cricket",
        "I enjoy play cricket",
        "I enjoy played cricket"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: I want ___ a doctor.",
      options: ["be", "to be", "being", "been"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "She avoided to meet him",
        "She avoided meeting him",
        "She avoided meet him",
        "She avoided meets him"
      ],
      answer: 1
    }
  ]
},

{
  id: 28,
  title: "Double Negatives",
  explanation: "Double negatives cancel each other; avoid them.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "I don't know nothing",
        "I don't know anything",
        "I don't know something",
        "I don't know everything"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: He didn't say ___.",
      options: ["nothing", "anything", "something", "everything"],
      answer: 1
    },
    {
      question: "Identify incorrect sentence:",
      options: [
        "She doesn't need any help",
        "He never goes there",
        "I can't find nothing",
        "They don't want anything"
      ],
      answer: 2
    }
  ]
},

{
  id: 29,
  title: "Preposition after Adjectives",
  explanation: "Certain adjectives take fixed prepositions (fond of, afraid of, good at).",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "She is fond for music",
        "She is fond of music",
        "She is fond to music",
        "She is fond on music"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: He is good ___ maths.",
      options: ["in", "on", "at", "for"],
      answer: 2
    },
    {
      question: "Identify correct usage:",
      options: [
        "She is afraid from dogs",
        "She is afraid of dogs",
        "She is afraid at dogs",
        "She is afraid on dogs"
      ],
      answer: 1
    }
  ]
},

{
  id: 30,
  title: "Commonly Confused Words",
  explanation: "Words like accept/except, affect/effect must be used correctly.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "I except your offer",
        "I accept your offer",
        "I affect your offer",
        "I effect your offer"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: The medicine had no ___ on him.",
      options: ["affect", "effect", "affects", "effected"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "Everyone was present accept him",
        "Everyone was present except him",
        "Everyone was present affect him",
        "Everyone was present effect him"
      ],
      answer: 1
    }
  ]
},

//    
{
  id: 31,
  title: "Not only… but also",
  explanation: "Parallel structure follow karo; verb agrees with nearer subject.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "Not only Ram but also his friends is coming",
        "Not only Ram but also his friends are coming",
        "Not only Ram but also his friends was coming",
        "Not only Ram but also his friends has coming"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: Not only she but also her parents ___ present.",
      options: ["is", "are", "was", "has"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "He not only sings but also dances",
        "He not only sings but dances also",
        "He sings not only but also dances",
        "He not only sings but also dance"
      ],
      answer: 0
    }
  ]
},

{
  id: 32,
  title: "No sooner… than",
  explanation: "Structure: No sooner + had + subject + V3, than + past.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "No sooner he arrived than it rained",
        "No sooner had he arrived than it rained",
        "No sooner he had arrived than it rained",
        "No sooner had he arrived when it rained"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: No sooner ___ he left than she arrived.",
      options: ["did", "had", "has", "was"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "No sooner had I reached when it started",
        "No sooner had I reached than it started",
        "No sooner I reached than it started",
        "No sooner had I reach than it started"
      ],
      answer: 1
    }
  ]
},

{
  id: 33,
  title: "Hardly/Scarcely… when",
  explanation: "Structure: Hardly/Scarcely + had + subject + V3, when + past.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "Hardly I had reached when it rained",
        "Hardly had I reached when it rained",
        "Hardly I reached when it rained",
        "Hardly had I reached than it rained"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: Scarcely ___ he finished when the bell rang.",
      options: ["did", "had", "has", "was"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "Hardly had she arrived when he left",
        "Hardly she had arrived when he left",
        "Hardly had she arrived than he left",
        "Hardly she arrived when he left"
      ],
      answer: 0
    }
  ]
},

{
  id: 34,
  title: "Unless",
  explanation: "'Unless' = if not. Double negative avoid karo.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "Unless you don't work, you will fail",
        "Unless you work, you will fail",
        "Unless you work, you will not fail",
        "Unless you will work, you fail"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: You won't pass ___ you study.",
      options: ["unless", "if", "because", "since"],
      answer: 0
    },
    {
      question: "Identify incorrect sentence:",
      options: [
        "Unless you hurry, you will miss the train",
        "Unless you study, you will fail",
        "Unless you don't study, you will fail",
        "Unless he comes, we will leave"
      ],
      answer: 2
    }
  ]
},

{
  id: 35,
  title: "Used to vs Would",
  explanation: "'Used to' past habits/states; 'would' only repeated actions (not states).",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He would live in Delhi",
        "He used to live in Delhi",
        "He would living in Delhi",
        "He used to living in Delhi"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: When we were kids, we ___ play outside.",
      options: ["used to", "would", "use to", "both a and b"],
      answer: 3
    },
    {
      question: "Identify correct usage:",
      options: [
        "He would know the answer",
        "He used to know the answer",
        "He would knew the answer",
        "He use to know the answer"
      ],
      answer: 1
    }
  ]
},

{
  id: 36,
  title: "Prefer",
  explanation: "Structure: prefer A to B / prefer to do rather than do.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "I prefer tea than coffee",
        "I prefer tea to coffee",
        "I prefer tea over coffee than",
        "I prefer tea more than coffee"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: I prefer to walk ___ run.",
      options: ["to", "than", "over", "from"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "I prefer playing than studying",
        "I prefer playing to studying",
        "I prefer play than study",
        "I prefer play to study"
      ],
      answer: 1
    }
  ]
},

{
  id: 37,
  title: "As soon as",
  explanation: "Future sense me bhi simple present use hota hai.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "I will call you as soon as I will reach",
        "I will call you as soon as I reach",
        "I call you as soon as I will reach",
        "I will call you as soon as I reached"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: As soon as he ___, we will start.",
      options: ["arrives", "will arrive", "arrived", "arriving"],
      answer: 0
    },
    {
      question: "Identify correct usage:",
      options: [
        "She will inform me as soon as she will know",
        "She will inform me as soon as she knows",
        "She informs me as soon as she will know",
        "She will inform me as soon as she knew"
      ],
      answer: 1
    }
  ]
},

{
  id: 38,
  title: "Too…to",
  explanation: "'Too + adjective + to + verb' = excess, negative sense.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He is too weak that he cannot walk",
        "He is too weak to walk",
        "He is too much weak to walk",
        "He is very weak to walk"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: The box is too heavy ___ lift.",
      options: ["to", "for", "that", "so"],
      answer: 0
    },
    {
      question: "Identify correct usage:",
      options: [
        "She is too tired that she cannot work",
        "She is too tired to work",
        "She is very tired to work",
        "She is too much tired to work"
      ],
      answer: 1
    }
  ]
},

{
  id: 39,
  title: "So that",
  explanation: "'So that' purpose ke liye use hota hai (can/may/will).",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He studies hard so that he can pass",
        "He studies hard so he can pass",
        "He studies hard that he can pass",
        "He studies hard so that he will passed"
      ],
      answer: 0
    },
    {
      question: "Fill in the blank: Speak clearly so that everyone ___ understand.",
      options: ["can", "could", "should", "would"],
      answer: 0
    },
    {
      question: "Identify correct usage:",
      options: [
        "She whispered so that no one can hear",
        "She whispered so that no one could hear",
        "She whispered so that no one hears",
        "She whispered so that no one will hear"
      ],
      answer: 1
    }
  ]
},

{
  id: 40,
  title: "As well as",
  explanation: "Verb agrees with first subject, not the one after 'as well as'.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "Ram as well as his friends are coming",
        "Ram as well as his friends is coming",
        "Ram as well as his friends were coming",
        "Ram as well as his friends have coming"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: She as well as her sisters ___ invited.",
      options: ["are", "is", "were", "have"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "The teacher as well as students are present",
        "The teacher as well as students is present",
        "The teacher as well as students were present",
        "The teacher as well as students have present"
      ],
      answer: 1
    }
  ]
},
//

{
  id: 41,
  title: "As if / As though",
  explanation: "Unreal situation me past/past perfect use hota hai.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He talks as if he knows everything",
        "He talks as if he knew everything",
        "He talks as if he know everything",
        "He talks as if he knowing everything"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: She behaved as if she ___ me.",
      options: ["knows", "knew", "know", "knowing"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "He looks as if he had seen a ghost",
        "He looks as if he saw a ghost",
        "He looks as if he sees a ghost",
        "He looks as if he seeing a ghost"
      ],
      answer: 0
    }
  ]
},

{
  id: 42,
  title: "Wish",
  explanation: "'Wish' unreal past ke liye past/past perfect use hota hai.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "I wish I am rich",
        "I wish I was rich",
        "I wish I will be rich",
        "I wish I be rich"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: I wish I ___ studied harder.",
      options: ["have", "had", "has", "was"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "I wish he comes here",
        "I wish he came here",
        "I wish he coming here",
        "I wish he come here"
      ],
      answer: 1
    }
  ]
},

{
  id: 43,
  title: "Had better",
  explanation: "'Had better' ke baad V1 aata hai (no 'to').",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "You had better to go now",
        "You had better go now",
        "You had better going now",
        "You had better went now"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: He had better ___ immediately.",
      options: ["leave", "to leave", "leaving", "left"],
      answer: 0
    },
    {
      question: "Identify correct usage:",
      options: [
        "She had better to study",
        "She had better study",
        "She had better studying",
        "She had better studied"
      ],
      answer: 1
    }
  ]
},

{
  id: 44,
  title: "Would rather",
  explanation: "'Would rather' ke baad V1; comparison me 'than' use hota hai.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "I would rather to go",
        "I would rather go",
        "I would rather going",
        "I would rather went"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: I would rather stay home ___ go out.",
      options: ["to", "than", "from", "over"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "I would rather go than staying",
        "I would rather go than stay",
        "I would rather going than stay",
        "I would rather go to than stay"
      ],
      answer: 1
    }
  ]
},

{
  id: 45,
  title: "Let",
  explanation: "'Let' ke baad object + V1 (no 'to').",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "Let him to go",
        "Let him go",
        "Let him going",
        "Let him goes"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: Let us ___ now.",
      options: ["go", "to go", "going", "went"],
      answer: 0
    },
    {
      question: "Identify correct usage:",
      options: [
        "Let me to help you",
        "Let me help you",
        "Let me helping you",
        "Let me helped you"
      ],
      answer: 1
    }
  ]
},

{
  id: 46,
  title: "Make / Get / Have",
  explanation: "'Make/let' + object + V1; 'get/have' + object + V3.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He made me to do it",
        "He made me do it",
        "He made me doing it",
        "He made me did it"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: I got my car ___ yesterday.",
      options: ["repair", "repaired", "repairing", "repairs"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "I had him to clean the room",
        "I had him clean the room",
        "I had him cleaned the room",
        "I had him cleaning the room"
      ],
      answer: 1
    }
  ]
},

{
  id: 47,
  title: "Causative (Have/Get)",
  explanation: "'Have/Get + object + V3' for work done by others.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "I got my hair cut",
        "I got my hair to cut",
        "I got my hair cutting",
        "I got my hair cuts"
      ],
      answer: 0
    },
    {
      question: "Fill in the blank: She had her house ___.",
      options: ["paint", "painted", "painting", "paints"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "I had my watch repair",
        "I had my watch repaired",
        "I had my watch repairing",
        "I had my watch repairs"
      ],
      answer: 1
    }
  ]
},

{
  id: 48,
  title: "Modal Verbs",
  explanation: "Modal ke baad V1 aata hai (can, may, must, should).",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He can to swim",
        "He can swim",
        "He can swimming",
        "He can swam"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: You must ___ the rules.",
      options: ["follow", "to follow", "following", "followed"],
      answer: 0
    },
    {
      question: "Identify correct usage:",
      options: [
        "She should to study",
        "She should study",
        "She should studying",
        "She should studied"
      ],
      answer: 1
    }
  ]
},

{
  id: 49,
  title: "Need / Dare",
  explanation: "Modal ke roop me V1 use hota hai; otherwise 'to' lagta hai.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "You need not to go",
        "You need not go",
        "You need not going",
        "You need not went"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: He dare not ___ speak.",
      options: ["to", "speaks", "speak", "speaking"],
      answer: 2
    },
    {
      question: "Identify correct usage:",
      options: [
        "He did not dare to speak",
        "He did not dare speak",
        "He did not dare speaking",
        "He did not dare spoke"
      ],
      answer: 0
    }
  ]
},

{
  id: 50,
  title: "Too / Enough / So",
  explanation: "'Too' = excess, 'Enough' = sufficient, 'So' = degree.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He is so weak to walk",
        "He is too weak to walk",
        "He is enough weak to walk",
        "He is very weak to walk"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: She is old ___ to understand.",
      options: ["so", "too", "enough", "very"],
      answer: 2
    },
    {
      question: "Identify correct usage:",
      options: [
        "He is too much tired",
        "He is very tired",
        "He is too tired to work",
        "Both 2 and 3"
      ],
      answer: 3
    }
  ]
},
//
{
  id: 51,
  title: "Either vs Neither (Detailed)",
  explanation: "'Either' = one of two, 'Neither' = none. Verb usually singular.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "Neither of the answers are correct",
        "Neither of the answers is correct",
        "Neither of the answer is correct",
        "Neither of the answers have correct"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: ___ of the two roads leads to the city.",
      options: ["Either", "Neither", "Both", "Many"],
      answer: 0
    },
    {
      question: "Identify correct usage:",
      options: [
        "Either of the boys are playing",
        "Either of the boys is playing",
        "Either of the boy is playing",
        "Either of the boys have playing"
      ],
      answer: 1
    }
  ]
},

{
  id: 52,
  title: "All / Some / Any",
  explanation: "Verb agreement noun par depend karta hai (countable/uncountable).",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "All the water are dirty",
        "All the water is dirty",
        "All the waters are dirty",
        "All water are dirty"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: Some of the students ___ absent.",
      options: ["is", "are", "was", "has"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "Any of the books is useful",
        "Any of the books are useful",
        "Any of the book is useful",
        "Any books is useful"
      ],
      answer: 0
    }
  ]
},

{
  id: 53,
  title: "Much vs Many vs A lot of",
  explanation: "'Much' uncountable, 'Many' countable, 'A lot of' both.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "Much people attended",
        "Many people attended",
        "A lot people attended",
        "Many person attended"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: There is ___ milk left.",
      options: ["many", "much", "a lot", "few"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "A lot of books are here",
        "A lot books are here",
        "Much books are here",
        "Many milk is here"
      ],
      answer: 0
    }
  ]
},

{
  id: 54,
  title: "Little vs A little vs The little",
  explanation: "'Little' = almost none, 'A little' = some, 'The little' = specific small amount.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "Little water is left",
        "A little water is left",
        "The little water is left",
        "All are correct"
      ],
      answer: 3
    },
    {
      question: "Fill in the blank: ___ knowledge he has is useful.",
      options: ["Little", "A little", "The little", "Few"],
      answer: 2
    },
    {
      question: "Identify correct usage:",
      options: [
        "A little students came",
        "Little students came",
        "A few students came",
        "The little students came"
      ],
      answer: 2
    }
  ]
},

{
  id: 55,
  title: "Few vs A few vs The few",
  explanation: "'Few' = hardly any, 'A few' = some, 'The few' = specific few.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "Few students passed",
        "A few students passed",
        "The few students passed",
        "All are correct (different meanings)"
      ],
      answer: 3
    },
    {
      question: "Fill in the blank: ___ friends he has are loyal.",
      options: ["Few", "A few", "The few", "Little"],
      answer: 2
    },
    {
      question: "Identify correct usage:",
      options: [
        "Few water is left",
        "Few people attended",
        "Few milk is left",
        "Few money is left"
      ],
      answer: 1
    }
  ]
},

{
  id: 56,
  title: "Each / Every + Number",
  explanation: "'Each' for 2+, 'Every' for 3+; both take singular verb.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "Every of the two boys is present",
        "Each of the two boys is present",
        "Every of the two boys are present",
        "Each of the two boys are present"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: ___ student has a book.",
      options: ["Each", "Many", "Several", "Few"],
      answer: 0
    },
    {
      question: "Identify correct usage:",
      options: [
        "Every student are present",
        "Each student is present",
        "Every of students is present",
        "Each students is present"
      ],
      answer: 1
    }
  ]
},

{
  id: 57,
  title: "Some vs Any",
  explanation: "'Some' positive sentences, 'Any' negative/interrogative.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "I don't have some money",
        "I don't have any money",
        "I don't have many money",
        "I don't have few money"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: Do you have ___ questions?",
      options: ["some", "any", "many", "few"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "I need any help",
        "I need some help",
        "I need many help",
        "I need few help"
      ],
      answer: 1
    }
  ]
},

{
  id: 58,
  title: "Too much vs Much too",
  explanation: "'Too much' + noun; 'Much too' + adjective.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He is too much tired",
        "He is much too tired",
        "He is too much tiredness",
        "He is much too tiredness"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: There is ___ noise here.",
      options: ["much too", "too much", "very much", "too many"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "Too much people are here",
        "Too many people are here",
        "Much too people are here",
        "Very much people are here"
      ],
      answer: 1
    }
  ]
},

{
  id: 59,
  title: "So / Such",
  explanation: "'So + adj', 'Such + noun phrase'.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He is such intelligent",
        "He is so intelligent",
        "He is such an intelligent",
        "He is so an intelligent"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: It was ___ a nice day.",
      options: ["so", "such", "very", "too"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "Such a beautiful place",
        "So a beautiful place",
        "Such beautiful",
        "So beautiful place"
      ],
      answer: 0
    }
  ]
},

{
  id: 60,
  title: "Adjective Order",
  explanation: "Order: opinion → size → age → shape → color → origin → material → noun.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "A red big car",
        "A big red car",
        "A car big red",
        "A red car big"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: She bought a ___ dress.",
      options: [
        "beautiful red silk",
        "red beautiful silk",
        "silk beautiful red",
        "red silk beautiful"
      ],
      answer: 0
    },
    {
      question: "Identify correct usage:",
      options: [
        "A wooden old table",
        "An old wooden table",
        "A table old wooden",
        "Old a wooden table"
      ],
      answer: 1
    }
  ]
},
//

{
  id: 61,
  title: "Who vs Whom",
  explanation: "'Who' = subject, 'Whom' = object.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "Who did you meet?",
        "Whom did you meet?",
        "Who you met?",
        "Whom you met?"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: The person ___ called me is my friend.",
      options: ["whom", "who", "which", "what"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "The man whom is speaking",
        "The man who is speaking",
        "The man which is speaking",
        "The man what is speaking"
      ],
      answer: 1
    }
  ]
},

{
  id: 62,
  title: "Whoever vs Whomever",
  explanation: "'Whoever' subject, 'Whomever' object.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "Give it to whoever you like",
        "Give it to whomever you like",
        "Give it to whoever you likes",
        "Give it to whomsoever you likes"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: ___ is responsible will be punished.",
      options: ["Whomever", "Whoever", "Whom", "Who"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "Invite whoever you want",
        "Invite whomever you want",
        "Invite whoever you wants",
        "Invite whomever you wants"
      ],
      answer: 1
    }
  ]
},

{
  id: 63,
  title: "Which vs That",
  explanation: "'That' restrictive clauses, 'Which' non-restrictive (comma).",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "The book which I bought is good",
        "The book that I bought is good",
        "The book, that I bought is good",
        "The book which I bought, is good"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: My car, ___ is red, is new.",
      options: ["that", "which", "who", "what"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "The pen, that I lost, was expensive",
        "The pen that I lost was expensive",
        "The pen which I lost was expensive",
        "Both 2 and 3"
      ],
      answer: 3
    }
  ]
},

{
  id: 64,
  title: "Relative Pronoun Omission",
  explanation: "Object relative pronoun omit ho sakta hai.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "The book that I read it was good",
        "The book I read was good",
        "The book which I read it was good",
        "The book that I read it"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: The man ___ I met was kind.",
      options: ["who", "whom", "which", "what"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "The movie I watched was nice",
        "The movie that I watched it was nice",
        "The movie which I watched it was nice",
        "The movie that I watched it"
      ],
      answer: 0
    }
  ]
},

{
  id: 65,
  title: "Possessive Case ('s vs of)",
  explanation: "'s for people/animals; 'of' for things.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "The leg of the table",
        "The table's leg",
        "Both are correct",
        "None"
      ],
      answer: 2
    },
    {
      question: "Fill in the blank: This is ___ house.",
      options: ["Ram", "Ram's", "Rams", "Ram of"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "The car's door",
        "The door of the car",
        "Both are acceptable",
        "None"
      ],
      answer: 2
    }
  ]
},

{
  id: 66,
  title: "Reflexive Pronouns",
  explanation: "Subject = object → myself, himself etc.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He hurt him",
        "He hurt himself",
        "He hurt hisself",
        "He hurt him self"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: I did it ___.",
      options: ["myself", "me", "mine", "my"],
      answer: 0
    },
    {
      question: "Identify correct usage:",
      options: [
        "She herself completed the work",
        "She completed herself the work",
        "She completed the work herself",
        "Both 1 and 3"
      ],
      answer: 3
    }
  ]
},

{
  id: 67,
  title: "Reciprocal Pronouns",
  explanation: "'Each other' (2), 'One another' (more than 2).",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "They love each other",
        "They love one another",
        "Both are correct",
        "None"
      ],
      answer: 2
    },
    {
      question: "Fill in the blank: The three friends helped ___",
      options: ["each other", "one another", "themselves", "himself"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "The two boys helped one another",
        "The two boys helped each other",
        "The two boys helped themselves",
        "Both 1 and 2"
      ],
      answer: 3
    }
  ]
},

{
  id: 68,
  title: "Demonstrative Pronouns",
  explanation: "This/These (near), That/Those (far).",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "This are my books",
        "These are my books",
        "This is my books",
        "These is my books"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: ___ is my pen.",
      options: ["These", "Those", "This", "Them"],
      answer: 2
    },
    {
      question: "Identify correct usage:",
      options: [
        "That are my friends",
        "Those are my friends",
        "That is my friends",
        "Those is my friends"
      ],
      answer: 1
    }
  ]
},

{
  id: 69,
  title: "Distributive Pronouns",
  explanation: "Each, Either, Neither → singular verb.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "Each of them are happy",
        "Each of them is happy",
        "Each of them were happy",
        "Each of them have happy"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: Either of the roads ___ safe.",
      options: ["are", "is", "were", "have"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "Neither of them are ready",
        "Neither of them is ready",
        "Neither of them were ready",
        "Neither of them have ready"
      ],
      answer: 1
    }
  ]
},

{
  id: 70,
  title: "Indefinite Pronouns",
  explanation: "Everyone, someone etc. → singular verb.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "Everyone are present",
        "Everyone is present",
        "Everyone were present",
        "Everyone have present"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: Someone ___ at the door.",
      options: ["are", "is", "were", "have"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "Each one have done their work",
        "Each one has done their work",
        "Each one have done his work",
        "Each one has done his work"
      ],
      answer: 3
    }
  ]
},

//
{
  id: 71,
  title: "Everyone / Everybody",
  explanation: "Singular pronouns; verb singular hota hai.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "Everybody are happy",
        "Everybody is happy",
        "Everybody were happy",
        "Everybody have happy"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: Everyone ___ invited.",
      options: ["are", "is", "were", "have"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "Everyone have done their work",
        "Everyone has done his work",
        "Everyone have done his work",
        "Everyone has done their works"
      ],
      answer: 1
    }
  ]
},

{
  id: 72,
  title: "None",
  explanation: "'None' singular ya plural dono ho sakta hai (context-based).",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "None of the students is present",
        "None of the students are present",
        "Both are correct",
        "None is students present"
      ],
      answer: 2
    },
    {
      question: "Fill in the blank: None of the money ___ missing.",
      options: ["are", "is", "were", "have"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "None are coming",
        "None is coming",
        "Both can be correct",
        "None coming"
      ],
      answer: 2
    }
  ]
},

{
  id: 73,
  title: "One / Ones",
  explanation: "'One' singular, 'Ones' plural reference ke liye.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "The red ones is mine",
        "The red ones are mine",
        "The red one are mine",
        "The red one are mine"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: This ___ is better.",
      options: ["one", "ones", "oneses", "on"],
      answer: 0
    },
    {
      question: "Identify correct usage:",
      options: [
        "The blue one is mine",
        "The blue ones is mine",
        "The blue ones was mine",
        "The blue one are mine"
      ],
      answer: 0
    }
  ]
},

{
  id: 74,
  title: "Another / Other / Others",
  explanation: "'Another' singular, 'Other' + noun, 'Others' pronoun.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "Give me other book",
        "Give me another book",
        "Give me others book",
        "Give me other books one"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: Some students came, ___ stayed home.",
      options: ["another", "others", "other", "the other"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "I have two books, one is red, other is blue",
        "I have two books, one is red, the other is blue",
        "I have two books, one is red, others is blue",
        "I have two books, one is red, another is blue"
      ],
      answer: 1
    }
  ]
},

{
  id: 75,
  title: "Much vs Very vs Too",
  explanation: "'Very' adjectives/adverbs, 'Too' excess, 'Much' mainly negatives/comparatives.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He is much tired",
        "He is very tired",
        "He is too much tired",
        "He is much very tired"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: This is ___ better.",
      options: ["very", "too", "much", "many"],
      answer: 2
    },
    {
      question: "Identify correct usage:",
      options: [
        "He is too tired to walk",
        "He is very tired to walk",
        "He is much tired to walk",
        "He is too much tired"
      ],
      answer: 0
    }
  ]
},

{
  id: 76,
  title: "Comparative vs Superlative",
  explanation: "Comparative (2), Superlative (3+).",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He is the taller of the two",
        "He is taller of the two",
        "He is the tallest of the two",
        "He is more taller"
      ],
      answer: 0
    },
    {
      question: "Fill in the blank: She is ___ than her sister.",
      options: ["tall", "taller", "tallest", "more tall"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "This is the most unique idea",
        "This is the unique idea",
        "Both are correct",
        "None"
      ],
      answer: 1
    }
  ]
},

{
  id: 77,
  title: "Double Comparatives",
  explanation: "Do comparative forms ek sath nahi use karte (more better ❌).",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "She is more better than me",
        "She is better than me",
        "She is more better",
        "She is best than me"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: This is ___ option.",
      options: ["more better", "better", "bestest", "more best"],
      answer: 1
    },
    {
      question: "Identify incorrect usage:",
      options: [
        "He is stronger than me",
        "He is more stronger than me",
        "He is the strongest",
        "He is strong"
      ],
      answer: 1
    }
  ]
},

{
  id: 78,
  title: "Parallelism",
  explanation: "List ya comparison me same grammatical form use hota hai.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "She likes reading, to write and dancing",
        "She likes reading, writing and dancing",
        "She likes read, write and dancing",
        "She likes reading, write and dancing"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: He is good at singing, dancing and ___.",
      options: ["to paint", "painting", "paint", "paints"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "He likes to swim, running and cycling",
        "He likes swimming, running and cycling",
        "He likes swim, run and cycling",
        "He likes swimming, run and cycling"
      ],
      answer: 1
    }
  ]
},

{
  id: 79,
  title: "Ellipsis",
  explanation: "Repeated words omit karte hain (to avoid repetition).",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "She likes tea more than coffee likes",
        "She likes tea more than coffee",
        "She likes tea more than likes coffee",
        "She likes tea more than coffee does likes"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: He is taller than I ___.",
      options: ["am", "is", "are", "be"],
      answer: 0
    },
    {
      question: "Identify correct usage:",
      options: [
        "She can sing and dance",
        "She can sing and can dance",
        "She can sing and dance both",
        "Both 1 and 2"
      ],
      answer: 3
    }
  ]
},

{
  id: 80,
  title: "Redundancy",
  explanation: "Unnecessary repetition avoid karo (free gift ❌).",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He returned back",
        "He returned",
        "He came back return",
        "He back returned"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: Join together → ___",
      options: ["Join", "Together", "Join together", "Both"],
      answer: 0
    },
    {
      question: "Identify incorrect usage:",
      options: [
        "Advance planning",
        "Final conclusion",
        "Free gift",
        "All are redundant"
      ],
      answer: 3
    }
  ]
},
//

{
  id: 81,
  title: "Active vs Passive Voice",
  explanation: "Active: subject does action; Passive: subject receives action.",
  quiz: [
    {
      question: "Choose correct passive form: 'Ram wrote a letter'",
      options: [
        "A letter was wrote by Ram",
        "A letter was written by Ram",
        "A letter is written by Ram",
        "A letter written by Ram"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: The work ___ completed.",
      options: ["was", "were", "is", "has"],
      answer: 0
    },
    {
      question: "Identify correct usage:",
      options: [
        "The book was wrote by him",
        "The book was written by him",
        "The book is wrote by him",
        "The book written by him"
      ],
      answer: 1
    }
  ]
},

{
  id: 82,
  title: "Direct vs Indirect Speech",
  explanation: "Tense backshift hota hai jab reporting verb past me ho.",
  quiz: [
    {
      question: "Choose correct indirect speech:",
      options: [
        "He said that he is tired",
        "He said that he was tired",
        "He said he tired",
        "He said that he tired"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: She said that she ___ coming.",
      options: ["is", "was", "were", "be"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "He said, 'I am happy' → He said he is happy",
        "He said, 'I am happy' → He said he was happy",
        "He said, 'I am happy' → He said he happy",
        "He said, 'I am happy' → He said was happy"
      ],
      answer: 1
    }
  ]
},

{
  id: 83,
  title: "Question Tags",
  explanation: "Statement positive → tag negative, aur vice versa.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "You are coming, aren't you?",
        "You are coming, are you?",
        "You are coming, isn't you?",
        "You are coming, doesn't you?"
      ],
      answer: 0
    },
    {
      question: "Fill in the blank: She is happy, ___?",
      options: ["is she", "isn't she", "doesn't she", "aren't she"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "He doesn't like tea, does he?",
        "He doesn't like tea, doesn't he?",
        "He doesn't like tea, is he?",
        "He doesn't like tea, did he?"
      ],
      answer: 0
    }
  ]
},

{
  id: 84,
  title: "Prepositions (General)",
  explanation: "Preposition noun/pronoun ke saath use hota hai (in, on, at, etc.).",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He is good in maths",
        "He is good at maths",
        "He is good on maths",
        "He is good for maths"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: She is fond ___ music.",
      options: ["in", "on", "of", "for"],
      answer: 2
    },
    {
      question: "Identify correct usage:",
      options: [
        "He is afraid from dogs",
        "He is afraid of dogs",
        "He is afraid at dogs",
        "He is afraid on dogs"
      ],
      answer: 1
    }
  ]
},

{
  id: 85,
  title: "At / On / In (Time & Place)",
  explanation: "'At' specific point, 'On' days/dates, 'In' months/years.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He will come in Monday",
        "He will come on Monday",
        "He will come at Monday",
        "He will come by Monday"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: She was born ___ 2000.",
      options: ["at", "on", "in", "by"],
      answer: 2
    },
    {
      question: "Identify correct usage:",
      options: [
        "He is at the room",
        "He is in the room",
        "He is on the room",
        "He is by the room"
      ],
      answer: 1
    }
  ]
},

{
  id: 86,
  title: "Into vs In",
  explanation: "'Into' = movement, 'In' = position.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He jumped in the river",
        "He jumped into the river",
        "He jumped at the river",
        "He jumped on the river"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: The keys are ___ my pocket.",
      options: ["into", "in", "on", "at"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "She walked in the room",
        "She walked into the room",
        "She walked at the room",
        "She walked on the room"
      ],
      answer: 1
    }
  ]
},

{
  id: 87,
  title: "Since / For (Revision)",
  explanation: "'Since' point of time, 'For' duration.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He has lived here since 5 years",
        "He has lived here for 5 years",
        "He lived here since 5 years",
        "He lived here for 5 years"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: I have known him ___ childhood.",
      options: ["for", "since", "from", "during"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "She has been here for Monday",
        "She has been here since Monday",
        "She was here since Monday",
        "She was here for Monday"
      ],
      answer: 1
    }
  ]
},

{
  id: 88,
  title: "Tense Consistency",
  explanation: "Sentence me tense consistency maintain karo.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He went to market and buys fruits",
        "He went to market and bought fruits",
        "He goes to market and bought fruits",
        "He go to market and buys fruits"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: She was reading when I ___.",
      options: ["arrive", "arrived", "arrives", "arriving"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "He eats and drank water",
        "He ate and drank water",
        "He eats and drink water",
        "He eat and drank water"
      ],
      answer: 1
    }
  ]
},

{
  id: 89,
  title: "Sequence of Tenses",
  explanation: "Main clause past ho to subordinate bhi past hota hai (generally).",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He said that he is tired",
        "He said that he was tired",
        "He says that he was tired",
        "He says that he is tired"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: She said she ___ coming.",
      options: ["is", "was", "were", "be"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "He said that he will come",
        "He said that he would come",
        "He says that he would come",
        "He says that he came"
      ],
      answer: 1
    }
  ]
},

{
  id: 90,
  title: "Common Error Correction",
  explanation: "Grammar + logic dono check karo.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He did a mistake",
        "He made a mistake",
        "He done a mistake",
        "He makes a mistake yesterday"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: She ___ a decision.",
      options: ["did", "made", "taken", "got"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "I have a doubt",
        "I have doubt",
        "I did a mistake",
        "I gave a exam"
      ],
      answer: 0
    }
  ]
},
//
{
  id: 91,
  title: "Make vs Do",
  explanation: "'Make' creation ke liye, 'Do' general actions ke liye.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "I did a mistake",
        "I made a mistake",
        "I make a mistake yesterday",
        "I done a mistake"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: He ___ his homework.",
      options: ["made", "did", "make", "doing"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "She did a cake",
        "She made a cake",
        "She done a cake",
        "She making a cake"
      ],
      answer: 1
    }
  ]
},

{
  id: 92,
  title: "Say vs Tell",
  explanation: "'Say' without object; 'Tell' with object.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He told that he is tired",
        "He said that he is tired",
        "He told me that he is tired",
        "Both 2 and 3"
      ],
      answer: 3
    },
    {
      question: "Fill in the blank: She ___ me the truth.",
      options: ["said", "told", "says", "telling"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "He said me the truth",
        "He told me the truth",
        "He said the truth me",
        "He tell me the truth"
      ],
      answer: 1
    }
  ]
},

{
  id: 93,
  title: "Bring vs Take",
  explanation: "'Bring' towards speaker; 'Take' away from speaker.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "Bring this book to school tomorrow",
        "Take this book to school tomorrow",
        "Bring this book from school",
        "Take this book here"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: Please ___ this file to me.",
      options: ["take", "bring", "carry", "send"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "Bring your bag there",
        "Take your bag there",
        "Bring your bag away",
        "Take your bag here"
      ],
      answer: 1
    }
  ]
},

{
  id: 94,
  title: "Rise vs Raise",
  explanation: "'Rise' intransitive, 'Raise' transitive.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He raised early",
        "He rose early",
        "He rise early",
        "He raising early"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: She ___ her hand.",
      options: ["rose", "raised", "rise", "rising"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "The sun raises",
        "The sun rises",
        "The sun raising",
        "The sun raised"
      ],
      answer: 1
    }
  ]
},

{
  id: 95,
  title: "Lie vs Lay",
  explanation: "'Lie' (rest) vs 'Lay' (put something).",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He laid on the bed",
        "He lay on the bed",
        "He lie on the bed yesterday",
        "He laying on the bed"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: She ___ the book on the table.",
      options: ["lay", "laid", "lie", "lying"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "He lies down now",
        "He lays down now",
        "He laying down now",
        "He laid down now"
      ],
      answer: 0
    }
  ]
},

{
  id: 96,
  title: "Hear vs Listen",
  explanation: "'Hear' automatic, 'Listen' attention ke saath.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "I am hearing music",
        "I am listening to music",
        "I listen music",
        "I hearing to music"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: I can ___ a noise.",
      options: ["listen", "hear", "hearing", "listening"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "Listen the teacher",
        "Listen to the teacher",
        "Hear to the teacher",
        "Hear the teacher to"
      ],
      answer: 1
    }
  ]
},

{
  id: 97,
  title: "Borrow vs Lend",
  explanation: "'Borrow' lena, 'Lend' dena.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "Can you borrow me money?",
        "Can you lend me money?",
        "Can you lending me money?",
        "Can you borrowed me money?"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: I ___ a book from him.",
      options: ["lent", "borrowed", "lend", "borrowing"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "He borrowed me money",
        "He lent me money",
        "He lending me money",
        "He borrow me money"
      ],
      answer: 1
    }
  ]
},

{
  id: 98,
  title: "Advice vs Advise",
  explanation: "'Advice' noun, 'Advise' verb.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He gave me a good advise",
        "He gave me a good advice",
        "He advise me well",
        "He adviced me"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: I ___ you to study hard.",
      options: ["advice", "advise", "adviced", "advising"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "She gave me an advice",
        "She gave me advice",
        "She advise me",
        "She adviced me"
      ],
      answer: 1
    }
  ]
},

{
  id: 99,
  title: "Accept vs Except",
  explanation: "'Accept' = receive, 'Except' = exclude.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "I except your offer",
        "I accept your offer",
        "I expect your offer",
        "I accept your except"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: Everyone came ___ him.",
      options: ["accept", "except", "expect", "accepting"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "He excepted the proposal",
        "He accepted the proposal",
        "He except the proposal",
        "He accept the proposal"
      ],
      answer: 1
    }
  ]
},

{
  id: 100,
  title: "Affect vs Effect",
  explanation: "'Affect' verb, 'Effect' noun.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "The weather effected him",
        "The weather affected him",
        "The weather affect him",
        "The weather effect him"
      ],
      answer: 1
    },
    {
      question: "Fill in the blank: The medicine had no ___",
      options: ["affect", "effect", "affects", "effected"],
      answer: 1
    },
    {
      question: "Identify correct usage:",
      options: [
        "His words had a good affect",
        "His words had a good effect",
        "His words affect me",
        "His words effected me"
      ],
      answer: 1
    }
  ]
},

// --- Continue same pattern till 120 ---

{
  id: 101,
  title: "Farther vs Further",
  explanation: "'Farther' distance, 'Further' additional.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "No farther discussion",
        "No further discussion",
        "No far discussion",
        "No furthest discussion"
      ],
      answer: 1
    },
    {
      question: "Fill blank:",
      options: ["farther", "further", "far", "furthest"],
      answer: 1
    },
    {
      question: "Correct usage:",
      options: [
        "Delhi is further than Lucknow",
        "Delhi is farther than Lucknow",
        "Delhi is farthest than Lucknow",
        "Delhi is furthest than Lucknow"
      ],
      answer: 1
    }
  ]
},

{
  id: 102,
  title: "Historic vs Historical",
  explanation: "'Historic' important event, 'Historical' related to history.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "This is a historical moment",
        "This is a historic moment",
        "This is history moment",
        "This is historically moment"
      ],
      answer: 1
    },
    {
      question: "Fill blank:",
      options: ["historic", "historical", "history", "historically"],
      answer: 1
    },
    {
      question: "Correct usage:",
      options: [
        "Historical books",
        "Historic books",
        "History books",
        "Historically books"
      ],
      answer: 0
    }
  ]
},

{
  id: 103,
  title: "Beside vs Besides",
  explanation: "'Beside' = next to, 'Besides' = in addition to.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "Besides the river stood a tree",
        "Beside the river stood a tree",
        "Beside of the river stood a tree",
        "Besides of the river stood a tree"
      ],
      answer: 1
    },
    {
      question: "Fill blank:",
      options: ["beside", "besides", "beside of", "besides of"],
      answer: 1
    },
    {
      question: "Correct usage:",
      options: [
        "Besides English, he knows Hindi",
        "Beside English, he knows Hindi",
        "Beside of English",
        "Besides of English"
      ],
      answer: 0
    }
  ]
},

{
  id: 104,
  title: "Later vs Latter",
  explanation: "'Later' time, 'Latter' second of two.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "I will meet you latter",
        "I will meet you later",
        "I will latter meet you",
        "I will latest meet you"
      ],
      answer: 1
    },
    {
      question: "Fill blank:",
      options: ["later", "latter", "latest", "late"],
      answer: 1
    },
    {
      question: "Correct usage:",
      options: [
        "Between tea and coffee, I prefer the latter",
        "Between tea and coffee, I prefer the later",
        "Between tea and coffee, I prefer latest",
        "Between tea and coffee, I prefer late"
      ],
      answer: 0
    }
  ]
},

{
  id: 105,
  title: "Principal vs Principle",
  explanation: "'Principal' head/main, 'Principle' rule/idea.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He follows good principals",
        "He follows good principles",
        "He follows good principle head",
        "He follows principal rules"
      ],
      answer: 1
    },
    {
      question: "Fill blank:",
      options: ["principal", "principle", "principally", "principled"],
      answer: 0
    },
    {
      question: "Correct usage:",
      options: [
        "School principle",
        "School principal",
        "School principles",
        "School principled"
      ],
      answer: 1
    }
  ]
},

{
  id: 106,
  title: "Stationary vs Stationery",
  explanation: "'Stationary' fixed, 'Stationery' writing materials.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "Buy stationary items",
        "Buy stationery items",
        "Buy stationaries items",
        "Buy stationerys items"
      ],
      answer: 1
    },
    {
      question: "Fill blank:",
      options: ["stationary", "stationery", "stationed", "stationing"],
      answer: 0
    },
    {
      question: "Correct usage:",
      options: [
        "The car was stationery",
        "The car was stationary",
        "The car was stationeries",
        "The car was stationed"
      ],
      answer: 1
    }
  ]
},

{
  id: 107,
  title: "Compliment vs Complement",
  explanation: "'Compliment' praise, 'Complement' complete.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "She complimented my dress",
        "She complemented my dress",
        "She compliment my dress",
        "She complement my dress"
      ],
      answer: 0
    },
    {
      question: "Fill blank:",
      options: ["compliment", "complement", "complimentary", "completing"],
      answer: 1
    },
    {
      question: "Correct usage:",
      options: [
        "Rice complements curry",
        "Rice compliments curry",
        "Rice compliment curry",
        "Rice complimented curry"
      ],
      answer: 0
    }
  ]
},

{
  id: 108,
  title: "Loose vs Lose",
  explanation: "'Loose' opposite of tight, 'Lose' opposite of win/find.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "Do not loose hope",
        "Do not lose hope",
        "Do not loss hope",
        "Do not losing hope"
      ],
      answer: 1
    },
    {
      question: "Fill blank:",
      options: ["loose", "lose", "loss", "losing"],
      answer: 1
    },
    {
      question: "Correct usage:",
      options: [
        "My shirt is lose",
        "My shirt is loose",
        "My shirt is lost",
        "My shirt is losing"
      ],
      answer: 1
    }
  ]
},

{
  id: 109,
  title: "Then vs Than",
  explanation: "'Then' time/order, 'Than' comparison.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He is taller then me",
        "He is taller than me",
        "He is tallest than me",
        "He is more than taller"
      ],
      answer: 1
    },
    {
      question: "Fill blank:",
      options: ["then", "than", "that", "them"],
      answer: 0
    },
    {
      question: "Correct usage:",
      options: [
        "Finish work then sleep",
        "Finish work than sleep",
        "Finish work tallest sleep",
        "Finish work compare sleep"
      ],
      answer: 0
    }
  ]
},

{
  id: 110,
  title: "Passed vs Past",
  explanation: "'Passed' verb, 'Past' noun/adjective/preposition.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He past the exam",
        "He passed the exam",
        "He passing the exam",
        "He pass the exam yesterday"
      ],
      answer: 1
    },
    {
      question: "Fill blank:",
      options: ["passed", "past", "passing", "pass"],
      answer: 1
    },
    {
      question: "Correct usage:",
      options: [
        "Walk passed the school",
        "Walk past the school",
        "Walk passing the school",
        "Walk pass the school"
      ],
      answer: 1
    }
  ]
},

{
  id: 111,
  title: "Its vs It's",
  explanation: "'Its' possessive, 'It's' = it is.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "Its a nice day",
        "It's a nice day",
        "Its' a nice day",
        "It is' a nice day"
      ],
      answer: 1
    },
    {
      question: "Fill blank:",
      options: ["its", "it's", "it", "it is"],
      answer: 0
    },
    {
      question: "Correct usage:",
      options: [
        "The dog wagged it's tail",
        "The dog wagged its tail",
        "The dog wagged it tail",
        "The dog wagged tails"
      ],
      answer: 1
    }
  ]
},

{
  id: 112,
  title: "Your vs You're",
  explanation: "'Your' possessive, 'You're' = you are.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "Your welcome",
        "You're welcome",
        "Youre welcome",
        "Your welcomed"
      ],
      answer: 1
    },
    {
      question: "Fill blank:",
      options: ["your", "you're", "yours", "you"],
      answer: 1
    },
    {
      question: "Correct usage:",
      options: [
        "Your book is here",
        "You're book is here",
        "Youre book is here",
        "Your's book is here"
      ],
      answer: 0
    }
  ]
},

{
  id: 113,
  title: "Their vs There vs They're",
  explanation: "'Their' possessive, 'There' place, 'They're' = they are.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "Their going home",
        "They're going home",
        "There going home",
        "Theyre going home"
      ],
      answer: 1
    },
    {
      question: "Fill blank:",
      options: ["their", "there", "they're", "they"],
      answer: 1
    },
    {
      question: "Correct usage:",
      options: [
        "Their house is big",
        "There house is big",
        "They're house is big",
        "They house is big"
      ],
      answer: 0
    }
  ]
},

{
  id: 114,
  title: "To vs Too vs Two",
  explanation: "'To' preposition, 'Too' also/excess, 'Two' number.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "I am to tired",
        "I am too tired",
        "I am two tired",
        "I am tired too much"
      ],
      answer: 1
    },
    {
      question: "Fill blank:",
      options: ["to", "too", "two", "tow"],
      answer: 2
    },
    {
      question: "Correct usage:",
      options: [
        "I want too go",
        "I want to go",
        "I want two go",
        "I want go too"
      ],
      answer: 1
    }
  ]
},

{
  id: 115,
  title: "Can vs May",
  explanation: "'Can' ability, 'May' permission/possibility.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "May I come in?",
        "Can I possibility come in?",
        "Can I permission come in?",
        "May I ability swim?"
      ],
      answer: 0
    },
    {
      question: "Fill blank:",
      options: ["can", "may", "could", "might"],
      answer: 0
    },
    {
      question: "Correct usage:",
      options: [
        "He may swim very well",
        "He can swim very well",
        "He might swim very well",
        "He permission swim very well"
      ],
      answer: 1
    }
  ]
},

{
  id: 116,
  title: "Shall vs Will",
  explanation: "'Will' common future, 'Shall' suggestions/formal usage.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "Shall we go now?",
        "Will we suggestion go now?",
        "Shall I future cricket",
        "Will formal we go?"
      ],
      answer: 0
    },
    {
      question: "Fill blank:",
      options: ["shall", "will", "would", "should"],
      answer: 1
    },
    {
      question: "Correct usage:",
      options: [
        "I shall help you",
        "I will help you",
        "Both acceptable",
        "None"
      ],
      answer: 2
    }
  ]
},

{
  id: 117,
  title: "Should vs Ought To",
  explanation: "Both advice/duty denote karte hain.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "You should study",
        "You ought study",
        "You should to study",
        "You ought studying"
      ],
      answer: 0
    },
    {
      question: "Fill blank:",
      options: ["should", "ought", "ought to", "shall"],
      answer: 2
    },
    {
      question: "Correct usage:",
      options: [
        "We ought to respect elders",
        "We ought respect elders",
        "We should respecting elders",
        "We should to respect elders"
      ],
      answer: 0
    }
  ]
},

{
  id: 118,
  title: "Must vs Have To",
  explanation: "'Must' internal obligation, 'Have to' external necessity.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "I must obey rules",
        "I must to obey rules",
        "I have obey rules",
        "I have to obeying rules"
      ],
      answer: 0
    },
    {
      question: "Fill blank:",
      options: ["must", "have", "have to", "having"],
      answer: 2
    },
    {
      question: "Correct usage:",
      options: [
        "You must wear seatbelt",
        "You have to wear seatbelt",
        "Both acceptable",
        "None"
      ],
      answer: 2
    }
  ]
},

{
  id: 119,
  title: "Used To",
  explanation: "'Used to' past habit/state.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "I use to play cricket",
        "I used to play cricket",
        "I used play cricket",
        "I using to play cricket"
      ],
      answer: 1
    },
    {
      question: "Fill blank:",
      options: ["use", "used", "using", "uses"],
      answer: 1
    },
    {
      question: "Correct usage:",
      options: [
        "He used to smoke",
        "He use to smoke",
        "He used smoke",
        "He using to smoke"
      ],
      answer: 0
    }
  ]
},

{
  id: 120,
  title: "Overall Grammar Revision",
  explanation: "Grammar + logic + context tino important hain.",
  quiz: [
    {
      question: "Choose correct sentence:",
      options: [
        "He do not knows the answer",
        "He does not know the answer",
        "He did not knew the answer",
        "He not know the answer"
      ],
      answer: 1
    },
    {
      question: "Fill blank:",
      options: ["have", "has", "had", "having"],
      answer: 1
    },
    {
      question: "Correct usage:",
      options: [
        "He have done it",
        "He has done it",
        "He had did it",
        "He doing it"
      ],
      answer: 1
    }
  ]
}
    
    
    
    
    
    
    
  ]
}
];
