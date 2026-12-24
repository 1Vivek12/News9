-- ============================================================================
-- NEWS9 – THE VOICE OF TRUTH
-- Supabase PostgreSQL Seed: All 43 Existing SAMPLE / DEMO Articles (Idempotent)
-- Generated verbatim from preview/data/news9-data.js
--
-- IMPORTANT:
--   - Run supabase/schema.sql and supabase/seed-categories.sql FIRST.
--   - Every row preserves is_sample = TRUE and its exact DEMO/SAMPLE labels.
--   - Safe to re-run (ON CONFLICT (slug) DO NOTHING).
--   - Zero invented content; zero fake reporter names or real dates.
-- ============================================================================

-- [1/43] lead-demo-headline (india)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'lead-1',
  'lead-demo-headline',
  'डेमो प्रमुख शीर्षक: NEWS9 होमपेज के मुख्य समाचार कार्ड का मानक हिंदी प्रारूप',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'मुख्य खबर',
  'यह एक नमूना सारांश है जो दर्शाता है कि वास्तविक संपादकीय फ़ीड जुड़ने पर मुख्य समाचार का शीर्षक, चित्र, श्रेणी लेबल और संक्षिप्त विवरण डेस्कटॉप तथा मोबाइल पर किस प्रकार संतुलित दिखेंगे।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","मुख्य समाचार श्रेणी के अंतर्गत \"प्रमुख राष्ट्रीय व क्षेत्रीय रिपोर्ट\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","इस विस्तृत लेख टेम्पलेट में ब्रेडक्रम्ब, बड़ी हिंदी हेडलाइन, सब-हेडलाइन, लेखक/तिथि प्लेसहोल्डर, मुख्य चित्र कैप्शन, शेयर बटन और संबंधित ख़बरों का संतुलित संयोजन दिया गया है।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  '“NEWS9 – THE VOICE OF TRUTH: यह लेख केवल डिज़ाइन, पठनीयता और नेविगेशन परीक्षण हेतु तैयार किया गया SAMPLE प्रारूप है।”',
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/lead-news.svg',
  'मुख्य समाचार के लिए तटस्थ डेमो प्लेसहोल्डर चित्र',
  'डेमो कैप्शन: यह तटस्थ 16:9 प्लेसहोल्डर चित्र है। वास्तविक समाचार फ़ोटो डेटाबेस से जुड़ने पर यहाँ दिखेगा।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  TRUE,
  TRUE,
  TRUE,
  TRUE,
  FALSE,
  FALSE,
  TRUE,
  '["DEMO","SAMPLE","मुख्य समाचार"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'india'
ON CONFLICT (slug) DO NOTHING;

-- [2/43] up-supporting-demo (up)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'sup-up-1',
  'up-supporting-demo',
  'डेमो सहयोगी समाचार: राज्य स्तरीय प्रमुख अपडेट का नमूना शीर्षक',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'उत्तर प्रदेश',
  'राज्य स्तरीय सहयोगी कार्ड और लेख पृष्ठ के बीच सीधे नेविगेशन का परीक्षण करने हेतु नमूना सारांश।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","उत्तर प्रदेश श्रेणी के अंतर्गत \"राज्य स्तरीय प्रमुख अपडेट\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/uttar-pradesh.svg',
  'उत्तर प्रदेश सहयोगी समाचार डेमो चित्र',
  'डेमो कैप्शन: उत्तर प्रदेश श्रेणी के प्रमुख कार्ड का प्लेसहोल्डर चित्र।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  TRUE,
  FALSE,
  TRUE,
  TRUE,
  FALSE,
  FALSE,
  TRUE,
  '["उत्तर प्रदेश","DEMO","SAMPLE"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'up'
ON CONFLICT (slug) DO NOTHING;

-- [3/43] gorakhpur-supporting-demo (gorakhpur)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'sup-gkp-1',
  'gorakhpur-supporting-demo',
  'डेमो सहयोगी समाचार: क्षेत्रीय कवरेज कार्ड के लिए नमूना स्थान',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'गोरखपुर',
  'गोरखपुर और आसपास के क्षेत्रीय समाचारों के लिए समर्पित सहयोगी डेमो लेख।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","गोरखपुर श्रेणी के अंतर्गत \"स्थानीय एवं क्षेत्रीय कवरेज\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/gorakhpur.svg',
  'गोरखपुर सहयोगी समाचार डेमो चित्र',
  'डेमो कैप्शन: गोरखपुर स्थानीय कवरेज के लिए तटस्थ प्लेसहोल्डर।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  TRUE,
  FALSE,
  TRUE,
  TRUE,
  FALSE,
  FALSE,
  TRUE,
  '["गोरखपुर","क्षेत्रीय","DEMO"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'gorakhpur'
ON CONFLICT (slug) DO NOTHING;

-- [4/43] gorakhpur-city-demo-1 (gorakhpur)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'gkp-1',
  'gorakhpur-city-demo-1',
  'डेमो स्थानीय समाचार: गोरखपुर शहर अनुभाग का नमूना शीर्षक',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'गोरखपुर',
  'वास्तविक स्थानीय रिपोर्ट जुड़ने पर संक्षिप्त सार और विवरण यहाँ दिखाई देगा।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","गोरखपुर श्रेणी के अंतर्गत \"गोरखपुर शहर स्थानीय रिपोर्ट\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/gorakhpur.svg',
  'गोरखपुर डेमो समाचार 1',
  'डेमो कैप्शन: गोरखपुर शहर अनुभाग का प्लेसहोल्डर चित्र।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  '["गोरखपुर शहर","DEMO"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'gorakhpur'
ON CONFLICT (slug) DO NOTHING;

-- [5/43] gorakhpur-sahjanwa-demo-2 (gorakhpur)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'gkp-2',
  'gorakhpur-sahjanwa-demo-2',
  'डेमो स्थानीय समाचार: सहजनवां क्षेत्र कवरेज कार्ड',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'सहजनवां',
  'क्षेत्रीय समाचारों के लिए एकसमान 16:9 कार्ड और लेख विवरण लेआउट।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","गोरखपुर श्रेणी के अंतर्गत \"सहजनवां क्षेत्र कवरेज\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/gorakhpur.svg',
  'सहजनवां डेमो समाचार 2',
  'डेमो कैप्शन: सहजनवां क्षेत्र प्लेसहोल्डर चित्र।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  '["सहजनवां","गोरखपुर","DEMO"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'gorakhpur'
ON CONFLICT (slug) DO NOTHING;

-- [6/43] gorakhpur-chauri-chaura-demo-3 (gorakhpur)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'gkp-3',
  'gorakhpur-chauri-chaura-demo-3',
  'डेमो स्थानीय समाचार: चौरी-चौरा अपडेट प्लेसहोल्डर',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'चौरी-चौरा',
  'यह केवल परीक्षण सामग्री है; कोई वास्तविक घटना वर्णित नहीं है।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","गोरखपुर श्रेणी के अंतर्गत \"चौरी-चौरा अपडेट\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/gorakhpur.svg',
  'चौरी-चौरा डेमो समाचार 3',
  'डेमो कैप्शन: चौरी-चौरा क्षेत्रीय कार्ड चित्र।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  '["चौरी-चौरा","गोरखपुर","SAMPLE"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'gorakhpur'
ON CONFLICT (slug) DO NOTHING;

-- [7/43] gorakhpur-purvanchal-demo-4 (gorakhpur)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'gkp-4',
  'gorakhpur-purvanchal-demo-4',
  'डेमो क्षेत्रीय समाचार: आसपास के ज़िलों की नमूना ख़बर',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'पूर्वांचल',
  'मोबाइल और डेस्कटॉप स्क्रीन के लिए रिस्पॉन्सिव कार्ड ग्रिड एवं लेख टेम्पलेट।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","गोरखपुर श्रेणी के अंतर्गत \"पूर्वांचल ज़िला समाचार\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/gorakhpur.svg',
  'पूर्वांचल डेमो समाचार 4',
  'डेमो कैप्शन: पूर्वांचल क्षेत्र प्लेसहोल्डर चित्र।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  FALSE,
  FALSE,
  TRUE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  '["पूर्वांचल","गोरखपुर","DEMO"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'gorakhpur'
ON CONFLICT (slug) DO NOTHING;

-- [8/43] gorakhpur-deoria-demo-5 (gorakhpur)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'gkp-5',
  'gorakhpur-deoria-demo-5',
  'डेमो क्षेत्रीय समाचार: देवरिया एवं कुशीनगर क्षेत्र अनुभाग नमूना',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'देवरिया क्षेत्र',
  'यह अतिरिक्त डेमो प्रविष्टि श्रेणी पृष्ठ पर ''और खबरें देखें'' बटन के परीक्षण हेतु जोड़ी गई है।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","गोरखपुर श्रेणी के अंतर्गत \"देवरिया व कुशीनगर क्षेत्र\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/gorakhpur.svg',
  'देवरिया क्षेत्र डेमो चित्र',
  'डेमो कैप्शन: देवरिया क्षेत्र प्लेसहोल्डर चित्र।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  '["देवरिया क्षेत्र","कुशीनगर क्षेत्र","DEMO"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'gorakhpur'
ON CONFLICT (slug) DO NOTHING;

-- [9/43] up-news-demo-1 (up)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'up-1',
  'up-news-demo-1',
  'डेमो यूपी समाचार 1: प्रमुख राज्य स्तरीय रिपोर्ट का नमूना स्थान',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'उत्तर प्रदेश',
  'यहाँ भविष्य में संपादकीय टीम द्वारा सत्यापित प्रदेश समाचार प्रदर्शित होंगे।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","उत्तर प्रदेश श्रेणी के अंतर्गत \"प्रमुख राज्य रिपोर्ट\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/uttar-pradesh.svg',
  'उत्तर प्रदेश डेमो समाचार 1',
  'डेमो कैप्शन: यूपी समाचार कार्ड 1 का प्लेसहोल्डर चित्र।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  '["उत्तर प्रदेश","DEMO"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'up'
ON CONFLICT (slug) DO NOTHING;

-- [10/43] up-news-demo-2 (up)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'up-2',
  'up-news-demo-2',
  'डेमो यूपी समाचार 2: शिक्षा, प्रशासन और जनहित कार्ड प्रारूप',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'उत्तर प्रदेश',
  'सभी शीर्षक स्पष्ट रूप से नमूना लेआउट परीक्षण हेतु बनाए गए हैं।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","उत्तर प्रदेश श्रेणी के अंतर्गत \"शिक्षा एवं जनहित\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/uttar-pradesh.svg',
  'उत्तर प्रदेश डेमो समाचार 2',
  'डेमो कैप्शन: यूपी समाचार कार्ड 2 का प्लेसहोल्डर चित्र।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  '["उत्तर प्रदेश","SAMPLE"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'up'
ON CONFLICT (slug) DO NOTHING;

-- [11/43] up-news-demo-3 (up)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'up-3',
  'up-news-demo-3',
  'डेमो यूपी समाचार 3: बुनियादी ढाँचा और विकास अनुभाग प्लेसहोल्डर',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'उत्तर प्रदेश',
  'स्वच्छ कार्ड स्पेसिंग और संतुलित हिंदी टाइपोग्राफी का उदाहरण।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","उत्तर प्रदेश श्रेणी के अंतर्गत \"बुनियादी ढाँचा व विकास\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/uttar-pradesh.svg',
  'उत्तर प्रदेश डेमो समाचार 3',
  'डेमो कैप्शन: यूपी समाचार कार्ड 3 का प्लेसहोल्डर चित्र।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  '["उत्तर प्रदेश","DEMO"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'up'
ON CONFLICT (slug) DO NOTHING;

-- [12/43] up-news-demo-4 (up)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'up-4',
  'up-news-demo-4',
  'डेमो यूपी समाचार 4: क्षेत्रीय विकास समीक्षा हेतु नमूना लेख',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'उत्तर प्रदेश',
  '''और खबरें देखें'' लोड-मोर नियंत्रण के लिए अतिरिक्त SAMPLE समाचार कार्ड।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","उत्तर प्रदेश श्रेणी के अंतर्गत \"क्षेत्रीय विकास समीक्षा\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/uttar-pradesh.svg',
  'उत्तर प्रदेश डेमो समाचार 4',
  'डेमो कैप्शन: यूपी समाचार अतिरिक्त प्लेसहोल्डर।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  '["उत्तर प्रदेश","SAMPLE"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'up'
ON CONFLICT (slug) DO NOTHING;

-- [13/43] up-news-demo-5 (up)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'up-5',
  'up-news-demo-5',
  'डेमो यूपी समाचार 5: प्रदेश स्तरीय संपादकीय संक्षेप (DEMO)',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'उत्तर प्रदेश',
  'पृष्ठांकन/लोड-मोर कार्यक्षमता जांचने हेतु अतिरिक्त उत्तर प्रदेश नमूना प्रविष्टि।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","उत्तर प्रदेश श्रेणी के अंतर्गत \"संपादकीय संक्षेप\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/uttar-pradesh.svg',
  'उत्तर प्रदेश डेमो समाचार 5',
  'डेमो कैप्शन: यूपी संपादकीय संक्षेप प्लेसहोल्डर।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  '["उत्तर प्रदेश","DEMO"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'up'
ON CONFLICT (slug) DO NOTHING;

-- [14/43] politics-feature-demo (politics)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'pol-feature',
  'politics-feature-demo',
  'डेमो राजनीतिक फ़ीचर: प्रमुख समाचार विश्लेषण के लिए विस्तृत कार्ड प्रारूप',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'राजनीति',
  'यह तटस्थ प्लेसहोल्डर कार्ड है। किसी भी वास्तविक व्यक्ति, दल या चुनाव से संबंधित कोई काल्पनिक दावा इसमें शामिल नहीं है।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","राजनीति श्रेणी के अंतर्गत \"प्रमुख राजनीतिक विश्लेषण\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  '“यह राजनीतिक अनुभाग पूर्णतः तटस्थ SAMPLE टेम्पलेट है — किसी वास्तविक दल या व्यक्ति का कोई उल्लेख नहीं।”',
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/politics.svg',
  'राजनीति मुख्य डेमो समाचार चित्र',
  'डेमो कैप्शन: राजनीतिक फ़ीचर लेख का तटस्थ प्लेसहोल्डर चित्र।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  TRUE,
  FALSE,
  TRUE,
  TRUE,
  FALSE,
  FALSE,
  TRUE,
  '["राजनीति","DEMO FEATURE"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'politics'
ON CONFLICT (slug) DO NOTHING;

-- [15/43] politics-related-demo-1 (politics)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'pol-1',
  'politics-related-demo-1',
  'संबंधित डेमो खबर 1: विधानसभा सत्र कवरेज स्थान',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'राजनीति',
  'राजनीति श्रेणी पृष्ठ एवं संबंधित समाचार सूची के लिए SAMPLE लेख।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","राजनीति श्रेणी के अंतर्गत \"विधानसभा सत्र कवरेज\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/politics.svg',
  'राजनीति डेमो समाचार 1',
  'डेमो कैप्शन: राजनीति श्रेणी प्लेसहोल्डर 1।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  '["राजनीति","DEMO"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'politics'
ON CONFLICT (slug) DO NOTHING;

-- [16/43] politics-related-demo-2 (politics)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'pol-2',
  'politics-related-demo-2',
  'संबंधित डेमो खबर 2: नीतिगत चर्चा एवं विश्लेषण प्लेसहोल्डर',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'राजनीति',
  'नीतिगत विश्लेषण लेखों हेतु एकसमान हिंदी लेआउट उदाहरण।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","राजनीति श्रेणी के अंतर्गत \"नीतिगत चर्चा व विश्लेषण\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/politics.svg',
  'राजनीति डेमो समाचार 2',
  'डेमो कैप्शन: राजनीति श्रेणी प्लेसहोल्डर 2।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  '["राजनीति","SAMPLE"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'politics'
ON CONFLICT (slug) DO NOTHING;

-- [17/43] politics-related-demo-3 (politics)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'pol-3',
  'politics-related-demo-3',
  'संबंधित डेमो खबर 3: राष्ट्रीय राजनीतिक डेस्क नमूना शीर्षक',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'राजनीति',
  'राष्ट्रीय राजनीति डेस्क के लिए तैयार किया गया पुन: प्रयोज्य लेख प्रारूप।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","राजनीति श्रेणी के अंतर्गत \"राष्ट्रीय राजनीतिक डेस्क\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/politics.svg',
  'राजनीति डेमो समाचार 3',
  'डेमो कैप्शन: राजनीति श्रेणी प्लेसहोल्डर 3।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  '["राजनीति","DEMO"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'politics'
ON CONFLICT (slug) DO NOTHING;

-- [18/43] politics-related-demo-4 (politics)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'pol-4',
  'politics-related-demo-4',
  'संबंधित डेमो खबर 4: संवैधानिक एवं संसदीय अपडेट प्लेसहोल्डर',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'राजनीति',
  '''और खबरें देखें'' लोड-मोर नियंत्रण के लिए अतिरिक्त DEMO राजनीतिक लेख।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","राजनीति श्रेणी के अंतर्गत \"संसदीय अपडेट\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/politics.svg',
  'राजनीति डेमो समाचार 4',
  'डेमो कैप्शन: राजनीति श्रेणी प्लेसहोल्डर 4।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  '["राजनीति","SAMPLE"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'politics'
ON CONFLICT (slug) DO NOTHING;

-- [19/43] india-news-demo-1 (india)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'ind-1',
  'india-news-demo-1',
  'डेमो देश खबर 1: राष्ट्रीय समाचार शीर्षक प्लेसहोल्डर',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'देश',
  'राष्ट्रीय समाचार श्रेणी के लिए स्पष्ट और तटस्थ SAMPLE सारांश।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","देश श्रेणी के अंतर्गत \"राष्ट्रीय समाचार\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/category-thumb.svg',
  'देश श्रेणी डेमो चित्र',
  'डेमो कैप्शन: देश श्रेणी का तटस्थ 16:9 प्लेसहोल्डर।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  TRUE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  '["देश","DEMO"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'india'
ON CONFLICT (slug) DO NOTHING;

-- [20/43] india-news-demo-2 (india)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'ind-2',
  'india-news-demo-2',
  'डेमो देश खबर 2: संक्षिप्त नमूना पंक्ति',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'देश',
  'कॉम्पैक्ट कार्ड और पूर्ण लेख पृष्ठ के बीच एकीकृत SAMPLE प्रविष्टि।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","देश श्रेणी के अंतर्गत \"संक्षिप्त राष्ट्रीय अपडेट\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/latest-news.svg',
  'देश डेमो चित्र 2',
  'डेमो कैप्शन: राष्ट्रीय संक्षिप्त खबर प्लेसहोल्डर।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  '["देश","SAMPLE"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'india'
ON CONFLICT (slug) DO NOTHING;

-- [21/43] india-news-demo-3 (india)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'ind-3',
  'india-news-demo-3',
  'डेमो देश खबर 3: जनहित व सामाजिक विषय प्लेसहोल्डर',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'देश',
  '''और खबरें देखें'' नियंत्रण के लिए अतिरिक्त राष्ट्रीय डेमो लेख।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","देश श्रेणी के अंतर्गत \"जनहित एवं सामाजिक विषय\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/category-thumb.svg',
  'देश डेमो चित्र 3',
  'डेमो कैप्शन: जनहित विषय प्लेसहोल्डर।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  '["देश","DEMO"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'india'
ON CONFLICT (slug) DO NOTHING;

-- [22/43] india-news-demo-4 (india)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'ind-4',
  'india-news-demo-4',
  'डेमो देश खबर 4: प्रमुख विशेष रिपोर्ट प्रारूप (SAMPLE)',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'देश',
  'देश अनुभाग में अतिरिक्त पंक्ति परीक्षण हेतु नमूना लेख।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","देश श्रेणी के अंतर्गत \"प्रमुख विशेष रिपोर्ट\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/latest-news.svg',
  'देश डेमो चित्र 4',
  'डेमो कैप्शन: विशेष रिपोर्ट प्लेसहोल्डर।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  '["देश","SAMPLE"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'india'
ON CONFLICT (slug) DO NOTHING;

-- [23/43] world-news-demo-1 (world)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'wld-1',
  'world-news-demo-1',
  'डेमो दुनिया खबर 1: अंतरराष्ट्रीय समाचार शीर्षक प्लेसहोल्डर',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'दुनिया',
  'अंतरराष्ट्रीय श्रेणी के लिए तटस्थ SAMPLE लेख एवं 16:9 कार्ड।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","दुनिया श्रेणी के अंतर्गत \"अंतरराष्ट्रीय समाचार\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/category-thumb.svg',
  'दुनिया श्रेणी डेमो चित्र',
  'डेमो कैप्शन: अंतरराष्ट्रीय समाचार प्लेसहोल्डर।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  TRUE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  '["दुनिया","DEMO"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'world'
ON CONFLICT (slug) DO NOTHING;

-- [24/43] world-news-demo-2 (world)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'wld-2',
  'world-news-demo-2',
  'डेमो दुनिया खबर 2: संक्षिप्त नमूना पंक्ति',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'दुनिया',
  'वैश्विक खबरों के लिए पुन: प्रयोज्य लेख प्रारूप।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","दुनिया श्रेणी के अंतर्गत \"वैश्विक अपडेट\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/category-thumb.svg',
  'दुनिया डेमो चित्र 2',
  'डेमो कैप्शन: वैश्विक संक्षिप्त खबर।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  '["दुनिया","SAMPLE"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'world'
ON CONFLICT (slug) DO NOTHING;

-- [25/43] world-news-demo-3 (world)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'wld-3',
  'world-news-demo-3',
  'डेमो दुनिया खबर 3: वैश्विक कूटनीति एवं अर्थव्यवस्था प्लेसहोल्डर',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'दुनिया',
  'श्रेणी सूची और लोड-मोर नियंत्रण के लिए अतिरिक्त नमूना लेख।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","दुनिया श्रेणी के अंतर्गत \"वैश्विक कूटनीति\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/category-thumb.svg',
  'दुनिया डेमो चित्र 3',
  'डेमो कैप्शन: वैश्विक कूटनीति प्लेसहोल्डर।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  '["दुनिया","DEMO"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'world'
ON CONFLICT (slug) DO NOTHING;

-- [26/43] world-news-demo-4 (world)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'wld-4',
  'world-news-demo-4',
  'डेमो दुनिया खबर 4: विज्ञान एवं अंतरराष्ट्रीय विशेष रिपोर्ट',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'दुनिया',
  'तटस्थ अंतरराष्ट्रीय लेआउट उदाहरण (SAMPLE)।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","दुनिया श्रेणी के अंतर्गत \"विज्ञान व अंतरराष्ट्रीय रिपोर्ट\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/category-thumb.svg',
  'दुनिया डेमो चित्र 4',
  'डेमो कैप्शन: अंतरराष्ट्रीय विशेष रिपोर्ट।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  '["दुनिया","SAMPLE"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'world'
ON CONFLICT (slug) DO NOTHING;

-- [27/43] sports-news-demo-1 (sports)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'spt-1',
  'sports-news-demo-1',
  'डेमो खेल खबर 1: खेल समाचार शीर्षक प्लेसहोल्डर',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'खेल',
  'खेल अनुभाग के प्रमुख कार्ड व विवरण पृष्ठ के लिए SAMPLE लेख।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","खेल श्रेणी के अंतर्गत \"प्रमुख खेल समाचार\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/category-thumb.svg',
  'खेल श्रेणी डेमो चित्र',
  'डेमो कैप्शन: खेल समाचार प्लेसहोल्डर।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  TRUE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  '["खेल","DEMO"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'sports'
ON CONFLICT (slug) DO NOTHING;

-- [28/43] sports-news-demo-2 (sports)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'spt-2',
  'sports-news-demo-2',
  'डेमो खेल खबर 2: संक्षिप्त नमूना पंक्ति',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'खेल',
  'मैच और टूर्नामेंट अपडेट के लिए नमूना कार्ड प्रारूप।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","खेल श्रेणी के अंतर्गत \"टूर्नामेंट अपडेट\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/category-thumb.svg',
  'खेल डेमो चित्र 2',
  'डेमो कैप्शन: खेल अपडेट प्लेसहोल्डर।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  '["खेल","SAMPLE"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'sports'
ON CONFLICT (slug) DO NOTHING;

-- [29/43] sports-news-demo-3 (sports)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'spt-3',
  'sports-news-demo-3',
  'डेमो खेल खबर 3: क्षेत्रीय खेल प्रतियोगिता प्लेसहोल्डर',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'खेल',
  '''और खबरें देखें'' लोड-मोर नियंत्रण के लिए अतिरिक्त खेल डेमो प्रविष्टि।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","खेल श्रेणी के अंतर्गत \"क्षेत्रीय खेल प्रतियोगिता\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/category-thumb.svg',
  'खेल डेमो चित्र 3',
  'डेमो कैप्शन: क्षेत्रीय खेल प्लेसहोल्डर।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  '["खेल","DEMO"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'sports'
ON CONFLICT (slug) DO NOTHING;

-- [30/43] sports-news-demo-4 (sports)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'spt-4',
  'sports-news-demo-4',
  'डेमो खेल खबर 4: खेल विश्लेषण व आगामी कार्यक्रम (SAMPLE)',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'खेल',
  'अतिरिक्त खेल श्रेणी नमूना लेख।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","खेल श्रेणी के अंतर्गत \"खेल विश्लेषण\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/category-thumb.svg',
  'खेल डेमो चित्र 4',
  'डेमो कैप्शन: खेल विश्लेषण प्लेसहोल्डर।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  '["खेल","SAMPLE"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'sports'
ON CONFLICT (slug) DO NOTHING;

-- [31/43] entertainment-news-demo-1 (entertainment)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'ent-1',
  'entertainment-news-demo-1',
  'डेमो मनोरंजन खबर 1: सिनेमा व संस्कृति प्लेसहोल्डर',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'मनोरंजन',
  'मनोरंजन श्रेणी के प्रमुख कार्ड व लेख पृष्ठ के लिए SAMPLE लेख।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","मनोरंजन श्रेणी के अंतर्गत \"सिनेमा व संस्कृति\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/category-thumb.svg',
  'मनोरंजन श्रेणी डेमो चित्र',
  'डेमो कैप्शन: सिनेमा व संस्कृति प्लेसहोल्डर।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  TRUE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  '["मनोरंजन","DEMO"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'entertainment'
ON CONFLICT (slug) DO NOTHING;

-- [32/43] entertainment-news-demo-2 (entertainment)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'ent-2',
  'entertainment-news-demo-2',
  'डेमो मनोरंजन खबर 2: संक्षिप्त नमूना पंक्ति',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'मनोरंजन',
  'कला और मीडिया समाचारों हेतु मानक कार्ड प्रारूप।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","मनोरंजन श्रेणी के अंतर्गत \"कला व मीडिया\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/category-thumb.svg',
  'मनोरंजन डेमो चित्र 2',
  'डेमो कैप्शन: मनोरंजन संक्षिप्त प्लेसहोल्डर।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  '["मनोरंजन","SAMPLE"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'entertainment'
ON CONFLICT (slug) DO NOTHING;

-- [33/43] entertainment-news-demo-3 (entertainment)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'ent-3',
  'entertainment-news-demo-3',
  'डेमो मनोरंजन खबर 3: डिजिटल शो एवं समीक्षा स्थान',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'मनोरंजन',
  'लोड-मोर कार्यक्षमता परीक्षण हेतु अतिरिक्त मनोरंजन SAMPLE लेख।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","मनोरंजन श्रेणी के अंतर्गत \"डिजिटल शो व समीक्षा\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/category-thumb.svg',
  'मनोरंजन डेमो चित्र 3',
  'डेमो कैप्शन: डिजिटल शो प्लेसहोल्डर।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  '["मनोरंजन","DEMO"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'entertainment'
ON CONFLICT (slug) DO NOTHING;

-- [34/43] entertainment-news-demo-4 (entertainment)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'ent-4',
  'entertainment-news-demo-4',
  'डेमो मनोरंजन खबर 4: साहित्य व सांस्कृतिक कार्यक्रम प्लेसहोल्डर',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'मनोरंजन',
  'तटस्थ सांस्कृतिक समाचार उदाहरण (SAMPLE)।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","मनोरंजन श्रेणी के अंतर्गत \"सांस्कृतिक कार्यक्रम\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/category-thumb.svg',
  'मनोरंजन डेमो चित्र 4',
  'डेमो कैप्शन: सांस्कृतिक कार्यक्रम प्लेसहोल्डर।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  '["मनोरंजन","SAMPLE"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'entertainment'
ON CONFLICT (slug) DO NOTHING;

-- [35/43] business-news-demo-1 (business)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'biz-1',
  'business-news-demo-1',
  'डेमो बिजनेस खबर 1: व्यापार व अर्थव्यवस्था प्लेसहोल्डर',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'बिजनेस',
  'बिजनेस श्रेणी के प्रमुख कार्ड और विवरण पृष्ठ के लिए SAMPLE लेख।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","बिजनेस श्रेणी के अंतर्गत \"व्यापार व अर्थव्यवस्था\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/category-thumb.svg',
  'बिजनेस श्रेणी डेमो चित्र',
  'डेमो कैप्शन: व्यापार व अर्थव्यवस्था प्लेसहोल्डर।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  TRUE,
  FALSE,
  TRUE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  '["बिजनेस","DEMO"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'business'
ON CONFLICT (slug) DO NOTHING;

-- [36/43] business-news-demo-2 (business)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'biz-2',
  'business-news-demo-2',
  'डेमो बिजनेस खबर 2: संक्षिप्त नमूना पंक्ति',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'बिजनेस',
  'बाज़ार व वित्त समाचारों के लिए पुन: प्रयोज्य लेख प्रारूप।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","बिजनेस श्रेणी के अंतर्गत \"बाज़ार व वित्त\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/category-thumb.svg',
  'बिजनेस डेमो चित्र 2',
  'डेमो कैप्शन: बिजनेस संक्षिप्त प्लेसहोल्डर।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  '["बिजनेस","SAMPLE"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'business'
ON CONFLICT (slug) DO NOTHING;

-- [37/43] business-news-demo-3 (business)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'biz-3',
  'business-news-demo-3',
  'डेमो बिजनेस खबर 3: उद्योग, स्टार्टअप व नीति स्थान',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'बिजनेस',
  'लोड-मोर कार्यक्षमता परीक्षण हेतु अतिरिक्त बिजनेस SAMPLE लेख।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","बिजनेस श्रेणी के अंतर्गत \"उद्योग व स्टार्टअप\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/category-thumb.svg',
  'बिजनेस डेमो चित्र 3',
  'डेमो कैप्शन: उद्योग व स्टार्टअप प्लेसहोल्डर।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  '["बिजनेस","DEMO"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'business'
ON CONFLICT (slug) DO NOTHING;

-- [38/43] business-news-demo-4 (business)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'biz-4',
  'business-news-demo-4',
  'डेमो बिजनेस खबर 4: क्षेत्रीय व्यापार व रोज़गार रिपोर्ट (SAMPLE)',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'बिजनेस',
  'बिजनेस श्रेणी पृष्ठ पर अतिरिक्त पंक्ति का नमूना।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","बिजनेस श्रेणी के अंतर्गत \"क्षेत्रीय व्यापार व रोज़गार\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/category-thumb.svg',
  'बिजनेस डेमो चित्र 4',
  'डेमो कैप्शन: क्षेत्रीय व्यापार प्लेसहोल्डर।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  NULL,
  'published'::public.article_status,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  '["बिजनेस","SAMPLE"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'business'
ON CONFLICT (slug) DO NOTHING;

-- [39/43] video-bulletin-demo-1 (video)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'vid-1',
  'video-bulletin-demo-1',
  'डेमो वीडियो 1: प्रमुख बुलेटिन थंबनेल कार्ड प्रारूप',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'वीडियो',
  'यह केवल वीडियो लेख विवरण प्लेसहोल्डर है। वास्तविक वीडियो प्लेयर अगले चरण में जोड़ा जाएगा।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","वीडियो न्यूज़ श्रेणी के अंतर्गत \"प्रमुख बुलेटिन\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","वास्तविक YouTube या स्ट्रीमिंग URL जुड़ने पर इस पृष्ठ पर वीडियो प्लेयर मुख्य फ़ीचर चित्र के स्थान पर प्रदर्शित होगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/video-thumb.svg',
  'डेमो वीडियो थंबनेल 1',
  'डेमो वीडियो स्लॉट: कोई वास्तविक वीडियो या बाहरी एम्बेड जुड़ा नहीं है।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  '00:00',
  'published'::public.article_status,
  TRUE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  TRUE,
  '["वीडियो","DEMO VIDEO"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'video'
ON CONFLICT (slug) DO NOTHING;

-- [40/43] video-gorakhpur-demo-2 (video)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'vid-2',
  'video-gorakhpur-demo-2',
  'डेमो वीडियो 2: गोरखपुर ग्राउंड रिपोर्ट स्लॉट',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'वीडियो',
  'क्षेत्रीय वीडियो रिपोर्ट हेतु मानक 16:9 कार्ड और विवरण पृष्ठ।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","वीडियो न्यूज़ श्रेणी के अंतर्गत \"गोरखपुर ग्राउंड रिपोर्ट\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/video-thumb.svg',
  'डेमो वीडियो थंबनेल 2',
  'डेमो वीडियो स्लॉट: गोरखपुर ग्राउंड रिपोर्ट प्लेसहोल्डर।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  '00:00',
  'published'::public.article_status,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  TRUE,
  '["वीडियो","गोरखपुर","SAMPLE"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'video'
ON CONFLICT (slug) DO NOTHING;

-- [41/43] video-analysis-demo-3 (video)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'vid-3',
  'video-analysis-demo-3',
  'डेमो वीडियो 3: विशेष चर्चा एवं विश्लेषण कार्ड',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'वीडियो',
  'चर्चा एवं विश्लेषण वीडियो बुलेटिन के लिए तटस्थ SAMPLE विवरण पृष्ठ।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","वीडियो न्यूज़ श्रेणी के अंतर्गत \"विशेष चर्चा व विश्लेषण\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/video-thumb.svg',
  'डेमो वीडियो थंबनेल 3',
  'डेमो वीडियो स्लॉट: विशेष चर्चा प्लेसहोल्डर।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  '00:00',
  'published'::public.article_status,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  TRUE,
  '["वीडियो","DEMO"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'video'
ON CONFLICT (slug) DO NOTHING;

-- [42/43] video-sports-ent-demo-4 (video)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'vid-4',
  'video-sports-ent-demo-4',
  'डेमो वीडियो 4: खेल व मनोरंजन वीडियो प्लेसहोल्डर',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'वीडियो',
  'खेल और मनोरंजन वीडियो क्लिप्स के लिए एकसमान कार्ड और विवरण पृष्ठ।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","वीडियो न्यूज़ श्रेणी के अंतर्गत \"खेल व मनोरंजन वीडियो\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/video-thumb.svg',
  'डेमो वीडियो थंबनेल 4',
  'डेमो वीडियो स्लॉट: खेल व मनोरंजन प्लेसहोल्डर।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  '00:00',
  'published'::public.article_status,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  TRUE,
  '["वीडियो","SAMPLE"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'video'
ON CONFLICT (slug) DO NOTHING;

-- [43/43] video-up-demo-5 (video)
INSERT INTO public.articles (
  legacy_id, slug, title, category_id, author_id, author_name,
  kicker, summary, content, quote, date_label,
  image_src, image_alt, image_caption, image_credit,
  video_url, video_duration,
  status, is_featured, is_lead, is_latest, is_trending, is_breaking, is_video, is_sample,
  tags, published_at
)
SELECT
  'vid-5',
  'video-up-demo-5',
  'डेमो वीडियो 5: उत्तर प्रदेश विशेष बुलेटिन स्लॉट',
  c.id,
  NULL,
  'NEWS9 डेमो डेस्क (DEMO)',
  'वीडियो',
  'वीडियो श्रेणी में ''और खबरें देखें'' लोड-मोर नियंत्रण के लिए अतिरिक्त DEMO वीडियो प्रविष्टि।',
  '["यह एक स्पष्ट रूप से चिह्नित SAMPLE / DEMO लेख है जो केवल NEWS9 – THE VOICE OF TRUTH के लेख विवरण पृष्ठ के लेआउट, हिंदी टाइपोग्राफी और पठनीयता का परीक्षण करने के लिए तैयार किया गया है। इसमें कोई वास्तविक समाचार, दावा या घटना वर्णित नहीं है।","वीडियो न्यूज़ श्रेणी के अंतर्गत \"उत्तर प्रदेश विशेष बुलेटिन\" जैसे अनुभागों में भविष्य में संपादकीय टीम द्वारा सत्यापित समाचार प्रकाशित होंगे। तब तक यह पाठ पठन अनुभव (लाइन ऊँचाई, पैराग्राफ दूरी, उद्धरण बॉक्स और मोबाइल स्क्रीन संतुलन) को जांचने के लिए रखा गया है।","जब इस पोर्टल को वास्तविक एडमिन पैनल और डेटाबेस से जोड़ा जाएगा, तो यही टेम्पलेट स्वचालित रूप से शीर्षक, मुख्य चित्र, कैप्शन, लेखक विवरण, प्रकाशन समय और संबंधित समाचारों को लोड करेगा।","महत्वपूर्ण सूचना: कृपया इस डेमो सामग्री को किसी वास्तविक रिपोर्टिंग या लाइव अपडेट के रूप में साझा न करें। सभी शेयर बटन तकनीकी परीक्षण के लिए वर्तमान पृष्ठ के URL के साथ काम करते हैं।"]'::jsonb,
  NULL,
  'प्रकाशन तिथि व समय: SAMPLE',
  'placeholders/video-thumb.svg',
  'डेमो वीडियो थंबनेल 5',
  'डेमो वीडियो स्लॉट: यूपी विशेष बुलेटिन प्लेसहोल्डर।',
  'NEWS9 डेमो प्लेसहोल्डर',
  NULL,
  '00:00',
  'published'::public.article_status,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  FALSE,
  TRUE,
  TRUE,
  '["वीडियो","उत्तर प्रदेश","DEMO"]'::jsonb,
  NULL
FROM public.categories c
WHERE c.slug = 'video'
ON CONFLICT (slug) DO NOTHING;

