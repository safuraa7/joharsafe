/* JoharSafe — Module 3: Machinery Safety (demonstration content) */
(function () {
  "use strict";
  var L = Johar.L;

  Johar.addModule({
    id: "machinery",
    icon: "machine",
    color: "#1d4ed8",
    order: 3,
    title: L("मशीन सुरक्षा", "Machinery Safety", "मशीन सुरक्षा"),
    subtitle: L("गार्ड, लॉकआउट और फँसाव", "Guards, lockout and entanglement", "Guard, lockout आर फँसाव"),
    goal: L(
      "मशीन में जाम या गार्ड गायब होने पर मशीन रोकना, ऊर्जा बंद करना और रिपोर्ट करना सीखना।",
      "Learn to stop a machine, isolate its energy and report the problem when a machine jams or a guard is missing.",
      "मशीन जाम या guard बाङ् मेनाक् तो मशीन रोको, बिजली बंद करो आर बताओ — ई सेखो।"
    ),
    duration: 6,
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
        id: "machinery-1",
        competency: "order",
        segments: L(
          [
            "कन्वेयर बेल्ट में सामान फँस गया है और बेल्ट अभी चालू है।",
            "सुपरवाइज़र पास नहीं है और उत्पादन रुका हुआ है।"
          ],
          [
            "Material is jammed in a conveyor belt and the belt is still running.",
            "The supervisor is not nearby and production has stopped."
          ],
          [
            "Conveyor belt माज़े सामान जाम हो गेल आर belt आगे चालू मेनाक्।",
            "Supervisor काथे बाङ् मेनाक्, काम रुकल मेनाक्।"
          ]
        ),
        question: L(
          "आप पहले क्या करेंगे?",
          "What would you do first?",
          "आपे पहले चेरा करब?"
        ),
        options: [
          {
            label: L(
              "कन्वेयर रोकें, बिजली बंद करके लॉकआउट करें, फिर जाम खोलें।",
              "Stop the conveyor, isolate the power and lock out, then clear the jam.",
              "Conveyor रोको, बिजली बंद करो आर lockout करो, फेर जाम खोलो।"
            ),
            correct: true,
            why: L(
              "बंद करने के बाद भी मशीन में ऊर्जा रह सकती है और बेल्ट हिल सकती है। लॉकआउट आपको और दूसरों को सुरक्षित रखता है।",
              "Stored energy can restart or move the belt. Lockout keeps you and others safe while you work.",
              "बंद करल बाद भी मशीन माज़े ऊर्जा रह सकते आर belt हिल सकते। Lockout आपे आर दूसरा के सुरक्षित रखेज।"
            )
          },
          {
            label: L(
              "बेल्ट चालू रहते हुए जल्दी से जाम खोलें।",
              "Clear the jam quickly while it is still running.",
              "बेल्ट चालू मेनाक् तो जल्दी जाम खोलो।"
            ),
            correct: false,
            why: L(
              "चलती बेल्ट हाथ, कपड़े या औज़ार खींच सकती है। कई गंभीर चोटें ऐसे ही होती हैं।",
              "A running conveyor can pull in hands, clothes or tools. Many serious injuries happen during unplanned clearing.",
              "चलते belt हाथ, कपड़ा या औज़ार खींच सकते। कई गंभीर चोट ऐसे ही होतेज।"
            )
          },
          {
            label: L(
              "किसी साथी से स्टॉप बटन दबाए रखने को कहें और हाथ अंदर डालें।",
              "Ask a coworker to hold the stop button while you reach in.",
              "साथी बटन पकड़े रखो, आपे हाथ अंदर डालो।"
            ),
            correct: false,
            why: L(
              "बटन दबाए रखना लॉकआउट नहीं है। बेल्ट अचानक चालू हो सकती है या हिल सकती है।",
              "A person holding a button is not a lockout. The belt can start or move unexpectedly.",
              "बटन पकड़े रखना lockout बाङ्। Belt अचानक चालू या हिल सकते।"
            )
          }
        ],
        keywords: {
          correct: [
            ["stop", "रोक", "बंद"],
            ["lockout", "lock out", "isolate", "power off", "लॉक", "बिजली बंद", "आइसोलेट", "ऊर्जा"]
          ],
          unsafe: ["while running", "running", "चालू", "चलते", "hold the button", "button", "बटन", "hand", "हाथ", "जल्दी"]
        },
        safeAction: L(
          "मशीन रोकें, ऊर्जा स्रोत अलग करके लॉकआउट करें, फिर जाम खोलें। मशीन सिर्फ़ प्रशिक्षित व्यक्ति दोबारा चालू करे।",
          "Stop the machine, isolate and lock out the energy source, then clear the jam. Only trained workers should restart it.",
          "मशीन रोको, बिजली isolate आर lockout करो, फेर जाम खोलो। Trained आदमी सिर्फ़ फेर चालू करे।"
        ),
        keyPoints: L(
          ["मशीन रोकें", "बिजली अलग करें और लॉक करें", "फिर जाम खोलें"],
          ["Stop the machine", "Isolate and lock out", "Then clear the jam"],
          ["मशीन रोको", "बिजली lockout", "फेर जाम खोलो"]
        ),
        consequence: L(
          "मशीन स्टॉप बटन के बाद भी चल सकती है या अचानक शुरू हो सकती है। लॉकआउट हाथ कटने या जानलेवा चोट से बचाता है।",
          "Machines can start unexpectedly or keep moving after the stop button. Lockout prevents amputation and fatal injuries.",
          "मशीन stop बटन बाद भी चल सकते या अचानक शुरू हो सकते। Lockout हाथ कटने या जानलेवा चोट से बचावेज।"
        ),
        hint: L(
          "जब आपके हाथ अंदर हों, तब बिजली पर किसका नियंत्रण है?",
          "Who controls the power while your hands are inside?",
          "आपे हाथ अंदर मेनाक् तो बिजली पर कोई नियंत्रण?"
        ),
        simpler: L(
          "मशीन जाम? रोको। बिजली लॉक करो। फिर जाम खोलो। चालू रहते कभी नहीं।",
          "Machine jam? Stop it. Lock the power. Then clear it. Never while running.",
          "मशीन जाम? रोको। बिजली lock करो। फेर जाम खोलो। चालू रहते कभी बाङ्।"
        )
      },
      {
        id: "machinery-2",
        competency: "controls",
        segments: L(
          [
            "घूमते हुए शाफ़्ट पर सुरक्षा गार्ड गायब है।",
            "मशीन अभी चालू है और काम पूरा करना बाकी है।"
          ],
          [
            "The guard is missing on a rotating shaft.",
            "The machine is running and the job is not finished."
          ],
          [
            "घूमते shaft पर guard बाङ् मेनाक्।",
            "मशीन आगे चालू मेनाक्, काम बाकी मेनाक्।"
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
              "मशीन रोकें, गार्ड गायब होने की रिपोर्ट करें और ठीक होने तक मशीन न चलाएँ।",
              "Stop the machine, report the missing guard and do not operate until it is fixed.",
              "मशीन रोको, guard बाङ् बात बताओ आर ठीक होवे तक मत चलाओ।"
            ),
            correct: true,
            why: L(
              "घूमता शाफ़्ट कपड़े या हाथ को आपके प्रतिक्रिया देने से तेज़ खींच सकता है। गार्ड वैकल्पिक नहीं है।",
              "A rotating shaft can catch loose clothing or a hand faster than you can react. A guard is not optional.",
              "घूमते shaft कपड़ा या हाथ आपे प्रतिक्रिया देते आगे खींच सकते। Guard वैकल्पिक बाङ्।"
            )
          },
          {
            label: L(
              "सावधानी से मशीन चलाएँ और हाथ शाफ़्ट से दूर रखें।",
              "Operate carefully and keep your hands away from the shaft.",
              "ध्यान से चलाओ, हाथ shaft से दूर रखो।"
            ),
            correct: false,
            why: L(
              "चलता शाफ़्ट हाथ या आस्तीन को इतनी तेज़ी से पकड़ सकता है कि आप हट न पाएँ। गार्ड ज़रूरी सुरक्षा नियंत्रण है।",
              "A moving shaft can grab a hand or sleeve before you can pull away. A guard is a required safety control.",
              "चलते shaft हाथ या आस्तीन इतना जल्दी पकड़ सकते कि आपे हट बाङ् सकते। Guard ज़रूरी सुरक्षा नियंत्रण।"
            )
          },
          {
            label: L(
              "शाफ़्ट पर कपड़ा लपेटकर काम जारी रखें।",
              "Cover the shaft with a cloth and continue.",
              "कपड़ा से shaft ढको आर चालू रखो।"
            ),
            correct: false,
            why: L(
              "कपड़ा शाफ़्ट में खिंचकर खतरे को और बढ़ा सकता है। सिर्फ़ लगा हुआ गार्ड सुरक्षा देता है।",
              "A cloth can be pulled in and make the danger worse. Only a fixed guard protects you.",
              "कपड़ा shaft माज़े खिंचते खतरा बढ़ा सकते। लगल guard सिर्फ़ सुरक्षा देज।"
            )
          }
        ],
        keywords: {
          correct: [
            ["stop", "रोक", "बंद"],
            ["report", "tell", "supervisor", "guard", "रिपोर्ट", "बताओ", "गार्ड", "सुपरवाइज़र"]
          ],
          unsafe: ["carefully", "ध्यान से", "keep hands away", "cloth", "कपड़ा", "continue", "चालू रखो", "operate"]
        },
        safeAction: L(
          "मशीन रोकें और टैग करें, गार्ड गायब होने की रिपोर्ट करें और गार्ड लगने तक मशीन न चलाएँ।",
          "Stop and tag the machine, report the missing guard and wait for it to be refitted before operating.",
          "मशीन रोको आर tag करो, guard बाङ् बात बताओ, guard लागे तक मत चलाओ।"
        ),
        keyPoints: L(
          ["गार्ड बिना मशीन न चलाएँ", "रिपोर्ट करें और टैग लगाएँ", "मरम्मत तक रुकें"],
          ["Do not run without a guard", "Report and tag", "Wait for repair"],
          ["Guard बिना मत चलाओ", "बताओ आर tag करो", "मरम्मत तक रुको"]
        ),
        consequence: L(
          "घूमते हिस्से सेकंड के छोटे हिस्से में कपड़ा, बाल या हाथ खींच सकते हैं और गंभीर चोट या मौत हो सकती है।",
          "Rotating parts can pull in clothing, hair or hands in a fraction of a second, causing severe injury or death.",
          "घूमते हिस्सा सेकंड के छोटा हिस्सा माज़े कपड़ा, बाल या हाथ खींच सकते — गंभीर चोट या मौत हो सकते।"
        ),
        hint: L(
          "गार्ड सजावट है या सुरक्षा नियंत्रण?",
          "Is a guard a decoration or a safety control?",
          "Guard सजावट या सुरक्षा नियंत्रण?"
        ),
        simpler: L(
          "गार्ड नहीं? रोको। सुपरवाइज़र को बताओ। मशीन मत चलाओ।",
          "Guard missing? Stop. Tell the supervisor. Do not run the machine.",
          "Guard बाङ्? रोको। Supervisor काथे बोलो। मशीन मत चलाओ।"
        )
      }
    ]
  });

  /* Unfinished module, shown but labelled "Coming soon". */
  Johar.addModule({
    id: "height",
    icon: "height",
    color: "#6b7280",
    order: 6,
    comingSoon: true,
    title: L("ऊँचाई पर काम", "Working at Height", "ऊँचाई माज़े काम"),
    subtitle: L("फ़ॉल अरेस्ट और स्कैफ़ोल्डिंग", "Fall arrest and scaffolding", "Fall arrest आर scaffolding"),
    goal: L(
      "ऊँचाई पर सुरक्षित काम के नियम। सामग्री और आवाज़ अभी तैयार नहीं हैं।",
      "Safe work at height. Content and voice are not ready yet.",
      "ऊँचाई माज़े सुरक्षित काम के नियम। सामग्री आर आवाज़ अभी तैयार बाङ्।"
    ),
    duration: 0,
    version: "0.1",
    source: L(
      "सामग्री निर्माणाधीन",
      "Content in development",
      "सामग्री बनतेज मेनाक्"
    ),
    review: L(
      "समीक्षा शुरू नहीं",
      "Review not started",
      "समीक्षा शुरू बाङ्"
    ),
    questions: []
  });
})();
