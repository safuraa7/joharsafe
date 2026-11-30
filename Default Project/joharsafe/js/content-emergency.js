/* JoharSafe — Module 4: Emergency Response (demonstration content) */
(function () {
  "use strict";
  var L = Johar.L;

  Johar.addModule({
    id: "emergency",
    icon: "alert",
    color: "#b91c1c",
    order: 4,
    title: L("आपातकालीन प्रतिक्रिया", "Emergency Response", "आपातकालीन प्रतिक्रिया"),
    subtitle: L("अलार्म, असेंबली पॉइंट और रिपोर्टिंग", "Alarm, assembly point and reporting", "Alarm, assembly point आर खबर"),
    goal: L(
      "निकासी अलार्म पर तुरंत काम रोकना, असेंबली पॉइंट जाना और गुमशुदा साथी की सूचना देना सीखना।",
      "Learn to stop work at the evacuation alarm, go to the assembly point and report a missing coworker.",
      "Evacuation alarm पर तुरंत काम रोको, assembly point चलो आर गुमशुदा साथी के खबर दो — ई सेखो।"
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
        id: "emergency-1",
        competency: "order",
        segments: L(
          [
            "साइट का निकासी अलार्म बजता है।",
            "आप असेंबली पॉइंट से दूर हैं और आपका काम अधूरा है।"
          ],
          [
            "The site evacuation alarm sounds.",
            "You are far from the assembly point and your task is unfinished."
          ],
          [
            "Site evacuation alarm बजल।",
            "आपे assembly point से दूर मेनाक्, काम अधूरा मेनाक्।"
          ]
        ),
        question: L(
          "आप सबसे पहले क्या करेंगे?",
          "What would you do first?",
          "आपे पहले चेरा करब?"
        ),
        options: [
          {
            label: L(
              "काम रोकें, चिह्नित रास्ते से असेंबली पॉइंट जाएँ, लिफ़्ट न इस्तेमाल करें और सामान न लें।",
              "Stop work, follow the marked route to the assembly point and do not use the lift or collect belongings.",
              "काम रोको, चिह्नित रास्ता से assembly point चलो। Lift मत चलाओ, सामान मत लो।"
            ),
            correct: true,
            why: L(
              "निकासी में सेकंड मायने रखते हैं। सही रास्ते से जल्दी निकलना और सामान न लेना सबको सुरक्षित रखता है।",
              "Seconds matter in an evacuation. Leaving promptly by the marked route without collecting belongings keeps everyone safer.",
              "निकासी माज़े सेकंड मायने रखेज। चिह्नित रास्ता से जल्दी निकलो, सामान मत लो — सबेन सुरक्षित रहेब।"
            )
          },
          {
            label: L(
              "पहले काम पूरा करें, फिर बाहर जाएँ।",
              "Finish the task first, then leave.",
              "पहले काम पूरा करो, फेर बाहर जाओ।"
            ),
            correct: false,
            why: L(
              "देर से निकलना आपको धुएँ में फँसा सकता है और दूसरों का रास्ता रोक सकता है।",
              "Leaving late can trap you in smoke or block others.",
              "देर से निकलना धुआँ माज़े फँसा सकते आर दूसरा के रास्ता रोक सकते।"
            )
          },
          {
            label: L(
              "जल्दी नीचे पहुँचने के लिए लिफ़्ट लें।",
              "Take the lift to reach the ground floor faster.",
              "जल्दी नीचे पहुँचे लागि lift चलाओ।"
            ),
            correct: false,
            why: L(
              "आग के समय लिफ़्ट रुक सकती है या आग वाली मंज़िल पर खुल सकती है। सीढ़ियाँ और चिह्नित रास्ता इस्तेमाल करें।",
              "Lifts can stop or open on a fire floor. Always use the stairs and the marked route.",
              "आग समय lift रुक सकते या आग मंज़िल पर खुल सकते। सीढ़ी आर चिह्नित रास्ता चलाओ।"
            )
          }
        ],
        keywords: {
          correct: [
            ["stop work", "stop", "रोक", "बंद"],
            ["assembly", "marked route", "evacuat", "असेंबली", "रास्ता", "निकल", "बाहर"]
          ],
          unsafe: ["finish", "पहले काम", "बाद", "lift", "एलिवेटर", "लिफ्ट", "belongings", "सामान", "collect"]
        },
        safeAction: L(
          "तुरंत काम रोकें, चिह्नित निकासी रास्ते से असेंबली पॉइंट जाएँ। लिफ़्ट इस्तेमाल न करें और सामान के लिए न रुकें।",
          "Stop work immediately, use the marked evacuation route and go to the assembly point. Do not use lifts or delay for belongings.",
          "तुरंत काम रोको, चिह्नित evacuation रास्ता से assembly point चलो। Lift मत चलाओ, सामान लागि मत रुको।"
        ),
        keyPoints: L(
          ["अभी काम रोकें", "चिह्नित रास्ता इस्तेमाल करें", "असेंबली पॉइंट जाएँ"],
          ["Stop work now", "Use the marked route", "Go to the assembly point"],
          ["काम रोको", "चिह्नित रास्ता", "Assembly point चलो"]
        ),
        consequence: L(
          "धुआँ और आग कुछ मिनटों में रास्ते बंद कर सकते हैं। आग के समय लिफ़्ट सुरक्षित नहीं होती।",
          "Smoke and fire can block routes within minutes. Lifts are unsafe during a fire evacuation.",
          "धुआँ आर सेंगेल कुछ मिनट माज़े रास्ता बंद कर सकते। आग समय lift सुरक्षित बाङ्।"
        ),
        hint: L(
          "क्या पीछे छोड़ना है, और किस चीज़ का इस्तेमाल कभी नहीं करना?",
          "What should you leave behind, and what should you never use?",
          "चेरा छोड़ो, आर चेरा कभी मत चलाओ?"
        ),
        simpler: L(
          "अलार्म? काम रोको। चिह्नित रास्ते से असेंबली पॉइंट जाओ। लिफ़्ट नहीं।",
          "Alarm? Stop work. Walk the marked way to the assembly point. No lift.",
          "Alarm? काम रोको। चिह्नित रास्ता से assembly point चलो। Lift बाङ्।"
        )
      },
      {
        id: "emergency-2",
        competency: "communication",
        segments: L(
          [
            "असेंबली पॉइंट पर गिनती हो रही है। एक साथी नहीं मिल रहा।",
            "किसी को नहीं पता कि वह कहाँ गया।"
          ],
          [
            "At the assembly point, one coworker cannot be found.",
            "Nobody knows where they went."
          ],
          [
            "Assembly point माज़े एक साथी बाङ् मिलल।",
            "कोई बाङ् जानेज कहाँ गेल।"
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
              "तुरंत आपातकालीन समन्वयक को बताएँ और अंतिम ज्ञात स्थान बताएँ। खुद अंदर न जाएँ।",
              "Tell the emergency coordinator immediately and give the last known location. Do not re-enter.",
              "तुरंत emergency coordinator काथे बोलो आर अंतिम जगह बताओ। अंदर मत जाओ।"
            ),
            correct: true,
            why: L(
              "गुमशुदा व्यक्ति के लिए हर मिनट ज़रूरी है। समन्वयक को तुरंत पता होना चाहिए ताकि प्रशिक्षित टीम खोज कर सके।",
              "Every minute matters for a missing person. The coordinator must know immediately so a trained team can search.",
              "गुमशुदा आदमी लागि हर मिनट ज़रूरी। Coordinator काथे तुरंत मालूम होवे लागि, trained team खोज सकते।"
            )
          },
          {
            label: L(
              "अकेले अंदर जाकर उन्हें खोजें।",
              "Go back inside to look for them alone.",
              "अकेले अंदर खोजते जाओ।"
            ),
            correct: false,
            why: L(
              "बिना प्रशिक्षण और सुरक्षा के अंदर जाना आपको दूसरा शिकार बना सकता है और बचाव में देरी कर सकता है।",
              "Re-entering without training and protection can make you a second casualty and delay the rescue.",
              "बिना training आर सुरक्षा अंदर जाना आपे दूसरा शिकार बना सकते आर बचाव देर कर सकते।"
            )
          },
          {
            label: L(
              "चुपचाप इंतज़ार करें; शायद वे घर चले गए हों।",
              "Wait quietly; they probably went home.",
              "चुप रहो, घर गेल होबे।"
            ),
            correct: false,
            why: L(
              "गुमशुदा व्यक्ति के लिए देर खतरनाक है। समन्वयक को तुरंत सूचना देना ज़रूरी है।",
              "Every minute matters for a missing person. The coordinator must know immediately.",
              "गुमशुदा आदमी लागि देर खतरनाक। Coordinator काथे तुरंत बोलो।"
            )
          }
        ],
        keywords: {
          correct: [
            ["tell", "report", "coordinator", "supervisor", "बताओ", "रिपोर्ट", "कोऑर्डिनेटर", "सुपरवाइज़र"],
            ["missing", "location", "last seen", "कहाँ", "जगह", "लोकेशन", "अंतिम"]
          ],
          unsafe: ["go back", "re-enter", "inside", "अंदर", "वापस", "alone", "अकेले", "wait", "इंतजार", "इंतज़ार"]
        },
        safeAction: L(
          "गुमशुदा व्यक्ति की सूचना तुरंत आपातकालीन समन्वयक को दें — नाम, भूमिका और अंतिम ज्ञात स्थान। असेंबली पॉइंट पर रहें।",
          "Report the missing person to the emergency coordinator at once with their name, role and last known location. Stay at the assembly point.",
          "गुमशुदा आदमी के खबर तुरंत emergency coordinator काथे दो — नाम, काम आर अंतिम जगह। Assembly point माज़े रहो।"
        ),
        keyPoints: L(
          ["तुरंत सूचना दें", "अंतिम स्थान बताएँ", "खुद अंदर न जाएँ"],
          ["Report immediately", "Give last known location", "Do not re-enter"],
          ["तुरंत बोलो", "जगह बताओ", "अंदर मत जाओ"]
        ),
        consequence: L(
          "देर से सूचना बचाव का समय कम कर देती है। बिना प्रशिक्षण अंदर जाने से अक्सर और लोग घायल होते हैं।",
          "Delayed reporting costs rescue time. Untrained re-entry often creates additional casualties.",
          "देर खबर बचाव समय कम करेज। बिना training अंदर जाते अक्सर आर आदमी घायल होतेज।"
        ),
        hint: L(
          "खोजने के लिए कौन प्रशिक्षित और सुसज्जित है?",
          "Who is trained and equipped to search?",
          "खोजे लागि कोई trained आर तैयार मेनाक्?"
        ),
        simpler: L(
          "कोई गायब? समन्वयक को तुरंत बताओ। जगह बताओ। अंदर वापस मत जाओ।",
          "Someone missing? Tell the coordinator fast. Give the place. Do not go back inside.",
          "कोई बाङ्? Coordinator काथे तुरंत बोलो। जगह बताओ। अंदर वापस मत जाओ।"
        )
      }
    ]
  });
})();
