-- =============================================================
-- TCM Flashcards: Fu (Yang) Organs
-- Supabase / PostgreSQL compatible
-- =============================================================
-- The six Fu organs are hollow, yang organs responsible for
-- receiving, transforming, and transmitting food and waste.
-- Each Fu organ is paired with a Zang (Yin) organ.
-- =============================================================
-- HOW TO USE:
--   1. Open your Supabase project → SQL Editor
--   2. Paste this entire file and click Run
-- =============================================================

CREATE TABLE IF NOT EXISTS flashcards_fu_organs (
    id          BIGINT      GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    organ       TEXT        NOT NULL,   -- Name of the Fu organ
    category    TEXT        NOT NULL,   -- Topic category (e.g., Functions, Paired Organ)
    question    TEXT        NOT NULL,
    answer      TEXT        NOT NULL,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security (Supabase best practice)
ALTER TABLE flashcards_fu_organs ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read flashcards (public read policy)
CREATE POLICY "Allow public read access"
    ON flashcards_fu_organs
    FOR SELECT
    USING (true);

-- =============================================================
-- GALLBLADDER (Dǎn / 胆)
-- =============================================================
INSERT INTO flashcards_fu_organs (organ, category, question, answer) VALUES
('Gallbladder', 'Overview',         'What type of organ is the Gallbladder in TCM?',                         'The Gallbladder is a Fu (Yang) organ. It is unique because it also stores a pure substance (bile), giving it an aspect of a Extraordinary organ.'),
('Gallbladder', 'Paired Organ',     'Which Zang organ is the Gallbladder paired with?',                      'The Liver (Gān / 肝). They form the Wood element pair.'),
('Gallbladder', 'Element & Season', 'What Five-Element and season are associated with the Gallbladder?',     'Wood element; Spring season.'),
('Gallbladder', 'Meridian',         'What is the Gallbladder meridian abbreviation and pathway direction?',  'GB (Foot Shao Yang). It runs from the outer canthus of the eye down the side of the head, trunk, and lateral leg, ending at the 4th toe (GB-44).'),
('Gallbladder', 'Peak Hours',       'What are the peak activity hours of the Gallbladder?',                  '11 PM – 1 AM.'),
('Gallbladder', 'Main Function 1',  'What is the primary physiological function of the Gallbladder in TCM?','Stores and excretes bile to aid digestion, particularly the breakdown of fats.'),
('Gallbladder', 'Main Function 2',  'How does the Gallbladder relate to decision-making in TCM?',            'The Gallbladder governs decision-making and judgment. It provides the courage and resolve to act on the Liver''s plans.'),
('Gallbladder', 'Emotion',          'What emotion is associated with Gallbladder imbalance?',                'Timidity, indecisiveness, or excessive fear when deficient; irritability and rash decisions when excess.'),
('Gallbladder', 'Common Pattern 1', 'What are signs of Gallbladder Qi Deficiency?',                         'Timidity, indecisiveness, difficulty making decisions, palpitations, disturbed sleep, sighing.'),
('Gallbladder', 'Common Pattern 2', 'What are signs of Damp-Heat in the Gallbladder?',                      'Hypochondriac pain, bitter taste in mouth, nausea, jaundice, yellow urine, fever, and dark greasy tongue coating.'),
('Gallbladder', 'Sense Organ',      'Which sense organ is the Gallbladder associated with?',                 'The eyes (shared with the Liver).'),
('Gallbladder', 'Key Point',        'What is the Front-Mu (Alarm) point of the Gallbladder?',               'GB-24 (Riyue).'),
('Gallbladder', 'Key Point',        'What is the Back-Shu (Associated) point of the Gallbladder?',          'BL-19 (Danshu).'),

-- =============================================================
-- SMALL INTESTINE (Xiǎo Cháng / 小肠)
-- =============================================================
('Small Intestine', 'Overview',         'What is the role of the Small Intestine in TCM?',                       'The Small Intestine receives transformed food from the Stomach and further separates the pure from the impure: sending clear nutrients to the Spleen and turbid waste downward to the Large Intestine.'),
('Small Intestine', 'Paired Organ',     'Which Zang organ is the Small Intestine paired with?',                  'The Heart (Xīn / 心). They form the Fire element pair.'),
('Small Intestine', 'Element & Season', 'What Five-Element and season are associated with the Small Intestine?',  'Fire element; Summer season.'),
('Small Intestine', 'Meridian',         'What is the Small Intestine meridian abbreviation and direction?',       'SI (Hand Tai Yang). It runs from the little finger up the posterior arm, shoulder, neck, and face, ending in front of the ear (SI-19).'),
('Small Intestine', 'Peak Hours',       'What are the peak activity hours of the Small Intestine?',               '1 PM – 3 PM.'),
('Small Intestine', 'Main Function 1',  'What does "separating the pure from the impure" mean for the Small Intestine?', 'The Small Intestine absorbs clear (nutrient-rich) fluids sent to the Spleen, and sends turbid waste to the Large Intestine (solid) and Urinary Bladder (fluid) for excretion.'),
('Small Intestine', 'Main Function 2',  'How does the Small Intestine relate to the Heart on a mental level?',   'As the Heart governs consciousness and spirit (Shen), the Small Intestine is said to assist in sorting and discerning thoughts and emotions—separating clear insight from confused thinking.'),
('Small Intestine', 'Common Pattern',   'What are signs of Small Intestine excess heat?',                         'Burning or painful urination, dark or scanty urine, mouth ulcers, thirst, and restlessness (heat often transferred from the Heart via the interior-exterior relationship).'),
('Small Intestine', 'Key Point',        'What is the Front-Mu point of the Small Intestine?',                    'CV-4 (Guanyuan).'),
('Small Intestine', 'Key Point',        'What is the Back-Shu point of the Small Intestine?',                    'BL-27 (Xiaochangshu).'),

-- =============================================================
-- STOMACH (Wèi / 胃)
-- =============================================================
('Stomach', 'Overview',         'What is the Stomach''s fundamental role in TCM digestion?',               'The Stomach receives food and drink, "rots and ripens" them (initial digestion), then sends the transformed essence upward to the Spleen and the turbid downward.'),
('Stomach', 'Paired Organ',     'Which Zang organ is the Stomach paired with?',                            'The Spleen (Pí / 脾). They form the Earth element pair and together govern digestion and the production of Qi and Blood.'),
('Stomach', 'Element & Season', 'What Five-Element and season are associated with the Stomach?',            'Earth element; Late Summer (or the transition between seasons).'),
('Stomach', 'Meridian',         'What is the Stomach meridian abbreviation and pathway direction?',         'ST (Foot Yang Ming). It runs from below the eye, down the face, chest, abdomen, and leg, ending at the 2nd toe (ST-45).'),
('Stomach', 'Peak Hours',       'What are the peak activity hours of the Stomach?',                         '7 AM – 9 AM. This is considered the best time to eat a substantial meal.'),
('Stomach', 'Main Function 1',  'What does it mean that the Stomach Qi must descend?',                     'Healthy Stomach Qi flows downward, moving food through the digestive tract. Rebellious Stomach Qi rises upward, causing nausea, vomiting, hiccups, or belching.'),
('Stomach', 'Main Function 2',  'Why is the Stomach called the "Sea of Food and Fluids"?',                  'The Stomach is the primary organ for receiving and initially processing all food and drink, making it the origin of nourishment for the entire body.'),
('Stomach', 'Common Pattern 1', 'What are signs of Stomach Yin Deficiency?',                               'Dry mouth and throat (especially in the afternoon), dull epigastric pain, slight hunger but no desire to eat, dry stools, red tongue with no coating (or peeled coating).'),
('Stomach', 'Common Pattern 2', 'What are signs of Stomach Fire (Excess Heat)?',                           'Intense burning epigastric pain, insatiable hunger, bad breath, bleeding or painful gums, constipation, red tongue with thick yellow coating.'),
('Stomach', 'Common Pattern 3', 'What are signs of Cold Invading the Stomach?',                            'Sudden sharp epigastric pain relieved by warmth, nausea, vomiting of clear fluid, no thirst, white tongue coating.'),
('Stomach', 'Key Point',        'What is the Front-Mu point of the Stomach?',                              'CV-12 (Zhongwan).'),
('Stomach', 'Key Point',        'What is the Back-Shu point of the Stomach?',                              'BL-21 (Weishu).'),
('Stomach', 'Key Point',        'What is the He-Sea point of the Stomach meridian, important for digestive disorders?', 'ST-36 (Zusanli) — one of the most commonly used points in all of acupuncture.'),

-- =============================================================
-- LARGE INTESTINE (Dà Cháng / 大肠)
-- =============================================================
('Large Intestine', 'Overview',         'What is the primary function of the Large Intestine in TCM?',              'The Large Intestine receives waste material from the Small Intestine, absorbs remaining fluids, and excretes the solid waste as feces.'),
('Large Intestine', 'Paired Organ',     'Which Zang organ is the Large Intestine paired with?',                     'The Lung (Fèi / 肺). They form the Metal element pair.'),
('Large Intestine', 'Element & Season', 'What Five-Element and season are associated with the Large Intestine?',    'Metal element; Autumn season.'),
('Large Intestine', 'Meridian',         'What is the Large Intestine meridian abbreviation and pathway direction?',  'LI (Hand Yang Ming). It runs from the index finger, up the arm and shoulder, to the face, ending beside the nostril (LI-20).'),
('Large Intestine', 'Peak Hours',       'What are the peak activity hours of the Large Intestine?',                  '5 AM – 7 AM. This is considered the optimal time for bowel movements.'),
('Large Intestine', 'Main Function',    'How does the Large Intestine relate to the Lung functionally?',             'The Lung''s descending action pushes Qi downward to assist Large Intestine in moving waste. Lung Qi Deficiency can cause constipation; Large Intestine dysfunction can impair Lung descending and cause breathlessness.'),
('Large Intestine', 'Common Pattern 1', 'What are signs of Large Intestine Damp-Heat?',                              'Diarrhea or dysentery with foul-smelling stools, blood and mucus in stool, burning sensation in anus, abdominal pain, fever, dark urine, red tongue with yellow greasy coating.'),
('Large Intestine', 'Common Pattern 2', 'What are signs of Large Intestine Dry (Fluid Deficiency)?',                 'Dry, hard stools, constipation, dry mouth and throat, dry tongue with little coating.'),
('Large Intestine', 'Emotion',          'What emotions are associated with the Large Intestine/Lung (Metal) imbalance?', 'Grief, sadness, and the inability to let go (holding on to past emotions, relationships, or experiences).'),
('Large Intestine', 'Key Point',        'What is the Front-Mu point of the Large Intestine?',                        'ST-25 (Tianshu).'),
('Large Intestine', 'Key Point',        'What is the Back-Shu point of the Large Intestine?',                        'BL-25 (Dachangshu).'),
('Large Intestine', 'Key Point',        'What is LI-4 (Hegu) known for?',                                            'LI-4 is the Source (Yuan) point of the Large Intestine meridian. It is a major point for pain relief, immune function, and treating face/head disorders. Contraindicated during pregnancy.'),

-- =============================================================
-- URINARY BLADDER (Páng Guāng / 膀胱)
-- =============================================================
('Urinary Bladder', 'Overview',         'What is the primary function of the Urinary Bladder in TCM?',              'The Urinary Bladder stores and excretes urine. It receives fluid sent downward by the Kidneys and Triple Burner, transforms it into urine with the aid of Kidney Yang Qi, and excretes it.'),
('Urinary Bladder', 'Paired Organ',     'Which Zang organ is the Urinary Bladder paired with?',                     'The Kidney (Shèn / 肾). They form the Water element pair.'),
('Urinary Bladder', 'Element & Season', 'What Five-Element and season are associated with the Urinary Bladder?',    'Water element; Winter season.'),
('Urinary Bladder', 'Meridian',         'What is the Urinary Bladder meridian abbreviation and pathway?',            'BL (Foot Tai Yang). The longest meridian; runs from the inner canthus of the eye, over the head, down two lines along the back, buttocks, posterior leg, ending at the little toe (BL-67).'),
('Urinary Bladder', 'Peak Hours',       'What are the peak activity hours of the Urinary Bladder?',                  '3 PM – 5 PM.'),
('Urinary Bladder', 'Main Function',    'Why is Kidney Yang essential for Urinary Bladder function?',               'Kidney Yang (Fire of the Gate of Vitality) provides the warmth and energy (Qi transformation / Qi Hua) needed for the Bladder to transform and excrete urine. Kidney Yang Deficiency can cause frequent pale urination or incontinence.'),
('Urinary Bladder', 'Common Pattern 1', 'What are signs of Damp-Heat in the Urinary Bladder?',                      'Frequent, urgent, painful urination (burning sensation), dark or turbid urine, possibly blood in urine, lower abdominal pain, fever, yellow tongue coating.'),
('Urinary Bladder', 'Common Pattern 2', 'What are signs of Urinary Bladder Qi Deficiency?',                         'Frequent, pale, copious urination, incontinence, enuresis (bedwetting), feeling of incomplete emptying, weak lower back.'),
('Urinary Bladder', 'Special Feature',  'Why is the Urinary Bladder meridian especially significant for back treatment?', 'The BL meridian runs two parallel lines down the back. The inner line contains the Back-Shu (associated/transporting) points for all Zang-Fu organs, making it central to treating organ imbalances.'),
('Urinary Bladder', 'Key Point',        'What is the Front-Mu point of the Urinary Bladder?',                       'CV-3 (Zhongji).'),
('Urinary Bladder', 'Key Point',        'What is the Back-Shu point of the Urinary Bladder?',                       'BL-28 (Pangguangshu).'),

-- =============================================================
-- TRIPLE BURNER / SAN JIAO (Sān Jiāo / 三焦)
-- =============================================================
('Triple Burner', 'Overview',         'What is unique about the Triple Burner (San Jiao) among the Fu organs?',   'The Triple Burner is considered a Fu organ without a specific physical form. It is a functional concept representing three body cavities (Upper, Middle, Lower Burner) that govern overall Qi transformation and fluid metabolism throughout the body.'),
('Triple Burner', 'Paired Organ',     'Which Zang organ is the Triple Burner paired with?',                       'The Pericardium (Xīn Bāo / 心包). They form the second Fire element pair (Minister Fire).'),
('Triple Burner', 'Element & Season', 'What Five-Element association does the Triple Burner have?',               'Fire element (Minister Fire / Xiang Huo), associated with Summer.'),
('Triple Burner', 'Meridian',         'What is the Triple Burner meridian abbreviation and pathway direction?',    'TB or TH (Hand Shao Yang). It runs from the ring finger, up the posterior arm and shoulder, around the ear, ending at the outer eyebrow (TB-23).'),
('Triple Burner', 'Peak Hours',       'What are the peak activity hours of the Triple Burner?',                   '9 PM – 11 PM.'),
('Triple Burner', 'Upper Burner',     'What does the Upper Burner govern and what is its analogy?',               'The Upper Burner governs the Heart and Lungs (circulation and respiration). It spreads Wei Qi and fluids like a mist. Analogy: "like a mist" (like fog or vapor spreading throughout).'),
('Triple Burner', 'Middle Burner',    'What does the Middle Burner govern and what is its analogy?',              'The Middle Burner governs the Spleen and Stomach (digestion and transformation of food). Analogy: "like a foam or bubbling cauldron" (churning and transforming).'),
('Triple Burner', 'Lower Burner',     'What does the Lower Burner govern and what is its analogy?',              'The Lower Burner governs the Kidneys, Liver, Intestines, and Urinary Bladder (elimination and fluid excretion). Analogy: "like a ditch or drainage channel" (draining and excreting).'),
('Triple Burner', 'Main Function 1',  'What is the Triple Burner''s role in Yuan Qi (Original Qi)?',             'The Triple Burner is the pathway through which Yuan Qi (Original/Source Qi stored in the Kidneys) is distributed to all the organs and the entire body.'),
('Triple Burner', 'Main Function 2',  'How does the Triple Burner regulate water metabolism?',                   'The Triple Burner oversees the transformation, transportation, and excretion of body fluids throughout all three body cavities, coordinating the fluid functions of the Lungs, Spleen, and Kidneys.'),
('Triple Burner', 'Common Pattern 1', 'What are signs of Damp-Heat in the Triple Burner?',                       'Can manifest as a combination of symptoms across all three burners: fever, chest stuffiness (Upper), nausea, abdominal bloating (Middle), and dark scanty urine or diarrhea (Lower).'),
('Triple Burner', 'Common Pattern 2', 'What are signs of Triple Burner water metabolism disorder?',               'Edema, difficulty urinating, abdominal distension, and general fluid retention throughout the body.'),
('Triple Burner', 'Key Point',        'What is the Front-Mu point of the Triple Burner?',                        'CV-5 (Shimen) — note: some sources cite CV-7 (Yinjiao); clinically CV-5 is most commonly referenced.'),
('Triple Burner', 'Key Point',        'What is the Back-Shu point of the Triple Burner?',                        'BL-22 (Sanjiaoshu).'),
('Triple Burner', 'Key Point',        'What is TB-6 (Zhigou) commonly used for?',                                'TB-6 is the Jing-River (Metal) point of the Triple Burner meridian, commonly used for constipation, hypochondriac pain, and flank pain. It is excellent for moving Qi and alleviating stagnation.');

-- =============================================================
-- Helpful summary query (run in Supabase SQL Editor)
-- =============================================================
-- SELECT organ, COUNT(*) AS card_count
-- FROM flashcards_fu_organs
-- GROUP BY organ
-- ORDER BY MIN(id);
