/* JoharSafe — Module 1: Fire Safety (demonstration content, not site-approved) */
(function () {
  "use strict";
  var L = Johar.L;

  Johar.addModule({
    id: "fire",
    icon: "fire",
    color: "#c2410c",
    order: 1,
    title: L("आग से सुरक्षा", "Fire Safety", "सेंगेल सुरक्षा"),
    subtitle: L("धुआँ, आग और सुरक्षित निकासी", "Smoke, fire and safe evacuation", "धुआँ, सेंगेल आर सुरक्षित बाहर निकल"),
    goal: L(
      "धुआँ या आग देखने पर पहला सुरक्षित कदम पहचानना, और अलार्म, दूरी और निकासी का सही क्रम सीखना।",
      "Recognise the first safe action when you see smoke or fire, and learn the right order of alarm, distance and evacuation.",
      "धुआँ या सेंगेल देखले तो पहला सुरक्षित कदम चिन्हो, आर alarm, दूरी आर बाहर निकल के ठीक क्रम सेखो।"
    ),
    duration: 7,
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
        id: "fire-1",
        competency: "hazard",
        segments: L(
          [
            "आप एक बिजली के पैनल के पास काम कर रहे हैं। आपको धुआँ और जलने की गंध आती है।",
            "अभी किसी और ने ध्यान नहीं दिया। पैनल अभी भी चालू है।"
          ],
          [
            "You are working near an electrical panel. You notice smoke and a burning smell.",
            "Nobody else has noticed yet. The panel is still switched on."
          ],
          [
            "आपे electrical panel काथे काम मेनाक्। धुआँ आर जलन गंध आवतेज मेनाक्।",
            "आगे काथे बाङ् चेतलेदे। Panel आगे चालू मेनाक्।"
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
              "वहाँ से दूर जाएँ, अलार्म बजाएँ और बाहर निकलें। पैनल पर पानी न डालें।",
              "Move away, raise the alarm and evacuate. Do not throw water on the panel.",
              "दूर चलो, alarm बजाओ आर बाहर निकलो। Panel पर दाक् मत डालो।"
            ),
            correct: true,
            why: L(
              "पानी बिजली का सुचालक है और करंट लगा सकता है। दूसरों को चेताना और दूरी रखना सबसे सुरक्षित पहला कदम है।",
              "Water conducts electricity and can cause a shock. Warning others and keeping distance is the safest first step.",
              "दाक् बिजली चालक मेनाक्, करंट लाग सकते। आदमी सावधान करो आर दूर रहो — ई सबसे सुरक्षित पहला कदम।"
            )
          },
          {
            label: L(
              "धुआँ रोकने के लिए पैनल पर पानी डालें।",
              "Throw water on the panel to stop the smoke.",
              "धुआँ रोके लागि panel पर दाक् डालो।"
            ),
            correct: false,
            why: L(
              "चालू बिजली के उपकरण पर पानी जानलेवा करंट या बड़ी आग पैदा कर सकता है।",
              "Water on live electrical equipment can cause a fatal shock or make the fire spread.",
              "चालू बिजली सामान पर दाक् जानलेवा करंट या बड़ा सेंगेल कर सकते।"
            )
          },
          {
            label: L(
              "काम करते रहें और शिफ्ट के अंत में सुपरवाइज़र को बताएँ।",
              "Keep working and tell the supervisor at the end of the shift.",
              "काम करते रहो, shift शेष सुपरवाइज़र काथे बोलो।"
            ),
            correct: false,
            why: L(
              "धुआँ कुछ सेकंड में आग बन सकता है। देर से अलार्म सबको खतरे में डालता है।",
              "Smoke can turn into a fire in seconds. A delayed alarm puts everyone at risk.",
              "धुआँ कुछ सेकंड माज़े सेंगेल हो सकते। देर alarm सबेन के खतरा माज़े डालेज।"
            )
          }
        ],
        keywords: {
          correct: [
            ["alarm", "siren", "alert", "evacuat", "get out", "move away", "shout", "अलार्म", "सायरन", "घोषणा", "बाहर", "निकल", "दूर", "चेतावनी", "शोर", "बोलो", "हट"]
          ],
          unsafe: ["water", "throw water", "पानी", "डाल", "दाक्", "touch", "छू", "switch", "स्विच", "बत्ती", "open panel", "खोल", "wait", "later", "बाद", "इंतजार", "इंतज़ार"]
        },
        safeAction: L(
          "सुरक्षित दूरी तक जाएँ, साइट अलार्म बजाएँ और चिह्नित रास्ते से बाहर निकलें। बिजली की आग पर सिर्फ़ प्रशिक्षित व्यक्ति उपयुक्त एक्सटिंग्विशर का इस्तेमाल करे।",
          "Move to a safe distance, raise the site alarm and evacuate by the marked route. Only trained staff should use a suitable extinguisher on electrical fires.",
          "सुरक्षित दूरी चलो, site alarm बजाओ आर चिह्नित रास्ता से बाहर निकलो। Electric सेंगेल पर trained आदमी सिर्फ़ सही extinguisher इस्तेमाल करे।"
        ),
        keyPoints: L(
          ["पहले अलार्म बजाएँ", "पैनल से दूर रहें", "बिजली की आग पर पानी कभी नहीं"],
          ["Raise the alarm first", "Keep away from the panel", "Never use water on electrical fires"],
          ["पहले alarm बजाओ", "Panel से दूर रहो", "बिजली सेंगेल पर दाक् कभी बाङ्"]
        ),
        consequence: L(
          "बिजली की आग केबल से फैल सकती है और धुआँ कुछ सेकंड में पूरी जगह भर सकता है। चालू उपकरण पर पानी जानलेवा करंट लगा सकता है।",
          "Electrical fires can spread through cables, and smoke can fill the area in seconds. Water on live equipment can cause a fatal shock.",
          "बिजली सेंगेल केबल से फैल सकते, आर धुआँ कुछ सेकंड माज़े सबेन जगह भर सकते। चालू सामान पर दाक् जानलेवा करंट लाग सकते।"
        ),
        hint: L(
          "सोचें: और किसको पता होना चाहिए? और बिजली पर पानी का क्या असर होता है?",
          "Think about who else needs to know, and what water does to live electricity.",
          "सोचो: आर कोई काथे बोले लागि? आर बिजली पर दाक् के असर चेरा?"
        ),
        simpler: L(
          "बिजली के बक्से के पास धुआँ। वहाँ से हटो। अलार्म बजाओ। पानी मत डालो।",
          "Smoke near an electric box. Go away. Shout the alarm. Do not throw water.",
          "बिजली बक्सा काथे धुआँ। दूर चलो। Alarm बजाओ। दाक् मत डालो।"
        )
      },
      {
        id: "fire-2",
        competency: "order",
        segments: L(
          [
            "कूड़े के सूखे डिब्बे में छोटी आग लगी है। आपने पहले एक्सटिंग्विशर इस्तेमाल किया है।",
            "बाहर निकलने का रास्ता आपके पीछे है। दो साथी पास में हैं।"
          ],
          [
            "A small fire has started in a dry waste bin. You have used an extinguisher before.",
            "The exit is behind you. Two coworkers are nearby."
          ],
          [
            "सूखा कूड़ा डिब्बा माज़े छोटा सेंगेल लागल। आपे extinguisher इस्तेमाल करना जानते।",
            "बाहर निकले रास्ता आपे पाछे मेनाक्। दुई साथी काथे मेनाक्।"
          ]
        ),
        question: L(
          "आप किस क्रम में कार्रवाई करेंगे?",
          "In what order would you act?",
          "आपे चेरा क्रम माज़े करब?"
        ),
        options: [
          {
            label: L(
              "पहले अलार्म बजाएँ, फिर सुरक्षित हो तो एक्सटिंग्विशर इस्तेमाल करें और बाहर का रास्ता पीछे रखें।",
              "Raise the alarm, then use the extinguisher only if it is safe, keeping the exit behind you.",
              "पहले alarm बजाओ, फेर सुरक्षित मेनाक् तो extinguisher इस्तेमाल करो, बाहर निकले रास्ता पाछे रखो।"
            ),
            correct: true,
            why: L(
              "अलार्म पहले मदद बुलाता है और दूसरों को चेताता है। छोटी आग बुझाना सिर्फ़ तब सुरक्षित है जब आप प्रशिक्षित हों, सही एक्सटिंग्विशर हो और निकलने का रास्ता साफ़ हो।",
              "Alarm first brings help and warns others. Fighting a small fire is only safe if you are trained, have the right extinguisher and a clear way out.",
              "पहले alarm मदद बुलाएज आर आदमी सावधान करेज। छोटा सेंगेल बुझाना तब सुरक्षित जब आपे trained मेनाक्, सही extinguisher मेनाक् आर निकल रास्ता खाली मेनाक्।"
            )
          },
          {
            label: L(
              "पहले एक्सटिंग्विशर इस्तेमाल करें, फिर काम न बने तो किसी को बताएँ।",
              "Use the extinguisher first, then tell someone if it does not work.",
              "पहले extinguisher इस्तेमाल करो, फेर काम बाङ् बने तो कोई काथे बोलो।"
            ),
            correct: false,
            why: L(
              "अलार्म के बिना किसी को मदद या निकासी का पता नहीं चलेगा। अकेले लड़ते समय आग बढ़ सकती है।",
              "Without an alarm, nobody knows to help or evacuate. The fire can grow while you are alone.",
              "Alarm बिना कोई काथे मदद या बाहर निकल के खबर बाङ् होब। अकेले लड़ते सेंगेल बढ़ सकते।"
            )
          },
          {
            label: L(
              "चुपचाप चले जाएँ ताकि लोग डरें नहीं।",
              "Walk away quietly so people do not panic.",
              "चुपचाप चलो जाओ, आदमी ना डराओ।"
            ),
            correct: false,
            why: L(
              "चुप्पी खतरनाक है। बिना चेतावनी लोग धुएँ में चले जा सकते हैं और आग रास्ता रोक सकती है।",
              "Silence is dangerous. Unwarned workers can walk into smoke, and the fire can block the exit.",
              "चुप रहना खतरनाक। बिना चेतावनी आदमी धुआँ माज़े चल सकते, आर सेंगेल रास्ता रोक सकते।"
            )
          }
        ],
        keywords: {
          correct: [
            ["alarm", "siren", "shout", "alert", "अलार्म", "सायरन", "शोर", "चेतावनी", "बजा", "बोल"],
            ["extinguisher", "बुझा", "एक्सटिंग्विशर", "fire fighting", "आग बुझ"]
          ],
          unsafe: ["quiet", "चुप", "without telling", "बिना बताए", "alone", "अकेले", "first use extinguisher", "पहले बुझा"]
        },
        safeAction: L(
          "अलार्म बजाएँ, बाहर का रास्ता साफ़ रखें, और सही एक्सटिंग्विशर सिर्फ़ तब इस्तेमाल करें जब प्रशिक्षित हों और आग छोटी हो। वरना बाहर निकलें।",
          "Shout the alarm, keep a clear exit behind you, and use the correct extinguisher only if trained and the fire is small. Otherwise evacuate.",
          "Alarm बजाओ, बाहर निकल रास्ता खाली रखो, आर trained मेनाक् आर सेंगेल छोटा मेनाक् तो सही extinguisher इस्तेमाल करो। नहीं तो बाहर निकलो।"
        ),
        keyPoints: L(
          ["पहले अलार्म, फिर बुझाना", "निकलने का रास्ता खाली रखें", "सिर्फ़ प्रशिक्षित व्यक्ति छोटी आग बुझाए"],
          ["Alarm before firefighting", "Keep your exit clear", "Only trained staff fight small fires"],
          ["पहले alarm", "निकल रास्ता खाली", "छोटा सेंगेल, trained आदमी"]
        ),
        consequence: L(
          "आग तेज़ी से दोगुनी होती है। रास्ता बंद होना या देर से अलार्म छोटी आग को बड़ी आपातकाल बना देता है।",
          "Fires double in size quickly. A blocked exit or a late alarm turns a small bin fire into an evacuation emergency.",
          "सेंगेल जल्दी बढ़ेज। रास्ता बंद या देर alarm छोटा सेंगेल के बड़ा आपातकाल बनाएज।"
        ),
        hint: L(
          "किसी के एक्सटिंग्विशर उठाने से पहले क्या होना चाहिए?",
          "What should happen before anyone picks up an extinguisher?",
          "कोई extinguisher उठावे आगे चेरा होवे लागि?"
        ),
        simpler: L(
          "पहले अलार्म बजाओ। छोटी आग है और प्रशिक्षण है तो सही एक्सटिंग्विशर चलाओ। रास्ता पीछे रखो।",
          "Shout the alarm first. Small fire? Use the right extinguisher if trained. Keep the exit behind you.",
          "पहले alarm बजाओ। छोटा सेंगेल आर training मेनाक् तो सही extinguisher चलाओ। रास्ता पाछे रखो।"
        )
      },
      {
        id: "fire-3",
        competency: "decision",
        segments: L(
          [
            "हीटर के पास काम करते समय आपके कपड़ों में आग लग जाती है।",
            "आग तेज़ी से बढ़ रही है और आप डर से भागने की सोच रहे हैं।"
          ],
          [
            "Your clothes catch fire while you are working near a heater.",
            "The flames are growing and you feel like running."
          ],
          [
            "Heater काथे काम करते आपे कपड़ा माज़े सेंगेल लागल।",
            "सेंगेल जल्दी बढ़तेज मेनाक्, आपे दौड़ते सोचतेज मेनाक्।"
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
              "रुकें, ज़मीन पर लेटें और आग बुझाने के लिए लोटें; अपना चेहरा ढकें।",
              "Stop, drop to the ground and roll to smother the flames. Cover your face.",
              "रुको, ज़मीन पर लेटो आर लोटो; मुँह ढको।"
            ),
            correct: true,
            why: L(
              "लोटने से आग को हवा नहीं मिलती। भागने से आग और बढ़ती है और दूसरों तक फैल सकती है।",
              "Rolling cuts off the air the fire needs. Running feeds it and can spread fire to others.",
              "लोटते सेंगेल के हवा बंद होतेज। दौड़ते सेंगेल बढ़ेज आर दूसरा आदमी तक फैल सकते।"
            )
          },
          {
            label: L(
              "पानी ढूँढने के लिए वॉशरूम की ओर भागें।",
              "Run to the washroom to find water.",
              "दाक् खोजते washroom दौड़ो।"
            ),
            correct: false,
            why: L(
              "भागने से आग को हवा मिलती है और आग बढ़ती है। पानी तक पहुँचने से पहले आप गिर सकते हैं।",
              "Running feeds the flames and can spread fire. You may collapse before reaching water.",
              "दौड़ते सेंगेल के हवा मिलेज आर बढ़ेज। दाक् तक पहुँचे आगे आपे गिर सकते।"
            )
          },
          {
            label: L(
              "पास का एक्सटिंग्विशर सीधे अपने शरीर पर चलाएँ।",
              "Use the nearest extinguisher directly on your own body.",
              "पास के extinguisher सीधे अपने शरीर पर चलाओ।"
            ),
            correct: false,
            why: L(
              "एक्सटिंग्विशर का पाउडर या CO2 चेहरे और फेफड़ों को नुकसान पहुँचा सकता है। पहला सुरक्षित कदम रुकना, लेटना और लोटना है।",
              "Extinguisher powder or CO2 can injure your face and lungs. Stop, drop and roll is the safe first action.",
              "Extinguisher powder या CO2 मुँह आर फेफड़ा के नुकसान कर सकते। पहला सुरक्षित कदम: रुको, लेटो, लोटो।"
            )
          }
        ],
        keywords: {
          correct: [
            ["stop", "रुक", "रुको"],
            ["drop", "lie", "roll", "ground", "ज़मीन", "जमीन", "लेट", "लोट", "लिपट"]
          ],
          unsafe: ["run", "भाग", "दौड़", "दौड", "washroom", "पानी ढूंढ", "पानी ढूँढ", "extinguisher on me", "खुद पर"]
        },
        safeAction: L(
          "रुकें, ज़मीन पर लेटें और लोटें। चेहरा हाथों से ढकें। आग बुझने के बाद जले हिस्से को साफ़ बहते पानी से ठंडा करें और चिकित्सा सहायता लें।",
          "Stop, drop and roll. Cover your face with your hands. After the flames are out, cool the burn with clean running water and get medical help.",
          "रुको, ज़मीन पर लेटो, लोटो, मुँह हाथ से ढको। सेंगेल निभ गेल बाद जलन साफ़ बहते दाक् से ठंडा करो आर डॉक्टर मदद लो।"
        ),
        keyPoints: L(
          ["दौड़ें नहीं", "लेटें और लोटें", "जलन ठंडा करें, मदद लें"],
          ["Do not run", "Drop and roll", "Cool the burn, get help"],
          ["दौड़ो मत", "लेटो आर लोटो", "जलन ठंडा करो, मदद लो"]
        ),
        consequence: L(
          "भागने से आग बढ़ती है और दूसरों के कपड़ों में भी लग सकती है। ठंडा न करने और इलाज न मिलने पर जलन तेज़ी से बढ़ती है।",
          "Running makes flames grow and can set fire to others. Burns worsen quickly without cooling and medical help.",
          "दौड़ते सेंगेल बढ़ेज आर दूसरा आदमी के कपड़ा माज़े भी लाग सकते। ठंडा बाङ् करते आर इलाज बाङ् मिलते जलन जल्दी बढ़ेज।"
        ),
        hint: L(
          "भागने से आग को क्या मिलता है? और उससे क्या छीन सकते हैं?",
          "Running feeds a fire on clothing. What takes away its air?",
          "दौड़ते सेंगेल के चेरा मिलेज? आर चेरा छीन सकते?"
        ),
        simpler: L(
          "कपड़ों में आग? भागो मत। रुको। ज़मीन पर लेटो। लोटो। फिर पानी से ठंडा करो।",
          "Clothes on fire? Do not run. Stop. Lie down. Roll. Then cool with water.",
          "कपड़ा माज़े सेंगेल? दौड़ो मत। रुको। ज़मीन पर लेटो। लोटो। फेर दाक् से ठंडा करो।"
        )
      }
    ]
  });
})();
