// Dirección del Login: en GitHub Pages usa la URL publicada; en tu PC, la carpeta vecina.
const LOGIN_FALLBACK_URL = window.location.hostname.endsWith('github.io')
    ? 'https://angel99931.github.io/everest.start/'
    : '../Login - Everest/index.html';

window.__EVEREST_THEME_DATA__ = {
    "themes":  [
                   {
                       "id":  "basic-communication",
                       "title":  "Basic Communication",
                       "summary":  "Greetings, quick replies and confident social starts.",
                       "stages":  [
                                      {
                                          "id":  1,
                                          "name":  "Trail Talk",
                                          "focus":  "Greetings and polite basics",
                                          "points":  120,
                                          "terms":  [
                                                        [
                                                            "hello",
                                                            "hola",
                                                            "👋",
                                                            "A friendly greeting"
                                                        ],
                                                        [
                                                            "goodbye",
                                                            "adios",
                                                            "🌤️",
                                                            "Used when leaving"
                                                        ],
                                                        [
                                                            "please",
                                                            "por favor",
                                                            "🙏",
                                                            "Polite request word"
                                                        ],
                                                        [
                                                            "thanks",
                                                            "gracias",
                                                            "✨",
                                                            "Used after help"
                                                        ],
                                                        [
                                                            "sorry",
                                                            "lo siento",
                                                            "💬",
                                                            "Used to apologize"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "hi",
                                                                 "hola",
                                                                 "👋",
                                                                 "Short casual greeting"
                                                             ],
                                                             [
                                                                 "welcome",
                                                                 "bienvenido",
                                                                 "🎉",
                                                                 "Invite someone in kindly"
                                                             ],
                                                             [
                                                                 "excuse me",
                                                                 "disculpa",
                                                                 "🙋",
                                                                 "Use it to get attention politely"
                                                             ],
                                                             [
                                                                 "good morning",
                                                                 "buenos dias",
                                                                 "🌅",
                                                                 "Greeting for early hours"
                                                             ],
                                                             [
                                                                 "good night",
                                                                 "buenas noches",
                                                                 "🌙",
                                                                 "Used before sleeping or leaving late"
                                                             ]
                                                         ]
                                      },
                                      {
                                          "id":  2,
                                          "name":  "Quick Replies",
                                          "focus":  "Fast answers and support words",
                                          "points":  160,
                                          "terms":  [
                                                        [
                                                            "yes",
                                                            "si",
                                                            "👍",
                                                            "Positive answer"
                                                        ],
                                                        [
                                                            "no",
                                                            "no",
                                                            "👎",
                                                            "Negative answer"
                                                        ],
                                                        [
                                                            "question",
                                                            "pregunta",
                                                            "❓",
                                                            "Something you ask"
                                                        ],
                                                        [
                                                            "answer",
                                                            "respuesta",
                                                            "💡",
                                                            "Something you give back"
                                                        ],
                                                        [
                                                            "help",
                                                            "ayuda",
                                                            "🛟",
                                                            "Support for someone"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "okay",
                                                                 "vale",
                                                                 "👌",
                                                                 "Shows agreement"
                                                             ],
                                                             [
                                                                 "sure",
                                                                 "claro",
                                                                 "✅",
                                                                 "Confident positive answer"
                                                             ],
                                                             [
                                                                 "maybe",
                                                                 "quizas",
                                                                 "🤔",
                                                                 "Not fully certain"
                                                             ],
                                                             [
                                                                 "wait",
                                                                 "espera",
                                                                 "✋",
                                                                 "Ask for a pause"
                                                             ],
                                                             [
                                                                 "understand",
                                                                 "entender",
                                                                 "🧠",
                                                                 "Know the meaning clearly"
                                                             ]
                                                         ]
                                      },
                                      {
                                          "id":  3,
                                          "name":  "Social Spark",
                                          "focus":  "Friends, speaking and listening",
                                          "points":  220,
                                          "terms":  [
                                                        [
                                                            "friend",
                                                            "amigo",
                                                            "🤝",
                                                            "A person close to you"
                                                        ],
                                                        [
                                                            "invite",
                                                            "invitar",
                                                            "📩",
                                                            "Ask someone to join"
                                                        ],
                                                        [
                                                            "listen",
                                                            "escuchar",
                                                            "👂",
                                                            "Pay attention with your ears"
                                                        ],
                                                        [
                                                            "speak",
                                                            "hablar",
                                                            "🗣️",
                                                            "Use your voice"
                                                        ],
                                                        [
                                                            "repeat",
                                                            "repetir",
                                                            "🔁",
                                                            "Say it again"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "talk",
                                                                 "conversar",
                                                                 "🗣️",
                                                                 "Speak with another person"
                                                             ],
                                                             [
                                                                 "ask",
                                                                 "preguntar",
                                                                 "❔",
                                                                 "Request information"
                                                             ],
                                                             [
                                                                 "call",
                                                                 "llamar",
                                                                 "📞",
                                                                 "Use your voice or phone"
                                                             ],
                                                             [
                                                                 "message",
                                                                 "mensaje",
                                                                 "💬",
                                                                 "Short written communication"
                                                             ],
                                                             [
                                                                 "meet",
                                                                 "conocer",
                                                                 "🤝",
                                                                 "See someone in person"
                                                             ]
                                                         ]
                                      }
                                  ]
                   },
                   {
                       "id":  "grammar-language",
                       "title":  "Grammar \u0026 Language",
                       "summary":  "Action words, describing words and logic connectors.",
                       "stages":  [
                                      {
                                          "id":  1,
                                          "name":  "Action Ridge",
                                          "focus":  "Core verbs",
                                          "points":  120,
                                          "terms":  [
                                                        [
                                                            "run",
                                                            "correr",
                                                            "🏃",
                                                            "Move quickly"
                                                        ],
                                                        [
                                                            "walk",
                                                            "caminar",
                                                            "🚶",
                                                            "Move step by step"
                                                        ],
                                                        [
                                                            "eat",
                                                            "comer",
                                                            "🍽️",
                                                            "Have food"
                                                        ],
                                                        [
                                                            "read",
                                                            "leer",
                                                            "📖",
                                                            "Look at words"
                                                        ],
                                                        [
                                                            "write",
                                                            "escribir",
                                                            "✍️",
                                                            "Make words on paper"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "open",
                                                                 "abrir",
                                                                 "🚪",
                                                                 "Move something to let entry happen"
                                                             ],
                                                             [
                                                                 "close",
                                                                 "cerrar",
                                                                 "🔒",
                                                                 "Shut something completely"
                                                             ],
                                                             [
                                                                 "make",
                                                                 "hacer",
                                                                 "🛠️",
                                                                 "Create or do something"
                                                             ],
                                                             [
                                                                 "study",
                                                                 "estudiar",
                                                                 "📘",
                                                                 "Spend time learning"
                                                             ],
                                                             [
                                                                 "use",
                                                                 "usar",
                                                                 "🧰",
                                                                 "Take something for a purpose"
                                                             ]
                                                         ]
                                      },
                                      {
                                          "id":  2,
                                          "name":  "Describe the View",
                                          "focus":  "Adjectives and qualities",
                                          "points":  160,
                                          "terms":  [
                                                        [
                                                            "big",
                                                            "grande",
                                                            "📦",
                                                            "Large in size"
                                                        ],
                                                        [
                                                            "small",
                                                            "pequeño",
                                                            "🔹",
                                                            "Little in size"
                                                        ],
                                                        [
                                                            "fast",
                                                            "rápido",
                                                            "⚡",
                                                            "High speed"
                                                        ],
                                                        [
                                                            "slow",
                                                            "lento",
                                                            "🐌",
                                                            "Low speed"
                                                        ],
                                                        [
                                                            "happy",
                                                            "feliz",
                                                            "😄",
                                                            "Feeling good"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "soft",
                                                                 "suave",
                                                                 "🧸",
                                                                 "Not hard to touch"
                                                             ],
                                                             [
                                                                 "hard",
                                                                 "duro",
                                                                 "🪨",
                                                                 "Firm and difficult to press"
                                                             ],
                                                             [
                                                                 "clean",
                                                                 "limpio",
                                                                 "🧼",
                                                                 "Without dirt"
                                                             ],
                                                             [
                                                                 "warm",
                                                                 "calido",
                                                                 "🔥",
                                                                 "A little hot"
                                                             ],
                                                             [
                                                                 "cold",
                                                                 "frio",
                                                                 "❄️",
                                                                 "Low in temperature"
                                                             ]
                                                         ]
                                      },
                                      {
                                          "id":  3,
                                          "name":  "Logic Steps",
                                          "focus":  "Connecting ideas",
                                          "points":  220,
                                          "terms":  [
                                                        [
                                                            "before",
                                                            "antes",
                                                            "⏮️",
                                                            "Earlier in time"
                                                        ],
                                                        [
                                                            "after",
                                                            "despues",
                                                            "⏭️",
                                                            "Later in time"
                                                        ],
                                                        [
                                                            "more",
                                                            "mas",
                                                            "➕",
                                                            "A greater amount"
                                                        ],
                                                        [
                                                            "less",
                                                            "menos",
                                                            "➖",
                                                            "A smaller amount"
                                                        ],
                                                        [
                                                            "same",
                                                            "igual",
                                                            "🪞",
                                                            "Not different"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "because",
                                                                 "porque",
                                                                 "🔗",
                                                                 "Gives a reason"
                                                             ],
                                                             [
                                                                 "between",
                                                                 "entre",
                                                                 "↔️",
                                                                 "In the middle of two things"
                                                             ],
                                                             [
                                                                 "different",
                                                                 "diferente",
                                                                 "🔀",
                                                                 "Not the same"
                                                             ],
                                                             [
                                                                 "together",
                                                                 "juntos",
                                                                 "🤝",
                                                                 "Joined in one action"
                                                             ],
                                                             [
                                                                 "enough",
                                                                 "suficiente",
                                                                 "✅",
                                                                 "As much as needed"
                                                             ]
                                                         ]
                                      }
                                  ]
                   },
                   {
                       "id":  "human-body-identity",
                       "title":  "Human Body \u0026 Identity",
                       "summary":  "Body basics, feelings and personal identity.",
                       "stages":  [
                                      {
                                          "id":  1,
                                          "name":  "Body Basics",
                                          "focus":  "Visible body words",
                                          "points":  120,
                                          "terms":  [
                                                        [
                                                            "hand",
                                                            "mano",
                                                            "✋",
                                                            "Used to hold things"
                                                        ],
                                                        [
                                                            "eye",
                                                            "ojo",
                                                            "👁️",
                                                            "Used to see"
                                                        ],
                                                        [
                                                            "face",
                                                            "cara",
                                                            "🙂",
                                                            "Front part of the head"
                                                        ],
                                                        [
                                                            "mouth",
                                                            "boca",
                                                            "👄",
                                                            "Used to speak and eat"
                                                        ],
                                                        [
                                                            "hair",
                                                            "cabello",
                                                            "💇",
                                                            "It grows on your head"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "head",
                                                                 "cabeza",
                                                                 "🙂",
                                                                 "Top part of the body"
                                                             ],
                                                             [
                                                                 "nose",
                                                                 "nariz",
                                                                 "👃",
                                                                 "Used to smell"
                                                             ],
                                                             [
                                                                 "ear",
                                                                 "oreja",
                                                                 "👂",
                                                                 "Used to hear"
                                                             ],
                                                             [
                                                                 "arm",
                                                                 "brazo",
                                                                 "💪",
                                                                 "Upper limb of the body"
                                                             ],
                                                             [
                                                                 "leg",
                                                                 "pierna",
                                                                 "🦵",
                                                                 "Used to walk and stand"
                                                             ]
                                                         ]
                                      },
                                      {
                                          "id":  2,
                                          "name":  "Feeling Weather",
                                          "focus":  "Emotions and states",
                                          "points":  160,
                                          "terms":  [
                                                        [
                                                            "happy",
                                                            "feliz",
                                                            "😄",
                                                            "Full of joy"
                                                        ],
                                                        [
                                                            "sad",
                                                            "triste",
                                                            "😢",
                                                            "Feeling low"
                                                        ],
                                                        [
                                                            "angry",
                                                            "enojado",
                                                            "😠",
                                                            "Feeling mad"
                                                        ],
                                                        [
                                                            "tired",
                                                            "cansado",
                                                            "😴",
                                                            "Without energy"
                                                        ],
                                                        [
                                                            "hungry",
                                                            "hambriento",
                                                            "🍽️",
                                                            "You need food"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "scared",
                                                                 "asustado",
                                                                 "😨",
                                                                 "Feeling fear"
                                                             ],
                                                             [
                                                                 "calm",
                                                                 "tranquilo",
                                                                 "😌",
                                                                 "Feeling peaceful"
                                                             ],
                                                             [
                                                                 "sick",
                                                                 "enfermo",
                                                                 "🤒",
                                                                 "Not feeling well"
                                                             ],
                                                             [
                                                                 "sleepy",
                                                                 "soñoliento",
                                                                 "😪",
                                                                 "Ready to sleep"
                                                             ],
                                                             [
                                                                 "excited",
                                                                 "emocionado",
                                                                 "🤩",
                                                                 "Full of strong positive energy"
                                                             ]
                                                         ]
                                      },
                                      {
                                          "id":  3,
                                          "name":  "Who You Are",
                                          "focus":  "Identity vocabulary",
                                          "points":  220,
                                          "terms":  [
                                                        [
                                                            "name",
                                                            "nombre",
                                                            "🪪",
                                                            "How people call you"
                                                        ],
                                                        [
                                                            "age",
                                                            "edad",
                                                            "🎂",
                                                            "How old you are"
                                                        ],
                                                        [
                                                            "family",
                                                            "familia",
                                                            "🏡",
                                                            "Your closest people"
                                                        ],
                                                        [
                                                            "dream",
                                                            "sueño",
                                                            "🌠",
                                                            "A future wish for your life"
                                                        ],
                                                        [
                                                            "identity",
                                                            "identidad",
                                                            "✨",
                                                            "Who you are as a person"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "person",
                                                                 "persona",
                                                                 "🧍",
                                                                 "A human being"
                                                             ],
                                                             [
                                                                 "identity",
                                                                 "identidad",
                                                                 "✨",
                                                                 "Who someone is"
                                                             ],
                                                             [
                                                                 "nickname",
                                                                 "apodo",
                                                                 "🏷️",
                                                                 "An informal personal name"
                                                             ],
                                                             [
                                                                 "birthday",
                                                                 "cumpleaños",
                                                                 "🎉",
                                                                 "The day you were born"
                                                             ],
                                                             [
                                                                 "future",
                                                                 "futuro",
                                                                 "🌟",
                                                                 "Time that comes later in life"
                                                             ],
                                                             [
                                                                 "surname",
                                                                 "apellido",
                                                                 "🪪",
                                                                 "Your family name"
                                                             ]
                                                         ]
                                      }
                                  ]
                   },
                   {
                       "id":  "personal-social-life",
                       "title":  "Personal \u0026 Social Life",
                       "summary":  "Home rhythm, celebrations and daily connections.",
                       "stages":  [
                                      {
                                          "id":  1,
                                          "name":  "Home Rhythm",
                                          "focus":  "Objects around everyday life",
                                          "points":  120,
                                          "terms":  [
                                                        [
                                                            "bed",
                                                            "cama",
                                                            "🛏️",
                                                            "You sleep here"
                                                        ],
                                                        [
                                                            "house",
                                                            "casa",
                                                            "🏠",
                                                            "Place where you live"
                                                        ],
                                                        [
                                                            "door",
                                                            "puerta",
                                                            "🚪",
                                                            "Entry to a room"
                                                        ],
                                                        [
                                                            "chair",
                                                            "silla",
                                                            "🪑",
                                                            "You sit on it"
                                                        ],
                                                        [
                                                            "table",
                                                            "mesa",
                                                            "🪑",
                                                            "You place things on it"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "window",
                                                                 "ventana",
                                                                 "🪟",
                                                                 "Lets light and air enter"
                                                             ],
                                                             [
                                                                 "lamp",
                                                                 "lampara",
                                                                 "💡",
                                                                 "Gives light in a room"
                                                             ],
                                                             [
                                                                 "sofa",
                                                                 "sofa",
                                                                 "🛋️",
                                                                 "Soft seat for resting"
                                                             ],
                                                             [
                                                                 "room",
                                                                 "habitacion",
                                                                 "🚪",
                                                                 "A space inside a house"
                                                             ],
                                                             [
                                                                 "kitchen",
                                                                 "cocina",
                                                                 "🍽️",
                                                                 "Place where food is prepared"
                                                             ]
                                                         ]
                                      },
                                      {
                                          "id":  2,
                                          "name":  "Social Moments",
                                          "focus":  "People and events",
                                          "points":  160,
                                          "terms":  [
                                                        [
                                                            "birthday",
                                                            "cumpleaños",
                                                            "🎉",
                                                            "Celebration for age"
                                                        ],
                                                        [
                                                            "party",
                                                            "fiesta",
                                                            "🥳",
                                                            "A social event"
                                                        ],
                                                        [
                                                            "laugh",
                                                            "reír",
                                                            "😂",
                                                            "Sound of joy"
                                                        ],
                                                        [
                                                            "share",
                                                            "compartir",
                                                            "🤲",
                                                            "Give part to others"
                                                        ],
                                                        [
                                                            "weekend",
                                                            "fin de semana",
                                                            "🗓️",
                                                            "Saturday and Sunday"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "guest",
                                                                 "invitado",
                                                                 "🧑",
                                                                 "Person invited to an event"
                                                             ],
                                                             [
                                                                 "gift",
                                                                 "regalo",
                                                                 "🎁",
                                                                 "Something given to someone"
                                                             ],
                                                             [
                                                                 "music",
                                                                 "musica",
                                                                 "🎵",
                                                                 "Organized sound for listening"
                                                             ],
                                                             [
                                                                 "dance",
                                                                 "bailar",
                                                                 "💃",
                                                                 "Move to music"
                                                             ],
                                                             [
                                                                 "celebrate",
                                                                 "celebrar",
                                                                 "🎉",
                                                                 "Do something special for an event"
                                                             ]
                                                         ]
                                      },
                                      {
                                          "id":  3,
                                          "name":  "Daily Loop",
                                          "focus":  "Routine and neighborhood",
                                          "points":  220,
                                          "terms":  [
                                                        [
                                                            "breakfast",
                                                            "desayuno",
                                                            "🍳",
                                                            "Morning meal"
                                                        ],
                                                        [
                                                            "dinner",
                                                            "cena",
                                                            "🍲",
                                                            "Evening meal"
                                                        ],
                                                        [
                                                            "visit",
                                                            "visitar",
                                                            "🏡",
                                                            "Go to see someone"
                                                        ],
                                                        [
                                                            "hobby",
                                                            "pasatiempo",
                                                            "🎨",
                                                            "Fun activity"
                                                        ],
                                                        [
                                                            "neighbor",
                                                            "vecino",
                                                            "🏘️",
                                                            "Person living nearby"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "morning",
                                                                 "mañana",
                                                                 "🌅",
                                                                 "Early part of the day"
                                                             ],
                                                             [
                                                                 "evening",
                                                                 "tarde",
                                                                 "🌆",
                                                                 "Later part of the day"
                                                             ],
                                                             [
                                                                 "street",
                                                                 "calle",
                                                                 "🛣️",
                                                                 "Road inside a town"
                                                             ],
                                                             [
                                                                 "park",
                                                                 "parque",
                                                                 "🏞️",
                                                                 "Green public place"
                                                             ],
                                                             [
                                                                 "store",
                                                                 "tienda",
                                                                 "🏪",
                                                                 "Place where you buy things"
                                                             ]
                                                         ]
                                      }
                                  ]
                   },
                   {
                       "id":  "education-work",
                       "title":  "Education \u0026 Work",
                       "summary":  "Classroom tools, jobs and skill growth.",
                       "stages":  [
                                      {
                                          "id":  1,
                                          "name":  "Classroom Camp",
                                          "focus":  "School basics",
                                          "points":  120,
                                          "terms":  [
                                                        [
                                                            "book",
                                                            "libro",
                                                            "📚",
                                                            "You read it"
                                                        ],
                                                        [
                                                            "pencil",
                                                            "lapiz",
                                                            "✏️",
                                                            "Used to write"
                                                        ],
                                                        [
                                                            "ruler",
                                                            "regla",
                                                            "📏",
                                                            "Used to measure"
                                                        ],
                                                        [
                                                            "school",
                                                            "escuela",
                                                            "🏫",
                                                            "Place to learn"
                                                        ],
                                                        [
                                                            "student",
                                                            "estudiante",
                                                            "🧑‍🎓",
                                                            "Person who studies"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "notebook",
                                                                 "cuaderno",
                                                                 "📓",
                                                                 "Used for class notes"
                                                             ],
                                                             [
                                                                 "eraser",
                                                                 "borrador",
                                                                 "🧽",
                                                                 "Removes pencil marks"
                                                             ],
                                                             [
                                                                 "classroom",
                                                                 "aula",
                                                                 "🏫",
                                                                 "Room where lessons happen"
                                                             ],
                                                             [
                                                                 "lesson",
                                                                 "leccion",
                                                                 "📘",
                                                                 "A part of class learning"
                                                             ],
                                                             [
                                                                 "homework",
                                                                 "tarea",
                                                                 "📝",
                                                                 "Work done after class"
                                                             ]
                                                         ]
                                      },
                                      {
                                          "id":  2,
                                          "name":  "Career Ridge",
                                          "focus":  "Common jobs",
                                          "points":  160,
                                          "terms":  [
                                                        [
                                                            "teacher",
                                                            "maestro",
                                                            "👩‍🏫",
                                                            "Teaches students"
                                                        ],
                                                        [
                                                            "doctor",
                                                            "doctor",
                                                            "🩺",
                                                            "Treats people"
                                                        ],
                                                        [
                                                            "nurse",
                                                            "enfermera",
                                                            "💉",
                                                            "Cares for patients"
                                                        ],
                                                        [
                                                            "chef",
                                                            "chef",
                                                            "👨‍🍳",
                                                            "Cooks professionally"
                                                        ],
                                                        [
                                                            "pilot",
                                                            "piloto",
                                                            "✈️",
                                                            "Flies planes"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "pilot",
                                                                 "piloto",
                                                                 "✈️",
                                                                 "Flies an airplane"
                                                             ],
                                                             [
                                                                 "farmer",
                                                                 "granjero",
                                                                 "🚜",
                                                                 "Works with crops or animals"
                                                             ],
                                                             [
                                                                 "artist",
                                                                 "artista",
                                                                 "🎨",
                                                                 "Creates visual work"
                                                             ],
                                                             [
                                                                 "driver",
                                                                 "conductor",
                                                                 "🧑‍✈️",
                                                                 "Operates a vehicle"
                                                             ],
                                                             [
                                                                 "worker",
                                                                 "trabajador",
                                                                 "🧰",
                                                                 "Person doing a job"
                                                             ],
                                                             [
                                                                 "engineer",
                                                                 "ingeniero",
                                                                 "🧰",
                                                                 "Builds and solves technical problems"
                                                             ]
                                                         ]
                                      },
                                      {
                                          "id":  3,
                                          "name":  "Skill Summit",
                                          "focus":  "Projects and growth",
                                          "points":  220,
                                          "terms":  [
                                                        [
                                                            "project",
                                                            "proyecto",
                                                            "📁",
                                                            "A planned task"
                                                        ],
                                                        [
                                                            "office",
                                                            "oficina",
                                                            "🏢",
                                                            "Place for work"
                                                        ],
                                                        [
                                                            "leader",
                                                            "lider",
                                                            "🧑‍💼",
                                                            "Guides a team"
                                                        ],
                                                        [
                                                            "report",
                                                            "reporte",
                                                            "📄",
                                                            "Formal information text"
                                                        ],
                                                        [
                                                            "skill",
                                                            "habilidad",
                                                            "🛠️",
                                                            "Ability you develop"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "project",
                                                                 "proyecto",
                                                                 "📁",
                                                                 "Work with a clear goal"
                                                             ],
                                                             [
                                                                 "practice",
                                                                 "practicar",
                                                                 "🎯",
                                                                 "Repeat to improve skill"
                                                             ],
                                                             [
                                                                 "skill",
                                                                 "habilidad",
                                                                 "🛠️",
                                                                 "Ability developed over time"
                                                             ],
                                                             [
                                                                 "office",
                                                                 "oficina",
                                                                 "🏢",
                                                                 "Place for professional work"
                                                             ],
                                                             [
                                                                 "training",
                                                                 "entrenamiento",
                                                                 "🛠️",
                                                                 "Practice for better performance"
                                                             ],
                                                             [
                                                                 "meeting",
                                                                 "reunion",
                                                                 "🤝",
                                                                 "People gather to discuss work"
                                                             ],
                                                             [
                                                                 "schedule",
                                                                 "horario",
                                                                 "🗓️",
                                                                 "Plan for tasks and time"
                                                             ],
                                                             [
                                                                 "goal",
                                                                 "meta",
                                                                 "🎯",
                                                                 "Target you want to achieve"
                                                             ]
                                                         ]
                                      }
                                  ]
                   },
                   {
                       "id":  "places-environment",
                       "title":  "Places \u0026 Environment",
                       "summary":  "Familiar places, landscapes and the wider world.",
                       "stages":  [
                                      {
                                          "id":  1,
                                          "name":  "Nearby Places",
                                          "focus":  "Places you visit often",
                                          "points":  120,
                                          "terms":  [
                                                        [
                                                            "house",
                                                            "casa",
                                                            "🏠",
                                                            "Your living place"
                                                        ],
                                                        [
                                                            "school",
                                                            "escuela",
                                                            "🏫",
                                                            "Learning place"
                                                        ],
                                                        [
                                                            "hospital",
                                                            "hospital",
                                                            "🏥",
                                                            "Medical building"
                                                        ],
                                                        [
                                                            "park",
                                                            "parque",
                                                            "🏞️",
                                                            "Open green place"
                                                        ],
                                                        [
                                                            "store",
                                                            "tienda",
                                                            "🏪",
                                                            "Place to buy things"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "hospital",
                                                                 "hospital",
                                                                 "🏥",
                                                                 "Place for medical care"
                                                             ],
                                                             [
                                                                 "market",
                                                                 "mercado",
                                                                 "🛒",
                                                                 "Place to buy food or goods"
                                                             ],
                                                             [
                                                                 "bank",
                                                                 "banco",
                                                                 "🏦",
                                                                 "Place for money services"
                                                             ],
                                                             [
                                                                 "library",
                                                                 "biblioteca",
                                                                 "📚",
                                                                 "Place full of books"
                                                             ],
                                                             [
                                                                 "restaurant",
                                                                 "restaurante",
                                                                 "🍽️",
                                                                 "Place where meals are served"
                                                             ],
                                                             [
                                                                 "pharmacy",
                                                                 "farmacia",
                                                                 "💊",
                                                                 "Place for medicine"
                                                             ]
                                                         ]
                                      },
                                      {
                                          "id":  2,
                                          "name":  "Landscape Trail",
                                          "focus":  "Nature around you",
                                          "points":  160,
                                          "terms":  [
                                                        [
                                                            "river",
                                                            "río",
                                                            "🏞️",
                                                            "Long moving water"
                                                        ],
                                                        [
                                                            "beach",
                                                            "playa",
                                                            "🏖️",
                                                            "Sand by the sea"
                                                        ],
                                                        [
                                                            "mountain",
                                                            "montaña",
                                                            "⛰️",
                                                            "Very high land"
                                                        ],
                                                        [
                                                            "forest",
                                                            "bosque",
                                                            "🌳",
                                                            "Many trees together"
                                                        ],
                                                        [
                                                            "lake",
                                                            "lago",
                                                            "🏞️",
                                                            "Large still water"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "tree",
                                                                 "arbol",
                                                                 "🌳",
                                                                 "Tall plant with a trunk"
                                                             ],
                                                             [
                                                                 "river",
                                                                 "rio",
                                                                 "🏞️",
                                                                 "Natural flowing water"
                                                             ],
                                                             [
                                                                 "mountain",
                                                                 "montaña",
                                                                 "⛰️",
                                                                 "Very high natural land"
                                                             ],
                                                             [
                                                                 "forest",
                                                                 "bosque",
                                                                 "🌳",
                                                                 "Large area full of trees"
                                                             ],
                                                             [
                                                                 "flower",
                                                                 "flor",
                                                                 "🌸",
                                                                 "Colorful part of a plant"
                                                             ],
                                                             [
                                                                 "hill",
                                                                 "colina",
                                                                 "⛰️",
                                                                 "Small raised landform"
                                                             ],
                                                             [
                                                                 "valley",
                                                                 "valle",
                                                                 "🏞️",
                                                                 "Land between mountains"
                                                             ],
                                                             [
                                                                 "waterfall",
                                                                 "cascada",
                                                                 "🌊",
                                                                 "Water falling from high rocks"
                                                             ]
                                                         ]
                                      },
                                      {
                                          "id":  3,
                                          "name":  "World View",
                                          "focus":  "Settlements and routes",
                                          "points":  220,
                                          "terms":  [
                                                        [
                                                            "country",
                                                            "pais",
                                                            "🌍",
                                                            "A nation"
                                                        ],
                                                        [
                                                            "city",
                                                            "ciudad",
                                                            "🏙️",
                                                            "Large urban place"
                                                        ],
                                                        [
                                                            "village",
                                                            "pueblo",
                                                            "🏘️",
                                                            "Small community"
                                                        ],
                                                        [
                                                            "market",
                                                            "mercado",
                                                            "🛒",
                                                            "Place to trade goods"
                                                        ],
                                                        [
                                                            "station",
                                                            "estacion",
                                                            "🚉",
                                                            "Transport stop"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "city",
                                                                 "ciudad",
                                                                 "🏙️",
                                                                 "Large populated place"
                                                             ],
                                                             [
                                                                 "village",
                                                                 "pueblo",
                                                                 "🏘️",
                                                                 "Small populated place"
                                                             ],
                                                             [
                                                                 "road",
                                                                 "carretera",
                                                                 "🛣️",
                                                                 "Long path for vehicles"
                                                             ],
                                                             [
                                                                 "bridge",
                                                                 "puente",
                                                                 "🌉",
                                                                 "Structure over water or land"
                                                             ],
                                                             [
                                                                 "station",
                                                                 "estacion",
                                                                 "🚉",
                                                                 "Stop for transport"
                                                             ],
                                                             [
                                                                 "capital",
                                                                 "capital",
                                                                 "🏛️",
                                                                 "Main city of a country"
                                                             ],
                                                             [
                                                                 "airport",
                                                                 "aeropuerto",
                                                                 "🛫",
                                                                 "Place for planes and flights"
                                                             ],
                                                             [
                                                                 "harbor",
                                                                 "puerto",
                                                                 "⚓",
                                                                 "Place where boats arrive"
                                                             ]
                                                         ]
                                      }
                                  ]
                   },
                   {
                       "id":  "movement-navigation",
                       "title":  "Movement \u0026 Navigation",
                       "summary":  "Motion, transport and route control.",
                       "stages":  [
                                      {
                                          "id":  1,
                                          "name":  "Move Now",
                                          "focus":  "Basic movement words",
                                          "points":  120,
                                          "terms":  [
                                                        [
                                                            "run",
                                                            "correr",
                                                            "🏃",
                                                            "Move fast"
                                                        ],
                                                        [
                                                            "climb",
                                                            "subir",
                                                            "🧗",
                                                            "Go upward"
                                                        ],
                                                        [
                                                            "jump",
                                                            "saltar",
                                                            "🦘",
                                                            "Push off the ground"
                                                        ],
                                                        [
                                                            "turn",
                                                            "girar",
                                                            "↩️",
                                                            "Change direction"
                                                        ],
                                                        [
                                                            "stop",
                                                            "parar",
                                                            "🛑",
                                                            "Do not continue"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "walk",
                                                                 "caminar",
                                                                 "🚶",
                                                                 "Move step by step"
                                                             ],
                                                             [
                                                                 "move",
                                                                 "mover",
                                                                 "↔️",
                                                                 "Change position"
                                                             ],
                                                             [
                                                                 "step",
                                                                 "paso",
                                                                 "👣",
                                                                 "A single movement of the foot"
                                                             ],
                                                             [
                                                                 "return",
                                                                 "regresar",
                                                                 "↩️",
                                                                 "Go back to a place"
                                                             ],
                                                             [
                                                                 "go",
                                                                 "ir",
                                                                 "➡️",
                                                                 "Move toward a place"
                                                             ]
                                                         ]
                                      },
                                      {
                                          "id":  2,
                                          "name":  "Transport Line",
                                          "focus":  "Vehicles and travel",
                                          "points":  160,
                                          "terms":  [
                                                        [
                                                            "car",
                                                            "carro",
                                                            "🚗",
                                                            "Road vehicle"
                                                        ],
                                                        [
                                                            "bus",
                                                            "autobus",
                                                            "🚌",
                                                            "Carries many people"
                                                        ],
                                                        [
                                                            "train",
                                                            "tren",
                                                            "🚆",
                                                            "Runs on rails"
                                                        ],
                                                        [
                                                            "bicycle",
                                                            "bicicleta",
                                                            "🚲",
                                                            "Two wheels"
                                                        ],
                                                        [
                                                            "airplane",
                                                            "avion",
                                                            "✈️",
                                                            "Flies in the sky"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "taxi",
                                                                 "taxi",
                                                                 "🚕",
                                                                 "Small car for passengers"
                                                             ],
                                                             [
                                                                 "motorcycle",
                                                                 "motocicleta",
                                                                 "🏍️",
                                                                 "Two wheel motor vehicle"
                                                             ],
                                                             [
                                                                 "boat",
                                                                 "bote",
                                                                 "🚤",
                                                                 "Vehicle for water"
                                                             ],
                                                             [
                                                                 "subway",
                                                                 "metro",
                                                                 "🚇",
                                                                 "Train under a city"
                                                             ],
                                                             [
                                                                 "truck",
                                                                 "camion",
                                                                 "🚚",
                                                                 "Large vehicle for cargo"
                                                             ]
                                                         ]
                                      },
                                      {
                                          "id":  3,
                                          "name":  "Route Sense",
                                          "focus":  "Direction and travel tools",
                                          "points":  220,
                                          "terms":  [
                                                        [
                                                            "map",
                                                            "mapa",
                                                            "🗺️",
                                                            "Shows a route"
                                                        ],
                                                        [
                                                            "ticket",
                                                            "boleto",
                                                            "🎫",
                                                            "Needed to travel"
                                                        ],
                                                        [
                                                            "driver",
                                                            "conductor",
                                                            "🧑‍✈️",
                                                            "Controls a vehicle"
                                                        ],
                                                        [
                                                            "travel",
                                                            "viajar",
                                                            "🧳",
                                                            "Go to another place"
                                                        ],
                                                        [
                                                            "destination",
                                                            "destino",
                                                            "📍",
                                                            "Where you are going"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "left",
                                                                 "izquierda",
                                                                 "⬅️",
                                                                 "Direction opposite to right"
                                                             ],
                                                             [
                                                                 "right",
                                                                 "derecha",
                                                                 "➡️",
                                                                 "Direction opposite to left"
                                                             ],
                                                             [
                                                                 "north",
                                                                 "norte",
                                                                 "🧭",
                                                                 "Main map direction"
                                                             ],
                                                             [
                                                                 "compass",
                                                                 "brujula",
                                                                 "🧭",
                                                                 "Tool that shows direction"
                                                             ],
                                                             [
                                                                 "guide",
                                                                 "guia",
                                                                 "🗺️",
                                                                 "Helps someone follow a route"
                                                             ]
                                                         ]
                                      }
                                  ]
                   },
                   {
                       "id":  "shopping-daily-life",
                       "title":  "Shopping \u0026 Daily Life",
                       "summary":  "Useful items, market words and routine needs.",
                       "stages":  [
                                      {
                                          "id":  1,
                                          "name":  "Handy Pack",
                                          "focus":  "Daily objects",
                                          "points":  120,
                                          "terms":  [
                                                        [
                                                            "bag",
                                                            "bolso",
                                                            "👜",
                                                            "Carries things"
                                                        ],
                                                        [
                                                            "key",
                                                            "llave",
                                                            "🔑",
                                                            "Opens a lock"
                                                        ],
                                                        [
                                                            "bottle",
                                                            "botella",
                                                            "🫙",
                                                            "Holds liquids"
                                                        ],
                                                        [
                                                            "basket",
                                                            "canasta",
                                                            "🧺",
                                                            "Open container"
                                                        ],
                                                        [
                                                            "soap",
                                                            "jabon",
                                                            "🧼",
                                                            "Used to wash"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "wallet",
                                                                 "cartera",
                                                                 "👛",
                                                                 "Holds money and cards"
                                                             ],
                                                             [
                                                                 "coin",
                                                                 "moneda",
                                                                 "🪙",
                                                                 "Small round money piece"
                                                             ],
                                                             [
                                                                 "phone",
                                                                 "telefono",
                                                                 "📱",
                                                                 "Personal communication device"
                                                             ],
                                                             [
                                                                 "notebook",
                                                                 "libreta",
                                                                 "📒",
                                                                 "Small book for notes"
                                                             ],
                                                             [
                                                                 "umbrella",
                                                                 "paraguas",
                                                                 "☂️",
                                                                 "Protects from rain"
                                                             ]
                                                         ]
                                      },
                                      {
                                          "id":  2,
                                          "name":  "Market Words",
                                          "focus":  "Buying and paying",
                                          "points":  160,
                                          "terms":  [
                                                        [
                                                            "money",
                                                            "dinero",
                                                            "💵",
                                                            "Used to pay"
                                                        ],
                                                        [
                                                            "price",
                                                            "precio",
                                                            "💵",
                                                            "Cost of something"
                                                        ],
                                                        [
                                                            "buy",
                                                            "comprar",
                                                            "🛒",
                                                            "Get by paying"
                                                        ],
                                                        [
                                                            "sell",
                                                            "vender",
                                                            "🤝",
                                                            "Offer for money"
                                                        ],
                                                        [
                                                            "receipt",
                                                            "recibo",
                                                            "🧾",
                                                            "Paper after payment"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "price",
                                                                 "precio",
                                                                 "💵",
                                                                 "How much something costs"
                                                             ],
                                                             [
                                                                 "money",
                                                                 "dinero",
                                                                 "💵",
                                                                 "Used to pay"
                                                             ],
                                                             [
                                                                 "buy",
                                                                 "comprar",
                                                                 "🛒",
                                                                 "Get something with money"
                                                             ],
                                                             [
                                                                 "sell",
                                                                 "vender",
                                                                 "🤝",
                                                                 "Give something for money"
                                                             ],
                                                             [
                                                                 "change",
                                                                 "cambio",
                                                                 "💱",
                                                                 "Money returned after paying"
                                                             ],
                                                             [
                                                                 "customer",
                                                                 "cliente",
                                                                 "🧍",
                                                                 "Person who buys things"
                                                             ],
                                                             [
                                                                 "cashier",
                                                                 "cajero",
                                                                 "💵",
                                                                 "Person who receives payment"
                                                             ],
                                                             [
                                                                 "discount",
                                                                 "descuento",
                                                                 "🏷️",
                                                                 "Lower special price"
                                                             ],
                                                             [
                                                                 "cart",
                                                                 "carrito",
                                                                 "🛒",
                                                                 "Used to carry products in a store"
                                                             ]
                                                         ]
                                      },
                                      {
                                          "id":  3,
                                          "name":  "Routine Shelf",
                                          "focus":  "Everyday needs",
                                          "points":  220,
                                          "terms":  [
                                                        [
                                                            "towel",
                                                            "toalla",
                                                            "🧻",
                                                            "Used to dry"
                                                        ],
                                                        [
                                                            "clock",
                                                            "reloj",
                                                            "⏰",
                                                            "Shows time"
                                                        ],
                                                        [
                                                            "package",
                                                            "paquete",
                                                            "📦",
                                                            "Wrapped item"
                                                        ],
                                                        [
                                                            "breakfast",
                                                            "desayuno",
                                                            "🍳",
                                                            "Morning meal"
                                                        ],
                                                        [
                                                            "snack",
                                                            "merienda",
                                                            "🥐",
                                                            "Small food between meals"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "soap",
                                                                 "jabon",
                                                                 "🧼",
                                                                 "Used to wash"
                                                             ],
                                                             [
                                                                 "towel",
                                                                 "toalla",
                                                                 "🧻",
                                                                 "Used to dry the body"
                                                             ],
                                                             [
                                                                 "toothbrush",
                                                                 "cepillo",
                                                                 "🪥",
                                                                 "Used to clean teeth"
                                                             ],
                                                             [
                                                                 "mirror",
                                                                 "espejo",
                                                                 "🪞",
                                                                 "Shows your reflection"
                                                             ],
                                                             [
                                                                 "toothpaste",
                                                                 "pasta dental",
                                                                 "🦷",
                                                                 "Cream used with a toothbrush"
                                                             ],
                                                             [
                                                                 "shampoo",
                                                                 "champu",
                                                                 "🧴",
                                                                 "Liquid used to wash hair"
                                                             ]
                                                         ]
                                      }
                                  ]
                   },
                   {
                       "id":  "clothing-style",
                       "title":  "Clothing \u0026 Style",
                       "summary":  "Clothes, accessories and visual identity.",
                       "stages":  [
                                      {
                                          "id":  1,
                                          "name":  "Closet Base",
                                          "focus":  "Main clothing pieces",
                                          "points":  120,
                                          "terms":  [
                                                        [
                                                            "shirt",
                                                            "camisa",
                                                            "👕",
                                                            "Upper body clothing"
                                                        ],
                                                        [
                                                            "pants",
                                                            "pantalones",
                                                            "👖",
                                                            "Clothing for legs"
                                                        ],
                                                        [
                                                            "hat",
                                                            "sombrero",
                                                            "👒",
                                                            "Worn on the head"
                                                        ],
                                                        [
                                                            "shoes",
                                                            "zapatos",
                                                            "👟",
                                                            "Worn on feet"
                                                        ],
                                                        [
                                                            "dress",
                                                            "vestido",
                                                            "👗",
                                                            "One-piece clothing"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "shirt",
                                                                 "camisa",
                                                                 "👕",
                                                                 "Upper body clothing"
                                                             ],
                                                             [
                                                                 "pants",
                                                                 "pantalones",
                                                                 "👖",
                                                                 "Clothing for the legs"
                                                             ],
                                                             [
                                                                 "dress",
                                                                 "vestido",
                                                                 "👗",
                                                                 "One-piece clothing"
                                                             ],
                                                             [
                                                                 "shoes",
                                                                 "zapatos",
                                                                 "👟",
                                                                 "Worn on the feet"
                                                             ],
                                                             [
                                                                 "hat",
                                                                 "sombrero",
                                                                 "👒",
                                                                 "Worn on the head"
                                                             ],
                                                             [
                                                                 "socks",
                                                                 "calcetines",
                                                                 "🧦",
                                                                 "Clothing for your feet"
                                                             ],
                                                             [
                                                                 "skirt",
                                                                 "falda",
                                                                 "👗",
                                                                 "Clothing worn around the waist"
                                                             ],
                                                             [
                                                                 "sweater",
                                                                 "sueter",
                                                                 "🧥",
                                                                 "Warm clothing for the upper body"
                                                             ],
                                                             [
                                                                 "coat",
                                                                 "abrigo",
                                                                 "🧥",
                                                                 "Outer clothing for cold weather"
                                                             ],
                                                             [
                                                                 "shorts",
                                                                 "pantalones cortos",
                                                                 "🩳",
                                                                 "Short pants for warm days"
                                                             ]
                                                         ]
                                      },
                                      {
                                          "id":  2,
                                          "name":  "Style Notes",
                                          "focus":  "Visual qualities",
                                          "points":  160,
                                          "terms":  [
                                                        [
                                                            "color",
                                                            "color",
                                                            "🎨",
                                                            "Visual tone"
                                                        ],
                                                        [
                                                            "pattern",
                                                            "patron",
                                                            "🧩",
                                                            "Repeated design"
                                                        ],
                                                        [
                                                            "soft",
                                                            "suave",
                                                            "🧸",
                                                            "Not rough"
                                                        ],
                                                        [
                                                            "elegant",
                                                            "elegante",
                                                            "💎",
                                                            "Stylish and refined"
                                                        ],
                                                        [
                                                            "casual",
                                                            "casual",
                                                            "🧢",
                                                            "Relaxed style"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "formal",
                                                                 "formal",
                                                                 "👔",
                                                                 "Suitable for elegant situations"
                                                             ],
                                                             [
                                                                 "modern",
                                                                 "moderno",
                                                                 "🆕",
                                                                 "Current and up to date"
                                                             ],
                                                             [
                                                                 "loose",
                                                                 "holgado",
                                                                 "🧥",
                                                                 "Not tight on the body"
                                                             ],
                                                             [
                                                                 "warm",
                                                                 "abrigado",
                                                                 "🧣",
                                                                 "Good for cold weather"
                                                             ],
                                                             [
                                                                 "clean",
                                                                 "limpio",
                                                                 "🧼",
                                                                 "Without stains or dirt"
                                                             ]
                                                         ]
                                      },
                                      {
                                          "id":  3,
                                          "name":  "Outfit Finish",
                                          "focus":  "Accessories and final look",
                                          "points":  220,
                                          "terms":  [
                                                        [
                                                            "jacket",
                                                            "chaqueta",
                                                            "🧥",
                                                            "Outer clothing layer"
                                                        ],
                                                        [
                                                            "scarf",
                                                            "bufanda",
                                                            "🧣",
                                                            "Worn around the neck"
                                                        ],
                                                        [
                                                            "belt",
                                                            "cinturon",
                                                            "🪢",
                                                            "Holds clothes in place"
                                                        ],
                                                        [
                                                            "outfit",
                                                            "atuendo",
                                                            "✨",
                                                            "Complete set of clothes"
                                                        ],
                                                        [
                                                            "favorite",
                                                            "favorito",
                                                            "⭐",
                                                            "The one you like most"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "watch",
                                                                 "reloj",
                                                                 "⌚",
                                                                 "Accessory worn on the wrist"
                                                             ],
                                                             [
                                                                 "ring",
                                                                 "anillo",
                                                                 "💍",
                                                                 "Small circle worn on a finger"
                                                             ],
                                                             [
                                                                 "necklace",
                                                                 "collar",
                                                                 "📿",
                                                                 "Accessory worn around the neck"
                                                             ],
                                                             [
                                                                 "gloves",
                                                                 "guantes",
                                                                 "🧤",
                                                                 "Clothing for the hands"
                                                             ],
                                                             [
                                                                 "style",
                                                                 "estilo",
                                                                 "🌟",
                                                                 "The overall fashion look"
                                                             ]
                                                         ]
                                      }
                                  ]
                   },
                   {
                       "id":  "food-drinks",
                       "title":  "Food \u0026 Drinks",
                       "summary":  "Daily food, favorite meals and kitchen words.",
                       "stages":  [
                                      {
                                          "id":  1,
                                          "name":  "Kitchen Base",
                                          "focus":  "Simple food words",
                                          "points":  120,
                                          "terms":  [
                                                        [
                                                            "apple",
                                                            "manzana",
                                                            "🍎",
                                                            "Red or green fruit"
                                                        ],
                                                        [
                                                            "bread",
                                                            "pan",
                                                            "🍞",
                                                            "Baked food"
                                                        ],
                                                        [
                                                            "milk",
                                                            "leche",
                                                            "🥛",
                                                            "White drink"
                                                        ],
                                                        [
                                                            "water",
                                                            "agua",
                                                            "💧",
                                                            "Basic drink"
                                                        ],
                                                        [
                                                            "egg",
                                                            "huevo",
                                                            "🥚",
                                                            "Comes from a chicken"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "banana",
                                                                 "banana",
                                                                 "🍌",
                                                                 "Long yellow fruit"
                                                             ],
                                                             [
                                                                 "rice",
                                                                 "arroz",
                                                                 "🍚",
                                                                 "Common grain food"
                                                             ],
                                                             [
                                                                 "cheese",
                                                                 "queso",
                                                                 "🧀",
                                                                 "Food made from milk"
                                                             ],
                                                             [
                                                                 "juice",
                                                                 "jugo",
                                                                 "🧃",
                                                                 "Fruit drink"
                                                             ],
                                                             [
                                                                 "chicken",
                                                                 "pollo",
                                                                 "🍗",
                                                                 "Common meat food"
                                                             ]
                                                         ]
                                      },
                                      {
                                          "id":  2,
                                          "name":  "Favorite Meals",
                                          "focus":  "Common dishes",
                                          "points":  160,
                                          "terms":  [
                                                        [
                                                            "pizza",
                                                            "pizza",
                                                            "🍕",
                                                            "Round baked meal"
                                                        ],
                                                        [
                                                            "soup",
                                                            "sopa",
                                                            "🥣",
                                                            "Liquid food"
                                                        ],
                                                        [
                                                            "salad",
                                                            "ensalada",
                                                            "🥗",
                                                            "Mixed vegetables"
                                                        ],
                                                        [
                                                            "sandwich",
                                                            "sandwich",
                                                            "🥪",
                                                            "Food between bread"
                                                        ],
                                                        [
                                                            "tea",
                                                            "te",
                                                            "🍵",
                                                            "Warm drink"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "burger",
                                                                 "hamburguesa",
                                                                 "🍔",
                                                                 "Popular bread and meat meal"
                                                             ],
                                                             [
                                                                 "pasta",
                                                                 "pasta",
                                                                 "🍝",
                                                                 "Food made from noodles"
                                                             ],
                                                             [
                                                                 "cake",
                                                                 "pastel",
                                                                 "🍰",
                                                                 "Sweet baked dessert"
                                                             ],
                                                             [
                                                                 "coffee",
                                                                 "cafe",
                                                                 "☕",
                                                                 "Hot dark drink"
                                                             ],
                                                             [
                                                                 "rice dish",
                                                                 "plato de arroz",
                                                                 "🍛",
                                                                 "Cooked rice meal"
                                                             ]
                                                         ]
                                      },
                                      {
                                          "id":  3,
                                          "name":  "Menu Peak",
                                          "focus":  "Cooking and menu ideas",
                                          "points":  220,
                                          "terms":  [
                                                        [
                                                            "dessert",
                                                            "postre",
                                                            "🍰",
                                                            "Sweet final dish"
                                                        ],
                                                        [
                                                            "recipe",
                                                            "receta",
                                                            "📜",
                                                            "Instructions for cooking"
                                                        ],
                                                        [
                                                            "cook",
                                                            "cocinar",
                                                            "👨‍🍳",
                                                            "Prepare food"
                                                        ],
                                                        [
                                                            "delicious",
                                                            "delicioso",
                                                            "😋",
                                                            "Very tasty"
                                                        ],
                                                        [
                                                            "breakfast",
                                                            "desayuno",
                                                            "🍳",
                                                            "First meal of the day"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "ingredient",
                                                                 "ingrediente",
                                                                 "🥣",
                                                                 "Item used in a recipe"
                                                             ],
                                                             [
                                                                 "menu",
                                                                 "menu",
                                                                 "📋",
                                                                 "List of food choices"
                                                             ],
                                                             [
                                                                 "flavor",
                                                                 "sabor",
                                                                 "😋",
                                                                 "Taste of food or drink"
                                                             ],
                                                             [
                                                                 "portion",
                                                                 "porcion",
                                                                 "🍽️",
                                                                 "Amount served to one person"
                                                             ],
                                                             [
                                                                 "plate",
                                                                 "plato",
                                                                 "🍽️",
                                                                 "Dish used to serve food"
                                                             ]
                                                         ]
                                      }
                                  ]
                   },
                   {
                       "id":  "nature-weather",
                       "title":  "Nature \u0026 Weather",
                       "summary":  "Sky words, animals and earth scenes.",
                       "stages":  [
                                      {
                                          "id":  1,
                                          "name":  "Sky Signals",
                                          "focus":  "Weather basics",
                                          "points":  120,
                                          "terms":  [
                                                        [
                                                            "sun",
                                                            "sol",
                                                            "☀️",
                                                            "Daylight star"
                                                        ],
                                                        [
                                                            "moon",
                                                            "luna",
                                                            "🌙",
                                                            "Seen at night"
                                                        ],
                                                        [
                                                            "cloud",
                                                            "nube",
                                                            "☁️",
                                                            "Floating in the sky"
                                                        ],
                                                        [
                                                            "rain",
                                                            "lluvia",
                                                            "🌧️",
                                                            "Water from the sky"
                                                        ],
                                                        [
                                                            "wind",
                                                            "viento",
                                                            "💨",
                                                            "Moving air"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "sun",
                                                                 "sol",
                                                                 "☀️",
                                                                 "Bright star seen in daytime"
                                                             ],
                                                             [
                                                                 "rain",
                                                                 "lluvia",
                                                                 "🌧️",
                                                                 "Water that falls from clouds"
                                                             ],
                                                             [
                                                                 "cloud",
                                                                 "nube",
                                                                 "☁️",
                                                                 "Visible mass in the sky"
                                                             ],
                                                             [
                                                                 "wind",
                                                                 "viento",
                                                                 "💨",
                                                                 "Moving air"
                                                             ],
                                                             [
                                                                 "snow",
                                                                 "nieve",
                                                                 "❄️",
                                                                 "Frozen white weather"
                                                             ],
                                                             [
                                                                 "storm",
                                                                 "tormenta",
                                                                 "⛈️",
                                                                 "Strong weather with rain and wind"
                                                             ],
                                                             [
                                                                 "rainbow",
                                                                 "arcoiris",
                                                                 "🌈",
                                                                 "Colors in the sky after rain"
                                                             ],
                                                             [
                                                                 "thunder",
                                                                 "trueno",
                                                                 "⚡",
                                                                 "Loud sound during a storm"
                                                             ],
                                                             [
                                                                 "fog",
                                                                 "niebla",
                                                                 "🌫️",
                                                                 "Cloud close to the ground"
                                                             ]
                                                         ]
                                      },
                                      {
                                          "id":  2,
                                          "name":  "Wild Friends",
                                          "focus":  "Animals and creatures",
                                          "points":  160,
                                          "terms":  [
                                                        [
                                                            "lion",
                                                            "leon",
                                                            "🦁",
                                                            "King of the jungle"
                                                        ],
                                                        [
                                                            "turtle",
                                                            "tortuga",
                                                            "🐢",
                                                            "Animal with a shell"
                                                        ],
                                                        [
                                                            "bee",
                                                            "abeja",
                                                            "🐝",
                                                            "Makes honey"
                                                        ],
                                                        [
                                                            "fox",
                                                            "zorro",
                                                            "🦊",
                                                            "Orange wild animal"
                                                        ],
                                                        [
                                                            "dolphin",
                                                            "delfin",
                                                            "🐬",
                                                            "Smart sea animal"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "bird",
                                                                 "pajaro",
                                                                 "🐦",
                                                                 "Animal with wings"
                                                             ],
                                                             [
                                                                 "dog",
                                                                 "perro",
                                                                 "🐶",
                                                                 "Common pet animal"
                                                             ],
                                                             [
                                                                 "cat",
                                                                 "gato",
                                                                 "🐱",
                                                                 "Small pet with whiskers"
                                                             ],
                                                             [
                                                                 "fish",
                                                                 "pez",
                                                                 "🐟",
                                                                 "Animal that lives in water"
                                                             ],
                                                             [
                                                                 "horse",
                                                                 "caballo",
                                                                 "🐴",
                                                                 "Large animal used for riding"
                                                             ]
                                                         ]
                                      },
                                      {
                                          "id":  3,
                                          "name":  "Earth Scale",
                                          "focus":  "Land and seasonal change",
                                          "points":  220,
                                          "terms":  [
                                                        [
                                                            "season",
                                                            "estacion",
                                                            "🍂",
                                                            "Part of the year"
                                                        ],
                                                        [
                                                            "flower",
                                                            "flor",
                                                            "🌸",
                                                            "Colorful plant"
                                                        ],
                                                        [
                                                            "tree",
                                                            "arbol",
                                                            "🌳",
                                                            "Tall plant with trunk"
                                                        ],
                                                        [
                                                            "ocean",
                                                            "oceano",
                                                            "🌊",
                                                            "Huge salt water"
                                                        ],
                                                        [
                                                            "volcano",
                                                            "volcan",
                                                            "🌋",
                                                            "Mountain with fire inside"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "beach",
                                                                 "playa",
                                                                 "🏖️",
                                                                 "Sandy place by the sea"
                                                             ],
                                                             [
                                                                 "desert",
                                                                 "desierto",
                                                                 "🏜️",
                                                                 "Very dry land"
                                                             ],
                                                             [
                                                                 "island",
                                                                 "isla",
                                                                 "🏝️",
                                                                 "Land surrounded by water"
                                                             ],
                                                             [
                                                                 "season",
                                                                 "estacion",
                                                                 "🍂",
                                                                 "Part of the year with typical weather"
                                                             ],
                                                             [
                                                                 "spring",
                                                                 "primavera",
                                                                 "🌱",
                                                                 "Season of new plant growth"
                                                             ],
                                                             [
                                                                 "autumn",
                                                                 "otoño",
                                                                 "🍂",
                                                                 "Season after summer"
                                                             ]
                                                         ]
                                      }
                                  ]
                   },
                   {
                       "id":  "culture-leisure",
                       "title":  "Culture \u0026 Leisure",
                       "summary":  "Fun, sports and creative expression.",
                       "stages":  [
                                      {
                                          "id":  1,
                                          "name":  "Free Time",
                                          "focus":  "Leisure starters",
                                          "points":  120,
                                          "terms":  [
                                                        [
                                                            "game",
                                                            "juego",
                                                            "🎮",
                                                            "Activity with rules"
                                                        ],
                                                        [
                                                            "music",
                                                            "musica",
                                                            "🎵",
                                                            "Organized sound"
                                                        ],
                                                        [
                                                            "dance",
                                                            "bailar",
                                                            "💃",
                                                            "Move to music"
                                                        ],
                                                        [
                                                            "movie",
                                                            "pelicula",
                                                            "🎬",
                                                            "Story on screen"
                                                        ],
                                                        [
                                                            "art",
                                                            "arte",
                                                            "🎨",
                                                            "Creative expression"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "movie",
                                                                 "pelicula",
                                                                 "🎬",
                                                                 "Story shown on a screen"
                                                             ],
                                                             [
                                                                 "game",
                                                                 "juego",
                                                                 "🎮",
                                                                 "Activity done for fun"
                                                             ],
                                                             [
                                                                 "book",
                                                                 "libro",
                                                                 "📚",
                                                                 "Something you read for pleasure"
                                                             ],
                                                             [
                                                                 "music",
                                                                 "musica",
                                                                 "🎵",
                                                                 "Sound organized with rhythm"
                                                             ],
                                                             [
                                                                 "dance",
                                                                 "danza",
                                                                 "💃",
                                                                 "Movement performed to music"
                                                             ],
                                                             [
                                                                 "theater",
                                                                 "teatro",
                                                                 "🎭",
                                                                 "Place for plays and performances"
                                                             ],
                                                             [
                                                                 "museum",
                                                                 "museo",
                                                                 "🏛️",
                                                                 "Place with art and history"
                                                             ],
                                                             [
                                                                 "drawing",
                                                                 "dibujo",
                                                                 "✏️",
                                                                 "Making pictures with a pencil"
                                                             ],
                                                             [
                                                                 "singing",
                                                                 "cantar",
                                                                 "🎤",
                                                                 "Making music with your voice"
                                                             ]
                                                         ]
                                      },
                                      {
                                          "id":  2,
                                          "name":  "Sport Pulse",
                                          "focus":  "Play and competition",
                                          "points":  160,
                                          "terms":  [
                                                        [
                                                            "soccer",
                                                            "futbol",
                                                            "⚽",
                                                            "Popular field sport"
                                                        ],
                                                        [
                                                            "basketball",
                                                            "baloncesto",
                                                            "🏀",
                                                            "Sport with hoops"
                                                        ],
                                                        [
                                                            "tennis",
                                                            "tenis",
                                                            "🎾",
                                                            "Sport with rackets"
                                                        ],
                                                        [
                                                            "team",
                                                            "equipo",
                                                            "🧑‍🤝‍🧑",
                                                            "People working together"
                                                        ],
                                                        [
                                                            "score",
                                                            "marcador",
                                                            "🏆",
                                                            "Points in a game"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "team",
                                                                 "equipo",
                                                                 "🧑‍🤝‍🧑",
                                                                 "Group playing together"
                                                             ],
                                                             [
                                                                 "goal",
                                                                 "gol",
                                                                 "🎯",
                                                                 "Point scored in a sport"
                                                             ],
                                                             [
                                                                 "ball",
                                                                 "pelota",
                                                                 "⚽",
                                                                 "Round object used in games"
                                                             ],
                                                             [
                                                                 "player",
                                                                 "jugador",
                                                                 "🏃",
                                                                 "Person taking part in a game"
                                                             ],
                                                             [
                                                                 "score",
                                                                 "marcador",
                                                                 "🏆",
                                                                 "Result of a match"
                                                             ],
                                                             [
                                                                 "referee",
                                                                 "arbitro",
                                                                 "🧑‍⚖️",
                                                                 "Person who controls the rules"
                                                             ],
                                                             [
                                                                 "stadium",
                                                                 "estadio",
                                                                 "🏟️",
                                                                 "Large place for sports events"
                                                             ]
                                                         ]
                                      },
                                      {
                                          "id":  3,
                                          "name":  "Creative Peak",
                                          "focus":  "Performance and events",
                                          "points":  220,
                                          "terms":  [
                                                        [
                                                            "guitar",
                                                            "guitarra",
                                                            "🎸",
                                                            "String instrument"
                                                        ],
                                                        [
                                                            "camera",
                                                            "camara",
                                                            "📷",
                                                            "Takes pictures"
                                                        ],
                                                        [
                                                            "story",
                                                            "historia",
                                                            "📖",
                                                            "Tells events"
                                                        ],
                                                        [
                                                            "festival",
                                                            "festival",
                                                            "🎪",
                                                            "Big cultural event"
                                                        ],
                                                        [
                                                            "performance",
                                                            "presentacion",
                                                            "🎭",
                                                            "Live artistic act"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "stage",
                                                                 "escenario",
                                                                 "🎭",
                                                                 "Place where people perform"
                                                             ],
                                                             [
                                                                 "audience",
                                                                 "audiencia",
                                                                 "👏",
                                                                 "People watching a show"
                                                             ],
                                                             [
                                                                 "festival",
                                                                 "festival",
                                                                 "🎪",
                                                                 "Large cultural event"
                                                             ],
                                                             [
                                                                 "art",
                                                                 "arte",
                                                                 "🎨",
                                                                 "Creative visual expression"
                                                             ],
                                                             [
                                                                 "song",
                                                                 "cancion",
                                                                 "🎤",
                                                                 "Piece of music you sing"
                                                             ],
                                                             [
                                                                 "painting",
                                                                 "pintura",
                                                                 "🖼️",
                                                                 "Art made with color on a surface"
                                                             ]
                                                         ]
                                      }
                                  ]
                   },
                   {
                       "id":  "tools-objects",
                       "title":  "Tools \u0026 Objects",
                       "summary":  "Useful tools, home objects and material words.",
                       "stages":  [
                                      {
                                          "id":  1,
                                          "name":  "Useful Basics",
                                          "focus":  "Simple objects",
                                          "points":  120,
                                          "terms":  [
                                                        [
                                                            "cup",
                                                            "taza",
                                                            "☕",
                                                            "Used for drinking"
                                                        ],
                                                        [
                                                            "plate",
                                                            "plato",
                                                            "🍽️",
                                                            "Used for food"
                                                        ],
                                                        [
                                                            "map",
                                                            "mapa",
                                                            "🗺️",
                                                            "Shows places"
                                                        ],
                                                        [
                                                            "clock",
                                                            "reloj",
                                                            "⏰",
                                                            "Shows time"
                                                        ],
                                                        [
                                                            "lamp",
                                                            "lampara",
                                                            "💡",
                                                            "Gives light"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "cup",
                                                                 "taza",
                                                                 "☕",
                                                                 "Used for drinking"
                                                             ],
                                                             [
                                                                 "box",
                                                                 "caja",
                                                                 "📦",
                                                                 "Container for objects"
                                                             ],
                                                             [
                                                                 "lamp",
                                                                 "lampara",
                                                                 "💡",
                                                                 "Object that gives light"
                                                             ],
                                                             [
                                                                 "clock",
                                                                 "reloj",
                                                                 "⏰",
                                                                 "Shows the time"
                                                             ],
                                                             [
                                                                 "mirror",
                                                                 "espejo",
                                                                 "🪞",
                                                                 "Reflects what is in front of it"
                                                             ],
                                                             [
                                                                 "spoon",
                                                                 "cuchara",
                                                                 "🥄",
                                                                 "Tool used to eat or serve food"
                                                             ],
                                                             [
                                                                 "fork",
                                                                 "tenedor",
                                                                 "🍴",
                                                                 "Tool with points for eating"
                                                             ],
                                                             [
                                                                 "key",
                                                                 "llave",
                                                                 "🗝️",
                                                                 "Used to open a lock"
                                                             ]
                                                         ]
                                      },
                                      {
                                          "id":  2,
                                          "name":  "Tool Bench",
                                          "focus":  "Practical tools",
                                          "points":  160,
                                          "terms":  [
                                                        [
                                                            "hammer",
                                                            "martillo",
                                                            "🔨",
                                                            "Hits nails"
                                                        ],
                                                        [
                                                            "rope",
                                                            "cuerda",
                                                            "🪢",
                                                            "Long thick string"
                                                        ],
                                                        [
                                                            "ladder",
                                                            "escalera",
                                                            "🪜",
                                                            "Used to go up"
                                                        ],
                                                        [
                                                            "shovel",
                                                            "pala",
                                                            "🪏",
                                                            "Used to dig"
                                                        ],
                                                        [
                                                            "brush",
                                                            "cepillo",
                                                            "🖌️",
                                                            "Used to paint or clean"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "hammer",
                                                                 "martillo",
                                                                 "🔨",
                                                                 "Tool used to hit nails"
                                                             ],
                                                             [
                                                                 "scissors",
                                                                 "tijeras",
                                                                 "✂️",
                                                                 "Tool used for cutting"
                                                             ],
                                                             [
                                                                 "brush",
                                                                 "brocha",
                                                                 "🖌️",
                                                                 "Tool used to paint or clean"
                                                             ],
                                                             [
                                                                 "screwdriver",
                                                                 "destornillador",
                                                                 "🪛",
                                                                 "Tool used for screws"
                                                             ],
                                                             [
                                                                 "shovel",
                                                                 "pala",
                                                                 "🪏",
                                                                 "Tool used to dig"
                                                             ],
                                                             [
                                                                 "wrench",
                                                                 "llave inglesa",
                                                                 "🔧",
                                                                 "Tool for turning bolts"
                                                             ],
                                                             [
                                                                 "drill",
                                                                 "taladro",
                                                                 "🛠️",
                                                                 "Tool used to make holes"
                                                             ],
                                                             [
                                                                 "tape measure",
                                                                 "cinta metrica",
                                                                 "📏",
                                                                 "Tool used to measure length"
                                                             ]
                                                         ]
                                      },
                                      {
                                          "id":  3,
                                          "name":  "Material Lab",
                                          "focus":  "Object language",
                                          "points":  220,
                                          "terms":  [
                                                        [
                                                            "metal",
                                                            "metal",
                                                            "⚙️",
                                                            "Hard shiny material"
                                                        ],
                                                        [
                                                            "wood",
                                                            "madera",
                                                            "🪵",
                                                            "Material from trees"
                                                        ],
                                                        [
                                                            "glass",
                                                            "vidrio",
                                                            "🪟",
                                                            "Transparent material"
                                                        ],
                                                        [
                                                            "button",
                                                            "botón",
                                                            "🔘",
                                                            "Small press control"
                                                        ],
                                                        [
                                                            "machine",
                                                            "máquina",
                                                            "⚙️",
                                                            "Mechanical device"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "wood",
                                                                 "madera",
                                                                 "🪵",
                                                                 "Material from trees"
                                                             ],
                                                             [
                                                                 "metal",
                                                                 "metal",
                                                                 "⚙️",
                                                                 "Hard shiny material"
                                                             ],
                                                             [
                                                                 "glass",
                                                                 "vidrio",
                                                                 "🪟",
                                                                 "Clear fragile material"
                                                             ],
                                                             [
                                                                 "plastic",
                                                                 "plastico",
                                                                 "🧴",
                                                                 "Light synthetic material"
                                                             ],
                                                             [
                                                                 "paper",
                                                                 "papel",
                                                                 "📄",
                                                                 "Thin material for writing"
                                                             ],
                                                             [
                                                                 "stone",
                                                                 "piedra",
                                                                 "🪨",
                                                                 "Hard natural material"
                                                             ],
                                                             [
                                                                 "fabric",
                                                                 "tela",
                                                                 "🧵",
                                                                 "Soft material used for clothes"
                                                             ],
                                                             [
                                                                 "clay",
                                                                 "arcilla",
                                                                 "🟤",
                                                                 "Soft earth used to shape objects"
                                                             ]
                                                         ]
                                      }
                                  ]
                   },
                   {
                       "id":  "technology",
                       "title":  "Technology",
                       "summary":  "Devices, digital tools and future-facing vocabulary.",
                       "stages":  [
                                      {
                                          "id":  1,
                                          "name":  "Device Deck",
                                          "focus":  "Modern hardware",
                                          "points":  120,
                                          "terms":  [
                                                        [
                                                            "phone",
                                                            "telefono",
                                                            "📱",
                                                            "Portable communication device"
                                                        ],
                                                        [
                                                            "laptop",
                                                            "portatil",
                                                            "💻",
                                                            "Foldable computer"
                                                        ],
                                                        [
                                                            "screen",
                                                            "pantalla",
                                                            "🖥️",
                                                            "Visual display"
                                                        ],
                                                        [
                                                            "speaker",
                                                            "altavoz",
                                                            "🔊",
                                                            "Makes sound"
                                                        ],
                                                        [
                                                            "keyboard",
                                                            "teclado",
                                                            "⌨️",
                                                            "Type on it"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "screen",
                                                                 "pantalla",
                                                                 "🖥️",
                                                                 "Shows digital information"
                                                             ],
                                                             [
                                                                 "keyboard",
                                                                 "teclado",
                                                                 "⌨️",
                                                                 "Used to type"
                                                             ],
                                                             [
                                                                 "charger",
                                                                 "cargador",
                                                                 "🔌",
                                                                 "Gives power to a device"
                                                             ],
                                                             [
                                                                 "camera",
                                                                 "camara",
                                                                 "📷",
                                                                 "Used to take photos"
                                                             ],
                                                             [
                                                                 "mouse",
                                                                 "raton",
                                                                 "🖱️",
                                                                 "Small device to control a computer"
                                                             ],
                                                             [
                                                                 "tablet",
                                                                 "tableta",
                                                                 "📱",
                                                                 "Flat touchscreen device"
                                                             ],
                                                             [
                                                                 "smartwatch",
                                                                 "reloj inteligente",
                                                                 "⌚",
                                                                 "Watch with digital functions"
                                                             ]
                                                         ]
                                      },
                                      {
                                          "id":  2,
                                          "name":  "Digital Trail",
                                          "focus":  "Online words",
                                          "points":  160,
                                          "terms":  [
                                                        [
                                                            "internet",
                                                            "internet",
                                                            "🌐",
                                                            "Global digital network"
                                                        ],
                                                        [
                                                            "message",
                                                            "mensaje",
                                                            "💬",
                                                            "Digital text or note"
                                                        ],
                                                        [
                                                            "video",
                                                            "video",
                                                            "🎥",
                                                            "Moving images"
                                                        ],
                                                        [
                                                            "battery",
                                                            "bateria",
                                                            "🔋",
                                                            "Stores energy"
                                                        ],
                                                        [
                                                            "charger",
                                                            "cargador",
                                                            "🔌",
                                                            "Gives power to devices"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "internet",
                                                                 "internet",
                                                                 "🌐",
                                                                 "Global digital network"
                                                             ],
                                                             [
                                                                 "app",
                                                                 "aplicacion",
                                                                 "📲",
                                                                 "Software for a device"
                                                             ],
                                                             [
                                                                 "email",
                                                                 "correo",
                                                                 "📧",
                                                                 "Digital letter sent online"
                                                             ],
                                                             [
                                                                 "password",
                                                                 "contraseña",
                                                                 "🔐",
                                                                 "Secret word for access"
                                                             ],
                                                             [
                                                                 "website",
                                                                 "sitio web",
                                                                 "🖥️",
                                                                 "Page or place on the internet"
                                                             ],
                                                             [
                                                                 "file",
                                                                 "archivo",
                                                                 "📄",
                                                                 "Digital document stored on a device"
                                                             ]
                                                         ]
                                      },
                                      {
                                          "id":  3,
                                          "name":  "Future Lab",
                                          "focus":  "Advanced tech concepts",
                                          "points":  220,
                                          "terms":  [
                                                        [
                                                            "robot",
                                                            "robot",
                                                            "🤖",
                                                            "Programmable machine"
                                                        ],
                                                        [
                                                            "data",
                                                            "datos",
                                                            "📊",
                                                            "Digital information"
                                                        ],
                                                        [
                                                            "network",
                                                            "red",
                                                            "🖧",
                                                            "Connected system"
                                                        ],
                                                        [
                                                            "digital",
                                                            "digital",
                                                            "💻",
                                                            "Based on electronics"
                                                        ],
                                                        [
                                                            "innovation",
                                                            "innovacion",
                                                            "🚀",
                                                            "New useful idea"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "robot",
                                                                 "robot",
                                                                 "🤖",
                                                                 "Machine that acts automatically"
                                                             ],
                                                             [
                                                                 "data",
                                                                 "datos",
                                                                 "📊",
                                                                 "Information used by systems"
                                                             ],
                                                             [
                                                                 "storage",
                                                                 "almacenamiento",
                                                                 "💾",
                                                                 "Space where files are kept"
                                                             ],
                                                             [
                                                                 "update",
                                                                 "actualizar",
                                                                 "⬆️",
                                                                 "Bring something to a newer version"
                                                             ],
                                                             [
                                                                 "innovation",
                                                                 "innovacion",
                                                                 "🚀",
                                                                 "New useful technological idea"
                                                             ],
                                                             [
                                                                 "code",
                                                                 "codigo",
                                                                 "💻",
                                                                 "Instructions written for computers"
                                                             ],
                                                             [
                                                                 "cloud",
                                                                 "nube digital",
                                                                 "☁️",
                                                                 "Online storage and services"
                                                             ],
                                                             [
                                                                 "chip",
                                                                 "chip",
                                                                 "🔌",
                                                                 "Small component inside devices"
                                                             ]
                                                         ]
                                      }
                                  ]
                   },
                   {
                       "id":  "concepts-academic",
                       "title":  "Concepts \u0026 Academic",
                       "summary":  "Qualities, comparisons and reasoning vocabulary.",
                       "stages":  [
                                      {
                                          "id":  1,
                                          "name":  "Size and Time",
                                          "focus":  "Core comparison words",
                                          "points":  120,
                                          "terms":  [
                                                        [
                                                            "big",
                                                            "grande",
                                                            "📦",
                                                            "Large size"
                                                        ],
                                                        [
                                                            "small",
                                                            "pequeño",
                                                            "🔹",
                                                            "Little size"
                                                        ],
                                                        [
                                                            "long",
                                                            "largo",
                                                            "📏",
                                                            "Great length"
                                                        ],
                                                        [
                                                            "short",
                                                            "corto",
                                                            "📐",
                                                            "Small length"
                                                        ],
                                                        [
                                                            "early",
                                                            "temprano",
                                                            "⏰",
                                                            "Before expected time"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "early",
                                                                 "temprano",
                                                                 "⏰",
                                                                 "Before the usual time"
                                                             ],
                                                             [
                                                                 "late",
                                                                 "tarde",
                                                                 "⌛",
                                                                 "After the expected time"
                                                             ],
                                                             [
                                                                 "near",
                                                                 "cerca",
                                                                 "📍",
                                                                 "At a short distance"
                                                             ],
                                                             [
                                                                 "far",
                                                                 "lejos",
                                                                 "🛰️",
                                                                 "At a long distance"
                                                             ],
                                                             [
                                                                 "equal",
                                                                 "igual",
                                                                 "⚖️",
                                                                 "Exactly the same in value"
                                                             ],
                                                             [
                                                                 "minute",
                                                                 "minuto",
                                                                 "⏱️",
                                                                 "A short unit of time"
                                                             ]
                                                         ]
                                      },
                                      {
                                          "id":  2,
                                          "name":  "Quality Markers",
                                          "focus":  "Descriptive ideas",
                                          "points":  160,
                                          "terms":  [
                                                        [
                                                            "clean",
                                                            "limpio",
                                                            "🧼",
                                                            "Not dirty"
                                                        ],
                                                        [
                                                            "dirty",
                                                            "sucio",
                                                            "🧽",
                                                            "Not clean"
                                                        ],
                                                        [
                                                            "bright",
                                                            "brillante",
                                                            "✨",
                                                            "Full of light"
                                                        ],
                                                        [
                                                            "dark",
                                                            "oscuro",
                                                            "🌑",
                                                            "Without much light"
                                                        ],
                                                        [
                                                            "quiet",
                                                            "silencioso",
                                                            "🤫",
                                                            "Low sound"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "simple",
                                                                 "simple",
                                                                 "🧩",
                                                                 "Easy to understand"
                                                             ],
                                                             [
                                                                 "complex",
                                                                 "complejo",
                                                                 "🧠",
                                                                 "Made of many connected parts"
                                                             ],
                                                             [
                                                                 "bright",
                                                                 "brillante",
                                                                 "✨",
                                                                 "Full of light"
                                                             ],
                                                             [
                                                                 "dark",
                                                                 "oscuro",
                                                                 "🌑",
                                                                 "With little or no light"
                                                             ],
                                                             [
                                                                 "quiet",
                                                                 "silencioso",
                                                                 "🤫",
                                                                 "Without much sound"
                                                             ],
                                                             [
                                                                 "heavy",
                                                                 "pesado",
                                                                 "🏋️",
                                                                 "Has a lot of weight"
                                                             ],
                                                             [
                                                                 "light",
                                                                 "ligero",
                                                                 "🪶",
                                                                 "Has little weight"
                                                             ],
                                                             [
                                                                 "sharp",
                                                                 "afilado",
                                                                 "🔺",
                                                                 "Has a fine cutting edge"
                                                             ]
                                                         ]
                                      },
                                      {
                                          "id":  3,
                                          "name":  "Reason Path",
                                          "focus":  "Logic and relation",
                                          "points":  220,
                                          "terms":  [
                                                        [
                                                            "compare",
                                                            "comparar",
                                                            "⚖️",
                                                            "Look at differences and similarities"
                                                        ],
                                                        [
                                                            "reason",
                                                            "razón",
                                                            "🧠",
                                                            "Cause or explanation"
                                                        ],
                                                        [
                                                            "result",
                                                            "resultado",
                                                            "🏁",
                                                            "What comes after an action"
                                                        ],
                                                        [
                                                            "inside",
                                                            "dentro",
                                                            "📥",
                                                            "In the interior"
                                                        ],
                                                        [
                                                            "outside",
                                                            "fuera",
                                                            "📤",
                                                            "In the exterior"
                                                        ]
                                                    ],
                                          "extraTerms":  [
                                                             [
                                                                 "cause",
                                                                 "causa",
                                                                 "🧠",
                                                                 "Why something happens"
                                                             ],
                                                             [
                                                                 "effect",
                                                                 "efecto",
                                                                 "🎯",
                                                                 "What happens after a cause"
                                                             ],
                                                             [
                                                                 "proof",
                                                                 "prueba",
                                                                 "📚",
                                                                 "Something that supports an idea"
                                                             ],
                                                             [
                                                                 "relation",
                                                                 "relacion",
                                                                 "🔗",
                                                                 "Connection between two ideas"
                                                             ],
                                                             [
                                                                 "idea",
                                                                 "idea",
                                                                 "💡",
                                                                 "Thought or concept in the mind"
                                                             ]
                                                         ]
                                      }
                                  ]
                   }
               ]
}
;
window.__EVEREST_LIBRARY_DATA__ = {
    "entries":  [
                    {
                        "theme":  "basic-communication",
                        "term":  "greet",
                        "type":  "verb",
                        "meaning":  "say hello or welcome someone",
                        "example":  "Greet your partner before the round begins.",
                        "tip":  "Strong openings make conversations easier.",
                        "emoji":  "🤝"
                    },
                    {
                        "theme":  "basic-communication",
                        "term":  "reply",
                        "type":  "verb",
                        "meaning":  "answer after someone speaks",
                        "example":  "Reply with a short clear sentence.",
                        "tip":  "Quick replies build confidence.",
                        "emoji":  "💬"
                    },
                    {
                        "theme":  "basic-communication",
                        "term":  "introduce",
                        "type":  "verb",
                        "meaning":  "tell someone your name or present a person",
                        "example":  "Introduce yourself before the activity starts.",
                        "tip":  "Useful in first meetings.",
                        "emoji":  "👋"
                    },
                    {
                        "theme":  "basic-communication",
                        "term":  "conversation",
                        "type":  "noun",
                        "meaning":  "a talk between two or more people",
                        "example":  "A good conversation starts with a simple hello.",
                        "tip":  "Think of turns, questions and replies.",
                        "emoji":  "🗣️"
                    },
                    {
                        "theme":  "grammar-language",
                        "term":  "compare",
                        "type":  "verb",
                        "meaning":  "look at two things and notice differences",
                        "example":  "Compare the two words before you choose.",
                        "tip":  "Useful for adjectives and logic.",
                        "emoji":  "⚖️"
                    },
                    {
                        "theme":  "grammar-language",
                        "term":  "sequence",
                        "type":  "noun",
                        "meaning":  "an order of steps",
                        "example":  "First, listen. Then, answer.",
                        "tip":  "Words like before and after show sequence.",
                        "emoji":  "🪜"
                    },
                    {
                        "theme":  "grammar-language",
                        "term":  "connector",
                        "type":  "noun",
                        "meaning":  "a word that links ideas together",
                        "example":  "Because is a connector that gives a reason.",
                        "tip":  "Connectors make speaking smoother.",
                        "emoji":  "🔗"
                    },
                    {
                        "theme":  "grammar-language",
                        "term":  "pattern",
                        "type":  "noun",
                        "meaning":  "a repeated form or structure",
                        "example":  "This sentence pattern uses subject plus verb.",
                        "tip":  "Grammar becomes easier when you notice patterns.",
                        "emoji":  "🧩"
                    },
                    {
                        "theme":  "human-body-identity",
                        "term":  "identity",
                        "type":  "noun",
                        "meaning":  "who a person is",
                        "example":  "Your identity card shows your name and age.",
                        "tip":  "Useful when speaking about yourself.",
                        "emoji":  "✨"
                    },
                    {
                        "theme":  "human-body-identity",
                        "term":  "emotion",
                        "type":  "noun",
                        "meaning":  "a feeling like joy or anger",
                        "example":  "Happy is a positive emotion.",
                        "tip":  "Link emotions to facial expressions.",
                        "emoji":  "😊"
                    },
                    {
                        "theme":  "human-body-identity",
                        "term":  "health",
                        "type":  "noun",
                        "meaning":  "the condition of your body and mind",
                        "example":  "Sleep and water are important for good health.",
                        "tip":  "Use it often with body and habits.",
                        "emoji":  "🩺"
                    },
                    {
                        "theme":  "human-body-identity",
                        "term":  "personality",
                        "type":  "noun",
                        "meaning":  "the way someone usually thinks and acts",
                        "example":  "Her personality is calm and kind.",
                        "tip":  "Useful for describing people.",
                        "emoji":  "✨"
                    },
                    {
                        "theme":  "personal-social-life",
                        "term":  "routine",
                        "type":  "noun",
                        "meaning":  "the usual things you do every day",
                        "example":  "Breakfast is part of my morning routine.",
                        "tip":  "Daily life words sound better in sequences.",
                        "emoji":  "🗓️"
                    },
                    {
                        "theme":  "personal-social-life",
                        "term":  "celebrate",
                        "type":  "verb",
                        "meaning":  "do something special for an event",
                        "example":  "We celebrate birthdays with cake.",
                        "tip":  "Use it with events and achievements.",
                        "emoji":  "🎉"
                    },
                    {
                        "theme":  "personal-social-life",
                        "term":  "neighbor",
                        "type":  "noun",
                        "meaning":  "a person who lives near you",
                        "example":  "My neighbor always says good morning.",
                        "tip":  "Useful for home and community topics.",
                        "emoji":  "🏘️"
                    },
                    {
                        "theme":  "personal-social-life",
                        "term":  "invite",
                        "type":  "verb",
                        "meaning":  "ask someone to join you",
                        "example":  "Invite your friend to the weekend party.",
                        "tip":  "Common in social English.",
                        "emoji":  "📩"
                    },
                    {
                        "theme":  "education-work",
                        "term":  "lesson",
                        "type":  "noun",
                        "meaning":  "a unit of teaching",
                        "example":  "Today\u0027s lesson is about food words.",
                        "tip":  "A lesson can be short but focused.",
                        "emoji":  "📘"
                    },
                    {
                        "theme":  "education-work",
                        "term":  "career",
                        "type":  "noun",
                        "meaning":  "the professional path of a person",
                        "example":  "A doctor may choose a medical career.",
                        "tip":  "Use it when speaking about the future.",
                        "emoji":  "🧭"
                    },
                    {
                        "theme":  "education-work",
                        "term":  "assignment",
                        "type":  "noun",
                        "meaning":  "a task given by a teacher or manager",
                        "example":  "Finish the assignment before tomorrow.",
                        "tip":  "Useful at school and work.",
                        "emoji":  "📄"
                    },
                    {
                        "theme":  "education-work",
                        "term":  "training",
                        "type":  "noun",
                        "meaning":  "practice that improves skill for a job or task",
                        "example":  "Training helps new workers feel confident.",
                        "tip":  "Connect it with growth and improvement.",
                        "emoji":  "🛠️"
                    },
                    {
                        "theme":  "places-environment",
                        "term":  "landscape",
                        "type":  "noun",
                        "meaning":  "the visible features of an area",
                        "example":  "The mountain landscape looks cold and high.",
                        "tip":  "Useful for nature descriptions.",
                        "emoji":  "🏔️"
                    },
                    {
                        "theme":  "places-environment",
                        "term":  "neighborhood",
                        "type":  "noun",
                        "meaning":  "the area where people live near each other",
                        "example":  "My neighborhood has a park and a market.",
                        "tip":  "Good for talking about home and routes.",
                        "emoji":  "🏘️"
                    },
                    {
                        "theme":  "places-environment",
                        "term":  "bridge",
                        "type":  "noun",
                        "meaning":  "a structure that goes over water or a road",
                        "example":  "The bridge connects the two sides of the town.",
                        "tip":  "Common in city and travel topics.",
                        "emoji":  "🌉"
                    },
                    {
                        "theme":  "places-environment",
                        "term":  "valley",
                        "type":  "noun",
                        "meaning":  "low land between hills or mountains",
                        "example":  "Clouds covered the valley this morning.",
                        "tip":  "Pairs well with mountain vocabulary.",
                        "emoji":  "🏞️"
                    },
                    {
                        "theme":  "movement-navigation",
                        "term":  "route",
                        "type":  "noun",
                        "meaning":  "the path from one place to another",
                        "example":  "This route takes us to the station.",
                        "tip":  "Maps and routes often appear together.",
                        "emoji":  "🗺️"
                    },
                    {
                        "theme":  "movement-navigation",
                        "term":  "arrive",
                        "type":  "verb",
                        "meaning":  "reach a place",
                        "example":  "We arrive at school at eight.",
                        "tip":  "The opposite idea is depart or leave.",
                        "emoji":  "📍"
                    },
                    {
                        "theme":  "movement-navigation",
                        "term":  "direction",
                        "type":  "noun",
                        "meaning":  "the way you should go",
                        "example":  "Ask for directions before you walk alone.",
                        "tip":  "Essential for navigation English.",
                        "emoji":  "🧭"
                    },
                    {
                        "theme":  "movement-navigation",
                        "term":  "signal",
                        "type":  "noun",
                        "meaning":  "a sign or light that gives information",
                        "example":  "The traffic signal changed to green.",
                        "tip":  "Useful in transport vocabulary.",
                        "emoji":  "🚦"
                    },
                    {
                        "theme":  "shopping-daily-life",
                        "term":  "receipt",
                        "type":  "noun",
                        "meaning":  "a paper that proves a purchase",
                        "example":  "Keep the receipt after you buy the book.",
                        "tip":  "Great word for real-life shopping English.",
                        "emoji":  "🧾"
                    },
                    {
                        "theme":  "shopping-daily-life",
                        "term":  "delivery",
                        "type":  "noun",
                        "meaning":  "bringing a product to someone",
                        "example":  "The delivery arrives in the afternoon.",
                        "tip":  "Modern daily English uses this a lot.",
                        "emoji":  "📦"
                    },
                    {
                        "theme":  "shopping-daily-life",
                        "term":  "discount",
                        "type":  "noun",
                        "meaning":  "a lower price than usual",
                        "example":  "This shirt has a twenty percent discount.",
                        "tip":  "Very useful for shopping English.",
                        "emoji":  "🏷️"
                    },
                    {
                        "theme":  "shopping-daily-life",
                        "term":  "customer",
                        "type":  "noun",
                        "meaning":  "a person who buys something",
                        "example":  "The customer asked about the price.",
                        "tip":  "Important in market conversations.",
                        "emoji":  "🛍️"
                    },
                    {
                        "theme":  "clothing-style",
                        "term":  "outfit",
                        "type":  "noun",
                        "meaning":  "a full combination of clothes",
                        "example":  "Her outfit is casual and bright.",
                        "tip":  "Useful when combining colors and style.",
                        "emoji":  "✨"
                    },
                    {
                        "theme":  "clothing-style",
                        "term":  "texture",
                        "type":  "noun",
                        "meaning":  "how a material feels",
                        "example":  "The scarf has a soft texture.",
                        "tip":  "Helpful for more advanced description.",
                        "emoji":  "🧶"
                    },
                    {
                        "theme":  "clothing-style",
                        "term":  "fabric",
                        "type":  "noun",
                        "meaning":  "cloth material used to make clothes",
                        "example":  "Cotton is a light fabric for hot days.",
                        "tip":  "Useful when describing clothing quality.",
                        "emoji":  "🪡"
                    },
                    {
                        "theme":  "clothing-style",
                        "term":  "accessory",
                        "type":  "noun",
                        "meaning":  "a small extra item worn with clothes",
                        "example":  "A watch is a useful accessory.",
                        "tip":  "Adds detail to style descriptions.",
                        "emoji":  "💍"
                    },
                    {
                        "theme":  "food-drinks",
                        "term":  "ingredient",
                        "type":  "noun",
                        "meaning":  "one item used to make a dish",
                        "example":  "Milk is an ingredient in the recipe.",
                        "tip":  "Recipes always depend on ingredients.",
                        "emoji":  "🥣"
                    },
                    {
                        "theme":  "food-drinks",
                        "term":  "flavor",
                        "type":  "noun",
                        "meaning":  "the taste of something",
                        "example":  "This tea has a sweet flavor.",
                        "tip":  "Use flavor for food and drinks opinions.",
                        "emoji":  "😋"
                    },
                    {
                        "theme":  "food-drinks",
                        "term":  "menu",
                        "type":  "noun",
                        "meaning":  "a list of food and drinks available",
                        "example":  "Look at the menu before you order.",
                        "tip":  "Very practical restaurant English.",
                        "emoji":  "📋"
                    },
                    {
                        "theme":  "food-drinks",
                        "term":  "portion",
                        "type":  "noun",
                        "meaning":  "an amount of food for one person",
                        "example":  "That portion is large enough to share.",
                        "tip":  "Good for talking about quantity.",
                        "emoji":  "🍽️"
                    },
                    {
                        "theme":  "nature-weather",
                        "term":  "forecast",
                        "type":  "noun",
                        "meaning":  "a report about future weather",
                        "example":  "The forecast says rain tomorrow.",
                        "tip":  "Very useful with weather vocabulary.",
                        "emoji":  "🌦️"
                    },
                    {
                        "theme":  "nature-weather",
                        "term":  "habitat",
                        "type":  "noun",
                        "meaning":  "the natural home of an animal",
                        "example":  "The ocean is the dolphin\u0027s habitat.",
                        "tip":  "Link animals with where they live.",
                        "emoji":  "🐾"
                    },
                    {
                        "theme":  "nature-weather",
                        "term":  "storm",
                        "type":  "noun",
                        "meaning":  "bad weather with strong wind or rain",
                        "example":  "The storm made the sky very dark.",
                        "tip":  "Strong weather word for speaking practice.",
                        "emoji":  "⛈️"
                    },
                    {
                        "theme":  "nature-weather",
                        "term":  "temperature",
                        "type":  "noun",
                        "meaning":  "how hot or cold something is",
                        "example":  "The temperature dropped at night.",
                        "tip":  "Essential for weather descriptions.",
                        "emoji":  "🌡️"
                    },
                    {
                        "theme":  "culture-leisure",
                        "term":  "festival",
                        "type":  "noun",
                        "meaning":  "a large cultural celebration",
                        "example":  "The city hosts a music festival every year.",
                        "tip":  "Excellent word for culture topics.",
                        "emoji":  "🎪"
                    },
                    {
                        "theme":  "culture-leisure",
                        "term":  "audience",
                        "type":  "noun",
                        "meaning":  "the people watching a performance",
                        "example":  "The audience clapped after the song.",
                        "tip":  "Pairs well with performance.",
                        "emoji":  "👏"
                    },
                    {
                        "theme":  "culture-leisure",
                        "term":  "instrument",
                        "type":  "noun",
                        "meaning":  "a tool used to make music",
                        "example":  "The guitar is a popular instrument.",
                        "tip":  "Useful in music and arts topics.",
                        "emoji":  "🎻"
                    },
                    {
                        "theme":  "culture-leisure",
                        "term":  "perform",
                        "type":  "verb",
                        "meaning":  "play music, act or present for people",
                        "example":  "They perform on stage every weekend.",
                        "tip":  "Connect it with audience and festival.",
                        "emoji":  "🎤"
                    },
                    {
                        "theme":  "tools-objects",
                        "term":  "material",
                        "type":  "noun",
                        "meaning":  "what an object is made of",
                        "example":  "Glass is the material of the bottle.",
                        "tip":  "Use it to describe objects clearly.",
                        "emoji":  "🧱"
                    },
                    {
                        "theme":  "tools-objects",
                        "term":  "function",
                        "type":  "noun",
                        "meaning":  "the job something is meant to do",
                        "example":  "The function of a lamp is to give light.",
                        "tip":  "Useful in technical descriptions.",
                        "emoji":  "⚙️"
                    },
                    {
                        "theme":  "tools-objects",
                        "term":  "device",
                        "type":  "noun",
                        "meaning":  "an object made for a special purpose",
                        "example":  "This device helps measure temperature.",
                        "tip":  "Common in object descriptions.",
                        "emoji":  "🔧"
                    },
                    {
                        "theme":  "tools-objects",
                        "term":  "repair",
                        "type":  "verb",
                        "meaning":  "fix something that is broken",
                        "example":  "We repair the lamp before using it again.",
                        "tip":  "Useful in practical English.",
                        "emoji":  "🛠️"
                    },
                    {
                        "theme":  "technology",
                        "term":  "network",
                        "type":  "noun",
                        "meaning":  "a group of connected systems",
                        "example":  "The school network is offline.",
                        "tip":  "Works in internet and system topics.",
                        "emoji":  "🖧"
                    },
                    {
                        "theme":  "technology",
                        "term":  "innovation",
                        "type":  "noun",
                        "meaning":  "a new useful idea or invention",
                        "example":  "Robots are a sign of innovation.",
                        "tip":  "Great word for future-facing English.",
                        "emoji":  "🚀"
                    },
                    {
                        "theme":  "technology",
                        "term":  "update",
                        "type":  "verb",
                        "meaning":  "bring software or information to a newer version",
                        "example":  "Update the app before class.",
                        "tip":  "Very common in digital life.",
                        "emoji":  "⬆️"
                    },
                    {
                        "theme":  "technology",
                        "term":  "storage",
                        "type":  "noun",
                        "meaning":  "space where digital files are kept",
                        "example":  "The phone storage is almost full.",
                        "tip":  "Useful with devices and apps.",
                        "emoji":  "💾"
                    },
                    {
                        "theme":  "concepts-academic",
                        "term":  "reason",
                        "type":  "noun",
                        "meaning":  "the cause that explains something",
                        "example":  "What is the reason for your answer?",
                        "tip":  "Good for academic speaking.",
                        "emoji":  "🧠"
                    },
                    {
                        "theme":  "concepts-academic",
                        "term":  "result",
                        "type":  "noun",
                        "meaning":  "what happens after an action",
                        "example":  "Practice leads to a better result.",
                        "tip":  "Reason and result work well together.",
                        "emoji":  "🏁"
                    },
                    {
                        "theme":  "concepts-academic",
                        "term":  "evidence",
                        "type":  "noun",
                        "meaning":  "facts or details that support an idea",
                        "example":  "Use evidence to explain your opinion.",
                        "tip":  "Excellent for academic responses.",
                        "emoji":  "📚"
                    },
                    {
                        "theme":  "concepts-academic",
                        "term":  "conclusion",
                        "type":  "noun",
                        "meaning":  "the final idea reached after thinking",
                        "example":  "Your conclusion should match the evidence.",
                        "tip":  "Important in formal speaking and writing.",
                        "emoji":  "🎯"
                    }
                ]
}
;

const STORAGE_KEYS = {
    activeUser: 'everest_active_user',
    users: 'everest_temp_users',
    progress: 'everest_dashboard_progress',
    settings: 'everest_dashboard_settings',
    customWords: 'everest_dashboard_custom_words',
    wordEdits: 'everest_dashboard_word_edits',
    hiddenWords: 'everest_dashboard_hidden_words',
    controlWordDraft: 'everest_control_word_draft'
};

const SESSION_MS = 60 * 60 * 1000;
const THEME_ICONS = {
    'basic-communication': 'assets/icons/Communication.png',
    'grammar-language': 'assets/icons/Grammar.png',
    'human-body-identity': 'assets/icons/Body.png',
    'personal-social-life': 'assets/icons/Personal.png',
    'education-work': 'assets/icons/Education.png',
    'places-environment': 'assets/icons/Places.png',
    'movement-navigation': 'assets/icons/Travel.png',
    'shopping-daily-life': 'assets/icons/Daily.png',
    'clothing-style': 'assets/icons/Style.png',
    'food-drinks': 'assets/icons/Food.png',
    'nature-weather': 'assets/icons/Weather.png',
    'culture-leisure': 'assets/icons/Culture.png',
    'tools-objects': 'assets/icons/Tools.png',
    technology: 'assets/icons/Technology.png',
    'concepts-academic': 'assets/icons/Colors.png'

};

const EVEREST_LINES = {
    success: [
        'The ridge just opened for you.',
        'It is cold at the top, but that answer was warm.',
        'Snow on the summit, fire in your progress.',
        'That step held. Keep climbing.'
    ],
    error: [
        'Thin air happens. Reset your footing and try again.',
        'The trail slipped there. The next step can hold.',
        'A little ice on the route. Read the clue and climb again.',
        'The summit is patient. Take another pass.'
    ],
    info: [
        'Everest likes calm focus and clean repetitions.',
        'Climb one precise answer at a time.',
        'The summit rewards consistency more than speed.',
        'Every route becomes clearer after a few steps.'
    ]
};


const ui = {
    en: {
        welcome: 'Welcome, {name}.',
        subtitle: 'Build points, clear themed stages, and keep your route moving toward fluency.',
        points: 'Points', wins: 'Wins', losses: 'Loses', time: 'Time',
        summitChoice: 'Summit Choice', summitTyping: 'Summit Typing', summitMatch: 'Word Match', summitContext: 'Context Trail',
        chooseEnglish: 'Choose the English word for "{word}".',
        typeEnglish: 'Type the English word for "{word}".',
        matchPairPrompt: 'Choose the emoji that best represents "{word}".',
        matchPairHelp: 'Read the word card on the left, then choose the emoji path on the right that matches it best.',
        matchSignalLabel: 'Word card',
        matchEmojiLabel: 'Emoji route',
        challengeWord: 'Target word',
        matchSignalStep: 'Word focus',
        matchEmojiStep: 'Choose the best emoji',
        matchSelectionIdle: 'Choose one emoji route to answer.',
        matchSelectionSignal: 'Card ready',
        matchSelectionEmoji: 'Meaning selected',
        matchSignalPending: 'Word ready',
        matchMeaningPending: 'Emoji pending',
        contextPrompt: 'Complete the trail sentence with the word that fits best.',
        contextHelp: 'Read the sentence, follow the clue, and choose the English word that completes the context.',
        contextBadge: 'Context sentence',
        contextBlank: 'Missing word',
        contextChoiceStep: 'Choose the best word',
        contextClueLabel: 'Trail clue',
        hintPrefix: 'Clue', examplePrefix: 'Trail use',
        idleTitle: 'Base camp ready.',
        idleText: 'It is cold at the top, but your next answer can warm the route.',
        correctTitle: 'Clean footing.', wrongTitle: 'Another step is waiting.', timeoutTitle: 'Time froze on the ridge.',
        stageClear: 'Stage clear', stageRetry: 'Stage needs one more pass',
        nextChallenge: 'Next challenge', checkAnswer: 'Check answer', typePlaceholder: 'Type the answer in English',
        stagePoints: 'Stage points', accuracy: 'Accuracy', routeFocus: 'Route focus',
        startStage: 'Start current stage', replay: 'Replay stage', continue: 'Continue climb',
        openLibrary: 'Open library', focusRoute: 'Focus current route', searchThemes: 'Search routes, games or themes',
        searchLibrary: 'Search a term, tip or theme', topRidge: 'Top 20 ridge', quickOptions: 'Quick options',
        darkMode: 'Dark mode', lightMode: 'Light mode', language: 'Language', sound: 'Sound', voice: 'Voice', animations: 'Animations', options: 'Options', logout: 'Logout',
        statusOn: 'On', statusOff: 'Off',
        gameMode: 'Game mode',
        play: 'Play', select: 'Select', edit: 'Edit', allThemes: 'All themes', activeClimber: 'Active climber',
        coursePending: 'Course pending', routePending: 'Route pending',
        themeClearedLabel: '{count}/3 cleared',
        openDeckTitle: 'Open {theme} deck',
        hideDeckTitle: 'Hide {theme} deck',
        openDeckText: 'Current route: {theme}. Open the deck when you want the full map.',
        hideDeckText: 'The sidebar already keeps the fast route switcher ready. Close this deck to reduce visual weight.',
        themeStagesTitle: '{theme} stages',
        stageBest: '{value}% best',
        stageClears: '{value} clears',
        youHere: 'You are climbing here', languageHelp: 'Switch the Everest interface between English and Spanish.',
        noLeaderboard: 'Only active climbers appear here for this 1-hour pass.',
        noExplorer: 'Open a route and Everest will surface themed terms here.',
        noThemeResults: 'No routes matched that search.',
        noChallenge: 'Pick a stage and start the climb to receive your first prompt.',
        noUser: 'No active climb pass was found. Everest created a temporary guest ridge.',
        logoutDone: 'Your climb pass was closed. See you on the next ascent.',
        timeoutText: 'Time is up. Try the next one.',
        rankLine: 'Current ridge rank: #{rank}', rankUnknown: 'Rank will appear after the leaderboard settles.',
        topRoute: 'Current route', stageBadge: 'Stage {stage}', pointsBadge: '{points} clear bonus',
        clearBonus: 'Clear bonus',
        learn: 'Learn',
        assess: 'Assess',
        startStageShort: 'Start stage',
        learnTitle: 'Learn before the climb',
        learnText: 'Review the route terms, swipe through each placeholder card, and take your notes before Word Match begins.',
        learnNext: 'Next card',
        learnPrevious: 'Previous',
        learnStartPlay: 'Start Word Match',
        learnProgress: '{current} / {total} cards',
        learnPlaceholder: 'Image placeholder',
        learnSwipeHint: 'Tap or swipe to move through the route cards.',
        assessTitle: 'Assess the route',
        assessText: 'Use the answer bank and write each English word beside its emoji.',
        assessAnswers: 'Answer bank',
        assessCheck: 'Check assessment',
        assessRetry: 'Reset assessment',
        assessPlaceholder: 'Write the English word',
        assessScore: 'Assessment score',
        assessPrompt: 'Complete the ten emoji routes with the correct English words.',
        modeBlockTitle: 'Game mode', modeBlockText: 'Keep the original Everest spirit, but choose how you want to answer.',
        animationBlockTitle: 'Dashboard motion', animationBlockText: 'Keep Everest fully animated, or reduce motion when a device needs a lighter experience.',
        themeBlockTitle: 'Summit look', themeBlockText: 'Switch between light and dark atmosphere without losing clarity.',
        audioBlockTitle: 'Climb support', audioBlockText: 'Use sound and voice when you want extra feedback on the route.',
        resultWinText: 'You cleared the stage and pushed your climb forward.',
        resultLoseText: 'The route resisted this time, but the path is clearer now.',
        wordTermPlaceholder: 'glacier',
        wordTypePlaceholder: 'noun',
        wordMeaningPlaceholder: 'glaciar',
        wordExamplePlaceholder: 'The glacier is melting slowly.',
        wordTipPlaceholder: 'Use it for ice landscapes and cold nature topics.',
        themeChallenge: 'Theme challenge',
        appTitle: 'Everest - Climb to Fluency',
        brandSubtitle: 'Climb to Fluency',
        loadingPreparing: 'Preparing the ridge. Your climb is almost ready.',
        routesLabel: 'Routes',
        themeMountainMap: 'Theme mountain map',
        everestNote: 'Everest note',
        summitDashboard: 'Summit dashboard',
        currentAscent: 'Current ascent',
        sessionLabel: 'Session',
        activeRouteLabel: 'Active route',
        climberProfile: 'Climber profile',
        ridgeRankLabel: 'Ridge rank',
        top20Pending: 'Top 20 ridge pending',
        stageRoutes: 'Stage routes',
        stageRouteBoard: 'Stage route board',
        stageRouteBoardText: 'Open the route list, choose one stage, then jump into the challenge.',
        stageStep1: '1. Select a stage',
        stageStep2: '2. Press play',
        stageStep3: '3. Climb for points',
        themeDeck: 'Theme deck',
        chooseRouteDeck: 'Choose the route you want to climb',
        deckGuide1: 'Use the sidebar for fast switching',
        deckGuide2: 'Open this deck only when you want the full route map',
        ridgeBoard: 'Ridge board',
        liveLeaderboard: 'Live leaderboard',
        openTop20: 'Open top 20',
        exploreNatively: 'Explore natively',
        englishExplorer: 'English explorer',
        explorerPreview: 'Explorer preview',
        explorerPreviewText: 'Keep this folded and open the full library from the header when you need depth.',
        climbControls: 'Climb controls',
        controlsPreview: 'Controls preview',
        controlsPreviewText: 'Use the header button for the full options panel or unfold this quick control strip.',
        leaderboardModalTitle: 'Everest leaderboard',
        leaderboardModalText: 'Watch the summit shift in real time as climbers earn points, wins and time.',
        rankHeader: 'Rank',
        courseHeader: 'Course',
        profileNameHeader: 'Profile & Name',
        nativeLearning: 'Native learning',
        explorerModalTitle: 'Everest English explorer',
        explorerModalText: 'Explore themed words, meanings and examples before jumping back into the climb.',
        searchThemePlaceholder: 'Search a theme...',
        explorerThemeList: 'Explorer theme list',
        summitControls: 'Summit controls',
        summitControlsText: 'Shape the route, language, atmosphere and advanced control tools from one clear command point.',
        closeLeaderboard: 'Close leaderboard',
        closeExplorer: 'Close explorer',
        closeOptions: 'Close options',
        clearThemeSearch: 'Clear theme search',
        clearExplorerSearch: 'Clear explorer search',
        toggleSidebar: 'Toggle sidebar',
        refreshEverest: 'Refresh Everest'
    }
};

const state = {
    themes: [], baseLibrary: [], library: [], settings: null, user: null, progress: null,
    activeThemeId: null, activeStageId: 1, searchTerm: '', explorerSearch: '', explorerTheme: 'all',
    stageLive: false, questions: [], questionIndex: 0, currentQuestion: null, questionResolved: false,
    secondsLeft: 15, timerId: null, stageStartedAt: 0, stagePoints: 0, stageCorrect: 0, stageWrong: 0,
    streak: 0, bestStreak: 0, latestAccuracy: 0, matchSelection: { signal: '', emoji: '' }, lastResolvedAnswer: '',
    challengePhase: 'idle', learnDeck: [], learnIndex: 0, learnTouchStartX: 0,
    assessItems: [], assessBank: [], assessAnswers: {}, assessChecked: false, pendingResultSummary: null,
    stageTapMeta: { id: 0, time: 0 },
    controlModeUnlocked: false, controlManagedUserId: '', controlManagedUserIds: [], controlManageAllUsers: false, controlManagedSelectionTouched: false, controlWordDraft: readStorage(STORAGE_KEYS.controlWordDraft, null), controlWordPanelOpen: false, controlEmojiPanelOpen: false, optionPulseKey: '', optionPulseTimer: null,
    sharedLeaderboard: []
};

const elements = {
    appShell: document.getElementById('appShell'), sidebar: document.getElementById('sidebar'), sidebarToggle: document.getElementById('sidebarToggle'),
    sidebarBrand: document.querySelector('.sidebar__brand'),
    sidebarSearch: document.getElementById('sidebarSearch'), themeSearchInput: document.getElementById('themeSearchInput'), themeSearchClear: document.getElementById('themeSearchClear'), themeNav: document.getElementById('themeNav'), themeGrid: document.getElementById('themeGrid'),
    stageList: document.getElementById('stageList'), loadingScreen: document.getElementById('loadingScreen'), loadingMessage: document.getElementById('loadingMessage'),
    welcomeTitle: document.getElementById('welcomeTitle'), welcomeSubtitle: document.getElementById('welcomeSubtitle'), sessionCountdown: document.getElementById('sessionCountdown'),
    activeThemeName: document.getElementById('activeThemeName'), activeModeLabel: document.getElementById('activeModeLabel'), profileAvatar: document.getElementById('profileAvatar'),
    profileEmoji: document.getElementById('profileEmoji'), profileName: document.getElementById('profileName'), profileCourse: document.getElementById('profileCourse'),
    profileRankline: document.getElementById('profileRankline'), metaPoints: document.getElementById('metaPoints'), metaWins: document.getElementById('metaWins'),
    metaLosses: document.getElementById('metaLosses'), metaTime: document.getElementById('metaTime'),
    stageSectionTitle: document.getElementById('stageSectionTitle'), stageThemeFocus: document.getElementById('stageThemeFocus'), gameCard: document.getElementById('gameCard'), gameThemeTitle: document.getElementById('gameThemeTitle'),
    stageJourney: document.getElementById('stageJourney'),
    gameThemeDescription: document.getElementById('gameThemeDescription'), questionCounter: document.getElementById('questionCounter'), timerBadge: document.getElementById('timerBadge'),
    streakBadge: document.getElementById('streakBadge'), progressBar: document.getElementById('progressBar'), challengeVisual: document.getElementById('challengeVisual'), challengeEmoji: document.getElementById('challengeEmoji'),
    challengeTypeLabel: document.getElementById('challengeTypeLabel'), challengePrompt: document.getElementById('challengePrompt'), challengeHint: document.getElementById('challengeHint'),
    challengeExample: document.getElementById('challengeExample'), gameFeedback: document.getElementById('gameFeedback'), feedbackTitle: document.getElementById('feedbackTitle'),
    feedbackText: document.getElementById('feedbackText'), typingForm: document.getElementById('typingForm'), typingInput: document.getElementById('typingInput'),
    typingSubmitButton: document.getElementById('typingSubmitButton'), choiceGrid: document.getElementById('choiceGrid'), stagePointsLabel: document.getElementById('stagePointsLabel'),
    stageAccuracyLabel: document.getElementById('stageAccuracyLabel'), nextQuestionButton: document.getElementById('nextQuestionButton'), resetStageButton: document.getElementById('resetStageButton'),
    leaderboardPreview: document.getElementById('leaderboardPreview'), leaderboardTableBody: document.getElementById('leaderboardTableBody'), explorerFeatured: document.getElementById('explorerFeatured'),
    explorerGrid: document.getElementById('explorerGrid'), explorerSearchInput: document.getElementById('explorerSearchInput'), explorerSearchClear: document.getElementById('explorerSearchClear'), explorerThemeSelect: document.getElementById('explorerThemeSelect'),
    explorerThemeSelectShell: document.getElementById('explorerThemeSelectShell'), explorerThemeTrigger: document.getElementById('explorerThemeTrigger'),
    explorerThemeTriggerLabel: document.getElementById('explorerThemeTriggerLabel'), explorerThemeDropdown: document.getElementById('explorerThemeDropdown'),
    explorerThemeSearch: document.getElementById('explorerThemeSearch'), explorerThemeOptions: document.getElementById('explorerThemeOptions'),
    quickOptions: document.getElementById('quickOptions'), optionsSections: document.getElementById('optionsSections'), toastStack: document.getElementById('toastStack'),
    sidebarSupportTitle: document.getElementById('sidebarSupportTitle'), sidebarSupportText: document.getElementById('sidebarSupportText'),
    heroLearnButton: document.getElementById('heroLearnButton'), heroStartButton: document.getElementById('heroStartButton'), heroAssessButton: document.getElementById('heroAssessButton'),
    heroExploreButton: document.getElementById('heroExploreButton'), scrollThemeIntoViewButton: document.getElementById('scrollThemeIntoViewButton'),
    themeDeckToggle: document.getElementById('themeDeckToggle'), themeDeckBody: document.getElementById('themeDeckBody'),
    themeDeckToggleTitle: document.getElementById('themeDeckToggleTitle'), themeDeckToggleText: document.getElementById('themeDeckToggleText'),
    stageToggle: document.getElementById('stageToggle'), stageBody: document.getElementById('stageBody'),
    explorerToggle: document.getElementById('explorerToggle'), explorerBody: document.getElementById('explorerBody'),
    optionsToggle: document.getElementById('optionsToggle'), optionsBody: document.getElementById('optionsBody'),
    openExplorerInlineButton: document.getElementById('openExplorerInlineButton'), openLeaderboardInlineButton: document.getElementById('openLeaderboardInlineButton'),
    themeModeQuickToggle: document.getElementById('themeModeQuickToggle'), leaderboardButton: document.getElementById('leaderboardButton'), explorerButton: document.getElementById('explorerButton'),
    optionsButton: document.getElementById('optionsButton'), logoutButton: document.getElementById('logoutButton'), leaderboardModal: document.getElementById('leaderboardModal'),
    explorerModal: document.getElementById('explorerModal'), optionsModal: document.getElementById('optionsModal'), resultModal: document.getElementById('resultModal'),
    resultIcon: document.getElementById('resultIcon'), resultBadge: document.getElementById('resultBadge'), resultTitle: document.getElementById('resultTitle'),
    resultSubtitle: document.getElementById('resultSubtitle'), resultStats: document.getElementById('resultStats'), resultReplayButton: document.getElementById('resultReplayButton'),
    resultContinueButton: document.getElementById('resultContinueButton')
};

function readStorage(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
        console.error(`Failed to read ${key}`, error);
        return fallback;
    }
}

function writeStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error(`Failed to write ${key}`, error);
    }
}

function sortLeaderboardEntries(a, b) {
    return b.points - a.points || b.wins - a.wins || a.losses - b.losses || a.createdAt - b.createdAt;
}

function normalizeLeaderboardEntry(entry = {}) {
    return {
        ...entry,
        points: Number(entry.points || 0),
        wins: Number(entry.wins || 0),
        losses: Number(entry.losses || 0),
        totalPlayMs: Number(entry.totalPlayMs || 0),
        createdAt: Number(entry.createdAt || 0),
        updatedAt: Number(entry.updatedAt || 0),
        expiresAt: Number(entry.expiresAt || 0),
        hiddenFromLeaderboard: Boolean(entry.hiddenFromLeaderboard)
    };
}

function getCurrentUserLeaderboardEntry() {
    if (!state.user || !state.progress) return null;

    return normalizeLeaderboardEntry({
        ...state.user,
        points: state.progress.points,
        wins: state.progress.wins,
        losses: state.progress.losses,
        totalPlayMs: state.progress.totalPlayMs,
        lastPlayedTheme: state.progress.lastPlayedTheme,
        leaderboardVisible: hasRecordedResults({
            points: state.progress.points,
            wins: state.progress.wins,
            losses: state.progress.losses,
            totalPlayMs: state.progress.totalPlayMs
        }),
        updatedAt: Number(state.user.updatedAt || Date.now())
    });
}

function hasRecordedResults(entry = {}) {
    return Number(entry.points || 0) > 0
        || Number(entry.wins || 0) > 0
        || Number(entry.losses || 0) > 0
        || Number(entry.totalPlayMs || 0) > 0;
}

function isLeaderboardVisible(entry = {}) {
    if (typeof entry.leaderboardVisible === 'boolean') {
        return entry.leaderboardVisible;
    }

    return hasRecordedResults(entry);
}

function buildSharedLeaderboardPayload(user) {
    const source = normalizeLeaderboardEntry(user);
    return {
        username: source.username || '',
        usernameNormalized: source.usernameNormalized || getUserId(source),
        profileEmoji: source.profileEmoji || '\uD83E\uDDE0',
        profileColor: source.profileColor || '#4b74f0',
        course: source.course || '',
        points: source.points,
        wins: source.wins,
        losses: source.losses,
        totalPlayMs: source.totalPlayMs,
        lastPlayedTheme: source.lastPlayedTheme || null,
        leaderboardVisible: isLeaderboardVisible(source),
        createdAt: source.createdAt || Date.now(),
        expiresAt: source.expiresAt || (Date.now() + SESSION_MS),
        hiddenFromLeaderboard: Boolean(source.hiddenFromLeaderboard),
        updatedAt: Date.now()
    };
}

function syncCurrentUserFromSharedRecord() {
    return;
}

async function cleanupExpiredSharedLeaderboard() {
    return;
}

function refreshSharedUi() {
    renderLeaderboard();
    renderProfile();
    if (!elements.optionsModal.hidden) {
        refreshManagedUserPanel();
    }
}

function subscribeToSharedLeaderboard() {
    return;
}

function setupSharedLeaderboard() {
    state.sharedLeaderboard = [];
}

async function syncSharedLeaderboardUser(user) {
    if (!user) return;
    const nextEntry = buildSharedLeaderboardPayload(user);
    const userId = getUserId(nextEntry);
    state.sharedLeaderboard = [
        ...state.sharedLeaderboard.filter((entry) => getUserId(entry) !== userId),
        nextEntry
    ];
}

async function expireSharedLeaderboardUser(userId, overrides = {}) {
    if (!userId) return;
    state.sharedLeaderboard = state.sharedLeaderboard.map((entry) => (
        getUserId(entry) === userId
            ? { ...entry, expiresAt: Date.now() - 1000, hiddenFromLeaderboard: true, updatedAt: Date.now(), ...overrides }
            : entry
    ));
}

async function deleteSharedLeaderboardUser(userId) {
    if (!userId) return;
    state.sharedLeaderboard = state.sharedLeaderboard.filter((entry) => getUserId(entry) !== userId);
}

function normalizeWord(value) {
    return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();
}

function slugifyAssetName(value) {
    return normalizeWord(value).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function repairPotentialMojibake(value) {
    const text = String(value || '');
    if (!text || !/[ÃÂâð]/.test(text)) return text;

    try {
        const bytes = Uint8Array.from(Array.from(text), (character) => character.charCodeAt(0) & 0xff);
        const decoded = new TextDecoder('utf-8').decode(bytes);
        return decoded && !decoded.includes('\uFFFD') ? decoded : text;
    } catch (error) {
        return text;
    }
}

function randomFrom(list) { return list[Math.floor(Math.random() * list.length)]; }
function shuffle(list) {
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function t(key, replacements = {}) {
    let text = ui.en[key] || key;
    Object.entries(replacements).forEach(([token, value]) => { text = text.replace(`{${token}}`, value); });
    return text;
}

function tg(key, replacements = {}) {
    let text = ui.en[key] || key;
    Object.entries(replacements).forEach(([token, value]) => { text = text.replace(`{${token}}`, value); });
    return text;
}

function tc(key, replacements = {}) {
    return t(key, replacements);
}

function getStatusLabel(isActive) {
    return isActive ? t('statusOn') : t('statusOff');
}

function getGameModeLabel(mode = 'match') {
    return t('summitMatch');
}

function getGameModeLabelEnglish(mode = 'match') {
    return tg('summitMatch');
}

function getThemeMatchSignalEmoji(themeId = state.activeThemeId) {
    return THEME_MATCH_SIGNAL_EMOJIS[themeId] || '\uD83E\uDDED';
}

function getOptionStatusMarkup(label, isActive) {
    return `${label} <span class="toggle-pill__status">${getStatusLabel(isActive)}</span>`;
}

function formatDuration(ms) {
    const totalSeconds = Math.max(0, Math.floor(ms / 1000));
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function formatSession(ms) {
    const safe = Math.max(0, ms);
    const minutes = Math.floor(safe / 60000);
    const seconds = Math.floor((safe % 60000) / 1000);
    return `${minutes}m ${String(seconds).padStart(2, '0')}s left`;
}

function getUserId(user) { return user?.usernameNormalized || normalizeWord(user?.username || 'guest'); }
function getDefaultSettings() { return { soundOn: true, voiceOn: false, themeMode: 'light', gameMode: 'match', animationsOn: false }; }
function getDefaultProgress() { return { points: 0, wins: 0, losses: 0, totalPlayMs: 0, lastPlayedTheme: null, stageResults: {} }; }

const THEME_MATCH_SIGNAL_EMOJIS = {
    'basic-communication': '\uD83D\uDCAC',
    'grammar-language': '\uD83E\uDDE9',
    'human-body-identity': '\uD83E\uDDD1',
    'personal-social-life': '\uD83D\uDC65',
    'education-work': '\uD83C\uDF93',
    'places-environment': '\uD83D\uDCCD',
    'movement-navigation': '\uD83E\uDDED',
    'shopping-daily-life': '\uD83D\uDECD\uFE0F',
    'clothing-style': '\uD83D\uDC57',
    'food-drinks': '\uD83C\uDF7D\uFE0F',
    'nature-weather': '\uD83C\uDF26\uFE0F',
    'culture-leisure': '\uD83C\uDFAD',
    'tools-objects': '\uD83E\uDDF0',
    technology: '\uD83D\uDCBB',
    'concepts-academic': '\uD83D\uDCD8'
};

const LEARN_IMAGE_EXTENSIONS = ['png', 'jpg', 'jpeg', 'webp', 'avif'];
const LEARN_IMAGE_CACHE = new Map();
const LEARN_IMAGE_THEME_FOLDERS = {
    'basic-communication': '1. Basic Communication',
    'grammar-language': '2. Grammar & Language',
    'human-body-identity': '3. Human Body & Identity',
    'personal-social-life': '4. Personal & Social Life',
    'education-work': '5. Education & Work',
    'places-environment': '6. Places & Environment',
    'movement-navigation': '7. Movement & Navegation',
    'shopping-daily-life': '8. Shopping & Daily Life',
    'clothing-style': '9. Clothing & Style',
    'food-drinks': '10. Food & Drinks',
    'nature-weather': '11. Nature & Weather',
    'culture-leisure': '12. Culture & Leisure',
    'tools-objects': '13. Tools & Objects',
    technology: '14. Technology',
    'concepts-academic': '15. Concepts & Academic'
};
const LEARN_IMAGE_STAGE_FOLDERS = {
    'basic-communication': { 1: '1. Trail Talk', 2: '2. Quick Replies', 3: '3. Social Spark' },
    'grammar-language': { 1: '1. Action Ridge', 2: '2. Describe the view', 3: '3. Logic Steps' },
    'human-body-identity': { 1: '1. Body Basics', 2: '2. Feeling Weather', 3: '3. Who you are' },
    'personal-social-life': { 1: '1. Home Rythm', 2: '2. Social Moments', 3: '3. Daily Loop' },
    'education-work': { 1: '1. Classroom Camp', 2: '2. Career Ridge', 3: '3. Skill Summit' },
    'places-environment': { 1: '1. Nearby Places', 2: '2. Landscape Trail', 3: '3. World View' },
    'movement-navigation': { 1: '1. Move Now', 2: '2. Transport Line', 3: '3. Route Sense' },
    'shopping-daily-life': { 1: '1. Handy Pack', 2: '2. Market Works', 3: '3. Routine Shelf' },
    'clothing-style': { 1: '1. Closet Base', 2: '2. Style Notes', 3: '3. Outfit Finish' },
    'food-drinks': { 1: '1. Kitchen Base', 2: '2. Favorite Meals', 3: '3. Menu Peak' },
    'nature-weather': { 1: '1. Sky Signals', 2: '2. Wild Friends', 3: '3. Earth Scale' },
    'culture-leisure': { 1: '1. Free Time', 2: '2. Sport Pulse', 3: '3. Creative Peak' },
    'tools-objects': { 1: '1. Useful Basics', 2: '2. Tool Bench', 3: '3. Material Lab' },
    technology: { 1: '1. Device Deck', 2: '2. Digital Trail', 3: '3. Future Lab' },
    'concepts-academic': { 1: '1. Size and Time', 2: '2. Quality Markers', 3: '3. Reason Path' }
};

function pruneUsers() {
    const now = Date.now();
    const users = readStorage(STORAGE_KEYS.users, []).filter((user) => user && user.expiresAt > now);
    writeStorage(STORAGE_KEYS.users, users);
    return users;
}

function loadSettings() {
    const stored = readStorage(STORAGE_KEYS.settings, {});
    state.settings = {
        ...getDefaultSettings(),
        soundOn: stored.soundOn ?? true,
        voiceOn: stored.voiceOn ?? false,
        themeMode: stored.themeMode === 'dark' ? 'dark' : 'light'
    };
    document.body.dataset.themeMode = state.settings.themeMode;
}

function saveSettings() {
    writeStorage(STORAGE_KEYS.settings, {
        soundOn: state.settings.soundOn,
        voiceOn: state.settings.voiceOn,
        themeMode: state.settings.themeMode
    });
    document.body.dataset.themeMode = state.settings.themeMode;
}

function loadProgress() {
    const all = readAllProgress();
    state.progress = { ...getDefaultProgress(), ...(all[getUserId(state.user)] || {}) };
}

function saveProgress() {
    const all = readAllProgress();
    all[getUserId(state.user)] = state.progress;
    writeAllProgress(all);
    void syncUserRoster();
}

function syncUserRoster() {
    const users = pruneUsers();
    const merged = {
        ...state.user,
        points: state.progress.points,
        wins: state.progress.wins,
        losses: state.progress.losses,
        totalPlayMs: state.progress.totalPlayMs,
        lastPlayedTheme: state.progress.lastPlayedTheme,
        leaderboardVisible: hasRecordedResults({
            points: state.progress.points,
            wins: state.progress.wins,
            losses: state.progress.losses,
            totalPlayMs: state.progress.totalPlayMs
        }),
        updatedAt: Date.now()
    };
    const index = users.findIndex((entry) => getUserId(entry) === getUserId(state.user));
    if (index >= 0) users[index] = { ...users[index], ...merged }; else users.push(merged);
    writeStorage(STORAGE_KEYS.users, users);
    syncActiveUserRecord(merged);
    return syncSharedLeaderboardUser(merged);
}

function bootstrapUser() {
    pruneUsers();
    const active = readStorage(STORAGE_KEYS.activeUser, null);
    if (!active || active.expiresAt <= Date.now()) {
        if (active) {
            const expiredUserId = getUserId(active);
            const users = pruneUsers().filter((user) => getUserId(user) !== expiredUserId);
            writeStorage(STORAGE_KEYS.users, users);
            const allProgress = readAllProgress();
            delete allProgress[expiredUserId];
            writeAllProgress(allProgress);
            state.sharedLeaderboard = state.sharedLeaderboard.filter((user) => getUserId(user) !== expiredUserId);
            void deleteSharedLeaderboardUser(expiredUserId);
        }
        localStorage.removeItem(STORAGE_KEYS.activeUser);
        window.location.href = LOGIN_FALLBACK_URL;
        return false;
    }

    state.user = active;
    loadProgress();
    void syncUserRoster();
    return true;
}

function readAllProgress() {
    return readStorage(STORAGE_KEYS.progress, {});
}

function writeAllProgress(allProgress) {
    writeStorage(STORAGE_KEYS.progress, allProgress);
}

function syncActiveUserRecord(updatedUser) {
    if (getUserId(updatedUser) !== getUserId(state.user)) return;
    state.user = { ...state.user, ...updatedUser };
    writeStorage(STORAGE_KEYS.activeUser, state.user);
}

function getExplorerWordId(entry) {
    if (!entry) return '';
    if (entry.id) return entry.id;
    return `base:${normalizeWord(entry.theme)}::${normalizeWord(entry.term)}::${normalizeWord(entry.type)}::${normalizeWord(entry.meaning)}`;
}

function buildExplorerWordEntry(payload, existingId = '') {
    const entry = {
        theme: payload.theme,
        term: cleanControlText(payload.term, 80),
        type: cleanControlText(payload.type, 40),
        meaning: cleanControlText(payload.meaning, 140),
        example: cleanControlText(payload.example, 180),
        tip: cleanControlText(payload.tip, 120),
        emoji: cleanControlText(payload.emoji, 8) || '\uD83D\uDCD8'
    };

    if (existingId) {
        entry.id = existingId;
    }

    return entry;
}

function ensureCustomWordIds(customWords = []) {
    let changed = false;
    const normalized = customWords.map((entry) => {
        if (entry && entry.id) return entry;
        changed = true;
        return { ...entry, id: `custom_${Date.now()}_${Math.random().toString(16).slice(2, 10)}` };
    });

    if (changed) {
        writeStorage(STORAGE_KEYS.customWords, normalized);
    }

    return normalized;
}

function refreshLibraryFromStorage() {
    const customWords = ensureCustomWordIds(readStorage(STORAGE_KEYS.customWords, []));
    const wordEdits = readStorage(STORAGE_KEYS.wordEdits, {});
    const hiddenWords = new Set(readStorage(STORAGE_KEYS.hiddenWords, []));

    const decorateEntry = (entry, origin) => {
        if (!entry) return null;
        const id = getExplorerWordId(entry);
        if (hiddenWords.has(id)) return null;
        const patch = wordEdits[id] || {};
        const mergedEntry = {
            ...entry,
            ...patch
        };
        return {
            ...mergedEntry,
            theme: repairPotentialMojibake(mergedEntry.theme),
            term: repairPotentialMojibake(mergedEntry.term),
            type: repairPotentialMojibake(mergedEntry.type),
            meaning: repairPotentialMojibake(mergedEntry.meaning),
            example: repairPotentialMojibake(mergedEntry.example),
            tip: repairPotentialMojibake(mergedEntry.tip),
            emoji: repairPotentialMojibake(mergedEntry.emoji),
            id,
            __origin: origin
        };
    };
    state.library = [
        ...state.baseLibrary.map((entry) => decorateEntry(entry, 'base')).filter(Boolean),
        ...customWords.map((entry) => decorateEntry(entry, 'custom')).filter(Boolean)
    ];
}

function getExplorerWordById(wordId) {
    return state.library.find((entry) => getExplorerWordId(entry) === wordId) || null;
}

function updateExplorerWord(payload) {
    const wordId = String(payload.wordId || '').trim();
    if (!wordId) return false;

    const nextEntry = buildExplorerWordEntry(payload, wordId.startsWith('custom_') ? wordId : '');

    if (wordId.startsWith('custom_')) {
        const customWords = ensureCustomWordIds(readStorage(STORAGE_KEYS.customWords, []));
        const nextWords = customWords.map((entry) => entry.id === wordId ? { ...entry, ...nextEntry, id: wordId } : entry);
        writeStorage(STORAGE_KEYS.customWords, nextWords);
    } else {
        const wordEdits = readStorage(STORAGE_KEYS.wordEdits, {});
        wordEdits[wordId] = nextEntry;
        writeStorage(STORAGE_KEYS.wordEdits, wordEdits);
    }

    refreshLibraryFromStorage();
    return true;
}

function deleteExplorerWord(wordId) {
    const targetId = String(wordId || '').trim();
    if (!targetId) return false;

    if (targetId.startsWith('custom_')) {
        const customWords = ensureCustomWordIds(readStorage(STORAGE_KEYS.customWords, []));
        writeStorage(STORAGE_KEYS.customWords, customWords.filter((entry) => entry.id !== targetId));
    } else {
        const hiddenWords = Array.from(new Set([...(readStorage(STORAGE_KEYS.hiddenWords, [])), targetId]));
        writeStorage(STORAGE_KEYS.hiddenWords, hiddenWords);
    }

    const wordEdits = readStorage(STORAGE_KEYS.wordEdits, {});
    if (wordEdits[targetId]) {
        delete wordEdits[targetId];
        writeStorage(STORAGE_KEYS.wordEdits, wordEdits);
    }

    refreshLibraryFromStorage();
    return true;
}

function getManagedUsers() {
    const allProgress = readAllProgress();
    const mergedUsers = new Map();
    const applyEntry = (entry) => {
        if (!entry) return;
        const normalized = normalizeLeaderboardEntry(entry);
        const id = getUserId(normalized);
        if (!id || normalized.expiresAt <= Date.now()) return;
        const existing = mergedUsers.get(id);
        if (!existing || Number(normalized.updatedAt || 0) >= Number(existing.updatedAt || 0)) {
            mergedUsers.set(id, normalized);
        }
    };

    pruneUsers().forEach((user) => {
        const progress = { ...getDefaultProgress(), ...(allProgress[getUserId(user)] || {}) };
        applyEntry({
            ...user,
            points: Number(user.points ?? progress.points ?? 0),
            wins: Number(user.wins ?? progress.wins ?? 0),
            losses: Number(user.losses ?? progress.losses ?? 0),
            totalPlayMs: Number(user.totalPlayMs ?? progress.totalPlayMs ?? 0),
            hiddenFromLeaderboard: Boolean(user.hiddenFromLeaderboard)
        });
    });

    state.sharedLeaderboard.forEach((user) => applyEntry(user));
    applyEntry(getCurrentUserLeaderboardEntry());

    return Array.from(mergedUsers.values()).sort((a, b) => a.username.localeCompare(b.username));
}

function getManagedUserById(userId) {
    return getManagedUsers().find((user) => getUserId(user) === userId) || null;
}

function syncControlManagedSelectionState() {
    state.controlManageAllUsers = false;
    state.controlManagedUserIds = [];
    state.controlManagedUserId = '';
    return [];
}

function getControlTargetUserIds() {
    return [];
}

function getControlSelectedUsers() {
    return [];
}

function getControlManagedReferenceUser() {
    return null;
}

function getControlManagedSelectionLabel() {
    return '';
}

function setControlManagedSelection() {
    state.controlManageAllUsers = false;
    state.controlManagedUserIds = [];
    state.controlManagedUserId = '';
}

function toggleControlManagedUser() {
    return;
}

function cleanControlText(value, maxLength = 140) {
    return String(value || '').replace(/[<>]/g, '').trim().slice(0, maxLength);
}

async function hashText(value) {
    const encoded = new TextEncoder().encode(String(value || ''));
    const hashBuffer = await window.crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(hashBuffer)).map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

async function unlockControlMode() {
    state.controlModeUnlocked = false;
    return false;
}

function removeUserFromRanking(userId) {
    const users = pruneUsers().map((user) => getUserId(user) === userId ? { ...user, hiddenFromLeaderboard: true, updatedAt: Date.now() } : user);
    writeStorage(STORAGE_KEYS.users, users);
    const target = users.find((user) => getUserId(user) === userId) || getManagedUserById(userId);
    if (target) syncActiveUserRecord(target);
    void syncSharedLeaderboardUser(target || { usernameNormalized: userId, hiddenFromLeaderboard: true });
}

async function closeManagedSession(userId) {
    const users = pruneUsers().filter((user) => getUserId(user) !== userId);
    writeStorage(STORAGE_KEYS.users, users);
    const allProgress = readAllProgress();
    delete allProgress[userId];
    writeAllProgress(allProgress);

    if (userId === getUserId(state.user)) {
                state.controlModeUnlocked = false;
        localStorage.removeItem(STORAGE_KEYS.activeUser);
        state.sharedLeaderboard = state.sharedLeaderboard.filter((user) => getUserId(user) !== userId);
        await expireSharedLeaderboardUser(userId, { sessionClosed: true, hiddenFromLeaderboard: true });
        pushToast(randomFrom(EVEREST_LINES.info), tc('selfClosed'), 'info');
        window.setTimeout(() => { window.location.href = LOGIN_FALLBACK_URL; }, 420);
        return true;
    }

    state.sharedLeaderboard = state.sharedLeaderboard.filter((user) => getUserId(user) !== userId);
    await expireSharedLeaderboardUser(userId, { sessionClosed: true, hiddenFromLeaderboard: true });
    return false;
}

function applyControlStats(userId, values) {
    const points = Math.max(0, Number(values.points) || 0);
    const wins = Math.max(0, Number(values.wins) || 0);
    const losses = Math.max(0, Number(values.losses) || 0);
    const sessionMinutes = Math.max(1, Number(values.sessionMinutes) || 1);
    const expiresAt = Date.now() + (sessionMinutes * 60000);
    const users = pruneUsers();
    const userIndex = users.findIndex((user) => getUserId(user) === userId);
    const baseUser = userIndex >= 0 ? users[userIndex] : getManagedUserById(userId);
    if (!baseUser) return;

    const nextUser = {
        ...baseUser,
        points,
        wins,
        losses,
        leaderboardVisible: hasRecordedResults({ points, wins, losses, totalPlayMs: Number(baseUser.totalPlayMs || 0) }),
        expiresAt,
        hiddenFromLeaderboard: false,
        updatedAt: Date.now()
    };
    if (userIndex >= 0) {
        users[userIndex] = nextUser;
    } else {
        users.push(nextUser);
    }
    writeStorage(STORAGE_KEYS.users, users);

    const allProgress = readAllProgress();
    const current = { ...getDefaultProgress(), ...(allProgress[userId] || {}) };
    allProgress[userId] = { ...current, points, wins, losses };
    writeAllProgress(allProgress);

    if (userId === getUserId(state.user)) {
        state.progress = { ...state.progress, points, wins, losses };
        state.user = { ...state.user, ...nextUser, expiresAt };
        writeStorage(STORAGE_KEYS.activeUser, state.user);
    }

    void syncSharedLeaderboardUser(nextUser);
}

function addExplorerWord(payload) {
    const entry = buildExplorerWordEntry(payload, `custom_${Date.now()}_${Math.random().toString(16).slice(2, 10)}`);
    const customWords = ensureCustomWordIds(readStorage(STORAGE_KEYS.customWords, []));
    customWords.push(entry);
    writeStorage(STORAGE_KEYS.customWords, customWords);
    refreshLibraryFromStorage();
}

function getLeaderboard() {
    return getManagedUsers()
        .filter((user) => !user.hiddenFromLeaderboard && isLeaderboardVisible(user))
        .sort(sortLeaderboardEntries)
        .slice(0, 20);
}

function getLeaderboardDisplayEntries() {
    return getLeaderboard();
}

function getRankForUser() {
    return getLeaderboard().findIndex((entry) => getUserId(entry) === getUserId(state.user)) + 1;
}

function getTheme(themeId = state.activeThemeId) {
    return state.themes.find((theme) => theme.id === themeId) || null;
}

function getStage(themeId = state.activeThemeId, stageId = state.activeStageId) {
    const theme = getTheme(themeId);
    return theme ? theme.stages.find((stage) => stage.id === stageId) || null : null;
}

function localizeTheme(theme) {
    return theme;
}

function localizeStage(themeId, stage) {
    return stage;
}

function getThemePalette(themeId) {
    const palettes = {
        'basic-communication': { accent: '#4b74f0', soft: '#7fd9f7', strong: '#1c2358', accentRgb: '75, 116, 240', softRgb: '127, 217, 247', strongRgb: '28, 35, 88' },
        'grammar-language': { accent: '#8d63ef', soft: '#c7a9ff', strong: '#34205f', accentRgb: '141, 99, 239', softRgb: '199, 169, 255', strongRgb: '52, 32, 95' },
        'human-body-identity': { accent: '#f06292', soft: '#ffb3c7', strong: '#6d2145', accentRgb: '240, 98, 146', softRgb: '255, 179, 199', strongRgb: '109, 33, 69' },
        'personal-social-life': { accent: '#ff9f43', soft: '#ffd1a6', strong: '#7b4611', accentRgb: '255, 159, 67', softRgb: '255, 209, 166', strongRgb: '123, 70, 17' },
        'education-work': { accent: '#40c057', soft: '#a8f0b3', strong: '#164d2a', accentRgb: '64, 192, 87', softRgb: '168, 240, 179', strongRgb: '22, 77, 42' },
        'places-environment': { accent: '#26a69a', soft: '#8de3d5', strong: '#124d48', accentRgb: '38, 166, 154', softRgb: '141, 227, 213', strongRgb: '18, 77, 72' },
        'movement-navigation': { accent: '#42a5f5', soft: '#9ed8ff', strong: '#173e73', accentRgb: '66, 165, 245', softRgb: '158, 216, 255', strongRgb: '23, 62, 115' },
        'shopping-daily-life': { accent: '#ff7f51', soft: '#ffbea8', strong: '#7a2f18', accentRgb: '255, 127, 81', softRgb: '255, 190, 168', strongRgb: '122, 47, 24' },
        'clothing-style': { accent: '#ec407a', soft: '#ff9dc0', strong: '#6b1b3c', accentRgb: '236, 64, 122', softRgb: '255, 157, 192', strongRgb: '107, 27, 60' },
        'food-drinks': { accent: '#ffb300', soft: '#ffe08a', strong: '#7a5200', accentRgb: '255, 179, 0', softRgb: '255, 224, 138', strongRgb: '122, 82, 0' },
        'nature-weather': { accent: '#43a047', soft: '#a9df9b', strong: '#1f4f23', accentRgb: '67, 160, 71', softRgb: '169, 223, 155', strongRgb: '31, 79, 35' },
        'culture-leisure': { accent: '#7e57c2', soft: '#c5b1ef', strong: '#37225f', accentRgb: '126, 87, 194', softRgb: '197, 177, 239', strongRgb: '55, 34, 95' },
        'tools-objects': { accent: '#78909c', soft: '#b9cad2', strong: '#31424b', accentRgb: '120, 144, 156', softRgb: '185, 202, 210', strongRgb: '49, 66, 75' },
        technology: { accent: '#1e88e5', soft: '#8fcbff', strong: '#103965', accentRgb: '30, 136, 229', softRgb: '143, 203, 255', strongRgb: '16, 57, 101' },
        'concepts-academic': { accent: '#d97706', soft: '#f8be73', strong: '#6c3a05', accentRgb: '217, 119, 6', softRgb: '248, 190, 115', strongRgb: '108, 58, 5' }
    };
    return palettes[themeId] || palettes['basic-communication'];
}

function applyThemePalette() {
    const palette = getThemePalette(state.activeThemeId);
    const root = document.documentElement;
    document.body.dataset.activeTheme = state.activeThemeId || 'basic-communication';
    [
        ['--theme-accent', palette.accent],
        ['--theme-soft', palette.soft],
        ['--theme-strong', palette.strong],
        ['--theme-accent-rgb', palette.accentRgb],
        ['--theme-soft-rgb', palette.softRgb],
        ['--theme-strong-rgb', palette.strongRgb]
    ].forEach(([key, value]) => root.style.setProperty(key, value));
}

function convertTerm(raw) {
    return { en: repairPotentialMojibake(raw[0]), es: repairPotentialMojibake(raw[1]), emoji: repairPotentialMojibake(raw[2]), hint: repairPotentialMojibake(raw[3]) };
}

function getLearnImageCandidates(themeId, stageId, termEn) {
    const themeFolder = LEARN_IMAGE_THEME_FOLDERS[themeId];
    const stageFolder = LEARN_IMAGE_STAGE_FOLDERS[themeId]?.[stageId];
    const assetSlug = slugifyAssetName(termEn);
    if (!themeFolder || !stageFolder || !assetSlug) return [];
    const basePath = `assets/images/${themeFolder}/${stageFolder}/${assetSlug}`;
    return LEARN_IMAGE_EXTENSIONS.map((extension) => `${basePath}.${extension}`);
}

function hydrateLearnMedia(card) {
    const media = document.querySelector('.learn-card__media');
    const image = media?.querySelector('.learn-card__image');
    const fallback = media?.querySelector('.learn-card__fallback');
    if (!media || !image || !fallback) return;

    const sources = Array.isArray(card?.imageCandidates) ? card.imageCandidates.filter(Boolean) : [];
    if (!sources.length) {
        media.classList.remove('learn-card__media--loaded');
        image.hidden = true;
        fallback.hidden = false;
        return;
    }

    const applyLoadedMedia = (candidate) => {
        image.src = candidate;
        image.alt = card.imageAlt || card.en;
        image.hidden = false;
        fallback.hidden = true;
        media.classList.add('learn-card__media--loaded');
    };

    media.classList.remove('learn-card__media--loaded');
    image.hidden = true;
    fallback.hidden = true;

    let index = 0;
    const tryNext = () => {
        if (index >= sources.length) {
            media.classList.remove('learn-card__media--loaded');
            image.hidden = true;
            fallback.hidden = false;
            image.removeAttribute('src');
            return;
        }

        const candidate = sources[index];
        const cachedState = LEARN_IMAGE_CACHE.get(candidate);
        if (cachedState === 'loaded') {
            applyLoadedMedia(candidate);
            return;
        }
        if (cachedState === 'missing') {
            index += 1;
            tryNext();
            return;
        }
        image.onload = () => {
            LEARN_IMAGE_CACHE.set(candidate, 'loaded');
            image.alt = card.imageAlt || card.en;
            image.hidden = false;
            fallback.hidden = true;
            media.classList.add('learn-card__media--loaded');
        };
        image.onerror = () => {
            LEARN_IMAGE_CACHE.set(candidate, 'missing');
            image.hidden = true;
            image.removeAttribute('src');
            index += 1;
            tryNext();
        };
        image.hidden = false;
        fallback.hidden = true;
        image.src = candidate;
    };

    tryNext();
}

function buildChoices(answerTerm, pool) {
    const distractors = shuffle(pool.filter((term) => normalizeWord(term.en) !== normalizeWord(answerTerm.en))).slice(0, 3);
    return shuffle([answerTerm, ...distractors]);
}

function buildMatchChoices(answerTerm, pool, themeId) {
    const distractors = shuffle(pool.filter((term) => normalizeWord(term.en) !== normalizeWord(answerTerm.en))).slice(0, 3);
    const emojiChoices = shuffle([answerTerm, ...distractors]).slice(0, 4).map((term, index) => ({
        ...term,
        laneLabel: `${index + 1}`
    }));

    return {
        emojiChoices,
        themeId
    };
}

const CONTEXT_TRAIL_TEMPLATES = {
    'basic-communication': [
        'The silence breaks at base camp, and ____ is the first word that feels natural to say.',
        'A quick reply keeps the conversation warm, so ____ fits this moment best.',
        'The social trail starts smoothly when ____ lands in the sentence at the right time.'
    ],
    'grammar-language': [
        'The structure sounds precise only when ____ settles into the sentence.',
        'This language pattern stops wobbling once ____ takes the missing place.',
        'To keep the grammar trail firm and clear, ____ is the word that belongs here.'
    ],
    'human-body-identity': [
        'The description sharpens when ____ fills the missing part of the identity clue.',
        'This body-and-self trail makes sense only after ____ completes the line.',
        'To describe the person clearly and naturally, ____ belongs in the blank.'
    ],
    'personal-social-life': [
        'The personal scene becomes clear when ____ steps into the blank at the right moment.',
        'This social route sounds more real and human with ____ in the sentence.',
        'To make this everyday relationship clue feel complete, the missing word is ____.'
    ],
    'education-work': [
        'The classroom and work trail both point to ____ as the word that completes this line.',
        'This task becomes easier to understand once ____ is placed in the sentence.',
        'To keep the study route focused and accurate, ____ fits the blank best.'
    ],
    'places-environment': [
        'The scene around the route comes into focus when ____ completes the sentence.',
        'This place clue feels grounded and specific once ____ takes the empty spot.',
        'To describe the environment with the right sense of place, choose ____.'
    ],
    'movement-navigation': [
        'The route keeps moving in the right direction only when ____ fills the gap.',
        'This navigation clue becomes clear and usable once ____ completes the line.',
        'To guide the next step without losing the trail, the missing word is ____.'
    ],
    'shopping-daily-life': [
        'The daily routine sounds complete and familiar when ____ slips into the sentence.',
        'This errand-and-home clue works naturally only after ____ fills the blank.',
        'To make this everyday trail feel real and useful, the best word is ____.'
    ],
    'clothing-style': [
        'The outfit finally makes sense when ____ takes the missing place in the line.',
        'This style clue feels complete and wearable once ____ appears in the sentence.',
        'To finish the clothing route with the right detail, choose ____.'
    ],
    'food-drinks': [
        'The table scene becomes vivid and familiar when ____ fills the blank.',
        'This meal clue tastes right only after ____ completes the sentence.',
        'To finish this food-and-drink route naturally, the best word is ____.'
    ],
    'nature-weather': [
        'The weather scene opens clearly once ____ settles into the sentence.',
        'This nature trail feels alive and precise when ____ completes the context.',
        'To describe the sky, climate, or landscape naturally, the missing word is ____.'
    ],
    'culture-leisure': [
        'The free-time plan feels more vivid when ____ takes its place in the sentence.',
        'This culture-and-leisure clue sounds right only after ____ fills the gap.',
        'To complete the fun side of the route with the right word, choose ____.'
    ],
    'tools-objects': [
        'The practical task becomes clearer once ____ completes the missing part.',
        'This object clue locks into place naturally when ____ fills the sentence.',
        'To make this tools route feel useful and concrete, the best word is ____.'
    ],
    technology: [
        'The digital scene becomes sharper and more exact when ____ fills the blank.',
        'This tech clue works properly only after ____ completes the sentence.',
        'To keep the technology route precise and modern, the missing word is ____.'
    ],
    'concepts-academic': [
        'The academic idea sounds more precise when ____ takes the missing space.',
        'This concept trail becomes clearer and more exact after ____ completes the line.',
        'To finish the study thought with the right concept, choose ____.'
    ]
};

const CONTEXT_TRAIL_CLUE_TEMPLATES = {
    'basic-communication': [
        'Think about a word you would use to open, answer, repeat, or keep a conversation moving: {hint}.',
        'The route clue points to something spoken naturally between people: {hint}.'
    ],
    'grammar-language': [
        'Focus on the word that keeps the sentence accurate and well formed: {hint}.',
        'This clue is about language structure and correctness more than speed: {hint}.'
    ],
    'human-body-identity': [
        'Picture a detail that helps describe the body, identity, or personal appearance: {hint}.',
        'The answer should fit something connected to how a person looks or is described: {hint}.'
    ],
    'personal-social-life': [
        'Follow the clue toward relationships, feelings, routines, or personal moments: {hint}.',
        'This word belongs in a scene that feels social, close, and part of everyday life: {hint}.'
    ],
    'education-work': [
        'Stay near study, class, effort, or work life while reading this clue: {hint}.',
        'The blank needs a word that would sound natural in school or on a task route: {hint}.'
    ],
    'places-environment': [
        'Look for a word that helps place the scene around you more clearly: {hint}.',
        'This clue points to location, surroundings, or the environment itself: {hint}.'
    ],
    'movement-navigation': [
        'The answer should feel like a step, direction, or movement across the route: {hint}.',
        'Think of motion, travel, or guidance while following this clue: {hint}.'
    ],
    'shopping-daily-life': [
        'Stay with errands, home actions, or ordinary routine while following the clue: {hint}.',
        'This word belongs in a moment that feels practical, daily, and familiar: {hint}.'
    ],
    'clothing-style': [
        'The clue points to something worn, styled, or chosen as part of an outfit: {hint}.',
        'Look for the word that would complete a clothing or appearance scene naturally: {hint}.'
    ],
    'food-drinks': [
        'Think about meals, taste, drinks, or something you would find at the table: {hint}.',
        'The route clue belongs to food, drink, or the act of eating: {hint}.'
    ],
    'nature-weather': [
        'Keep the sky, climate, land, or natural scene in mind here: {hint}.',
        'The blank should point to something you would notice outdoors in nature or weather: {hint}.'
    ],
    'culture-leisure': [
        'Follow the clue toward fun, hobbies, culture, or time off the serious trail: {hint}.',
        'This word should feel at home in leisure, entertainment, or creative moments: {hint}.'
    ],
    'tools-objects': [
        'Think of something practical you could hold, use, or rely on: {hint}.',
        'The clue leads to an object or tool with a clear, useful purpose: {hint}.'
    ],
    technology: [
        'Stay close to screens, systems, devices, or the digital world: {hint}.',
        'The answer belongs to a modern, connected, or technology-driven scene: {hint}.'
    ],
    'concepts-academic': [
        'This clue points to an idea, concept, or study term rather than a simple object: {hint}.',
        'Think of a word you would meet in learning, theory, or academic discussion: {hint}.'
    ]
};

function buildContextSentence(themeId, term) {
    const templates = CONTEXT_TRAIL_TEMPLATES[themeId] || CONTEXT_TRAIL_TEMPLATES['basic-communication'];
    const sentence = randomFrom(templates);
    return {
        sentence,
        solvedSentence: sentence.replace('____', term.en)
    };
}

function buildContextClue(themeId, term) {
    const templates = CONTEXT_TRAIL_CLUE_TEMPLATES[themeId] || CONTEXT_TRAIL_CLUE_TEMPLATES['basic-communication'];
    return randomFrom(templates).replace('{hint}', term.hint);
}

function buildContextQuestion(answerTerm, pool, themeId) {
    const distractors = shuffle(pool.filter((term) => normalizeWord(term.en) !== normalizeWord(answerTerm.en))).slice(0, 3);
    const options = shuffle([answerTerm, ...distractors]);
    return {
        options,
        themeId,
        contextClue: buildContextClue(themeId, answerTerm),
        ...buildContextSentence(themeId, answerTerm)
    };
}

function buildQuestions(stage) {
    const theme = getTheme();
    const pool = theme.stages.flatMap((bucket) => bucket.terms.map(convertTerm));
    return shuffle(stage.terms.map(convertTerm)).slice(0, 5).map((term) => ({ term, ...buildMatchChoices(term, pool, theme.id) }));
}

function getStageTerms(stage = getStage()) {
    const theme = getTheme();
    if (!stage || !theme) return [];
    const stagePool = [
        ...(stage.terms || []),
        ...(stage.extraTerms || [])
    ].map(convertTerm);
    const stageTerms = shuffle(stagePool);
    const selected = [];
    const seen = new Set();

    const addTerm = (term) => {
        const key = normalizeWord(term.en);
        if (!key || seen.has(key)) return;
        seen.add(key);
        selected.push(term);
    };

    stageTerms.forEach(addTerm);

    return selected.slice(0, 10);
}

function buildLearnDeck(stage = getStage()) {
    return getStageTerms(stage).map((term, index) => ({
        ...term,
        cardIndex: index + 1,
        placeholderLabel: t('learnPlaceholder'),
        imageCandidates: getLearnImageCandidates(state.activeThemeId, stage.id, term.en),
        imageAlt: `${term.en} - ${term.es}`
    }));
}

function buildAssessItems(stage = getStage()) {
    const items = getStageTerms(stage);
    return {
        items,
        bank: shuffle(items.map((term) => term.en))
    };
}

function isStageUnlocked(themeId, stageId) {
    if (stageId <= 1) return true;
    const results = state.progress.stageResults[themeId] || {};
    const previous = results[stageId - 1];
    return Boolean(previous && previous.clears > 0);
}

function getHighestUnlockedStageId(themeId = state.activeThemeId) {
    const theme = getTheme(themeId);
    if (!theme) return 1;
    let highest = 1;
    theme.stages.forEach((stage) => {
        if (isStageUnlocked(theme.id, stage.id)) highest = stage.id;
    });
    return highest;
}

function flashStageRequirement(lockedStageId) {
    const requiredStageId = Math.max(1, lockedStageId - 1);
    const neededOrb = elements.stageList?.querySelector(`[data-stage-orb="${requiredStageId}"]`);
    const lockedOrb = elements.stageList?.querySelector(`[data-stage-orb="${lockedStageId}"]`);
    if (!neededOrb || !lockedOrb) return;

    neededOrb.classList.remove('is-fading-needed');
    neededOrb.classList.add('is-needed');
    lockedOrb.classList.add('is-blocked-press');
    const lockedTooltip = lockedOrb.querySelector('.stage-orb__tooltip');
    if (lockedTooltip) {
        lockedTooltip.dataset.forceOpen = 'true';
    }

    window.setTimeout(() => {
        neededOrb.classList.add('is-fading-needed');
    }, 980);

    window.setTimeout(() => {
        neededOrb.classList.remove('is-needed');
        neededOrb.classList.remove('is-fading-needed');
        lockedOrb.classList.remove('is-blocked-press');
        if (lockedTooltip) {
            delete lockedTooltip.dataset.forceOpen;
        }
    }, 1400);
}

function startLearnPhase() {
    const stage = getStage();
    if (!stage) return;
    resetActiveChallenge();
    state.challengePhase = 'learn';
    state.learnDeck = buildLearnDeck(stage);
    state.learnIndex = 0;
    state.assessChecked = false;
    state.assessAnswers = {};
    renderGame();
    document.getElementById('gameCard')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function startAssessPhase() {
    const stage = getStage();
    if (!stage) return;
    stopTimer();
    state.stageLive = false;
    state.challengePhase = 'assess';
    const assess = buildAssessItems(stage);
    state.assessItems = assess.items;
    state.assessBank = assess.bank;
    state.assessAnswers = {};
    state.assessChecked = false;
    state.currentQuestion = null;
    renderGame();
    document.getElementById('gameCard')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function stepLearnCard(direction) {
    if (!state.learnDeck.length) return;
    const nextIndex = state.learnIndex + direction;
    if (nextIndex < 0) return;
    if (nextIndex >= state.learnDeck.length) {
        startStage();
        return;
    }
    state.learnIndex = nextIndex;
    renderGame();
}

function bindLearnInteractions() {
    const learnDeck = elements.choiceGrid.querySelector('.learn-flow');
    if (!learnDeck) return;

    learnDeck.querySelector('[data-learn-action="prev"]')?.addEventListener('click', (event) => {
        event.stopPropagation();
        stepLearnCard(-1);
    });
    learnDeck.querySelector('[data-learn-action="next"]')?.addEventListener('click', (event) => {
        event.stopPropagation();
        stepLearnCard(1);
    });
    learnDeck.querySelector('.learn-card__media')?.addEventListener('click', () => stepLearnCard(1));
    learnDeck.querySelector('.learn-card__media')?.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        stepLearnCard(1);
    });

    learnDeck.addEventListener('touchstart', (event) => {
        state.learnTouchStartX = event.touches[0]?.clientX || 0;
    }, { passive: true });

    learnDeck.addEventListener('touchend', (event) => {
        const endX = event.changedTouches[0]?.clientX || 0;
        const delta = endX - state.learnTouchStartX;
        if (Math.abs(delta) < 40) return;
        stepLearnCard(delta < 0 ? 1 : -1);
    }, { passive: true });
}

function submitAssessment() {
    if (!state.assessItems.length) return;

    const nextAnswers = {};
    let correctCount = 0;

    state.assessItems.forEach((item, index) => {
        const input = document.getElementById(`assessInput${index}`);
        const value = input?.value?.trim() || '';
        const correct = normalizeWord(value) === normalizeWord(item.en);
        nextAnswers[item.en] = value;
        input?.classList.toggle('is-correct', correct);
        input?.classList.toggle('is-wrong', !correct);
        input?.setAttribute('aria-invalid', correct ? 'false' : 'true');
        if (correct) correctCount += 1;
    });

    state.assessAnswers = nextAnswers;
    state.assessChecked = true;
    const assessPoints = correctCount;

    const score = `${correctCount}/${state.assessItems.length}`;
    setFeedback(
        correctCount === state.assessItems.length ? 'correct' : 'incorrect',
        t('assessTitle'),
        t('assessScore', { score })
    );

    const summary = state.pendingResultSummary;
    if (summary) {
        state.pendingResultSummary = null;
        const totalEarned = summary.totalEarned + assessPoints;
        state.progress.points += totalEarned;
        saveProgress();
        renderProfile();
        renderLeaderboard();
        openResultModal(summary.win, summary.accuracy, totalEarned, assessPoints);
    }
}

function renderLearnPhase(theme, stage) {
    const card = state.learnDeck[state.learnIndex];
    const total = state.learnDeck.length;
    if (!card) return;
    const gameBadges = document.querySelector('.game-badges');

    renderChallengeVisual(theme, { term: { emoji: card.emoji } }, false);
    elements.challengeTypeLabel.textContent = t('learnTitle');
    elements.challengePrompt.textContent = t('learnText');
    elements.challengeHint.textContent = t('learnSwipeHint');
    elements.challengeExample.textContent = t('learnProgress', { current: state.learnIndex + 1, total });
    elements.questionCounter.textContent = `${state.learnIndex + 1} / ${total}`;
    elements.questionCounter.hidden = false;
    elements.questionCounter.style.display = '';
    elements.timerBadge.hidden = true;
    elements.timerBadge.style.display = 'none';
    elements.streakBadge.hidden = false;
    elements.streakBadge.style.display = '';
    if (gameBadges) gameBadges.style.display = '';
    elements.streakBadge.textContent = stage.name;
    elements.progressBar.style.width = `${((state.learnIndex + 1) / total) * 100}%`;
    setFeedback('idle', t('learnTitle'), `${stage.name} · ${stage.focus}`);
    elements.nextQuestionButton.hidden = true;
    document.querySelector('.game-footer__stats')?.setAttribute('hidden', 'hidden');
    elements.choiceGrid.classList.remove('choice-grid--match');
    elements.choiceGrid.classList.remove('choice-grid--assess');
    elements.choiceGrid.classList.add('choice-grid--learn');

    elements.choiceGrid.innerHTML = `
        <div class="learn-flow">
            <article class="learn-card" aria-label="${card.en}">
                <div class="learn-card__header">
                    <span class="learn-card__tag">${card.es}</span>
                    <strong>${card.en}</strong>
                    <span>${card.hint}</span>
                </div>
                <div class="learn-card__media" tabindex="0" role="button" aria-label="${t('learnNext')}">
                    <span class="learn-card__nav">
                        <button class="learn-card__arrow learn-card__arrow--prev" data-learn-action="prev" type="button" ${state.learnIndex === 0 ? 'disabled' : ''} aria-label="${t('learnPrevious')}">&#x2039;</button>
                        <button class="learn-card__arrow learn-card__arrow--next" data-learn-action="next" type="button" aria-label="${state.learnIndex === total - 1 ? t('learnStartPlay') : t('learnNext')}">&#x203A;</button>
                    </span>
                    <img class="learn-card__image" hidden alt="${card.imageAlt}">
                    <span class="learn-card__fallback"${card.imageCandidates?.length ? ' hidden' : ''}>
                        <span class="learn-card__placeholder">${card.placeholderLabel}</span>
                        <span class="learn-card__emoji" aria-hidden="true">${card.emoji}</span>
                        <span class="learn-card__swipe">${t('learnSwipeHint')}</span>
                    </span>
                </div>
            </article>
        </div>
    `;

    hydrateLearnMedia(card);
    bindLearnInteractions();
}

function renderAssessPhase(theme, stage) {
    const columns = [state.assessItems.slice(0, 5), state.assessItems.slice(5, 10)];
    const gameBadges = document.querySelector('.game-badges');
    renderChallengeVisual(theme, { term: { emoji: getThemeMatchSignalEmoji(theme.id) } }, false);
    elements.challengeTypeLabel.textContent = t('assessTitle');
    elements.challengePrompt.textContent = t('assessText');
    elements.challengeHint.textContent = t('assessPrompt');
    elements.challengeExample.textContent = stage.focus;
    elements.questionCounter.hidden = true;
    elements.questionCounter.style.display = 'none';
    elements.timerBadge.hidden = true;
    elements.timerBadge.style.display = 'none';
    elements.streakBadge.hidden = true;
    elements.streakBadge.style.display = 'none';
    if (gameBadges) gameBadges.style.display = 'none';
    elements.progressBar.style.width = '100%';
    setFeedback('idle', t('assessTitle'), t('assessPrompt'));
    elements.nextQuestionButton.hidden = true;
    document.querySelector('.game-footer__stats')?.removeAttribute('hidden');
    elements.choiceGrid.classList.remove('choice-grid--match');
    elements.choiceGrid.classList.remove('choice-grid--learn');
    elements.choiceGrid.classList.add('choice-grid--assess');

    elements.choiceGrid.innerHTML = `
        <div class="assess-flow">
            <section class="assess-bank" aria-label="${t('assessAnswers')}">
                <div class="assess-bank__chips">
                    ${state.assessBank.map((word) => `<span class="assess-bank__chip">${word}</span>`).join('')}
                </div>
            </section>
            <div class="assess-grid">
                ${columns.map((column, columnIndex) => `
                    <div class="assess-column" data-column="${columnIndex}">
                        ${column.map((item, itemIndex) => {
                            const absoluteIndex = columnIndex * 5 + itemIndex;
                            return `
                                <label class="assess-item" for="assessInput${absoluteIndex}">
                                    <span class="assess-item__emoji">${item.emoji}</span>
                                    <span class="assess-item__copy">
                                        <strong>${item.es}</strong>
                                        <span>${item.hint}</span>
                                    </span>
                                    <input class="assess-item__input" id="assessInput${absoluteIndex}" type="text" placeholder="${t('assessPlaceholder')}">
                                </label>
                            `;
                        }).join('')}
                    </div>
                `).join('')}
            </div>
            <div class="assess-flow__actions">
                <button class="surface-button surface-button--ghost" data-assess-action="retry" type="button">${t('assessRetry')}</button>
                <button class="surface-button surface-button--primary" data-assess-action="check" type="button">${t('assessCheck')}</button>
            </div>
        </div>
    `;

    elements.choiceGrid.querySelector('[data-assess-action="retry"]')?.addEventListener('click', () => startAssessPhase());
    elements.choiceGrid.querySelector('[data-assess-action="check"]')?.addEventListener('click', submitAssessment);
}

function updateSidebarSupport() {
    const theme = localizeTheme(getTheme());
    if (!theme) return;
    elements.sidebarSupportTitle.textContent = theme.title;
    elements.sidebarSupportText.textContent = theme.summary;
}

function applyStaticTranslations() {
    document.title = t('appTitle');
    document.querySelectorAll('.loading-screen__brand span, .sidebar__brand span').forEach((node) => {
        node.textContent = t('brandSubtitle');
    });
    elements.loadingMessage.textContent = t('loadingPreparing');
    elements.sidebarSearch.querySelector('input')?.setAttribute('placeholder', t('searchThemes'));
    elements.themeSearchClear?.setAttribute('aria-label', t('clearThemeSearch'));
    document.querySelector('.sidebar-section__head .sidebar-section__eyebrow')?.replaceChildren(t('routesLabel'));
    document.querySelector('.sidebar-section__head strong')?.replaceChildren(t('themeMountainMap'));
    document.querySelector('.support-card__badge')?.replaceChildren(t('everestNote'));
    document.querySelector('.topbar__eyebrow')?.replaceChildren(t('summitDashboard'));
    elements.sidebarToggle?.setAttribute('aria-label', t('toggleSidebar'));
    elements.sidebarBrand?.setAttribute('title', t('refreshEverest'));
    elements.optionsButton?.setAttribute('title', t('options'));
    elements.leaderboardButton?.setAttribute('title', t('leaderboardModalTitle'));
    elements.explorerButton?.setAttribute('title', t('englishExplorer'));
    elements.logoutButton?.setAttribute('title', t('logout'));
    document.querySelector('.hero-card .panel-badge')?.replaceChildren(t('currentAscent'));
    document.querySelector('.hero-card__status .status-pill:nth-child(1) span')?.replaceChildren(t('sessionLabel'));
    document.querySelector('.hero-card__status .status-pill:nth-child(2) span')?.replaceChildren(t('activeRouteLabel'));
    document.querySelector('.hero-card__status .status-pill:nth-child(3) span')?.replaceChildren(t('gameMode'));
    document.querySelector('.profile-card .panel-badge')?.replaceChildren(t('climberProfile'));
    document.querySelector('.profile-rankline__label')?.replaceChildren(t('ridgeRankLabel'));
    if (!getRankForUser()) elements.profileRankline.textContent = t('top20Pending');
    document.querySelector('.profile-meta .meta-chip:nth-child(1) span')?.replaceChildren(t('points'));
    document.querySelector('.profile-meta .meta-chip:nth-child(2) span')?.replaceChildren(t('wins'));
    document.querySelector('.profile-meta .meta-chip:nth-child(3) span')?.replaceChildren(t('losses'));
    document.querySelector('.profile-meta .meta-chip:nth-child(4) span')?.replaceChildren(t('time'));
    document.querySelector('.stage-journey .panel-badge')?.replaceChildren(t('stageRoutes'));
    document.querySelector('.game-card .panel-badge')?.replaceChildren(t('themeChallenge'));
    document.querySelector('#stageToggle strong')?.replaceChildren(t('stageRouteBoard'));
    document.querySelector('#stageToggle .panel-toggle__copy span')?.replaceChildren(t('stageRouteBoardText'));
    const stageGuideSteps = document.querySelectorAll('.stage-journey .section-guide .section-guide__step');
    if (stageGuideSteps[0]) stageGuideSteps[0].textContent = t('stageStep1');
    if (stageGuideSteps[1]) stageGuideSteps[1].textContent = t('stageStep2');
    if (stageGuideSteps[2]) stageGuideSteps[2].textContent = t('stageStep3');
    document.querySelector('.theme-overview-card .panel-badge')?.replaceChildren(t('themeDeck'));
    document.querySelector('.theme-overview-card .section-head h3')?.replaceChildren(t('chooseRouteDeck'));
    const deckGuideSteps = document.querySelectorAll('.theme-overview-card .section-guide__step');
    if (deckGuideSteps[0]) deckGuideSteps[0].textContent = t('deckGuide1');
    if (deckGuideSteps[1]) deckGuideSteps[1].textContent = t('deckGuide2');
    document.querySelector('.ridge-card .panel-badge')?.replaceChildren(t('ridgeBoard'));
    document.querySelector('.ridge-card .section-head h3')?.replaceChildren(t('liveLeaderboard'));
    document.querySelector('#openLeaderboardInlineButton')?.replaceChildren(t('openTop20'));
    document.querySelector('.explorer-card .panel-badge')?.replaceChildren(t('exploreNatively'));
    document.querySelector('.explorer-card .section-head h3')?.replaceChildren(t('englishExplorer'));
    document.querySelector('#openExplorerInlineButton')?.replaceChildren(t('openLibrary'));
    document.querySelector('#explorerToggle strong')?.replaceChildren(t('explorerPreview'));
    document.querySelector('#explorerToggle .panel-toggle__copy span')?.replaceChildren(t('explorerPreviewText'));
    document.querySelector('.options-card .panel-badge')?.replaceChildren(t('climbControls'));
    document.querySelector('.options-card .section-head h3')?.replaceChildren(t('quickOptions'));
    document.querySelector('#optionsToggle strong')?.replaceChildren(t('controlsPreview'));
    document.querySelector('#optionsToggle .panel-toggle__copy span')?.replaceChildren(t('controlsPreviewText'));
    document.querySelector('#leaderboardModal .panel-badge')?.replaceChildren(t('topRidge'));
    document.querySelector('#leaderboardModal h3')?.replaceChildren(t('leaderboardModalTitle'));
    document.querySelector('#leaderboardModal p')?.replaceChildren(t('leaderboardModalText'));
    document.querySelector('#leaderboardModal [data-close-modal="leaderboardModal"]')?.setAttribute('aria-label', t('closeLeaderboard'));
    const leaderboardHeaders = document.querySelectorAll('.leaderboard-table thead th');
    if (leaderboardHeaders[0]) leaderboardHeaders[0].textContent = t('rankHeader');
    if (leaderboardHeaders[1]) leaderboardHeaders[1].textContent = t('profileNameHeader');
    if (leaderboardHeaders[2]) leaderboardHeaders[2].textContent = t('courseHeader');
    if (leaderboardHeaders[3]) leaderboardHeaders[3].textContent = t('points');
    if (leaderboardHeaders[4]) leaderboardHeaders[4].textContent = t('wins');
    if (leaderboardHeaders[5]) leaderboardHeaders[5].textContent = t('losses');
    if (leaderboardHeaders[6]) leaderboardHeaders[6].textContent = t('time');
    document.querySelector('#explorerModal .panel-badge')?.replaceChildren(t('nativeLearning'));
    document.querySelector('#explorerModal h3')?.replaceChildren(t('explorerModalTitle'));
    document.querySelector('#explorerModal p')?.replaceChildren(t('explorerModalText'));
    document.querySelector('#explorerModal [data-close-modal="explorerModal"]')?.setAttribute('aria-label', t('closeExplorer'));
    elements.explorerSearchClear?.setAttribute('aria-label', t('clearExplorerSearch'));
    document.querySelector('#explorerThemeSearch')?.setAttribute('placeholder', t('searchThemePlaceholder'));
    document.querySelector('#explorerThemeOptions')?.setAttribute('aria-label', t('explorerThemeList'));
    document.querySelector('#optionsModal .panel-badge')?.replaceChildren(t('options'));
    document.querySelector('#optionsModal h3')?.replaceChildren(t('summitControls'));
    document.querySelector('#optionsModal p')?.replaceChildren(t('summitControlsText'));
    document.querySelector('#optionsModal [data-close-modal="optionsModal"]')?.setAttribute('aria-label', t('closeOptions'));
}

function renderSidebar() {
    const localizedThemes = state.themes.map((theme) => localizeTheme(theme));
    const filtered = localizedThemes.filter((theme) => !state.searchTerm || normalizeWord(`${theme.title} ${theme.summary}`).includes(normalizeWord(state.searchTerm)));
    elements.themeNav.innerHTML = localizedThemes.map((theme) => {
        const visible = filtered.some((item) => item.id === theme.id);
        return `<button class="theme-nav__item ${theme.id === state.activeThemeId ? 'is-active' : ''} ${visible ? '' : 'is-hidden'}" data-theme-id="${theme.id}" type="button" title="${theme.title} - ${theme.summary}"><span class="theme-nav__icon"><img src="${THEME_ICONS[theme.id]}" alt=""></span><span class="theme-nav__copy"><strong>${theme.title}</strong><span>${theme.summary}</span></span></button>`;
    }).join('');
    if (!filtered.length) elements.themeNav.innerHTML += `<div class="theme-nav__item"><span class="theme-nav__copy"><strong>${t('noThemeResults')}</strong></span></div>`;
    elements.themeNav.querySelectorAll('[data-theme-id]').forEach((button) => button.addEventListener('click', () => setActiveTheme(button.dataset.themeId)));
}

function renderThemeGrid() {
    const activeTheme = localizeTheme(getTheme());
    const deckCard = getThemeDeckCard();
    const isCollapsed = deckCard?.classList.contains('compact-collapsed');

    elements.themeGrid.innerHTML = state.themes.map((rawTheme) => {
        const theme = localizeTheme(rawTheme);
        const progress = state.progress.stageResults[theme.id] || {};
        const cleared = Object.values(progress).filter((item) => item.clears > 0).length;
        return `<button class="theme-card ${theme.id === state.activeThemeId ? 'is-active' : ''}" data-theme-card="${theme.id}" type="button"><div class="theme-card__head"><span class="theme-card__icon"><img src="${THEME_ICONS[theme.id]}" alt=""></span><span class="theme-card__eyebrow">${t('themeClearedLabel', { count: cleared })}</span></div><h4>${theme.title}</h4><p>${theme.summary}</p><div class="theme-card__footer"><span class="theme-card__route">${t('topRoute')}</span><span class="theme-card__stage">${theme.stages[0].name}</span></div></button>`;
    }).join('');

    if (elements.themeDeckToggleTitle) {
        elements.themeDeckToggleTitle.textContent = isCollapsed
            ? t('openDeckTitle', { theme: activeTheme?.title || 'Everest' })
            : t('hideDeckTitle', { theme: activeTheme?.title || 'Everest' });
    }

    if (elements.themeDeckToggleText) {
        elements.themeDeckToggleText.textContent = isCollapsed
            ? t('openDeckText', { theme: activeTheme?.title || 'Everest' })
            : t('hideDeckText');
    }

    elements.themeGrid.querySelectorAll('[data-theme-card]').forEach((button) => button.addEventListener('click', () => setActiveTheme(button.dataset.themeCard)));
}

function renderStageList() {
    const theme = localizeTheme(getTheme());
    if (!theme) return;
    const results = state.progress.stageResults[theme.id] || {};
    const highestUnlocked = getHighestUnlockedStageId(theme.id);
    if (!isStageUnlocked(theme.id, state.activeStageId)) {
        state.activeStageId = highestUnlocked;
    }
    elements.stageSectionTitle.textContent = t('themeStagesTitle', { theme: theme.title });
    elements.stageThemeFocus.textContent = theme.summary;
    const stagePositions = [
        { x: 50, y: 16 },
        { x: 22, y: 64 },
        { x: 78, y: 64 },
        { x: 37, y: 88 },
        { x: 63, y: 88 }
    ];
    elements.stageList.innerHTML = `
        <div class="stage-tree">
            ${theme.stages.map((stage, index) => {
        const stageProgress = results[stage.id] || { attempts: 0, clears: 0, bestAccuracy: 0 };
        const unlocked = isStageUnlocked(theme.id, stage.id);
        const active = stage.id === state.activeStageId;
        const point = stagePositions[index] || { x: 50, y: 10 + (index * 16) };
        const stagePointLabel = '15 max points';
        return `
            <article class="stage-orb ${active ? 'is-active' : ''} ${unlocked ? 'is-unlocked' : 'is-locked'}" data-stage-orb="${stage.id}" style="left:${point.x}%;top:${point.y}%;">
                <button class="stage-orb__button" data-stage-node="${stage.id}" type="button" ${unlocked ? '' : 'aria-disabled="true"'}>
                    <span class="stage-orb__badge">${unlocked ? stage.id : '🔒'}</span>
                    <span class="stage-orb__name">${stage.name}</span>
                </button>
                <div class="stage-orb__tooltip" role="presentation">
                    <strong>${stage.name}</strong>
                    <div class="stage-orb__stats">
                        <span class="stage-orb__stat">${stagePointLabel}</span>
                        <span class="stage-orb__stat">${t('stageBest', { value: stageProgress.bestAccuracy || 0 })}</span>
                        <span class="stage-orb__stat">${t('stageClears', { value: stageProgress.clears || 0 })}</span>
                    </div>
                    ${unlocked ? '' : `<span class="stage-orb__lock-note">Clear Stage ${Math.max(1, stage.id - 1)} to unlock this route.</span>`}
                </div>
            </article>
        `;
    }).join('')}
        </div>
    `;
    elements.stageList.querySelectorAll('[data-stage-node]').forEach((button) => button.addEventListener('click', () => {
        const stageId = Number(button.dataset.stageNode);
        if (!isStageUnlocked(theme.id, stageId)) {
            flashStageRequirement(stageId);
            pushToast(randomFrom(EVEREST_LINES.info), `Complete stage ${stageId - 1} first to unlock this climb.`, 'info');
            return;
        }
        const now = Date.now();
        const touchLikeDevice = window.matchMedia('(hover: none), (pointer: coarse)').matches;
        state.activeStageId = stageId;
        renderStageList();
        renderGame();
        if (touchLikeDevice) {
            const orb = elements.stageList?.querySelector(`[data-stage-orb="${stageId}"]`);
            const tooltip = orb?.querySelector('.stage-orb__tooltip');
            elements.stageList?.querySelectorAll('.stage-orb__tooltip[data-force-open]').forEach((node) => {
                if (node !== tooltip) delete node.dataset.forceOpen;
            });
            if (state.stageTapMeta.id === stageId && now - state.stageTapMeta.time < 420) {
                state.stageTapMeta = { id: 0, time: 0 };
                if (tooltip) delete tooltip.dataset.forceOpen;
                startLearnPhase();
                return;
            }
            if (tooltip) {
                tooltip.dataset.forceOpen = 'true';
            }
            state.stageTapMeta = { id: stageId, time: now };
            return;
        }
        if (state.stageTapMeta.id === stageId && now - state.stageTapMeta.time < 360) {
            state.stageTapMeta = { id: 0, time: 0 };
            startLearnPhase();
            return;
        }
        state.stageTapMeta = { id: stageId, time: now };
    }));
}

function renderHero() {
    const theme = localizeTheme(getTheme());
    elements.welcomeTitle.textContent = t('welcome', { name: state.user.username });
    elements.welcomeSubtitle.textContent = t('subtitle');
    elements.activeThemeName.textContent = theme ? theme.title : 'Everest';
    elements.activeModeLabel.textContent = getGameModeLabel();
    if (elements.heroLearnButton) elements.heroLearnButton.textContent = t('learn');
    if (elements.heroStartButton) elements.heroStartButton.textContent = t('startStageShort');
    if (elements.heroAssessButton) elements.heroAssessButton.textContent = t('assess');
    if (elements.themeModeQuickToggle) {
        const nextThemeLabel = state.settings.themeMode === 'light' ? t('darkMode') : t('lightMode');
        const nextThemeSymbol = state.settings.themeMode === 'light' ? '\uD83C\uDF19' : '\u2600\uFE0F';
        elements.themeModeQuickToggle.innerHTML = `<span class="mini-theme-toggle__symbol" aria-hidden="true">${nextThemeSymbol}</span>`;
        elements.themeModeQuickToggle.setAttribute('aria-label', nextThemeLabel);
        elements.themeModeQuickToggle.setAttribute('title', nextThemeLabel);
    }
}

function renderProfile() {
    elements.profileEmoji.textContent = state.user.profileEmoji || '\uD83E\uDDE0';
    elements.profileAvatar.style.background = state.user.profileColor || '#4b74f0';
    elements.profileName.textContent = state.user.username;
    elements.profileCourse.textContent = state.user.course || t('coursePending');
    const rank = getRankForUser();
    elements.profileRankline.textContent = rank ? `#${rank}` : '#--';
    elements.profileRankline.className = 'profile-rankline__badge';
    if (rank) {
        elements.profileRankline.classList.add('is-ranked');
        if (rank <= 3) elements.profileRankline.classList.add(`is-top-${rank}`);
    }
    elements.metaPoints.textContent = state.progress.points;
    elements.metaWins.textContent = state.progress.wins;
    elements.metaLosses.textContent = state.progress.losses;
    elements.metaTime.textContent = formatDuration(state.progress.totalPlayMs);
}

function updateCountdown() {
    const remaining = state.user.expiresAt - Date.now();
    if (remaining <= 0) {
        logoutUser(false);
        return;
    }
    elements.sessionCountdown.textContent = formatSession(remaining);
}

function setFeedback(stateName, title, text) {
    elements.gameFeedback.dataset.state = stateName;
    elements.feedbackTitle.textContent = title;
    elements.feedbackText.textContent = text;
}

function getThemeVisualEmoji(theme) {
    if (!theme) return '\uD83E\uDDED';
    if (theme.id === 'nature-weather') return '\u26F0\uFE0F';
    if (theme.id === 'food-drinks') return '\uD83C\uDF7D\uFE0F';
    return '\uD83E\uDDED';
}

function renderChallengeVisual(theme, question, matchMode) {
    if (!question) {
        elements.challengeVisual.classList.remove('challenge-visual--match');
        elements.challengeVisual.innerHTML = `<span>${getThemeVisualEmoji(theme)}</span>`;
        return;
    }

    elements.challengeVisual.classList.remove('challenge-visual--match');
    elements.challengeVisual.innerHTML = `<span>${question.term.emoji}</span>`;
}

function resetActiveChallenge() {
    stopTimer();
    state.stageLive = false;
    state.challengePhase = 'idle';
    state.currentQuestion = null;
    state.questions = [];
    state.questionIndex = 0;
    state.stagePoints = 0;
    state.stageCorrect = 0;
    state.stageWrong = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.latestAccuracy = 0;
    state.questionResolved = false;
    state.matchSelection = { signal: '', emoji: '' };
    state.lastResolvedAnswer = '';
    state.learnDeck = [];
    state.learnIndex = 0;
    state.assessItems = [];
    state.assessBank = [];
    state.assessAnswers = {};
    state.assessChecked = false;
    state.pendingResultSummary = null;
}

function toggleGameModeVisibility() {
    elements.choiceGrid.classList.toggle('is-hidden-for-mode', false);
}

function renderGame() {
    const theme = localizeTheme(getTheme());
    const stage = localizeStage(state.activeThemeId, getStage());
    if (!theme || !stage) return;
    const gameText = t;
    const gameLayout = document.querySelector('.game-layout');
    const gameFeedback = document.getElementById('gameFeedback');
    const gameFooterStats = document.querySelector('.game-footer__stats');
    const gameBadges = document.querySelector('.game-badges');
    state.progress.lastPlayedTheme = theme.id;
    elements.gameCard?.classList.add('is-match-mode');
    elements.gameCard?.classList.remove('is-context-mode');
    elements.challengeVisual.classList.toggle('is-hidden-for-mode', false);
    if (elements.stageJourney) {
        elements.stageJourney.hidden = state.challengePhase !== 'idle' || state.stageLive;
        elements.stageJourney.style.display = state.challengePhase === 'idle' && !state.stageLive ? '' : 'none';
    }
    elements.timerBadge.hidden = false;
    if (gameBadges) gameBadges.style.display = '';
    gameFooterStats?.removeAttribute('hidden');
    if (gameLayout) gameLayout.style.display = '';
    if (gameFeedback) gameFeedback.style.display = '';
    elements.gameThemeTitle.textContent = `${theme.title} - ${stage.name}`;
    elements.gameThemeDescription.textContent = stage.focus;
    elements.stagePointsLabel.textContent = `${gameText('stagePoints')}: ${state.stagePoints}`;
    elements.stageAccuracyLabel.textContent = `${gameText('accuracy')}: ${state.latestAccuracy}%`;
    elements.nextQuestionButton.textContent = gameText('nextChallenge');
    elements.resetStageButton.textContent = gameText('replay');

    if (state.challengePhase === 'learn') {
        if (gameLayout) gameLayout.style.display = 'none';
        if (gameFeedback) gameFeedback.style.display = 'none';
        renderLearnPhase(theme, stage);
        return;
    }

    if (state.challengePhase === 'assess') {
        renderAssessPhase(theme, stage);
        return;
    }

    if (!state.stageLive || !state.currentQuestion) {
        if (gameLayout) gameLayout.style.display = 'none';
        if (gameFeedback) gameFeedback.style.display = 'none';
        gameFooterStats?.setAttribute('hidden', 'hidden');
        elements.timerBadge.hidden = true;
        renderChallengeVisual(theme, null, false);
        elements.challengeTypeLabel.textContent = gameText('routeFocus');
        elements.challengePrompt.textContent = stage.focus;
        elements.challengeHint.textContent = gameText('noChallenge');
        elements.challengeExample.textContent = `${theme.summary} ${randomFrom(EVEREST_LINES.info)}`;
        elements.choiceGrid.innerHTML = '';
        elements.choiceGrid.classList.remove('choice-grid--match');
        elements.choiceGrid.classList.remove('choice-grid--learn');
        elements.choiceGrid.classList.remove('choice-grid--assess');
        elements.nextQuestionButton.hidden = true;
        elements.questionCounter.hidden = false;
        elements.questionCounter.style.display = '';
        elements.streakBadge.hidden = false;
        elements.streakBadge.style.display = '';
        elements.questionCounter.textContent = '0 / 0';
        elements.timerBadge.textContent = '15s';
        elements.timerBadge.style.display = 'none';
        elements.streakBadge.textContent = 'Streak 0';
        elements.progressBar.style.width = '0%';
        setFeedback('idle', gameText('idleTitle'), gameText('idleText'));
        toggleGameModeVisibility();
        return;
    }

    const question = state.currentQuestion;
    renderChallengeVisual(theme, question, false);
    if (gameLayout) gameLayout.style.display = '';
    if (gameFeedback) gameFeedback.style.display = '';
    gameFooterStats?.removeAttribute('hidden');
    elements.timerBadge.hidden = false;
    elements.timerBadge.style.display = '';
    elements.questionCounter.hidden = false;
    elements.questionCounter.style.display = '';
    elements.streakBadge.hidden = false;
    elements.streakBadge.style.display = '';
    const selectedEmojiOption = question.emojiChoices.find((option) => normalizeWord(option.en) === state.matchSelection.emoji) || null;
    elements.challengeTypeLabel.textContent = getGameModeLabel();
    elements.challengePrompt.textContent = gameText('matchPairPrompt', { word: question.term.en });
    elements.challengeHint.textContent = `${gameText('hintPrefix')}: ${question.term.hint}`;
    elements.challengeExample.textContent = `${gameText('matchPairHelp')} ${selectedEmojiOption ? `${gameText('matchSelectionEmoji')}: ${selectedEmojiOption.emoji} ${selectedEmojiOption.es}` : gameText('matchSelectionIdle')}`;
    elements.questionCounter.textContent = `${state.questionIndex + 1} / ${state.questions.length}`;
    elements.timerBadge.textContent = `${state.secondsLeft}s`;
    elements.streakBadge.textContent = `Streak ${state.streak}`;
    elements.progressBar.style.width = `${(state.questionIndex / state.questions.length) * 100}%`;
    elements.nextQuestionButton.hidden = !state.questionResolved;
    toggleGameModeVisibility();

    elements.choiceGrid.classList.add('choice-grid--match');
    elements.choiceGrid.classList.remove('choice-grid--learn');
    elements.choiceGrid.classList.remove('choice-grid--assess');
    elements.choiceGrid.innerHTML = `
        <div class="match-summit">
            <div class="match-summit__intro">
                <span class="match-summit__eyebrow">${gameText('summitMatch')}</span>
                <p class="match-summit__guide">${gameText('matchPairHelp')}</p>
            </div>
            <div class="match-board">
                <section class="match-center match-center--left" aria-label="${question.term.en}">
                    <div class="match-center__pulse"></div>
                    <span class="match-center__badge">${gameText('summitMatch')}</span>
                    <span class="match-center__mini">${gameText('matchSelectionIdle')}</span>
                    <div class="match-center__core">
                        <span class="match-center__word-label">${gameText('challengeWord')}</span>
                        <strong class="match-center__word">${question.term.en}</strong>
                    </div>
                    <div class="match-center__status">
                        <span class="match-center__status-pill is-filled">${getThemeMatchSignalEmoji(question.themeId)} ${localizeTheme(getTheme(question.themeId))?.title || gameText('matchSignalLabel')}</span>
                        <span class="match-center__status-pill ${selectedEmojiOption ? 'is-filled' : ''}">${selectedEmojiOption ? `${selectedEmojiOption.emoji} ${selectedEmojiOption.es}` : gameText('matchMeaningPending')}</span>
                    </div>
                </section>
                <section class="match-lane match-lane--emoji" aria-label="${gameText('matchEmojiLabel')}">
                    <span class="match-lane__label">${gameText('matchEmojiStep')}</span>
                    <div class="match-column__list">
                        ${question.emojiChoices.map((option) => `<button class="choice-button choice-button--match ${normalizeWord(option.en) === state.matchSelection.emoji ? 'is-selected' : ''}" data-match-side="emoji" data-match-value="${option.en}" type="button"><span class="choice-button__media"><span class="choice-button__kicker">${option.laneLabel}</span><span class="choice-button__emoji">${option.emoji}</span></span><span class="choice-button__copy"><span class="choice-button__title">${option.es}</span><span class="choice-button__detail">${option.hint}</span></span></button>`).join('')}
                    </div>
                </section>
            </div>
        </div>
    `;
    elements.choiceGrid.querySelectorAll('[data-match-side]').forEach((button) => button.addEventListener('click', () => handleMatchChoice(button.dataset.matchSide, button.dataset.matchValue)));
}

function startTimer() {
    clearInterval(state.timerId);
    state.timerId = window.setInterval(() => {
        state.secondsLeft -= 1;
        elements.timerBadge.textContent = `${state.secondsLeft}s`;
        if (state.secondsLeft <= 0) {
            clearInterval(state.timerId);
            resolveAnswer(null, true);
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(state.timerId);
    state.timerId = null;
}

function maybeSpeakPrompt() {
    if (!state.settings.voiceOn || !window.speechSynthesis || !state.currentQuestion) return;
    const utteranceText = state.settings.gameMode === 'match'
        ? `Match the route clue and emoji for ${state.currentQuestion.term.en}`
        : state.settings.gameMode === 'context'
            ? `Choose the word that completes the sentence for ${state.currentQuestion.term.en}`
        : `Find the English word for ${state.currentQuestion.term.es}`;
    const utterance = new SpeechSynthesisUtterance(utteranceText);
    utterance.lang = 'en-US';
    utterance.rate = 0.95;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
}

function playTone(type) {
    if (!state.settings.soundOn) return;
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return;
    const context = new Context();
    const oscillator = context.createOscillator();
    const gainNode = context.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(context.destination);
    oscillator.type = 'sine';
    oscillator.frequency.value = type === 'success' ? 660 : 220;
    gainNode.gain.setValueAtTime(0.001, context.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.08, context.currentTime + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.22);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.22);
}

function startStage() {
    const stage = getStage();
    if (!stage) return;
    state.challengePhase = 'play';
    state.stageLive = true;
    state.questions = buildQuestions(stage);
    state.questionIndex = 0;
    state.stageStartedAt = Date.now();
    state.stagePoints = 0;
    state.stageCorrect = 0;
    state.stageWrong = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.latestAccuracy = 0;
    state.questionResolved = false;
    loadQuestion();
    pushToast(randomFrom(EVEREST_LINES.info), `${stage.name} is open. ${stage.focus}`, 'info');
    document.getElementById('gameCard')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function loadQuestion() {
    state.currentQuestion = state.questions[state.questionIndex] || null;
    state.questionResolved = false;
    state.secondsLeft = 15;
    state.matchSelection = { signal: '', emoji: '' };
    state.lastResolvedAnswer = '';
    state.challengePhase = 'play';
    renderGame();
    if (state.currentQuestion) {
        startTimer();
        maybeSpeakPrompt();
    }
}

function handleMatchChoice(side, value) {
    if (state.questionResolved || !state.currentQuestion || state.challengePhase !== 'play') return;

    if (side === 'emoji') {
        state.matchSelection.emoji = normalizeWord(value);
    }

    renderGame();

    if (!state.matchSelection.emoji) return;

    const matchedEmoji = state.matchSelection.emoji === normalizeWord(state.currentQuestion.term.en);
    resolveAnswer(matchedEmoji ? state.currentQuestion.term.en : state.matchSelection.emoji, false);
}

function submitAnswer(answer) {
    if (state.questionResolved || !state.currentQuestion) return;
    resolveAnswer(answer, false);
}

function applyMatchResultState(button, resultType) {
    if (!button) return;

    const darkMode = document.body?.dataset.themeMode === 'dark';
    const kicker = button.querySelector('.choice-button__kicker');
    const title = button.querySelector('.choice-button__title');
    const detail = button.querySelector('.choice-button__detail');
    const emoji = button.querySelector('.choice-button__emoji');

    button.classList.remove('is-selected');
    button.style.setProperty('transform', 'translateY(-3px) scale(1.01)', 'important');

    if (resultType === 'correct') {
        button.classList.add('is-correct');
        button.classList.remove('is-wrong');
        button.style.setProperty('background', darkMode
            ? 'linear-gradient(180deg, rgba(23, 61, 39, 0.99), rgba(15, 46, 30, 0.99))'
            : 'linear-gradient(180deg, rgba(231, 255, 238, 0.99), rgba(205, 245, 216, 0.97))', 'important');
        button.style.setProperty('border-color', darkMode ? 'rgba(108, 216, 140, 0.4)' : 'rgba(61, 168, 92, 0.52)', 'important');
        button.style.setProperty('box-shadow', darkMode ? '0 18px 32px rgba(23, 61, 39, 0.34)' : '0 18px 32px rgba(61, 168, 92, 0.2)', 'important');
        button.style.setProperty('color', darkMode ? '#dcffe5' : '#1d5b2d', 'important');
        if (kicker) {
            kicker.style.setProperty('background', darkMode ? 'rgba(108, 216, 140, 0.16)' : 'rgba(61, 168, 92, 0.14)', 'important');
            kicker.style.setProperty('color', darkMode ? '#d5ffdf' : '#23723a', 'important');
        }
        [title, detail, emoji].forEach((node) => node?.style.setProperty('color', darkMode ? '#e7ffed' : '#1f5f31', 'important'));
        return;
    }

    if (resultType === 'wrong') {
        button.classList.add('is-wrong');
        button.classList.remove('is-correct');
        button.style.setProperty('background', darkMode
            ? 'linear-gradient(180deg, rgba(76, 29, 33, 0.99), rgba(54, 18, 21, 0.99))'
            : 'linear-gradient(180deg, rgba(255, 240, 240, 0.99), rgba(255, 220, 220, 0.97))', 'important');
        button.style.setProperty('border-color', darkMode ? 'rgba(255, 132, 132, 0.36)' : 'rgba(214, 74, 74, 0.48)', 'important');
        button.style.setProperty('box-shadow', darkMode ? '0 18px 32px rgba(76, 29, 33, 0.3)' : '0 18px 32px rgba(214, 74, 74, 0.18)', 'important');
        button.style.setProperty('color', darkMode ? '#ffe1e1' : '#7a2020', 'important');
        if (kicker) {
            kicker.style.setProperty('background', darkMode ? 'rgba(255, 132, 132, 0.14)' : 'rgba(214, 74, 74, 0.14)', 'important');
            kicker.style.setProperty('color', darkMode ? '#ffe1e1' : '#992f2f', 'important');
        }
        [title, detail, emoji].forEach((node) => node?.style.setProperty('color', darkMode ? '#ffe8e8' : '#7a2424', 'important'));
    }
}

function resolveAnswer(answer, timedOut) {
    if (state.questionResolved || !state.currentQuestion) return;
    stopTimer();
    state.questionResolved = true;
    state.lastResolvedAnswer = answer ? normalizeWord(answer) : '';
    const correct = !timedOut && normalizeWord(answer) === normalizeWord(state.currentQuestion.term.en);

    if (correct) {
        const earned = 1;
        state.stageCorrect += 1;
        state.streak += 1;
        state.bestStreak = Math.max(state.bestStreak, state.streak);
        state.stagePoints += earned;
        playTone('success');
        setFeedback('correct', t('correctTitle'), randomFrom(EVEREST_LINES.success));
        pushToast(randomFrom(EVEREST_LINES.success), `${state.currentQuestion.term.en} +${earned} pt`, 'success');
    } else {
        state.stageWrong += 1;
        state.streak = 0;
        playTone('error');
        setFeedback('incorrect', timedOut ? t('timeoutTitle') : t('wrongTitle'), timedOut ? t('timeoutText') : `${randomFrom(EVEREST_LINES.error)} ${state.currentQuestion.term.en}.`);
        pushToast(randomFrom(EVEREST_LINES.error), timedOut ? t('timeoutText') : `${state.currentQuestion.term.en} was the safe step.`, 'danger');
    }

    state.latestAccuracy = Math.round((state.stageCorrect / (state.stageCorrect + state.stageWrong)) * 100);
    elements.stagePointsLabel.textContent = `${tg('stagePoints')}: ${state.stagePoints}`;
    elements.stageAccuracyLabel.textContent = `${tg('accuracy')}: ${state.latestAccuracy}%`;
    elements.nextQuestionButton.hidden = false;
    elements.choiceGrid.querySelectorAll('[data-match-side]').forEach((button) => {
        button.disabled = true;
        const value = button.dataset.matchValue || '';
        const normalizedValue = normalizeWord(value);
        const targetValue = normalizeWord(state.currentQuestion.term.en);
        const selectedValue = state.matchSelection.emoji;

        if (normalizedValue === targetValue) {
            applyMatchResultState(button, 'correct');
        } else if (!correct && normalizedValue === selectedValue) {
            applyMatchResultState(button, 'wrong');
        }
    });
}

function advanceQuestion() {
    if (!state.stageLive) return;
    if (state.questionIndex >= state.questions.length - 1) {
        finishStage();
    } else {
        state.questionIndex += 1;
        loadQuestion();
    }
}

function finishStage() {
    stopTimer();
    state.stageLive = false;
    const stage = getStage();
    const theme = getTheme();
    const accuracy = Math.round((state.stageCorrect / state.questions.length) * 100);
    const win = accuracy >= 80;
    state.progress.totalPlayMs += Date.now() - state.stageStartedAt;
    state.progress[win ? 'wins' : 'losses'] += 1;
    state.progress.lastPlayedTheme = theme.id;
    if (!state.progress.stageResults[theme.id]) state.progress.stageResults[theme.id] = {};
    const existing = state.progress.stageResults[theme.id][stage.id] || { attempts: 0, clears: 0, bestAccuracy: 0 };
    state.progress.stageResults[theme.id][stage.id] = {
        attempts: existing.attempts + 1,
        clears: existing.clears + (win ? 1 : 0),
        bestAccuracy: Math.max(existing.bestAccuracy, accuracy)
    };
    saveProgress();
    state.pendingResultSummary = { win, accuracy, totalEarned: state.stagePoints };
    renderAll();
    startAssessPhase();
}

function openResultModal(win, accuracy, totalEarned, assessPoints) {
    elements.resultIcon.textContent = win ? '\u26F0\uFE0F' : '\uD83E\uDDD7';
    elements.resultBadge.textContent = win ? t('stageClear') : t('stageRetry');
    elements.resultTitle.textContent = win ? getStage().name : `${getStage().name} again`;
    elements.resultSubtitle.textContent = win ? t('resultWinText') : t('resultLoseText');
    elements.resultStats.innerHTML = `<div class="result-stat"><span>${t('accuracy')}</span><strong>${accuracy}%</strong></div><div class="result-stat"><span>${t('points')}</span><strong>${totalEarned}</strong></div><div class="result-stat"><span>${t('wins')}</span><strong>${state.stageCorrect}/${state.questions.length}</strong></div><div class="result-stat"><span>${t('assessTitle')}</span><strong>${assessPoints}/10</strong></div>`;
    openModal('resultModal');
}

function renderLeaderboard() {
    const leaderboard = getLeaderboardDisplayEntries();
    if (!leaderboard.length) {
        elements.leaderboardPreview.innerHTML = `<div class="leaderboard-preview__row"><div><strong>${t('noLeaderboard')}</strong></div></div>`;
        elements.leaderboardTableBody.innerHTML = '';
        return;
    }

    const previewAwards = ['\uD83E\uDD47', '\uD83E\uDD48', '\uD83E\uDD49'];
    elements.leaderboardPreview.innerHTML = leaderboard.slice(0, 7).map((entry, index) => {
        const award = previewAwards[index] || '';
        return `<div class="leaderboard-preview__row is-top-${index + 1}">
            <div class="leaderboard-preview__motion">
                <div class="leaderboard-preview__rank-block">
                    <span class="leaderboard-preview__rank" aria-label="Rank ${index + 1}">${index + 1}</span>
                </div>
                <div class="leaderboard-preview__copy">
                    <strong>${entry.profileEmoji || '\uD83E\uDDE0'} ${entry.username}</strong>
                    <div class="leaderboard-preview__stats">
                        <span class="leaderboard-preview__stat leaderboard-preview__stat--points"><b>${entry.points}</b> Points</span>
                        <span class="leaderboard-preview__stat leaderboard-preview__stat--wins"><b>${entry.wins}</b> Wins</span>
                    </div>
                </div>
                <div class="leaderboard-preview__side">
                    ${award ? `<span class="leaderboard-preview__medal" aria-hidden="true"><span class="leaderboard-preview__medal-glyph">${award}</span></span>` : ''}
                </div>
            </div>
        </div>`;
    }).join('');
    elements.leaderboardTableBody.innerHTML = leaderboard.map((entry, index) => `<tr class="leaderboard-row is-top-${index + 1}"><td class="leaderboard-rank-cell"><div class="leaderboard-rank-wrap"><span class="leaderboard-rank" aria-label="Rank ${index + 1}">${index + 1}</span></div></td><td class="leaderboard-profile-cell"><div class="leaderboard-profile"><span class="leaderboard-avatar" style="background:${entry.profileColor || '#4b74f0'}">${entry.profileEmoji || '\uD83E\uDDE0'}</span><div class="leaderboard-profile__copy"><strong>${entry.username}</strong></div></div></td><td class="leaderboard-course-cell">${entry.course || 'Route pending'}</td><td class="leaderboard-metric-cell leaderboard-metric-cell--points">${entry.points}</td><td class="leaderboard-metric-cell leaderboard-metric-cell--wins">${entry.wins}</td><td class="leaderboard-metric-cell leaderboard-metric-cell--losses">${entry.losses}</td><td class="leaderboard-time-cell">${formatDuration(entry.totalPlayMs)}</td></tr>`).join('');
}

function renderExplorerThemeSelect() {
    const countForTheme = (themeId) => state.library.filter((entry) => entry.theme === themeId).length;
    const localizedThemes = state.themes.map((theme) => localizeTheme(theme));
    const options = [
        { id: 'all', title: t('allThemes'), meta: `${state.library.length} terms`, search: `${t('allThemes')} all explorer` },
        ...localizedThemes.map((theme) => ({ id: theme.id, title: theme.title, meta: `${countForTheme(theme.id)} terms`, search: `${theme.title} ${theme.summary}` }))
    ];

    elements.explorerThemeSelect.value = state.explorerTheme;
    if (elements.explorerThemeTriggerLabel) {
        const selected = options.find((option) => option.id === state.explorerTheme);
        elements.explorerThemeTriggerLabel.textContent = selected ? selected.title : t('allThemes');
    }

    if (elements.explorerThemeOptions) {
        elements.explorerThemeOptions.innerHTML = options.map((option) => `<button type="button" class="course-option explorer-theme-option ${option.id === state.explorerTheme ? 'active' : ''}" data-value="${option.id}" data-search="${option.search.toLowerCase()}"><span class="course-option-main">${option.title}</span><span class="course-option-alt">${option.meta}</span></button>`).join('');
        elements.explorerThemeOptions.querySelectorAll('[data-value]').forEach((button) => button.addEventListener('click', () => selectExplorerTheme(button.dataset.value)));
    }
}

function setExplorerThemeDropdownState(isOpen) {
    if (!elements.explorerThemeSelectShell || !elements.explorerThemeTrigger || !elements.explorerThemeDropdown) return;

    if (isOpen) {
        elements.explorerThemeDropdown.hidden = false;
        elements.explorerThemeTrigger.setAttribute('aria-expanded', 'true');
        window.requestAnimationFrame(() => {
            window.requestAnimationFrame(() => {
                elements.explorerThemeSelectShell.classList.add('open');
            });
        });
        if (elements.explorerThemeSearch) {
            window.requestAnimationFrame(() => elements.explorerThemeSearch.focus());
        }
        return;
    }

    elements.explorerThemeSelectShell.classList.remove('open');
    elements.explorerThemeTrigger.setAttribute('aria-expanded', 'false');

    window.setTimeout(() => {
        if (!elements.explorerThemeSelectShell.classList.contains('open')) {
            elements.explorerThemeDropdown.hidden = true;
        }
    }, 240);
}

function filterExplorerThemeOptions(query) {
    if (!elements.explorerThemeOptions) return;
    const normalizedQuery = query.trim().toLowerCase();
    elements.explorerThemeOptions.querySelectorAll('.explorer-theme-option').forEach((option) => {
        const haystack = (option.dataset.search || option.dataset.value || '').toLowerCase();
        option.classList.toggle('hidden', !haystack.includes(normalizedQuery));
    });
}

function selectExplorerTheme(value) {
    state.explorerTheme = value;
    elements.explorerThemeSelect.value = value;
    if (elements.explorerThemeSearch) {
        elements.explorerThemeSearch.value = '';
        filterExplorerThemeOptions('');
    }
    setExplorerThemeDropdownState(false);
        renderExplorer();
}

function setupExplorerThemeSelect() {
    if (!elements.explorerThemeSelectShell || !elements.explorerThemeTrigger || !elements.explorerThemeDropdown) return;

    elements.explorerThemeTrigger.addEventListener('click', () => {
        const willOpen = elements.explorerThemeDropdown.hidden;
        setExplorerThemeDropdownState(willOpen);
    });

    elements.explorerThemeSearch?.addEventListener('input', () => {
        filterExplorerThemeOptions(elements.explorerThemeSearch.value);
    });

    document.addEventListener('click', (event) => {
        if (!elements.explorerThemeSelectShell.contains(event.target)) {
            setExplorerThemeDropdownState(false);
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            setExplorerThemeDropdownState(false);
        }
    });
}


function getDefaultControlWordDraft() {
    return {
        wordId: '',
        theme: '',
        term: '',
        type: '',
        meaning: '',
        example: '',
        tip: '',
        emoji: '\uD83D\uDCD8'
    };
}

function getControlWordDraft() {
    return getDefaultControlWordDraft();
}

function saveControlWordDraft() {
    return;
}

function clearControlWordDraft() {
    state.controlWordDraft = getDefaultControlWordDraft();
}

function getControlWordPayloadFromInputs() {
    return getDefaultControlWordDraft();
}

function persistControlModeChanges() {
    return { wordAction: '' };
}

async function removeControlUsersFromRanking() {
    return;
}

async function closeControlUserSessions() {
    return;
}

async function applyControlStatsChanges() {
    return;
}

async function saveControlWord() {
    return;
}

async function deleteControlWord() {
    return;
}

function createControlSelectMarkup() {
    return '';
}

function setControlSelectDropdownState() {
    return;
}

function filterControlSelectOptions() {
    return;
}

function setupControlSelect({ shellId, inputId, triggerId, labelId, dropdownId, searchId, optionsId, onSelect }) {
    const shell = document.getElementById(shellId);
    const hiddenInput = document.getElementById(inputId);
    const trigger = document.getElementById(triggerId);
    const label = document.getElementById(labelId);
    const dropdown = document.getElementById(dropdownId);
    const searchInput = document.getElementById(searchId);
    const optionsRoot = document.getElementById(optionsId);

    if (!shell || !hiddenInput || !trigger || !label || !dropdown || !optionsRoot) return;

    trigger.addEventListener('click', () => {
        const willOpen = dropdown.hidden;
        setControlSelectDropdownState(shell, trigger, dropdown, willOpen, searchInput);
    });

    searchInput?.addEventListener('input', () => {
        filterControlSelectOptions(optionsRoot, searchInput.value);
    });

    optionsRoot.querySelectorAll('[data-value]').forEach((button) => {
        button.addEventListener('click', () => {
            hiddenInput.value = button.dataset.value || '';
            label.textContent = button.querySelector('.course-option-main')?.textContent || hiddenInput.value;
            if (searchInput) {
                searchInput.value = '';
                filterControlSelectOptions(optionsRoot, '');
            }
            setControlSelectDropdownState(shell, trigger, dropdown, false, searchInput);
            onSelect?.(hiddenInput.value);
        });
    });

    shell.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            setControlSelectDropdownState(shell, trigger, dropdown, false, searchInput);
            trigger.focus();
        }
    });

    shell.addEventListener('focusout', (event) => {
        if (!shell.contains(event.relatedTarget)) {
            setControlSelectDropdownState(shell, trigger, dropdown, false, searchInput);
        }
    });
}

function syncSearchClearButton(input, button) {
    if (!input || !button) return;
    button.hidden = !input.value.trim();
}

function setupSearchClearButton(input, button) {
    if (!input || !button) return;

    syncSearchClearButton(input, button);

    input.addEventListener('input', () => {
        syncSearchClearButton(input, button);
    });

    button.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        input.value = '';
        input.dispatchEvent(new Event('input', { bubbles: true }));
        syncSearchClearButton(input, button);
        input.focus();
    });
}

function renderExplorer() {
    const theme = getTheme();
    const featured = state.library.filter((entry) => entry.theme === theme.id).slice(0, 3);
    if (elements.explorerFeatured) {
        elements.explorerFeatured.innerHTML = featured.length
            ? featured.map((entry) => `<div class="explorer-featured__card"><span class="explorer-featured__emoji">${entry.emoji}</span><div><strong>${entry.term}</strong><p>${entry.meaning}</p></div></div>`).join('')
            : `<div class="explorer-featured__card"><div><strong>${t('noExplorer')}</strong></div></div>`;
    }
    const filtered = state.library.filter((entry) => (state.explorerTheme === 'all' || entry.theme === state.explorerTheme) && (!state.explorerSearch || normalizeWord(`${entry.term} ${entry.meaning} ${entry.tip} ${entry.example}`).includes(normalizeWord(state.explorerSearch))));
    if (elements.explorerGrid) {
        elements.explorerGrid.innerHTML = filtered.map((entry) => `<article class="explorer-entry"><span class="explorer-entry__emoji">${entry.emoji}</span><div class="explorer-entry__copy"><strong>${entry.term}</strong><p>${entry.meaning}</p><p>${entry.example}</p><div class="explorer-entry__meta"><span class="explorer-entry__chip">${entry.type}</span><span class="explorer-entry__chip">${entry.theme.replace(/-/g, ' ')}</span><span class="explorer-entry__chip">${entry.tip}</span></div></div></article>`).join('');
    }
}

function renderQuickOptions() {
    const items = [
        { label: t('gameMode'), value: getGameModeLabel() },
        { label: t('animations'), value: state.settings.animationsOn ? t('statusOn') : t('statusOff') },
        { label: t('sound'), value: state.settings.soundOn ? t('statusOn') : t('statusOff') },
        { label: t('voice'), value: state.settings.voiceOn ? t('statusOn') : t('statusOff') }
    ];
    elements.quickOptions.innerHTML = items.map((item) => `<button class="quick-option" type="button" data-open-options="true"><div class="quick-option__copy"><strong>${item.label}</strong><span class="quick-option__value">${item.value}</span></div><span class="quick-option__pill">${t('edit')}</span></button>`).join('');
    elements.quickOptions.querySelectorAll('[data-open-options]').forEach((button) => button.addEventListener('click', () => openModal('optionsModal')));
}


function renderOptionsModal() {
    const blocks = [
        {
            title: t('audioBlockTitle'),
            text: t('audioBlockText'),
            buttons: [
                { value: 'sound', label: getOptionStatusMarkup(t('sound'), state.settings.soundOn), active: state.settings.soundOn, action: 'sound' },
                { value: 'voice', label: getOptionStatusMarkup(t('voice'), state.settings.voiceOn), active: state.settings.voiceOn, action: 'voice' }
            ]
        }
    ];
    const blockHtml = blocks.map((block) => `<article class="option-block"><h4>${block.title}</h4><p>${block.text}</p><div class="option-block__actions">${block.buttons.map((button) => {
        const pulseKey = `${button.action}:${button.value}`;
        return `<button class="toggle-pill ${button.active ? 'is-active' : ''} ${state.optionPulseKey === pulseKey ? 'is-pulsing' : ''}" type="button" data-option-action="${button.action}" data-option-value="${button.value}">${button.label}</button>`;
    }).join('')}</div></article>`).join('');
    if (!elements.optionsSections) return;
    elements.optionsSections.innerHTML = blockHtml;
    elements.optionsSections.querySelectorAll('[data-option-action]').forEach((button) => button.addEventListener('click', () => handleOptionChange(button.dataset.optionAction, button.dataset.optionValue)));
}

function clearOptionPulse() {
    if (state.optionPulseTimer) {
        window.clearTimeout(state.optionPulseTimer);
        state.optionPulseTimer = null;
    }
    if (!state.optionPulseKey) return;
    state.optionPulseKey = '';
    if (elements.optionsModal && !elements.optionsModal.hidden) {
        renderOptionsModal();
    }
}

function handleOptionChange(action, value) {
    state.optionPulseKey = `${action}:${value}`;
    if (state.optionPulseTimer) {
        window.clearTimeout(state.optionPulseTimer);
    }
    if (action === 'sound') state.settings.soundOn = !state.settings.soundOn;
    if (action === 'voice') state.settings.voiceOn = !state.settings.voiceOn;
    saveSettings();
    renderAll();
    state.optionPulseTimer = window.setTimeout(clearOptionPulse, 280);
}

function openModal(id) {
    if (!elements[id]) return;
    elements[id].hidden = false;
    elements[id].classList.remove('is-closing');
    elements[id].classList.add('is-opening');
    window.setTimeout(() => elements[id]?.classList.remove('is-opening'), 260);
}

function closeModal(id) {
    if (!elements[id] || elements[id].hidden) return;
    elements[id].classList.remove('is-opening');
    elements[id].classList.add('is-closing');
    window.setTimeout(() => {
        if (!elements[id]) return;
        elements[id].hidden = true;
        elements[id].classList.remove('is-closing');
    }, 220);
}

function pushToast(title, text, kind = 'info') {
    const toast = document.createElement('article');
    toast.className = `toast ${kind === 'success' ? 'is-success' : kind === 'danger' ? 'is-danger' : ''}`;
    toast.innerHTML = `<strong>${title}</strong><span>${text}</span>`;
    elements.toastStack.appendChild(toast);
    window.setTimeout(() => {
        toast.classList.add('is-exiting');
        window.setTimeout(() => toast.remove(), 220);
    }, 2980);
}

function setActiveTheme(themeId) {
    state.activeThemeId = themeId;
    state.progress.lastPlayedTheme = themeId;
    saveProgress();
    state.activeStageId = 1;
    resetActiveChallenge();
    applyThemePalette();
    renderAll();
    document.querySelector('.stage-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderAll() {
    applyThemePalette();
    applyStaticTranslations();
    elements.themeSearchInput.placeholder = t('searchThemes');
    elements.explorerSearchInput.placeholder = t('searchLibrary');
    renderHero();
    renderProfile();
    renderSidebar();
    renderStageList();
    renderGame();
    renderLeaderboard();
        renderExplorer();
    renderOptionsModal();
}

function capitalizeEmbeddedWord(value) {
    const text = String(value || '').trim();
    return text ? text.charAt(0).toLocaleUpperCase() + text.slice(1) : '';
}

function normalizeEmbeddedThemeData(themeData) {
    return {
        ...themeData,
        themes: (themeData?.themes || []).map((theme) => ({
            ...theme,
            stages: (theme.stages || []).map((stage) => ({
                ...stage,
                terms: (stage.terms || []).map((term) => {
                    if (!Array.isArray(term)) return term;
                    const next = [...term];
                    if (typeof next[0] === 'string') next[0] = capitalizeEmbeddedWord(next[0]);
                    if (typeof next[1] === 'string') next[1] = capitalizeEmbeddedWord(next[1]);
                    return next;
                }),
                extraTerms: (stage.extraTerms || []).map((term) => {
                    if (!Array.isArray(term)) return term;
                    const next = [...term];
                    if (typeof next[0] === 'string') next[0] = capitalizeEmbeddedWord(next[0]);
                    if (typeof next[1] === 'string') next[1] = capitalizeEmbeddedWord(next[1]);
                    return next;
                })
            }))
        }))
    };
}

function normalizeEmbeddedLibraryData(libraryData) {
    return {
        ...libraryData,
        entries: (libraryData?.entries || []).map((entry) => ({
            ...entry,
            term: capitalizeEmbeddedWord(entry.term),
            meaning: capitalizeEmbeddedWord(entry.meaning)
        }))
    };
}
function loadData() {
    const themeData = normalizeEmbeddedThemeData(window.__EVEREST_THEME_DATA__);
    const libraryData = normalizeEmbeddedLibraryData(window.__EVEREST_LIBRARY_DATA__);
    state.themes = themeData.themes;
    state.baseLibrary = libraryData.entries;
    refreshLibraryFromStorage();
    const defaultThemeId = state.themes.some((theme) => theme.id === 'basic-communication')
        ? 'basic-communication'
        : state.themes[0].id;
    const persistedThemeId = state.progress.lastPlayedTheme;
    state.activeThemeId = state.themes.some((theme) => theme.id === persistedThemeId)
        ? persistedThemeId
        : defaultThemeId;
    state.progress.lastPlayedTheme = state.activeThemeId;
    saveProgress();
    return Promise.resolve();
}

function logoutUser(shouldRedirect) {
    const userId = getUserId(state.user);
    const users = pruneUsers().filter((user) => getUserId(user) !== userId);
    writeStorage(STORAGE_KEYS.users, users);

    const allProgress = readAllProgress();
    delete allProgress[userId];
    writeAllProgress(allProgress);

    state.sharedLeaderboard = state.sharedLeaderboard.filter((user) => getUserId(user) !== userId);
    void deleteSharedLeaderboardUser(userId);
    localStorage.removeItem(STORAGE_KEYS.activeUser);
    pushToast(randomFrom(EVEREST_LINES.info), t('logoutDone'), 'info');
    if (shouldRedirect) {
        window.setTimeout(() => {
            window.location.href = LOGIN_FALLBACK_URL;
        }, 380);
    }
}

function bindEvents() {
    if (elements.sidebarBrand) {
        elements.sidebarBrand.setAttribute('role', 'button');
        elements.sidebarBrand.setAttribute('tabindex', '0');
        elements.sidebarBrand.setAttribute('title', 'Refresh Everest');
        elements.sidebarBrand.addEventListener('click', () => window.location.reload());
        elements.sidebarBrand.addEventListener('keydown', (event) => {
            if (event.key !== 'Enter' && event.key !== ' ') return;
            event.preventDefault();
            window.location.reload();
        });
    }

    elements.sidebarToggle?.addEventListener('click', () => {
        if (window.innerWidth <= 1080) {
            elements.appShell.classList.toggle('sidebar-open');
        } else {
            elements.appShell.classList.toggle('sidebar-collapsed');
        }
    });

    elements.sidebarSearch?.addEventListener('click', () => ensureSidebarSearchFocus());

    elements.themeSearchInput.placeholder = t('searchThemes');
    elements.explorerSearchInput.placeholder = t('searchLibrary');

    elements.themeSearchInput?.addEventListener('input', (event) => {
        state.searchTerm = event.target.value;
        renderSidebar();
    });

    elements.heroLearnButton?.addEventListener('click', startLearnPhase);
    elements.heroStartButton?.addEventListener('click', startLearnPhase);
    elements.heroAssessButton?.addEventListener('click', startAssessPhase);
    elements.stageToggle?.addEventListener('click', () => togglePanel(elements.stageToggle, elements.stageBody));
    elements.explorerToggle?.addEventListener('click', () => togglePanel(elements.explorerToggle, elements.explorerBody));
    elements.optionsToggle?.addEventListener('click', () => togglePanel(elements.optionsToggle, elements.optionsBody));
    elements.themeModeQuickToggle?.addEventListener('click', () => {
        state.settings.themeMode = state.settings.themeMode === 'light' ? 'dark' : 'light';
        saveSettings();
        renderAll();
    });

    elements.openExplorerInlineButton?.addEventListener('click', () => openModal('explorerModal'));
    elements.explorerButton?.addEventListener('click', () => openModal('explorerModal'));
    elements.openLeaderboardInlineButton?.addEventListener('click', () => openModal('leaderboardModal'));
    elements.leaderboardButton?.addEventListener('click', () => openModal('leaderboardModal'));
    elements.optionsButton?.addEventListener('click', () => openModal('optionsModal'));
    elements.logoutButton?.addEventListener('click', () => logoutUser(true));

    elements.explorerSearchInput?.addEventListener('input', (event) => {
        state.explorerSearch = event.target.value;
        renderExplorer();
    });

    elements.nextQuestionButton?.addEventListener('click', advanceQuestion);
    elements.resetStageButton?.addEventListener('click', () => {
        resetActiveChallenge();
        renderGame();
    });

    elements.resultReplayButton?.addEventListener('click', () => {
        closeModal('resultModal');
        startLearnPhase();
    });
    elements.resultContinueButton?.addEventListener('click', () => {
        closeModal('resultModal');
        const theme = getTheme();
        const nextStage = theme.stages.find((stage) => stage.id === state.activeStageId + 1);
        if (nextStage) state.activeStageId = nextStage.id;
        state.currentQuestion = null;
        state.questions = [];
        renderAll();
    });

    document.querySelectorAll('[data-close-modal]').forEach((button) => {
        button.addEventListener('click', () => closeModal(button.dataset.closeModal));
    });

    document.addEventListener('click', (event) => {
        if (window.innerWidth <= 1080 && !elements.sidebar.contains(event.target) && !elements.sidebarToggle.contains(event.target)) {
            elements.appShell.classList.remove('sidebar-open');
        }
    });

    window.addEventListener('resize', () => syncThemeDeckState());

    window.addEventListener('storage', (event) => {
        if (event.key === STORAGE_KEYS.customWords) {
            refreshLibraryFromStorage();
            renderAll();
            return;
        }

        if ([STORAGE_KEYS.users, STORAGE_KEYS.progress, STORAGE_KEYS.activeUser].includes(event.key)) {
            bootstrapUser();
            renderAll();
        }
    });
}

function updateRecurringUi() {
    updateCountdown();
    renderLeaderboard();
    renderProfile();
    void cleanupExpiredSharedLeaderboard();
}

function setupManagedUserMultiSelect() {
    return;
}

function refreshManagedUserPanel() {
    return;
}

function getThemeDeckCard() {
    return elements.themeDeckBody?.closest('.theme-overview-card') || null;
}

function setThemeDeckCollapsed(shouldCollapse) {
    const deckCard = getThemeDeckCard();
    if (!deckCard || !elements.themeDeckToggle) return;

    deckCard.classList.toggle('compact-collapsed', shouldCollapse);
    deckCard.classList.toggle('compact-open', !shouldCollapse);
    elements.themeDeckToggle.setAttribute('aria-expanded', shouldCollapse ? 'false' : 'true');
    renderThemeGrid();
}

function syncThemeDeckState(force = false) {
    const deckCard = getThemeDeckCard();
    if (!deckCard || !elements.themeDeckToggle) return;

    if (force || (!deckCard.classList.contains('compact-collapsed') && !deckCard.classList.contains('compact-open'))) {
        setThemeDeckCollapsed(true);
    }
}

function togglePanel(button, body, shouldCollapse) {
    if (!button || !body) return;
    const collapsed = shouldCollapse ?? !body.classList.contains('panel-collapsible--collapsed');
    body.classList.toggle('panel-collapsible--collapsed', collapsed);
    button.classList.toggle('is-open', !collapsed);
    button.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
}

function ensureSidebarSearchFocus() {
    if (window.innerWidth <= 1080) {
        elements.appShell.classList.add('sidebar-open');
    } else {
        elements.appShell.classList.remove('sidebar-collapsed');
    }
    window.requestAnimationFrame(() => {
        elements.themeSearchInput?.focus();
        elements.themeSearchInput?.select();
    });
}

function hideLoader() {
    elements.loadingScreen.classList.add('is-hidden');
}

function init() {
    loadSettings();
    if (!bootstrapUser()) {
        return;
    }
    setupSharedLeaderboard();
    loadData()
        .then(() => {
            bindEvents();
                    setupSearchClearButton(elements.themeSearchInput, elements.themeSearchClear);
            setupSearchClearButton(elements.explorerSearchInput, elements.explorerSearchClear);
            syncThemeDeckState(true);
            togglePanel(elements.stageToggle, elements.stageBody, false);
            togglePanel(elements.explorerToggle, elements.explorerBody, true);
            togglePanel(elements.optionsToggle, elements.optionsBody, true);
            renderAll();
            updateCountdown();
            if (readStorage(STORAGE_KEYS.activeUser, null)?.username === 'Guest Climber') {
                pushToast(randomFrom(EVEREST_LINES.info), t('noUser'), 'info');
            }
            window.setTimeout(hideLoader, 780);
            window.setInterval(updateRecurringUi, 1000);
        })
        .catch((error) => {
            console.error(error);
            if (elements.loadingMessage) {
                elements.loadingMessage.textContent = 'The ridge hit a little ice. Refresh the page and Everest will rebuild the route.';
            }
            hideLoader();
        });
}

init();