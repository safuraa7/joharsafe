/* JoharSafe — content model, glossary, demo pilot data.
   All lesson text is demonstration content, not site-approved material. */
(function () {
  "use strict";

  function L(hi, en, sat) {
    return { hi: hi, en: en, sat: sat };
  }

  var COMPETENCIES = {
    hazard: L("खतरे की पहचान", "Hazard recognition", "खतरा चिन्ह"),
    decision: L("सुरक्षित निर्णय", "Safe decision", "सुरक्षित फैसला"),
    order: L("सही कार्रवाई क्रम", "Correct action order", "ठीक क्रम"),
    communication: L("सूचना और संवाद", "Escalation and communication", "खबर आर संवाद"),
    controls: L("नियंत्रण और PPE", "Controls and PPE", "नियंत्रण आर PPE")
  };

  var MODULES = [];

  function addModule(m) {
    m.questions = m.questions || [];
    MODULES.push(m);
  }

  var GLOSSARY = [
    {
      id: "ppe",
      term: L("PPE", "PPE", "PPE"),
      full: L("व्यक्तिगत सुरक्षा उपकरण", "Personal protective equipment", "निजी सुरक्षा सामान"),
      def: L(
        "हेलमेट, दस्ताने, सुरक्षा जूते और आँखों की सुरक्षा जैसे उपकरण जो शरीर की रक्षा करते हैं।",
        "Equipment such as helmet, gloves, safety boots and eye protection that protects your body.",
        "हेलमेट, दस्ताना, सुरक्षा जूता आर आँख के चश्मा जैसे सामान जो शरीर बचावेज।"
      )
    },
    {
      id: "extinguisher",
      term: L("अग्निशामक यंत्र", "Fire extinguisher", "आग बुझाने के सामान"),
      full: L("एक्सटिंग्विशर", "Extinguisher", "Extinguisher"),
      def: L(
        "छोटी आग बुझाने का उपकरण। सिर्फ़ प्रशिक्षित व्यक्ति सही प्रकार का इस्तेमाल करें।",
        "Equipment to put out a small fire. Only a trained person should use the correct type.",
        "छोटा आग बुझावे सामान। Trained आदमी सिर्फ़ सही किस्म इस्तेमाल करे।"
      )
    },
    {
      id: "ventilation",
      term: L("हवादारी", "Ventilation", "हवा आना-जाना"),
      full: L("वेंटिलेशन", "Ventilation", "Ventilation"),
      def: L(
        "बंद जगह में ताज़ी हवा पहुँचाना ताकि ज़हरीली गैस या कम ऑक्सीजन से बचा जा सके।",
        "Moving fresh air into an enclosed area to reduce toxic gas or low oxygen.",
        "बंद जगह माज़े ताज़ा हवा पहुँचाना, ज़हरीली गैस या कम oxygen से बचाव लागि।"
      )
    },
    {
      id: "evacuation",
      term: L("निकासी", "Evacuation", "बाहर निकल"),
      full: L("इवैक्यूएशन", "Evacuation", "Evacuation"),
      def: L(
        "खतरे की जगह से चिह्नित रास्ते से सुरक्षित बाहर जाना।",
        "Leaving a hazardous area safely by the marked route.",
        "खतरा जगह से चिह्नित रास्ता से सुरक्षित बाहर निकल।"
      )
    },
    {
      id: "confined",
      term: L("सीमित स्थान", "Confined space", "बंद जगह"),
      full: L("कन्फ़ाइंड स्पेस", "Confined space", "Confined space"),
      def: L(
        "बंद या छोटी जगह जहाँ हवा कम हो सकती है। बिना परमिट, गैस टेस्ट और स्टैंडबाय व्यक्ति के प्रवेश न करें।",
        "An enclosed or small space where air may be unsafe. Do not enter without a permit, gas test and standby person.",
        "बंद या छोटा जगह जहाँ हवा ठीक बाङ् हो सकते। Permit, gas test आर standby आदमी बिना मत घुसो।"
      )
    },
    {
      id: "alarm",
      term: L("अलार्म", "Site alarm", "Site alarm"),
      full: L("साइट अलार्म", "Site alarm", "Site alarm"),
      def: L(
        "खतरे की सूचना देने वाला साइट का अलार्म। खतरे पर पहले दूसरों को चेताएँ।",
        "The site alarm that warns everyone of danger. Warn others first when you see a hazard.",
        "खतरा खबर दे साइट alarm। खतरा देखले तो पहले आदमी सावधान करो।"
      )
    },
    {
      id: "lockout",
      term: L("लॉकआउट", "Lockout / tagout", "Lockout"),
      full: L("लॉकआउट-टैगआउट", "Lockout-tagout", "Lockout-tagout"),
      def: L(
        "मशीन की ऊर्जा बंद करके ताला और टैग लगाना ताकि काम के दौरान मशीन चालू न हो।",
        "Switching off and locking energy so a machine cannot start while someone works on it.",
        "मशीन के बिजली बंद करके ताला आर tag लगाना, काम करते मशीन चालू बाङ् होवे लागि।"
      )
    },
    {
      id: "assembly",
      term: L("असेंबली पॉइंट", "Assembly point", "Assembly point"),
      full: L("इकट्ठा होने की जगह", "Assembly point", "Assembly point"),
      def: L(
        "आपातकाल में निकासी के बाद इकट्ठा होने की सुरक्षित जगह।",
        "The safe place where everyone gathers after an evacuation.",
        "Emergency माज़े बाहर निकलल बाद सबेन इकट्ठा होवे सुरक्षित जगह।"
      )
    }
  ];

  var INDUSTRIES = [
    { id: "mining", label: L("खनन", "Mining", "खनन") },
    { id: "steel", label: L("स्टील", "Steel", "स्टील") },
    { id: "manufacturing", label: L("निर्माण-कारखाना", "Manufacturing", "कारखाना") },
    { id: "construction", label: L("निर्माण स्थल", "Construction", "निर्माण") },
    { id: "mica", label: L("अभ्रक प्रसंस्करण", "Mica processing", "माइका") },
    { id: "other", label: L("अन्य", "Other", "आगे") }
  ];

  var ROLES = [
    { id: "operator", label: L("ऑपरेटर", "Operator", "ऑपरेटर") },
    { id: "helper", label: L("हेल्पर", "Helper", "हेल्पर") },
    { id: "electrician", label: L("इलेक्ट्रीशियन", "Electrician", "इलेक्ट्रीशियन") },
    { id: "driller", label: L("ड्रिलर", "Driller", "ड्रिलर") },
    { id: "technician", label: L("तकनीशियन", "Technician", "तकनीशियन") },
    { id: "welder", label: L("वेल्डर", "Welder", "वेल्डर") },
    { id: "loader", label: L("लोडर", "Loader", "लोडर") },
    { id: "contract", label: L("अनुबंध कर्मचारी", "Contract worker", "ठेका मजदूर") },
    { id: "other", label: L("अन्य", "Other", "आगे") }
  ];

  var SITES = [
    "Jharia Coalfield – Block B",
    "Bokaro Steel Plant – Unit 2",
    "Gumla Mica Processing",
    "Ranchi Auto Components",
    "Dhanbad Construction Site 4",
    "Jamshedpur Fabrication Unit"
  ];

  /* Illustrative pilot numbers — NOT measured results. */
  var PILOT = {
    enrolled: 512,
    completion: 81,
    improvement: 27,
    voice: 84,
    sync: 94,
    targets: { enrolled: 500, completion: 80, improvement: 25, voice: 80, sync: 90 }
  };

  var DEMO_WORKERS = [
    { id: "JS-1001", name: "Ramesh Kumar", site: "Jharia Coalfield – Block B", role: "Driller", lang: "hi", modules: 4, avg: 86, gap: "order", cert: "fire", certCount: 2, sync: "synced", last: "Today, 09:12", voice: true },
    { id: "JS-1002", name: "Sunita Devi", site: "Bokaro Steel Plant – Unit 2", role: "Operator", lang: "hi", modules: 3, avg: 78, gap: "hazard", cert: null, certCount: 0, sync: "pending", last: "Today, 08:40", voice: true },
    { id: "JS-1003", name: "Mangal Hansda", site: "Jharia Coalfield – Block B", role: "Loader", lang: "sat", modules: 4, avg: 91, gap: "communication", cert: "machinery", certCount: 3, sync: "synced", last: "Yesterday, 17:05", voice: true },
    { id: "JS-1004", name: "Salkhan Murmu", site: "Gumla Mica Processing", role: "Helper", lang: "sat", modules: 2, avg: 64, gap: "hazard", cert: null, certCount: 0, sync: "conflict", last: "Yesterday, 15:22", voice: false },
    { id: "JS-1005", name: "Arjun Mahto", site: "Ranchi Auto Components", role: "Technician", lang: "hi", modules: 3, avg: 72, gap: "controls", cert: "gas", certCount: 1, sync: "synced", last: "Today, 07:55", voice: true },
    { id: "JS-1006", name: "Fatima Bibi", site: "Dhanbad Construction Site 4", role: "Contract worker", lang: "hi", modules: 1, avg: 58, gap: "hazard", cert: null, certCount: 0, sync: "pending", last: "2 days ago", voice: false },
    { id: "JS-1007", name: "Deepak Singh", site: "Bokaro Steel Plant – Unit 2", role: "Electrician", lang: "en", modules: 4, avg: 88, gap: "order", cert: "machinery", certCount: 2, sync: "synced", last: "Today, 10:05", voice: true },
    { id: "JS-1008", name: "Laxmi Soren", site: "Gumla Mica Processing", role: "Operator", lang: "sat", modules: 3, avg: 81, gap: "communication", cert: "fire", certCount: 1, sync: "synced", last: "Yesterday, 12:30", voice: true },
    { id: "JS-1009", name: "Birsa Tudu", site: "Jamshedpur Fabrication Unit", role: "Welder", lang: "sat", modules: 2, avg: 69, gap: "controls", cert: null, certCount: 0, sync: "synced", last: "Yesterday, 09:10", voice: true },
    { id: "JS-1010", name: "Anita Kumari", site: "Ranchi Auto Components", role: "Helper", lang: "hi", modules: 4, avg: 84, gap: "order", cert: "gas", certCount: 2, sync: "synced", last: "Today, 06:48", voice: true },
    { id: "JS-1011", name: "Suresh Yadav", site: "Dhanbad Construction Site 4", role: "Operator", lang: "hi", modules: 2, avg: 61, gap: "hazard", cert: null, certCount: 0, sync: "pending", last: "3 days ago", voice: false },
    { id: "JS-1012", name: "Phoolmani Besra", site: "Jamshedpur Fabrication Unit", role: "Technician", lang: "sat", modules: 3, avg: 76, gap: "controls", cert: "fire", certCount: 1, sync: "synced", last: "Yesterday, 16:15", voice: true }
  ];

  window.Johar = window.Johar || {};
  Johar.L = L;
  Johar.COMPETENCIES = COMPETENCIES;
  Johar.MODULES = MODULES;
  Johar.addModule = addModule;
  Johar.GLOSSARY = GLOSSARY;
  Johar.INDUSTRIES = INDUSTRIES;
  Johar.ROLES = ROLES;
  Johar.SITES = SITES;
  Johar.PILOT = PILOT;
  Johar.DEMO_WORKERS = DEMO_WORKERS;
  Johar.PASS_DEFAULT = 70;
})();
