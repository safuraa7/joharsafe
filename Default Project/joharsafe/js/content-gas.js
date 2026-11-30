/* JoharSafe — Module 2: Gas Leak & Confined Spaces (demonstration content) */
(function () {
  "use strict";
  var L = Johar.L;

  Johar.addModule({
    id: "gas",
    icon: "gas",
    color: "#0f766e",
    order: 2,
    title: L("गैस लीक और बंद जगह", "Gas Leak & Confined Spaces", "गैस लीक आर बंद जगह"),
    subtitle: L("गैस, हवादारी और सीमित स्थान", "Gas, ventilation and confined spaces", "गैस, हवा आर बंद जगह"),
    goal: L(
      "गैस लीक की गंध पर सुरक्षित कदम पहचानना, और बंद जगह में बिना परमिट और गैस टेस्ट प्रवेश न करना सीखना।",
      "Recognise safe actions when you smell gas, and learn never to enter a confined space without a permit and gas test.",
      "गैस गंध पर सुरक्षित कदम चिन्हो, आर permit आर gas test बिना बंद जगह माज़े बाङ् घुसे लागि सेखो।"
    ),
    duration: 8,
    version: "1.0-demo",
    source: L(
      "जोहारसेफ़ डेमो स्क्रिप्ट — साइट-स्वीकृत नहीं",
      "JoharSafe demo script — not site-approved",
      "जोहारसेफ़ डेमो स्क्रिप्ट — साइट-स्वीकृत बाङ्"
    ),
    review: L(
      "ड्राफ़्ट — सुरक्षा विशेषज्ञ समीक्षा बाकी",
      "Draft — safety professional review pending",
      "ड्राफ़्ट — सुरक्षा जानकार समीक्षा बाकी"
    ),
    questions: [
      {
        id: "gas-1",
        competency: "hazard",
        segments: L(
          [
            "आपको एक वाल्व के पास गैस की गंध आती है।",
            "आसपास कुछ साथी काम कर रहे हैं और कोई अलार्म नहीं बजा है।"
          ],
          [
            "You smell gas near a valve.",
            "Coworkers are working nearby and no alarm has sounded."
          ],
          [
            "Valve काथे gas गंध आवतेज मेनाक्।",
            "साथी काथे काम मेनाक्, कोई alarm बाङ् बजल।"
          ]
        ),
        question: L(
          "आप सबसे पहले क्या करेंगे?",
          "What would you do first?",
          "आपे आगे चेरा करब?"
        ),
        options: [
          {
            label: L(
              "हवा की दिशा में दूर जाएँ, दूसरों को चेताएँ और अलार्म बजाएँ। पास में स्विच या फ़ोन न चलाएँ।",
              "Move away upwind, warn others and raise the alarm. Do not operate switches or phones nearby.",
              "हवा के दिशा में दूर चलो, आदमी सावधान करो आर alarm बजाओ। Switch या phone मत चलाओ।"
            ),
            correct: true,
            why: L(
              "गैस एक छोटी चिंगारी से भी जल सकती है। दूर जाना और दूसरों को चेताना स्रोत खोजने से पहले सबको बचाता है।",
              "Gas can ignite from a tiny spark. Moving away and warning others protects everyone before you look for the source.",
              "गैस छोटा चिंगारी से भी जल सकते। दूर चलो आर आदमी सावधान करो — स्रोत खोजे आगे सबेन बचाव।"
            )
          },
          {
            label: L(
              "गैस लीक खोजने के लिए अपने फ़ोन की टॉर्च जलाएँ।",
              "Use your phone torch to look for the leak.",
              "Phone torch से leak खोजो।"
            ),
            correct: false,
            why: L(
              "फ़ोन या टॉर्च चिंगारी पैदा कर सकते हैं। गैस वाली जगह पर बिजली के उपकरण न चलाएँ।",
              "A phone or torch can create a spark. Never use electrical devices in a gas leak area.",
              "Phone या torch चिंगारी कर सकते। गैस जगह माज़े बिजली सामान मत चलाओ।"
            )
          },
          {
            label: L(
              "चिंगारी रोकने के लिए पास की बत्ती बंद करें।",
              "Switch off the nearest light to stop a spark.",
              "पास के बत्ती बंद करो, चिंगारी बंद होवे लागि।"
            ),
            correct: false,
            why: L(
              "कोई भी स्विच चलाने से चिंगारी हो सकती है। बिजली के उपकरणों को छोड़ें और बाहर निकलें।",
              "Operating any switch can create a spark. Leave electrical devices alone and evacuate.",
              "कोई भी switch चलाते चिंगारी हो सकते। बिजली सामान छोड़ो आर बाहर निकलो।"
            )
          }
        ],
        keywords: {
          correct: [
            ["move away", "go away", "away", "upwind", "दूर", "हट", "भाग", "निकल", "हवा"],
            ["alarm", "warn", "shout", "alert", "सायरन", "अलार्म", "चेतावनी", "बोल", "बजा"]
          ],
          unsafe: ["phone", "torch", "मोबाइल", "फ़ोन", "टॉर्च", "switch", "light", "बत्ती", "स्विच", "search", "ढूंढ", "ढूँढ", "leak खोज"]
        },
        safeAction: L(
          "दूर जाएँ, हवा की दिशा में रहें, अलार्म बजाएँ और साइट आपातकालीन टीम को बताएँ। स्विच, फ़ोन और खुली आग का इस्तेमाल न करें।",
          "Move away, stay upwind, raise the alarm and tell the site emergency team. Do not use switches, phones or naked flames.",
          "दूर चलो, हवा के दिशा में रहो, alarm बजाओ आर site emergency team काथे बोलो। Switch, phone आर आग मत चलाओ।"
        ),
        keyPoints: L(
          ["दूर जाएँ, हवा की दिशा में", "स्विच और फ़ोन नहीं", "अलार्म बजाएँ"],
          ["Move away and stay upwind", "No switches or phones", "Raise the alarm"],
          ["दूर चलो, हवा में रहो", "Phone/switch मत चलाओ", "Alarm बजाओ"]
        ),
        consequence: L(
          "गैस का बादल छोटी चिंगारी से जलकर विस्फोट कर सकता है। अकेले स्रोत खोजना आपको और बचाने वालों को खतरे में डालता है।",
          "A gas cloud can ignite from a small spark and explode. Searching alone puts you and rescuers at risk.",
          "गैस बादल छोटा चिंगारी से जलते विस्फोट कर सकते। अकेले स्रोत खोजना आपे आर बचावे वाला के खतरा माज़े डालेज।"
        ),
        hint: L(
          "कौन सी चीज़ बिना किसी के ध्यान दिए चिंगारी पैदा कर सकती है?",
          "What can make a spark without anyone noticing?",
          "चेरा चीज़ बिना किसी ध्यान देते चिंगारी कर सकते?"
        ),
        simpler: L(
          "गैस की गंध? दूर जाओ। फ़ोन या स्विच मत चलाओ। अलार्म बजाओ।",
          "Smell gas? Go away. Do not use your phone or a switch. Shout the alarm.",
          "गैस गंध? दूर चलो। Phone या switch मत चलाओ। Alarm बजाओ।"
        )
      },
      {
        id: "gas-2",
        competency: "decision",
        segments: L(
          [
            "सुपरवाइज़र कहता है कि बंद जगह में जल्दी से काम निपटाने के लिए अंदर जाओ।",
            "वहाँ न परमिट है, न गैस टेस्ट हुआ है, और न कोई स्टैंडबाय व्यक्ति है।"
          ],
          [
            "A supervisor asks you to go into a confined space quickly to finish a job.",
            "There is no permit, no gas test and no standby person."
          ],
          [
            "Supervisor बोलेज: बंद जगह माज़े जल्दी काम निपटाए लागि अंदर जाओ।",
            "Permit बाङ्, gas test बाङ्, standby आदमी बाङ्।"
          ]
        ),
        question: L(
          "आप क्या करेंगे?",
          "What would you do?",
          "आपे चेरा करब?"
        ),
        options: [
          {
            label: L(
              "परमिट, गैस टेस्ट और स्टैंडबाय व्यक्ति तैयार होने तक अंदर जाने से मना करें।",
              "Refuse to enter until a permit, gas test and standby person are in place.",
              "Permit, gas test आर standby आदमी तैयार बाङ् होवे तक अंदर मत जाओ।"
            ),
            correct: true,
            why: L(
              "बिना जाँच और बचाव योजना के बंद जगह जानलेवा हो सकती है। असुरक्षित प्रवेश से मना करना सही कार्रवाई है।",
              "A confined space can be deadly without testing and a rescue plan. Refusing an unsafe entry is the right action.",
              "जाँच आर rescue plan बिना बंद जगह जानलेवा हो सकते। असुरक्षित प्रवेश से मना करना ठीक काम।"
            )
          },
          {
            label: L(
              "मुँह पर कपड़ा बाँधकर जल्दी अंदर जाएँ।",
              "Enter quickly with a cloth over your face.",
              "मुँह पर कपड़ा बाँधो आर जल्दी अंदर जाओ।"
            ),
            correct: false,
            why: L(
              "कपड़ा ज़हरीली गैस या कम ऑक्सीजन से नहीं बचाता। आप कुछ सेकंड में बेहोश हो सकते हैं।",
              "A cloth does not protect against toxic gas or low oxygen. You can collapse within seconds.",
              "कपड़ा ज़हरीली गैस या कम oxygen से बाङ् बचावेज। आपे कुछ सेकंड माज़े बेहोश हो सकते।"
            )
          },
          {
            label: L(
              "सिर्फ़ दो मिनट अंदर जाएँ जबकि कोई बाहर से देखे।",
              "Enter only for two minutes while someone watches from outside.",
              "दुई मिनट अंदर जाओ, कोई बाहर से देखतो।"
            ),
            correct: false,
            why: L(
              "समय की सीमा बिना जाँच वाली जगह को सुरक्षित नहीं बनाती। बचाने वाले भी अंदर जाकर मर सकते हैं।",
              "Time limits do not make an untested space safe. Rescuers often die trying to save untrained entrants.",
              "समय सीमा बिना जाँच जगह सुरक्षित बाङ् करेज। बचावे वाला भी अंदर जाते मर सकते।"
            )
          }
        ],
        keywords: {
          correct: [
            ["refuse", "say no", "will not enter", "not enter", "won't enter", "मना", "नहीं जाऊ", "बाङ् जाब", "मत जाओ", "अंदर मत"],
            ["permit", "gas test", "test", "standby", "rescue", "परमिट", "गैस टेस्ट", "जाँच", "बचाव", "standby"]
          ],
          unsafe: ["enter quickly", "go inside", "go in", "अंदर जाओ", "घुस", "cloth", "कपड़ा", "two minutes", "दो मिनट", "दुई मिनट"]
        },
        safeAction: L(
          "अंदर न जाएँ। पहले वैध परमिट, गैस टेस्ट, हवादारी, स्टैंडबाय व्यक्ति और बचाव योजना माँगें।",
          "Do not enter. Ask for a valid permit, gas test, ventilation, a standby person and a rescue plan before any entry.",
          "अंदर मत जाओ। Permit, gas test, हवा, standby आदमी आर rescue plan पहले माँगो।"
        ),
        keyPoints: L(
          ["परमिट बिना प्रवेश नहीं", "पहले गैस टेस्ट", "स्टैंडबाय और बचाव योजना"],
          ["No entry without a permit", "Gas test first", "Standby person and rescue plan"],
          ["Permit बिना नहीं", "पहले gas test", "Standby आर rescue plan"]
        ),
        consequence: L(
          "बंद जगह में अदृश्य ज़हरीली गैस या कम ऑक्सीजन हो सकती है। कुछ सेकंड में बेहोशी आ सकती है और बिना प्रशिक्षण बचाने वाले भी मर सकते हैं।",
          "Confined spaces can contain invisible toxic gas or low oxygen. Unconsciousness can happen in seconds, and untrained rescuers often die too.",
          "बंद जगह माज़े अदृश्य ज़हरीली गैस या कम oxygen हो सकते। कुछ सेकंड माज़े बेहोशी आव सकते, आर बिना training बचावे वाला भी मर सकते।"
        ),
        hint: L(
          "अंदर जाने से पहले क्या जाँचना और क्या योजना बनाना ज़रूरी है?",
          "What must be tested and planned before anyone goes inside?",
          "अंदर जाए आगे चेरा जाँच आर चेरा plan लागि?"
        ),
        simpler: L(
          "परमिट नहीं? गैस टेस्ट नहीं? अंदर मत जाओ। मना करो और सुरक्षा अधिकारी को बुलाओ।",
          "No permit? No gas test? Do not go inside. Say no and call the safety officer.",
          "Permit बाङ्? Gas test बाङ्? अंदर मत जाओ। मना करो आर safety officer बुलाओ।"
        )
      },
      {
        id: "gas-3",
        competency: "communication",
        segments: L(
          [
            "आपका साथी बंद जगह के अंदर अचानक गिर जाता है।",
            "आप बाहर हैं। अंदर कोई हलचल नहीं दिख रही।"
          ],
          [
            "Your coworker suddenly collapses inside a confined space.",
            "You are outside. There is no movement inside."
          ],
          [
            "आपे साथी बंद जगह माज़े अचानक गिरल।",
            "आपे बाहर मेनाक्। अंदर कोई हलचल बाङ्।"
          ]
        ),
        question: L(
          "आप क्या करेंगे?",
          "What would you do?",
          "आपे चेरा करब?"
        ),
        options: [
          {
            label: L(
              "अंदर न जाएँ। अलार्म बजाएँ, आपातकालीन टीम को बुलाएँ और साइट की बचाव योजना अपनाएँ।",
              "Do not enter. Raise the alarm, call the emergency team and use the site rescue plan.",
              "अंदर मत जाओ। Alarm बजाओ, emergency team बुलाओ आर site rescue plan चलाओ।"
            ),
            correct: true,
            why: L(
              "बिना प्रशिक्षण बचाव बंद जगह में एक से ज़्यादा मौतों का सबसे आम कारण है। अलार्म और बचाव योजना सही जवाब हैं।",
              "Untrained rescue is the most common cause of multiple deaths in confined spaces. Alerts and the rescue plan are the safe response.",
              "बिना training बचाव बंद जगह माज़े एक से जादा मौत के सबसे आम कारण। Alarm आर rescue plan ठीक जवाब।"
            )
          },
          {
            label: L(
              "तुरंत अंदर दौड़कर उन्हें बाहर खींचें।",
              "Rush in and pull them out immediately.",
              "दौड़ते अंदर जाओ आर खींचो।"
            ),
            correct: false,
            why: L(
              "वही गैस आपको भी कुछ सेकंड में बेहोश कर सकती है। बचाने वाले बिना सुरक्षा के अंदर नहीं जाते।",
              "You can be overcome by the same gas within seconds. Rescuers must not enter without protection.",
              "वही गैस आपे के भी कुछ सेकंड माज़े बेहोश कर सकते। बचावे वाला बिना सुरक्षा अंदर बाङ् जाए।"
            )
          },
          {
            label: L(
              "एक और साथी को रस्सी देकर अंदर भेजें।",
              "Send another worker inside with a rope.",
              "दूसरा साथी रस्सी देके अंदर भेजो।"
            ),
            correct: false,
            why: L(
              "बिना प्रशिक्षण लोगों को अंदर भेजना और ज़िंदगियाँ खतरे में डालता है। स्टैंडबाय और बचाव प्रक्रिया अपनाएँ।",
              "Sending untrained people into the space puts more lives at risk. Use the standby and rescue procedure.",
              "बिना training आदमी अंदर भेजना आर ज़िंदगी खतरा माज़े डालेज। Standby आर rescue procedure चलाओ।"
            )
          }
        ],
        keywords: {
          correct: [
            ["do not enter", "not enter", "stay out", "बाहर", "मत जाओ", "अंदर मत", "बाङ् जाब"],
            ["alarm", "emergency", "rescue", "call", "अलार्म", "मदद", "बचाव", "बुला", "टीम"]
          ],
          unsafe: ["rush in", "go in", "go inside", "pull", "अंदर", "घुस", "खींच", "send another", "दूसरा", "रस्सी", "rope"]
        },
        safeAction: L(
          "बाहर रहें, अलार्म बजाएँ, साइट आपातकालीन टीम को बुलाएँ और प्रशिक्षित होने पर रेस्क्यू उपकरण से बंद-जगह बचाव योजना अपनाएँ।",
          "Stay out, raise the alarm, call the site emergency team and follow the confined-space rescue plan using retrieval equipment if trained.",
          "बाहर रहो, alarm बजाओ, site emergency team बुलाओ आर trained मेनाक् तो rescue सामान से confined-space rescue plan चलाओ।"
        ),
        keyPoints: L(
          ["बचाने अंदर कभी न जाएँ", "अलार्म बजाएँ", "बचाव योजना अपनाएँ"],
          ["Never enter to rescue", "Raise the alarm", "Use the rescue plan"],
          ["बचावे अंदर कभी मत जाओ", "Alarm बजाओ", "Rescue plan चलाओ"]
        ),
        consequence: L(
          "ज़हरीली गैस या कम ऑक्सीजन तुरंत बेहोश कर सकती है। बंद जगह में होने वाली कई मौतें बचाने आए लोगों की होती हैं।",
          "Toxic gas or low oxygen can make you unconscious immediately. Many confined-space deaths are would-be rescuers.",
          "ज़हरीली गैस या कम oxygen तुरंत बेहोश कर सकते। बंद जगह के कई मौत बचावे आवल आदमी के मेनाक्।"
        ),
        hint: L(
          "जिस हवा से आपका साथी गिरा, क्या वह आपको भी गिरा सकती है?",
          "Would you survive the same air that made your coworker collapse?",
          "जे हवा से आपे साथी गिरल, वही हवा आपे के गिरा सकते?"
        ),
        simpler: L(
          "साथी अंदर गिर गया? अंदर मत जाओ। अलार्म बजाओ। बचाव टीम को बुलाओ।",
          "Friend collapsed inside? Do not go in. Shout the alarm. Call the rescue team.",
          "साथी अंदर गिरल? अंदर मत जाओ। Alarm बजाओ। Rescue team बुलाओ।"
        )
      }
    ]
  });
})();
