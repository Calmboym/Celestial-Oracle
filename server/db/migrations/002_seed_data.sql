-- CELESTIAL ORACLE: SEED DATA MIGRATION (MIGRATION 002)

-- 1. SEED DEFAULT ADMIN USER & PROFILE
INSERT INTO users (id, email, role, credits, subscription_tier, has_ad_free, streak_count, last_daily_date)
VALUES ('admin_user', 'admin@celestialoracle.com', 'admin', 999, 'celestial_unlimited', TRUE, 7, CURRENT_DATE)
ON CONFLICT (id) DO NOTHING;

INSERT INTO user_profiles (user_id, name)
VALUES ('admin_user', 'Celestial Oracle Administrator')
ON CONFLICT (user_id) DO NOTHING;

-- 2. SEED INITIAL COUPONS
INSERT INTO coupons (code, credits, max_uses, used_count, is_active)
VALUES 
    ('CELESTIAL100', 10, 500, 12, TRUE),
    ('MYSTIC25', 5, 1000, 45, TRUE),
    ('WELCOME10', 3, 5000, 102, TRUE)
ON CONFLICT (code) DO NOTHING;

-- 3. SEED AD SETTINGS
INSERT INTO ad_settings (id, ads_enabled, provider, publisher_id, auto_ads_enabled, article_ads_enabled, mobile_ads_enabled, desktop_ads_enabled, reading_ads_enabled, homepage_ads_enabled, ad_density, ad_frequency, excluded_routes)
VALUES ('global', FALSE, 'none', 'ca-pub-0000000000000000', FALSE, FALSE, FALSE, FALSE, FALSE, FALSE, 'medium', 3, '{"/checkout", "/account", "/login", "/private-reading", "/payment", "/admin"}')
ON CONFLICT (id) DO NOTHING;

-- 4. SEED EDITORIAL CMS ARTICLES
INSERT INTO cms_articles (slug, id, title, excerpt, content, category, tags, author_name, author_role, seo_meta_title, seo_meta_description, seo_faq_list, featured_image, reading_time_minutes, published_at, updated_at, status, related_reading_type)
VALUES
(
    'the-fool-tarot-card-meaning',
    'art_1',
    'The Fool Tarot Card: Embarking on the Soul’s Journey with Open Wonder',
    'Explore the profound symbolic depth of The Fool (0), the archetype of divine innocence, leaps of faith, and boundless potential.',
    E'The Fool stands as Card 0 of the Major Arcana, representing the timeless soul before it assumes the masks and structures of the worldly journey. Standing on the precipice of a radiant cliff, gazing toward the open sky with a white rose in hand, The Fool is neither foolish in the colloquial sense nor reckless. Instead, this archetype embodies sacred spontaneity—the willingness to trust life before the full map is visible.\n\n### Symbolic Dimensions of The Fool\n- **The Sunlit Precipice:** Represents the threshold between known comfort and unmanifested potential.\n- **The White Rose:** Symbol of untainted intention, purity of heart, and freedom from cynicism.\n- **The Loyal Companion:** The small dog barking at his heels signifies instinctual wisdom and loyalty, alerting him to physical reality without halting his inspiration.\n\n### The Fool in Love & Relationships\nWhen The Fool appears in a love reading, it suggests a fresh romantic beginning or a revitalization of an existing bond. It invites partners to drop defensive cynicism born of past heartbreaks and meet one another with innocent curiosity and playful spontaneity.\n\n### The Fool in Career & Purpose\nIn vocational readings, The Fool signals a creative leap—a new business initiative, an unconventional career pivot, or the freedom to explore passions that standard conventions may question.\n\n### Summary Reflection\nThe Fool asks: *What would you step toward if you were not paralyzed by the fear of looking inexperienced?* True wisdom begins with the humility of being a beginner.',
    'tarot',
    '{"Tarot", "Major Arcana", "The Fool", "Beginnings", "Spiritual Journey"}',
    'Selene Vance',
    'Master Tarot Reader & Mythological Scholar',
    'The Fool Tarot Card Meaning: Upright, Reversed & Symbolism | Celestial Oracle',
    'Complete guide to The Fool tarot card (Major Arcana 0). Discover upright, reversed, love, career, and symbolic interpretations.',
    '[{"question": "What does The Fool card mean in a love reading?", "answer": "The Fool indicates fresh romantic beginnings, spontaneous connections, and releasing past cynicism to love freely."}, {"question": "Is The Fool card positive or negative?", "answer": "The Fool is predominantly positive, signaling potential, creative courage, and trusting your higher journey."}]'::jsonb,
    'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80',
    6,
    '2026-08-01T10:00:00Z',
    '2026-08-15T12:00:00Z',
    'published',
    'tarot_reading'
),
(
    'understanding-your-rising-sign-ascendant',
    'art_2',
    'The Sacred Ascendant: How Your Rising Sign Shapes Your Life Lens',
    'Your Rising Sign (Ascendant) is the exact zodiac degree rising on the eastern horizon at your birth. Discover how it guides your worldly perspective.',
    E'While your Sun sign describes your core conscious essence and your Moon sign reflects your private emotional sanctuary, your Ascendant (Rising sign) is the sacred threshold of your birth chart. It is the precise sign ascending on the eastern horizon at the moment you drew your first breath.\n\n### Why the Ascendant Matters\nThe Rising sign establishes the entire house layout of your natal chart. It defines:\n1. **Your First Impression:** The energetic aura people perceive when they first meet you.\n2. **Your Navigational Strategy:** How you naturally approach new environments, challenges, and opportunities.\n3. **Your Physical Demeanor:** The rhythm, vitality, and style through which your life force expresses itself.\n\n### The Four Ascendant Elements\n- **Fire Ascendants (Aries, Leo, Sagittarius):** Radiant presence, high energy, bold initiative, and courageous posture.\n- **Earth Ascendants (Taurus, Virgo, Capricorn):** Grounded calm, dependable poise, pragmatic discernment, and steady grace.\n- **Air Ascendants (Gemini, Libra, Aquarius):** Articulate wit, intellectual curiosity, social grace, and conceptual clarity.\n- **Water Ascendants (Cancer, Scorpio, Pisces):** Intuitive perception, empathetic depth, protective aura, and magnetic mystery.\n\n### Reflective Synthesis\nUnderstanding your Ascendant helps harmonize your internal truth with your worldly contribution. It is the doorway through which your solar gifts enter the collective world.',
    'astrology',
    '{"Astrology", "Rising Sign", "Ascendant", "Birth Chart", "Zodiac"}',
    'Kaelen Thorne',
    'Astrological Historian & Hermetic Researcher',
    'Rising Sign Meaning: How Your Ascendant Shapes Your Natal Chart | Celestial Oracle',
    'Discover the significance of your Rising Sign (Ascendant) in astrology. Learn how it influences your aura, life approach, and personal interactions.',
    '[{"question": "How do I find my Rising Sign?", "answer": "You need your exact birth date, birth time (to the minute), and birth city to calculate your Ascendant degree accurately."}, {"question": "Is your Sun sign or Rising sign more important?", "answer": "Both are vital: your Sun sign is your internal purpose, while your Rising sign is how you manifest that purpose in worldly reality."}]'::jsonb,
    'https://images.unsplash.com/photo-1532767153582-b1a0e5145009?w=800&auto=format&fit=crop&q=80',
    7,
    '2026-08-05T09:00:00Z',
    '2026-08-18T15:00:00Z',
    'published',
    'astrology_natal'
),
(
    'pythagorean-numerology-life-path-numbers',
    'art_3',
    'Pythagorean Numerology: Decoding the Sacred Geometry of Your Life Path',
    'From antiquity to modern contemplation, Pythagorean numerology maps the cosmic vibration of numbers. Calculate and understand your Life Path blueprint.',
    E'Pythagoras of Samos taught that the universe in its ultimate essence is mathematical harmony. Every letter, word, and calendar cycle carries a specific vibrational frequency that reflects qualitative cosmic principles.\n\n### The Fundamental Life Path Numbers\n1. **1 — The Sovereign Pioneer:** Independence, original leadership, and initiation.\n2. **2 — The Harmonious Peacemaker:** Diplomacy, partnership, intuition, and receptivity.\n3. **3 — The Radiant Creator:** Expressive artistry, joyful communication, and optimism.\n4. **4 — The Master Foundation:** Practical structure, discipline, craftsmanship, and reliability.\n5. **5 — The Free Traveler:** Dynamic change, adaptability, freedom, and sensory expansion.\n6. **6 — The Sacred Nurturer:** Compassion, domestic harmony, protective responsibility, and service.\n7. **7 — The Solitary Sage:** Analytical contemplation, spiritual inquiry, mysticism, and depth.\n8. **8 — The Abundant Sovereign:** Material mastery, karmic justice, executive power, and leadership.\n9. **9 — The Universal Humanitarian:** Universal wisdom, release, completion, and global compassion.\n\n### The Master Numbers: 11, 22, & 33\nWhen double digits appear in the final reduction, they represent higher spiritual octaves:\n- **11 (The Illuminated Visionary):** Heightened psychic sensitivity and spiritual channel.\n- **22 (The Master Builder):** Grounding transcendent visions into tangible civilizational institutions.\n- **33 (The Master Teacher):** Universal selfless love and uplifting human consciousness.\n\n### Integration\nYour Life Path number does not dictate your destiny in a fatalistic manner; rather, it reveals the core curriculum your soul chose to explore in this lifetime.',
    'numerology',
    '{"Numerology", "Pythagorean", "Life Path", "Master Numbers", "Sacred Geometry"}',
    'Aria Solis',
    'Pythagorean Numerologist & Esoteric Researcher',
    'Pythagorean Numerology Guide: Calculate Life Path & Master Numbers | Celestial Oracle',
    'Master guide to Pythagorean numerology, Life Path calculations, Expression numbers, and Master Numbers 11, 22, and 33.',
    '[{"question": "How is the Life Path number calculated in Pythagorean numerology?", "answer": "Sum the digits of your full birth date (month, day, year) separately and reduce each to a single digit or Master Number before final summation."}, {"question": "What does a Master Number 11 mean?", "answer": "Master Number 11 represents the Illuminated Visionary, carrying profound intuition, spiritual inspiration, and high creative voltage."}]'::jsonb,
    'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&auto=format&fit=crop&q=80',
    8,
    '2026-08-10T14:00:00Z',
    '2026-08-20T11:00:00Z',
    'published',
    'numerology'
)
ON CONFLICT (slug) DO NOTHING;
