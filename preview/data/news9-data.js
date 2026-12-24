/* ==========================================================================
   NEWS9 – THE VOICE OF TRUTH
   Reusable SAMPLE / DEMO Data Store (Admin / Database Ready Schema)
   --------------------------------------------------------------------------
   - Works both via http:// and file:// (zero fetch() CORS issues).
   - Every article & category is strictly SAMPLE / DEMO placeholder content.
   - Zero invented real news, zero fake reporter names, zero fake dates.
   - Later, this structure can be replaced directly by a CMS/REST/DB response.
   ========================================================================== */

(function () {
  "use strict";

  const DEMO_AUTHOR = "NEWS9 डेमो डेस्क (DEMO)";
  const DEMO_DATE = "प्रकाशन तिथि व समय: SAMPLE";
  const DEMO_CREDIT = "NEWS9 डेमो प्लेसहोल्डर";

  function makeBody(categoryLabel, topicHint, extraNote) {
    return [
      "यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।",
      categoryLabel + " श्रेणी के अंतर्गत \"" + topicHint + "\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।",
      extraNote || "जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।",
      "महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"
    ];
  }

  const categories = [
    {
      slug: "gorakhpur",
      label: "गोरखपुर",
      navKey: "gorakhpur",
      title: "गोरखपुर समाचार",
      intro: "गोरखपुर शहर और आसपास के पूर्वांचल क्षेत्रों के स्थानीय समाचारों के लिए समर्पित श्रेणी पृष्ठ (DEMO प्लेसहोल्डर)।",
      image: "placeholders/gorakhpur.svg",
      regions: ["गोरखपुर शहर", "सहजनवां", "चौरी-चौरा", "कुशीनगर क्षेत्र", "देवरिया क्षेत्र"]
    },
    {
      slug: "up",
      label: "उत्तर प्रदेश",
      navKey: "up",
      title: "उत्तर प्रदेश समाचार",
      intro: "राज्य स्तरीय प्रमुख अपडेट, प्रशासन, शिक्षा और विकास समाचारों का केंद्रीकृत श्रेणी पृष्ठ (SAMPLE सामग्री)।",
      image: "placeholders/uttar-pradesh.svg"
    },
    {
      slug: "politics",
      label: "राजनीति",
      navKey: "politics",
      title: "राजनीति",
      intro: "नीतिगत चर्चा, विधानसभा सत्र और राजनीतिक विश्लेषण के लिए समर्पित डेमो अनुभाग। किसी वास्तविक व्यक्ति या दल का उल्लेख नहीं।",
      image: "placeholders/politics.svg"
    },
    {
      slug: "india",
      label: "देश",
      navKey: "india",
      title: "देश",
      intro: "राष्ट्रीय स्तर के प्रमुख समाचारों और जनहित विषयों को प्रदर्शित करने वाला पुन: प्रयोज्य श्रेणी पृष्ठ (DEMO)।",
      image: "placeholders/category-thumb.svg"
    },
    {
      slug: "world",
      label: "दुनिया",
      navKey: "world",
      title: "दुनिया",
      intro: "अंतरराष्ट्रीय घटनाक्रम और वैश्विक विश्लेषण हेतु तैयार किया गया नमूना श्रेणी पृष्ठ (SAMPLE)।",
      image: "placeholders/category-thumb.svg"
    },
    {
      slug: "sports",
      label: "खेल",
      navKey: "sports",
      title: "खेल",
      intro: "क्रिकेट, फुटबॉल और अन्य प्रमुख खेल प्रतियोगिताओं के समाचारों के लिए डेमो लेआउट पृष्ठ।",
      image: "placeholders/category-thumb.svg"
    },
    {
      slug: "entertainment",
      label: "मनोरंजन",
      navKey: "entertainment",
      title: "मनोरंजन",
      intro: "सिनेमा, संस्कृति और कला से जुड़ी खबरों के लिए स्वच्छ संपादकीय श्रेणी टेम्पलेट (DEMO)।",
      image: "placeholders/category-thumb.svg"
    },
    {
      slug: "business",
      label: "बिजनेस",
      navKey: "business",
      title: "बिजनेस",
      intro: "अर्थव्यवस्था, उद्योग और बाज़ार समाचारों के लिए तैयार किया गया मानक श्रेणी पृष्ठ (SAMPLE)।",
      image: "placeholders/category-thumb.svg"
    },
    {
      slug: "video",
      label: "वीडियो",
      navKey: "video",
      title: "वीडियो न्यूज़",
      intro: "वीडियो बुलेटिन और ग्राउंड रिपोर्ट थंबनेल कार्ड के लिए डेमो अनुभाग। कोई बाहरी या अनसंबंधित वीडियो एम्बेड नहीं।",
      image: "placeholders/video-thumb.svg",
      isVideoCategory: true
    }
  ];

  const articles = [
    /* ---------- HOMEPAGE LEAD + SUPPORTING ---------- */
    {
      id: "lead-1",
      slug: "lead-demo-headline",
      category: "india",
      kicker: "मुख्य खबर",
      headline: "डेमो प्रमुख शीर्षक: NEWS9 होमपेज के मुख्य समाचार कार्ड का मानक हिंदी प्रारूप",
      summary: "यह एक नमूना सारांश है जो दर्शाता है कि वास्तविक संपादकीय फ़ीड जुड़ने पर मुख्य समाचार का शीर्षक, चित्र, श्रेणी लेबल और संक्षिप्त विवरण डेस्कटॉप तथा मोबाइल पर किस प्रकार संतुलित दिखेंगे।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      isLead: true,
      isLatest: true,
      isTrending: true,
      image: {
        src: "placeholders/lead-news.svg",
        alt: "मुख्य समाचार के लिए तटस्थ डेमो प्लेसहोल्डर चित्र",
        caption: "डेमो कैप्शन: यह तटस्थ 16:9 प्लेसहोल्डर चित्र है। वास्तविक समाचार फ़ोटो डेटाबेस से जुड़ने पर यहाँ दिखेगा।",
        credit: DEMO_CREDIT
      },
      quote: "“NEWS9 – THE VOICE OF TRUTH: यह लेख केवल डिज़ाइन, पठनीयता और नेविगेशन परीक्षण हेतु तैयार किया गया SAMPLE प्रारूप है।”",
      body: makeBody("मुख्य समाचार", "प्रमुख राष्ट्रीय व क्षेत्रीय रिपोर्ट", "इस विस्तृत लेख टेम्पलेट में ब्रेडक्रम्ब, बड़ी हिंदी हेडलाइन, सब-हेडलाइन, लेखक/तिथि प्लेसहोल्डर, मुख्य चित्र कैप्शन, शेयर बटन और संबंधित ख़बरों का संतुलित संयोजन दिया गया है।"),
      tags: ["DEMO", "SAMPLE", "मुख्य समाचार"]
    },
    {
      id: "sup-up-1",
      slug: "up-supporting-demo",
      category: "up",
      kicker: "उत्तर प्रदेश",
      headline: "डेमो सहयोगी समाचार: राज्य स्तरीय प्रमुख अपडेट का नमूना शीर्षक",
      summary: "राज्य स्तरीय सहयोगी कार्ड और लेख पृष्ठ के बीच सीधे नेविगेशन का परीक्षण करने हेतु नमूना सारांश।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      isFeaturedInCategory: true,
      isLatest: true,
      isTrending: true,
      image: {
        src: "placeholders/uttar-pradesh.svg",
        alt: "उत्तर प्रदेश सहयोगी समाचार डेमो चित्र",
        caption: "डेमो कैप्शन: उत्तर प्रदेश श्रेणी के प्रमुख कार्ड का प्लेसहोल्डर चित्र।",
        credit: DEMO_CREDIT
      },
      body: makeBody("उत्तर प्रदेश", "राज्य स्तरीय प्रमुख अपडेट"),
      tags: ["उत्तर प्रदेश", "DEMO", "SAMPLE"]
    },
    {
      id: "sup-gkp-1",
      slug: "gorakhpur-supporting-demo",
      category: "gorakhpur",
      kicker: "गोरखपुर",
      headline: "डेमो सहयोगी समाचार: क्षेत्रीय कवरेज कार्ड के लिए नमूना स्थान",
      summary: "गोरखपुर और आसपास के क्षेत्रीय समाचारों के लिए समर्पित सहयोगी डेमो लेख।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      isFeaturedInCategory: true,
      isLatest: true,
      isTrending: true,
      image: {
        src: "placeholders/gorakhpur.svg",
        alt: "गोरखपुर सहयोगी समाचार डेमो चित्र",
        caption: "डेमो कैप्शन: गोरखपुर स्थानीय कवरेज के लिए तटस्थ प्लेसहोल्डर।",
        credit: DEMO_CREDIT
      },
      body: makeBody("गोरखपुर", "स्थानीय एवं क्षेत्रीय कवरेज"),
      tags: ["गोरखपुर", "क्षेत्रीय", "DEMO"]
    },

    /* ---------- GORAKHPUR (6 total incl. sup-gkp-1) ---------- */
    {
      id: "gkp-1",
      slug: "gorakhpur-city-demo-1",
      category: "gorakhpur",
      kicker: "गोरखपुर",
      headline: "डेमो स्थानीय समाचार: गोरखपुर शहर अनुभाग का नमूना शीर्षक",
      summary: "वास्तविक स्थानीय रिपोर्ट जुड़ने पर संक्षिप्त सार और विवरण यहाँ दिखाई देगा।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      image: { src: "placeholders/gorakhpur.svg", alt: "गोरखपुर डेमो समाचार 1", caption: "डेमो कैप्शन: गोरखपुर शहर अनुभाग का प्लेसहोल्डर चित्र।", credit: DEMO_CREDIT },
      body: makeBody("गोरखपुर", "गोरखपुर शहर स्थानीय रिपोर्ट"),
      tags: ["गोरखपुर शहर", "DEMO"]
    },
    {
      id: "gkp-2",
      slug: "gorakhpur-sahjanwa-demo-2",
      category: "gorakhpur",
      kicker: "सहजनवां",
      headline: "डेमो स्थानीय समाचार: सहजनवां क्षेत्र कवरेज कार्ड",
      summary: "क्षेत्रीय समाचारों के लिए एकसमान 16:9 कार्ड और लेख विवरण लेआउट।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      image: { src: "placeholders/gorakhpur.svg", alt: "सहजनवां डेमो समाचार 2", caption: "डेमो कैप्शन: सहजनवां क्षेत्र प्लेसहोल्डर चित्र।", credit: DEMO_CREDIT },
      body: makeBody("गोरखपुर", "सहजनवां क्षेत्र कवरेज"),
      tags: ["सहजनवां", "गोरखपुर", "DEMO"]
    },
    {
      id: "gkp-3",
      slug: "gorakhpur-chauri-chaura-demo-3",
      category: "gorakhpur",
      kicker: "चौरी-चौरा",
      headline: "डेमो स्थानीय समाचार: चौरी-चौरा अपडेट प्लेसहोल्डर",
      summary: "यह केवल परीक्षण सामग्री है; कोई वास्तविक घटना वर्णित नहीं है।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      image: { src: "placeholders/gorakhpur.svg", alt: "चौरी-चौरा डेमो समाचार 3", caption: "डेमो कैप्शन: चौरी-चौरा क्षेत्रीय कार्ड चित्र।", credit: DEMO_CREDIT },
      body: makeBody("गोरखपुर", "चौरी-चौरा अपडेट"),
      tags: ["चौरी-चौरा", "गोरखपुर", "SAMPLE"]
    },
    {
      id: "gkp-4",
      slug: "gorakhpur-purvanchal-demo-4",
      category: "gorakhpur",
      kicker: "पूर्वांचल",
      headline: "डेमो क्षेत्रीय समाचार: आसपास के ज़िलों की नमूना ख़बर",
      summary: "मोबाइल और डेस्कटॉप स्क्रीन के लिए रिस्पॉन्सिव कार्ड ग्रिड एवं लेख टेम्पलेट।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      isLatest: true,
      image: { src: "placeholders/gorakhpur.svg", alt: "पूर्वांचल डेमो समाचार 4", caption: "डेमो कैप्शन: पूर्वांचल क्षेत्र प्लेसहोल्डर चित्र।", credit: DEMO_CREDIT },
      body: makeBody("गोरखपुर", "पूर्वांचल ज़िला समाचार"),
      tags: ["पूर्वांचल", "गोरखपुर", "DEMO"]
    },
    {
      id: "gkp-5",
      slug: "gorakhpur-deoria-demo-5",
      category: "gorakhpur",
      kicker: "देवरिया क्षेत्र",
      headline: "डेमो क्षेत्रीय समाचार: देवरिया एवं कुशीनगर क्षेत्र अनुभाग नमूना",
      summary: "यह अतिरिक्त डेमो प्रविष्टि श्रेणी पृष्ठ पर 'और खबरें देखें' बटन के परीक्षण हेतु जोड़ी गई है।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      image: { src: "placeholders/gorakhpur.svg", alt: "देवरिया क्षेत्र डेमो चित्र", caption: "डेमो कैप्शन: देवरिया क्षेत्र प्लेसहोल्डर चित्र।", credit: DEMO_CREDIT },
      body: makeBody("गोरखपुर", "देवरिया व कुशीनगर क्षेत्र"),
      tags: ["देवरिया क्षेत्र", "कुशीनगर क्षेत्र", "DEMO"]
    },

    /* ---------- UTTAR PRADESH (6 total incl. sup-up-1) ---------- */
    {
      id: "up-1",
      slug: "up-news-demo-1",
      category: "up",
      kicker: "उत्तर प्रदेश",
      headline: "डेमो यूपी समाचार 1: प्रमुख राज्य स्तरीय रिपोर्ट का नमूना स्थान",
      summary: "यहाँ भविष्य में संपादकीय टीम द्वारा सत्यापित प्रदेश समाचार प्रदर्शित होंगे।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      image: { src: "placeholders/uttar-pradesh.svg", alt: "उत्तर प्रदेश डेमो समाचार 1", caption: "डेमो कैप्शन: यूपी समाचार कार्ड 1 का प्लेसहोल्डर चित्र।", credit: DEMO_CREDIT },
      body: makeBody("उत्तर प्रदेश", "प्रमुख राज्य रिपोर्ट"),
      tags: ["उत्तर प्रदेश", "DEMO"]
    },
    {
      id: "up-2",
      slug: "up-news-demo-2",
      category: "up",
      kicker: "उत्तर प्रदेश",
      headline: "डेमो यूपी समाचार 2: शिक्षा, प्रशासन और जनहित कार्ड प्रारूप",
      summary: "सभी शीर्षक स्पष्ट रूप से नमूना लेआउट परीक्षण हेतु बनाए गए हैं।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      image: { src: "placeholders/uttar-pradesh.svg", alt: "उत्तर प्रदेश डेमो समाचार 2", caption: "डेमो कैप्शन: यूपी समाचार कार्ड 2 का प्लेसहोल्डर चित्र।", credit: DEMO_CREDIT },
      body: makeBody("उत्तर प्रदेश", "शिक्षा एवं जनहित"),
      tags: ["उत्तर प्रदेश", "SAMPLE"]
    },
    {
      id: "up-3",
      slug: "up-news-demo-3",
      category: "up",
      kicker: "उत्तर प्रदेश",
      headline: "डेमो यूपी समाचार 3: बुनियादी ढाँचा और विकास अनुभाग प्लेसहोल्डर",
      summary: "स्वच्छ कार्ड स्पेसिंग और संतुलित हिंदी टाइपोग्राफी का उदाहरण।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      image: { src: "placeholders/uttar-pradesh.svg", alt: "उत्तर प्रदेश डेमो समाचार 3", caption: "डेमो कैप्शन: यूपी समाचार कार्ड 3 का प्लेसहोल्डर चित्र।", credit: DEMO_CREDIT },
      body: makeBody("उत्तर प्रदेश", "बुनियादी ढाँचा व विकास"),
      tags: ["उत्तर प्रदेश", "DEMO"]
    },
    {
      id: "up-4",
      slug: "up-news-demo-4",
      category: "up",
      kicker: "उत्तर प्रदेश",
      headline: "डेमो यूपी समाचार 4: क्षेत्रीय विकास समीक्षा हेतु नमूना लेख",
      summary: "'और खबरें देखें' लोड-मोर नियंत्रण के लिए अतिरिक्त SAMPLE समाचार कार्ड।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      image: { src: "placeholders/uttar-pradesh.svg", alt: "उत्तर प्रदेश डेमो समाचार 4", caption: "डेमो कैप्शन: यूपी समाचार अतिरिक्त प्लेसहोल्डर।", credit: DEMO_CREDIT },
      body: makeBody("उत्तर प्रदेश", "क्षेत्रीय विकास समीक्षा"),
      tags: ["उत्तर प्रदेश", "SAMPLE"]
    },
    {
      id: "up-5",
      slug: "up-news-demo-5",
      category: "up",
      kicker: "उत्तर प्रदेश",
      headline: "डेमो यूपी समाचार 5: प्रदेश स्तरीय संपादकीय संक्षेप (DEMO)",
      summary: "पृष्ठांकन/लोड-मोर कार्यक्षमता जांचने हेतु अतिरिक्त उत्तर प्रदेश नमूना प्रविष्टि।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      image: { src: "placeholders/uttar-pradesh.svg", alt: "उत्तर प्रदेश डेमो समाचार 5", caption: "डेमो कैप्शन: यूपी संपादकीय संक्षेप प्लेसहोल्डर।", credit: DEMO_CREDIT },
      body: makeBody("उत्तर प्रदेश", "संपादकीय संक्षेप"),
      tags: ["उत्तर प्रदेश", "DEMO"]
    },

    /* ---------- POLITICS (5 total) ---------- */
    {
      id: "pol-feature",
      slug: "politics-feature-demo",
      category: "politics",
      kicker: "राजनीति",
      headline: "डेमो राजनीतिक फ़ीचर: प्रमुख समाचार विश्लेषण के लिए विस्तृत कार्ड प्रारूप",
      summary: "यह तटस्थ प्लेसहोल्डर कार्ड है। किसी भी वास्तविक व्यक्ति, दल या चुनाव से संबंधित कोई काल्पनिक दावा इसमें शामिल नहीं है।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      isFeaturedInCategory: true,
      isLatest: true,
      isTrending: true,
      image: { src: "placeholders/politics.svg", alt: "राजनीति मुख्य डेमो समाचार चित्र", caption: "डेमो कैप्शन: राजनीतिक फ़ीचर लेख का तटस्थ प्लेसहोल्डर चित्र।", credit: DEMO_CREDIT },
      quote: "“यह राजनीतिक अनुभाग पूर्णतः तटस्थ SAMPLE टेम्पलेट है — किसी वास्तविक दल या व्यक्ति का कोई उल्लेख नहीं।”",
      body: makeBody("राजनीति", "प्रमुख राजनीतिक विश्लेषण"),
      tags: ["राजनीति", "DEMO FEATURE"]
    },
    {
      id: "pol-1",
      slug: "politics-related-demo-1",
      category: "politics",
      kicker: "राजनीति",
      headline: "संबंधित डेमो खबर 1: विधानसभा सत्र कवरेज स्थान",
      summary: "राजनीति श्रेणी पृष्ठ एवं संबंधित समाचार सूची के लिए SAMPLE लेख।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      image: { src: "placeholders/politics.svg", alt: "राजनीति डेमो समाचार 1", caption: "डेमो कैप्शन: राजनीति श्रेणी प्लेसहोल्डर 1।", credit: DEMO_CREDIT },
      body: makeBody("राजनीति", "विधानसभा सत्र कवरेज"),
      tags: ["राजनीति", "DEMO"]
    },
    {
      id: "pol-2",
      slug: "politics-related-demo-2",
      category: "politics",
      kicker: "राजनीति",
      headline: "संबंधित डेमो खबर 2: नीतिगत चर्चा एवं विश्लेषण प्लेसहोल्डर",
      summary: "नीतिगत विश्लेषण लेखों हेतु एकसमान हिंदी लेआउट उदाहरण।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      image: { src: "placeholders/politics.svg", alt: "राजनीति डेमो समाचार 2", caption: "डेमो कैप्शन: राजनीति श्रेणी प्लेसहोल्डर 2।", credit: DEMO_CREDIT },
      body: makeBody("राजनीति", "नीतिगत चर्चा व विश्लेषण"),
      tags: ["राजनीति", "SAMPLE"]
    },
    {
      id: "pol-3",
      slug: "politics-related-demo-3",
      category: "politics",
      kicker: "राजनीति",
      headline: "संबंधित डेमो खबर 3: राष्ट्रीय राजनीतिक डेस्क नमूना शीर्षक",
      summary: "राष्ट्रीय राजनीति डेस्क के लिए तैयार किया गया पुन: प्रयोज्य लेख प्रारूप।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      image: { src: "placeholders/politics.svg", alt: "राजनीति डेमो समाचार 3", caption: "डेमो कैप्शन: राजनीति श्रेणी प्लेसहोल्डर 3।", credit: DEMO_CREDIT },
      body: makeBody("राजनीति", "राष्ट्रीय राजनीतिक डेस्क"),
      tags: ["राजनीति", "DEMO"]
    },
    {
      id: "pol-4",
      slug: "politics-related-demo-4",
      category: "politics",
      kicker: "राजनीति",
      headline: "संबंधित डेमो खबर 4: संवैधानिक एवं संसदीय अपडेट प्लेसहोल्डर",
      summary: "'और खबरें देखें' लोड-मोर नियंत्रण के लिए अतिरिक्त DEMO राजनीतिक लेख।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      image: { src: "placeholders/politics.svg", alt: "राजनीति डेमो समाचार 4", caption: "डेमो कैप्शन: राजनीति श्रेणी प्लेसहोल्डर 4।", credit: DEMO_CREDIT },
      body: makeBody("राजनीति", "संसदीय अपडेट"),
      tags: ["राजनीति", "SAMPLE"]
    },

    /* ---------- INDIA (5 total incl. lead-1) ---------- */
    {
      id: "ind-1",
      slug: "india-news-demo-1",
      category: "india",
      kicker: "देश",
      headline: "डेमो देश खबर 1: राष्ट्रीय समाचार शीर्षक प्लेसहोल्डर",
      summary: "राष्ट्रीय समाचार श्रेणी के लिए स्पष्ट और तटस्थ SAMPLE सारांश।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      isFeaturedInCategory: true,
      image: { src: "placeholders/category-thumb.svg", alt: "देश श्रेणी डेमो चित्र", caption: "डेमो कैप्शन: देश श्रेणी का तटस्थ 16:9 प्लेसहोल्डर।", credit: DEMO_CREDIT },
      body: makeBody("देश", "राष्ट्रीय समाचार"),
      tags: ["देश", "DEMO"]
    },
    {
      id: "ind-2",
      slug: "india-news-demo-2",
      category: "india",
      kicker: "देश",
      headline: "डेमो देश खबर 2: संक्षिप्त नमूना पंक्ति",
      summary: "कॉम्पैक्ट कार्ड और पूर्ण लेख पृष्ठ के बीच एकीकृत SAMPLE प्रविष्टि।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      image: { src: "placeholders/latest-news.svg", alt: "देश डेमो चित्र 2", caption: "डेमो कैप्शन: राष्ट्रीय संक्षिप्त खबर प्लेसहोल्डर।", credit: DEMO_CREDIT },
      body: makeBody("देश", "संक्षिप्त राष्ट्रीय अपडेट"),
      tags: ["देश", "SAMPLE"]
    },
    {
      id: "ind-3",
      slug: "india-news-demo-3",
      category: "india",
      kicker: "देश",
      headline: "डेमो देश खबर 3: जनहित व सामाजिक विषय प्लेसहोल्डर",
      summary: "'और खबरें देखें' नियंत्रण के लिए अतिरिक्त राष्ट्रीय डेमो लेख।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      image: { src: "placeholders/category-thumb.svg", alt: "देश डेमो चित्र 3", caption: "डेमो कैप्शन: जनहित विषय प्लेसहोल्डर।", credit: DEMO_CREDIT },
      body: makeBody("देश", "जनहित एवं सामाजिक विषय"),
      tags: ["देश", "DEMO"]
    },
    {
      id: "ind-4",
      slug: "india-news-demo-4",
      category: "india",
      kicker: "देश",
      headline: "डेमो देश खबर 4: प्रमुख विशेष रिपोर्ट प्रारूप (SAMPLE)",
      summary: "देश अनुभाग में अतिरिक्त पंक्ति परीक्षण हेतु नमूना लेख।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      image: { src: "placeholders/latest-news.svg", alt: "देश डेमो चित्र 4", caption: "डेमो कैप्शन: विशेष रिपोर्ट प्लेसहोल्डर।", credit: DEMO_CREDIT },
      body: makeBody("देश", "प्रमुख विशेष रिपोर्ट"),
      tags: ["देश", "SAMPLE"]
    },

    /* ---------- WORLD (4 total) ---------- */
    {
      id: "wld-1",
      slug: "world-news-demo-1",
      category: "world",
      kicker: "दुनिया",
      headline: "डेमो दुनिया खबर 1: अंतरराष्ट्रीय समाचार शीर्षक प्लेसहोल्डर",
      summary: "अंतरराष्ट्रीय श्रेणी के लिए तटस्थ SAMPLE लेख एवं 16:9 कार्ड।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      isFeaturedInCategory: true,
      image: { src: "placeholders/category-thumb.svg", alt: "दुनिया श्रेणी डेमो चित्र", caption: "डेमो कैप्शन: अंतरराष्ट्रीय समाचार प्लेसहोल्डर।", credit: DEMO_CREDIT },
      body: makeBody("दुनिया", "अंतरराष्ट्रीय समाचार"),
      tags: ["दुनिया", "DEMO"]
    },
    {
      id: "wld-2",
      slug: "world-news-demo-2",
      category: "world",
      kicker: "दुनिया",
      headline: "डेमो दुनिया खबर 2: संक्षिप्त नमूना पंक्ति",
      summary: "वैश्विक खबरों के लिए पुन: प्रयोज्य लेख प्रारूप।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      image: { src: "placeholders/category-thumb.svg", alt: "दुनिया डेमो चित्र 2", caption: "डेमो कैप्शन: वैश्विक संक्षिप्त खबर।", credit: DEMO_CREDIT },
      body: makeBody("दुनिया", "वैश्विक अपडेट"),
      tags: ["दुनिया", "SAMPLE"]
    },
    {
      id: "wld-3",
      slug: "world-news-demo-3",
      category: "world",
      kicker: "दुनिया",
      headline: "डेमो दुनिया खबर 3: वैश्विक कूटनीति एवं अर्थव्यवस्था प्लेसहोल्डर",
      summary: "श्रेणी सूची और लोड-मोर नियंत्रण के लिए अतिरिक्त नमूना लेख।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      image: { src: "placeholders/category-thumb.svg", alt: "दुनिया डेमो चित्र 3", caption: "डेमो कैप्शन: वैश्विक कूटनीति प्लेसहोल्डर।", credit: DEMO_CREDIT },
      body: makeBody("दुनिया", "वैश्विक कूटनीति"),
      tags: ["दुनिया", "DEMO"]
    },
    {
      id: "wld-4",
      slug: "world-news-demo-4",
      category: "world",
      kicker: "दुनिया",
      headline: "डेमो दुनिया खबर 4: विज्ञान एवं अंतरराष्ट्रीय विशेष रिपोर्ट",
      summary: "तटस्थ अंतरराष्ट्रीय लेआउट उदाहरण (SAMPLE)।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      image: { src: "placeholders/category-thumb.svg", alt: "दुनिया डेमो चित्र 4", caption: "डेमो कैप्शन: अंतरराष्ट्रीय विशेष रिपोर्ट।", credit: DEMO_CREDIT },
      body: makeBody("दुनिया", "विज्ञान व अंतरराष्ट्रीय रिपोर्ट"),
      tags: ["दुनिया", "SAMPLE"]
    },

    /* ---------- SPORTS (4 total) ---------- */
    {
      id: "spt-1",
      slug: "sports-news-demo-1",
      category: "sports",
      kicker: "खेल",
      headline: "डेमो खेल खबर 1: खेल समाचार शीर्षक प्लेसहोल्डर",
      summary: "खेल अनुभाग के प्रमुख कार्ड व विवरण पृष्ठ के लिए SAMPLE लेख।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      isFeaturedInCategory: true,
      image: { src: "placeholders/category-thumb.svg", alt: "खेल श्रेणी डेमो चित्र", caption: "डेमो कैप्शन: खेल समाचार प्लेसहोल्डर।", credit: DEMO_CREDIT },
      body: makeBody("खेल", "प्रमुख खेल समाचार"),
      tags: ["खेल", "DEMO"]
    },
    {
      id: "spt-2",
      slug: "sports-news-demo-2",
      category: "sports",
      kicker: "खेल",
      headline: "डेमो खेल खबर 2: संक्षिप्त नमूना पंक्ति",
      summary: "मैच और टूर्नामेंट अपडेट के लिए नमूना कार्ड प्रारूप।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      image: { src: "placeholders/category-thumb.svg", alt: "खेल डेमो चित्र 2", caption: "डेमो कैप्शन: खेल अपडेट प्लेसहोल्डर।", credit: DEMO_CREDIT },
      body: makeBody("खेल", "टूर्नामेंट अपडेट"),
      tags: ["खेल", "SAMPLE"]
    },
    {
      id: "spt-3",
      slug: "sports-news-demo-3",
      category: "sports",
      kicker: "खेल",
      headline: "डेमो खेल खबर 3: क्षेत्रीय खेल प्रतियोगिता प्लेसहोल्डर",
      summary: "'और खबरें देखें' लोड-मोर नियंत्रण के लिए अतिरिक्त खेल डेमो प्रविष्टि।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      image: { src: "placeholders/category-thumb.svg", alt: "खेल डेमो चित्र 3", caption: "डेमो कैप्शन: क्षेत्रीय खेल प्लेसहोल्डर।", credit: DEMO_CREDIT },
      body: makeBody("खेल", "क्षेत्रीय खेल प्रतियोगिता"),
      tags: ["खेल", "DEMO"]
    },
    {
      id: "spt-4",
      slug: "sports-news-demo-4",
      category: "sports",
      kicker: "खेल",
      headline: "डेमो खेल खबर 4: खेल विश्लेषण व आगामी कार्यक्रम (SAMPLE)",
      summary: "अतिरिक्त खेल श्रेणी नमूना लेख।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      image: { src: "placeholders/category-thumb.svg", alt: "खेल डेमो चित्र 4", caption: "डेमो कैप्शन: खेल विश्लेषण प्लेसहोल्डर।", credit: DEMO_CREDIT },
      body: makeBody("खेल", "खेल विश्लेषण"),
      tags: ["खेल", "SAMPLE"]
    },

    /* ---------- ENTERTAINMENT (4 total) ---------- */
    {
      id: "ent-1",
      slug: "entertainment-news-demo-1",
      category: "entertainment",
      kicker: "मनोरंजन",
      headline: "डेमो मनोरंजन खबर 1: सिनेमा व संस्कृति प्लेसहोल्डर",
      summary: "मनोरंजन श्रेणी के प्रमुख कार्ड व लेख पृष्ठ के लिए SAMPLE लेख।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      isFeaturedInCategory: true,
      image: { src: "placeholders/category-thumb.svg", alt: "मनोरंजन श्रेणी डेमो चित्र", caption: "डेमो कैप्शन: सिनेमा व संस्कृति प्लेसहोल्डर।", credit: DEMO_CREDIT },
      body: makeBody("मनोरंजन", "सिनेमा व संस्कृति"),
      tags: ["मनोरंजन", "DEMO"]
    },
    {
      id: "ent-2",
      slug: "entertainment-news-demo-2",
      category: "entertainment",
      kicker: "मनोरंजन",
      headline: "डेमो मनोरंजन खबर 2: संक्षिप्त नमूना पंक्ति",
      summary: "कला और मीडिया समाचारों हेतु मानक कार्ड प्रारूप।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      image: { src: "placeholders/category-thumb.svg", alt: "मनोरंजन डेमो चित्र 2", caption: "डेमो कैप्शन: मनोरंजन संक्षिप्त प्लेसहोल्डर।", credit: DEMO_CREDIT },
      body: makeBody("मनोरंजन", "कला व मीडिया"),
      tags: ["मनोरंजन", "SAMPLE"]
    },
    {
      id: "ent-3",
      slug: "entertainment-news-demo-3",
      category: "entertainment",
      kicker: "मनोरंजन",
      headline: "डेमो मनोरंजन खबर 3: डिजिटल शो एवं समीक्षा स्थान",
      summary: "लोड-मोर कार्यक्षमता परीक्षण हेतु अतिरिक्त मनोरंजन SAMPLE लेख।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      image: { src: "placeholders/category-thumb.svg", alt: "मनोरंजन डेमो चित्र 3", caption: "डेमो कैप्शन: डिजिटल शो प्लेसहोल्डर।", credit: DEMO_CREDIT },
      body: makeBody("मनोरंजन", "डिजिटल शो व समीक्षा"),
      tags: ["मनोरंजन", "DEMO"]
    },
    {
      id: "ent-4",
      slug: "entertainment-news-demo-4",
      category: "entertainment",
      kicker: "मनोरंजन",
      headline: "डेमो मनोरंजन खबर 4: साहित्य व सांस्कृतिक कार्यक्रम प्लेसहोल्डर",
      summary: "तटस्थ सांस्कृतिक समाचार उदाहरण (SAMPLE)।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      image: { src: "placeholders/category-thumb.svg", alt: "मनोरंजन डेमो चित्र 4", caption: "डेमो कैप्शन: सांस्कृतिक कार्यक्रम प्लेसहोल्डर।", credit: DEMO_CREDIT },
      body: makeBody("मनोरंजन", "सांस्कृतिक कार्यक्रम"),
      tags: ["मनोरंजन", "SAMPLE"]
    },

    /* ---------- BUSINESS (4 total) ---------- */
    {
      id: "biz-1",
      slug: "business-news-demo-1",
      category: "business",
      kicker: "बिजनेस",
      headline: "डेमो बिजनेस खबर 1: व्यापार व अर्थव्यवस्था प्लेसहोल्डर",
      summary: "बिजनेस श्रेणी के प्रमुख कार्ड और विवरण पृष्ठ के लिए SAMPLE लेख।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      isFeaturedInCategory: true,
      isLatest: true,
      image: { src: "placeholders/category-thumb.svg", alt: "बिजनेस श्रेणी डेमो चित्र", caption: "डेमो कैप्शन: व्यापार व अर्थव्यवस्था प्लेसहोल्डर।", credit: DEMO_CREDIT },
      body: makeBody("बिजनेस", "व्यापार व अर्थव्यवस्था"),
      tags: ["बिजनेस", "DEMO"]
    },
    {
      id: "biz-2",
      slug: "business-news-demo-2",
      category: "business",
      kicker: "बिजनेस",
      headline: "डेमो बिजनेस खबर 2: संक्षिप्त नमूना पंक्ति",
      summary: "बाज़ार व वित्त समाचारों के लिए पुन: प्रयोज्य लेख प्रारूप।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      image: { src: "placeholders/category-thumb.svg", alt: "बिजनेस डेमो चित्र 2", caption: "डेमो कैप्शन: बिजनेस संक्षिप्त प्लेसहोल्डर।", credit: DEMO_CREDIT },
      body: makeBody("बिजनेस", "बाज़ार व वित्त"),
      tags: ["बिजनेस", "SAMPLE"]
    },
    {
      id: "biz-3",
      slug: "business-news-demo-3",
      category: "business",
      kicker: "बिजनेस",
      headline: "डेमो बिजनेस खबर 3: उद्योग, स्टार्टअप व नीति स्थान",
      summary: "लोड-मोर कार्यक्षमता परीक्षण हेतु अतिरिक्त बिजनेस SAMPLE लेख।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      image: { src: "placeholders/category-thumb.svg", alt: "बिजनेस डेमो चित्र 3", caption: "डेमो कैप्शन: उद्योग व स्टार्टअप प्लेसहोल्डर।", credit: DEMO_CREDIT },
      body: makeBody("बिजनेस", "उद्योग व स्टार्टअप"),
      tags: ["बिजनेस", "DEMO"]
    },
    {
      id: "biz-4",
      slug: "business-news-demo-4",
      category: "business",
      kicker: "बिजनेस",
      headline: "डेमो बिजनेस खबर 4: क्षेत्रीय व्यापार व रोज़गार रिपोर्ट (SAMPLE)",
      summary: "बिजनेस श्रेणी पृष्ठ पर अतिरिक्त पंक्ति का नमूना।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      image: { src: "placeholders/category-thumb.svg", alt: "बिजनेस डेमो चित्र 4", caption: "डेमो कैप्शन: क्षेत्रीय व्यापार प्लेसहोल्डर।", credit: DEMO_CREDIT },
      body: makeBody("बिजनेस", "क्षेत्रीय व्यापार व रोज़गार"),
      tags: ["बिजनेस", "SAMPLE"]
    },

    /* ---------- VIDEO NEWS (5 total) ---------- */
    {
      id: "vid-1",
      slug: "video-bulletin-demo-1",
      category: "video",
      kicker: "वीडियो",
      headline: "डेमो वीडियो 1: प्रमुख बुलेटिन थंबनेल कार्ड प्रारूप",
      summary: "यह केवल वीडियो लेख विवरण प्लेसहोल्डर है। वास्तविक वीडियो प्लेयर अगले चरण में जोड़ा जाएगा।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      isFeaturedInCategory: true,
      isVideo: true,
      duration: "00:00",
      image: { src: "placeholders/video-thumb.svg", alt: "डेमो वीडियो थंबनेल 1", caption: "डेमो वीडियो स्लॉट: कोई वास्तविक वीडियो या बाहरी एम्बेड जुड़ा नहीं है।", credit: DEMO_CREDIT },
      body: makeBody("वीडियो न्यूज़", "प्रमुख बुलेटिन", "वास्तविक YouTube या स्ट्रीमिंग URL जुड़ने पर इस पृष्ठ पर वीडियो प्लेयर मुख्य फ़ीचर चित्र के स्थान पर प्रदर्शित होगा।"),
      tags: ["वीडियो", "DEMO VIDEO"]
    },
    {
      id: "vid-2",
      slug: "video-gorakhpur-demo-2",
      category: "video",
      kicker: "वीडियो",
      headline: "डेमो वीडियो 2: गोरखपुर ग्राउंड रिपोर्ट स्लॉट",
      summary: "क्षेत्रीय वीडियो रिपोर्ट हेतु मानक 16:9 कार्ड और विवरण पृष्ठ।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      isVideo: true,
      duration: "00:00",
      image: { src: "placeholders/video-thumb.svg", alt: "डेमो वीडियो थंबनेल 2", caption: "डेमो वीडियो स्लॉट: गोरखपुर ग्राउंड रिपोर्ट प्लेसहोल्डर।", credit: DEMO_CREDIT },
      body: makeBody("वीडियो न्यूज़", "गोरखपुर ग्राउंड रिपोर्ट"),
      tags: ["वीडियो", "गोरखपुर", "SAMPLE"]
    },
    {
      id: "vid-3",
      slug: "video-analysis-demo-3",
      category: "video",
      kicker: "वीडियो",
      headline: "डेमो वीडियो 3: विशेष चर्चा एवं विश्लेषण कार्ड",
      summary: "चर्चा एवं विश्लेषण वीडियो बुलेटिन के लिए तटस्थ SAMPLE विवरण पृष्ठ।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      isVideo: true,
      duration: "00:00",
      image: { src: "placeholders/video-thumb.svg", alt: "डेमो वीडियो थंबनेल 3", caption: "डेमो वीडियो स्लॉट: विशेष चर्चा प्लेसहोल्डर।", credit: DEMO_CREDIT },
      body: makeBody("वीडियो न्यूज़", "विशेष चर्चा व विश्लेषण"),
      tags: ["वीडियो", "DEMO"]
    },
    {
      id: "vid-4",
      slug: "video-sports-ent-demo-4",
      category: "video",
      kicker: "वीडियो",
      headline: "डेमो वीडियो 4: खेल व मनोरंजन वीडियो प्लेसहोल्डर",
      summary: "खेल और मनोरंजन वीडियो क्लिप्स के लिए एकसमान कार्ड और विवरण पृष्ठ।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      isVideo: true,
      duration: "00:00",
      image: { src: "placeholders/video-thumb.svg", alt: "डेमो वीडियो थंबनेल 4", caption: "डेमो वीडियो स्लॉट: खेल व मनोरंजन प्लेसहोल्डर।", credit: DEMO_CREDIT },
      body: makeBody("वीडियो न्यूज़", "खेल व मनोरंजन वीडियो"),
      tags: ["वीडियो", "SAMPLE"]
    },
    {
      id: "vid-5",
      slug: "video-up-demo-5",
      category: "video",
      kicker: "वीडियो",
      headline: "डेमो वीडियो 5: उत्तर प्रदेश विशेष बुलेटिन स्लॉट",
      summary: "वीडियो श्रेणी में 'और खबरें देखें' लोड-मोर नियंत्रण के लिए अतिरिक्त DEMO वीडियो प्रविष्टि।",
      author: DEMO_AUTHOR,
      publishedAt: DEMO_DATE,
      isSample: true,
      isVideo: true,
      duration: "00:00",
      image: { src: "placeholders/video-thumb.svg", alt: "डेमो वीडियो थंबनेल 5", caption: "डेमो वीडियो स्लॉट: यूपी विशेष बुलेटिन प्लेसहोल्डर।", credit: DEMO_CREDIT },
      body: makeBody("वीडियो न्यूज़", "उत्तर प्रदेश विशेष बुलेटिन"),
      tags: ["वीडियो", "उत्तर प्रदेश", "DEMO"]
    }
  ];

  const STATUSES = ["draft", "published", "archived"];
  const SCHEMA_FIELDS = [
    "title",
    "slug",
    "category",
    "summary",
    "content",
    "image",
    "author",
    "date",
    "status",
    "featured"
  ];

  // Normalize every record to the single canonical news schema while keeping
  // legacy alias properties in sync for existing templates.
  function normalizeArticle(raw) {
    const title = raw.title || raw.headline || "";
    const content = Array.isArray(raw.content)
      ? raw.content
      : (Array.isArray(raw.body) ? raw.body : []);
    const date = raw.date || raw.publishedAt || DEMO_DATE;
    const status = STATUSES.indexOf(raw.status) !== -1 ? raw.status : "published";
    const featured = typeof raw.featured === "boolean"
      ? raw.featured
      : Boolean(raw.isLead || raw.isFeaturedInCategory);

    return Object.assign({}, raw, {
      title: title,
      headline: title,
      content: content,
      body: content,
      date: date,
      publishedAt: date,
      status: status,
      featured: featured,
      isFeaturedInCategory: featured
    });
  }

  const normalizedArticles = articles.map(normalizeArticle);

  function validateArticle(record) {
    if (!record || typeof record !== "object") {
      return { valid: false, missing: SCHEMA_FIELDS.slice() };
    }
    const missing = SCHEMA_FIELDS.filter(function (field) {
      const value = record[field];
      if (field === "featured") return typeof value !== "boolean";
      if (field === "content") return !Array.isArray(value) || value.length === 0;
      if (field === "image") return !value || typeof value.src !== "string";
      return typeof value !== "string" || value.trim() === "";
    });
    return { valid: missing.length === 0, missing: missing };
  }

  function getPublishedArticles() {
    return normalizedArticles.filter(function (a) {
      return a.status === "published";
    });
  }

  function getFeaturedArticles() {
    return getPublishedArticles().filter(function (a) {
      return a.featured === true;
    });
  }

  function getCategory(slug) {
    return categories.find(function (c) { return c.slug === slug; }) || null;
  }

  function getArticle(slug, includeUnpublished) {
    const pool = includeUnpublished ? normalizedArticles : getPublishedArticles();
    return pool.find(function (a) { return a.slug === slug; }) || null;
  }

  function getArticlesByCategory(slug, includeUnpublished) {
    const pool = includeUnpublished ? normalizedArticles : getPublishedArticles();
    return pool.filter(function (a) { return a.category === slug; });
  }

  function getRelatedArticles(article, limit) {
    const max = limit || 3;
    const pool = getPublishedArticles().filter(function (a) {
      return a.isSample === false;
    });
    const sameCat = pool.filter(function (a) {
      return a.slug !== article.slug && a.category === article.category;
    });
    const others = pool.filter(function (a) {
      return a.slug !== article.slug && a.category !== article.category;
    });
    return sameCat.concat(others).slice(0, max);
  }

  function getLatestArticles(excludeSlug, limit) {
    const max = limit || 5;
    const pool = getPublishedArticles();
    const primary = pool.filter(function (a) {
      return a.slug !== excludeSlug && a.isLatest;
    });
    const fallback = pool.filter(function (a) {
      return a.slug !== excludeSlug && !a.isLatest;
    });
    return primary.concat(fallback).slice(0, max);
  }

  window.NEWS9_DATA = {
    SCHEMA_FIELDS: SCHEMA_FIELDS,
    STATUSES: STATUSES,
    categories: categories,
    articles: normalizedArticles,
    validateArticle: validateArticle,
    getPublishedArticles: getPublishedArticles,
    getFeaturedArticles: getFeaturedArticles,
    getCategory: getCategory,
    getArticle: getArticle,
    getArticlesByCategory: getArticlesByCategory,
    getRelatedArticles: getRelatedArticles,
    getLatestArticles: getLatestArticles
  };
})();
