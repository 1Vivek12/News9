-- ============================================================================
-- NEWS9 – THE VOICE OF TRUTH
-- Supabase PostgreSQL Seed: 9 Official Hindi Categories (Idempotent)
-- Generated verbatim from preview/data/news9-data.js
-- Safe to run multiple times (ON CONFLICT (slug) DO NOTHING).
-- ============================================================================

INSERT INTO public.categories
  (slug, label, nav_key, title, intro, image_path, regions, display_order, is_video_category, is_active)
VALUES
  ('gorakhpur', 'गोरखपुर', 'gorakhpur', 'गोरखपुर समाचार', 'गोरखपुर शहर और आसपास के पूर्वांचल क्षेत्रों के स्थानीय समाचारों के लिए समर्पित श्रेणी पृष्ठ (DEMO प्लेसहोल्डर)।', 'placeholders/gorakhpur.svg', '["गोरखपुर शहर","सहजनवां","चौरी-चौरा","कुशीनगर क्षेत्र","देवरिया क्षेत्र"]'::jsonb, 1, FALSE, TRUE),
  ('up', 'उत्तर प्रदेश', 'up', 'उत्तर प्रदेश समाचार', 'राज्य स्तरीय प्रमुख अपडेट, प्रशासन, शिक्षा और विकास समाचारों का केंद्रीकृत श्रेणी पृष्ठ (SAMPLE सामग्री)।', 'placeholders/uttar-pradesh.svg', '[]'::jsonb, 2, FALSE, TRUE),
  ('politics', 'राजनीति', 'politics', 'राजनीति', 'नीतिगत चर्चा, विधानसभा सत्र और राजनीतिक विश्लेषण के लिए समर्पित डेमो अनुभाग। किसी वास्तविक व्यक्ति या दल का उल्लेख नहीं।', 'placeholders/politics.svg', '[]'::jsonb, 3, FALSE, TRUE),
  ('india', 'देश', 'india', 'देश', 'राष्ट्रीय स्तर के प्रमुख समाचारों और जनहित विषयों को प्रदर्शित करने वाला पुन: प्रयोज्य श्रेणी पृष्ठ (DEMO)।', 'placeholders/category-thumb.svg', '[]'::jsonb, 4, FALSE, TRUE),
  ('world', 'दुनिया', 'world', 'दुनिया', 'अंतरराष्ट्रीय घटनाक्रम और वैश्विक विश्लेषण हेतु तैयार किया गया नमूना श्रेणी पृष्ठ (SAMPLE)।', 'placeholders/category-thumb.svg', '[]'::jsonb, 5, FALSE, TRUE),
  ('sports', 'खेल', 'sports', 'खेल', 'क्रिकेट, फुटबॉल और अन्य प्रमुख खेल प्रतियोगिताओं के समाचारों के लिए डेमो लेआउट पृष्ठ।', 'placeholders/category-thumb.svg', '[]'::jsonb, 6, FALSE, TRUE),
  ('entertainment', 'मनोरंजन', 'entertainment', 'मनोरंजन', 'सिनेमा, संस्कृति और कला से जुड़ी खबरों के लिए स्वच्छ संपादकीय श्रेणी टेम्पलेट (DEMO)।', 'placeholders/category-thumb.svg', '[]'::jsonb, 7, FALSE, TRUE),
  ('business', 'बिजनेस', 'business', 'बिजनेस', 'अर्थव्यवस्था, उद्योग और बाज़ार समाचारों के लिए तैयार किया गया मानक श्रेणी पृष्ठ (SAMPLE)।', 'placeholders/category-thumb.svg', '[]'::jsonb, 8, FALSE, TRUE),
  ('video', 'वीडियो', 'video', 'वीडियो न्यूज़', 'वीडियो बुलेटिन और ग्राउंड रिपोर्ट थंबनेल कार्ड के लिए डेमो अनुभाग। कोई बाहरी या अनसंबंधित वीडियो एम्बेड नहीं।', 'placeholders/video-thumb.svg', '[]'::jsonb, 9, TRUE, TRUE)
ON CONFLICT (slug) DO NOTHING;
