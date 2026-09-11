// Esoteric, Astrological & Tarot Localization Engine for Celestial Oracle
// Comprehensive Persian (fa) and English (en) symbolic mappings for all 78 Tarot Cards, 12 Zodiac signs, and planetary archetypes.

export interface LocalizedZodiacInfo {
  name: string;
  persianName: string;
  englishName: string;
  symbol: string;
  elementFa: string;
  elementEn: string;
  rulingPlanetFa: string;
  rulingPlanetEn: string;
  dateRangeFa: string;
  dateRangeEn: string;
}

export interface LocalizedCardInfo {
  nameFa: string;
  nameEn: string;
  uprightMeaningFa: string;
  reversedMeaningFa: string;
  keywordsFa: string[];
}

export const ZODIAC_LOCALIZATION: Record<string, LocalizedZodiacInfo> = {
  Aries: {
    name: 'برج حمل (فروردین)',
    persianName: 'برج حمل (فروردین)',
    englishName: 'Aries',
    symbol: '♈',
    elementFa: 'آتش',
    elementEn: 'Fire',
    rulingPlanetFa: 'بهرام (مریخ)',
    rulingPlanetEn: 'Mars',
    dateRangeFa: '۱ فروردین - ۳۰ فروردین',
    dateRangeEn: 'March 21 - April 19'
  },
  Taurus: {
    name: 'برج ثور (اردیبهشت)',
    persianName: 'برج ثور (اردیبهشت)',
    englishName: 'Taurus',
    symbol: '♉',
    elementFa: 'خاک',
    elementEn: 'Earth',
    rulingPlanetFa: 'ناهید (زهره)',
    rulingPlanetEn: 'Venus',
    dateRangeFa: '۳۱ فروردین - ۳۰ اردیبهشت',
    dateRangeEn: 'April 20 - May 20'
  },
  Gemini: {
    name: 'برج جوزا (خرداد)',
    persianName: 'برج جوزا (خرداد)',
    englishName: 'Gemini',
    symbol: '♊',
    elementFa: 'باد (هوا)',
    elementEn: 'Air',
    rulingPlanetFa: 'تیر (عطارد)',
    rulingPlanetEn: 'Mercury',
    dateRangeFa: '۳۱ اردیبهشت - ۳۱ خرداد',
    dateRangeEn: 'May 21 - June 20'
  },
  Cancer: {
    name: 'برج سرطان (تیر)',
    persianName: 'برج سرطان (تیر)',
    englishName: 'Cancer',
    symbol: '♋',
    elementFa: 'آب',
    elementEn: 'Water',
    rulingPlanetFa: 'ماه (قمر)',
    rulingPlanetEn: 'Moon',
    dateRangeFa: '۱ تیر - ۳۱ تیر',
    dateRangeEn: 'June 21 - July 22'
  },
  Leo: {
    name: 'برج اسد (مرداد)',
    persianName: 'برج اسد (مرداد)',
    englishName: 'Leo',
    symbol: '♌',
    elementFa: 'آتش',
    elementEn: 'Fire',
    rulingPlanetFa: 'خورشید (شمس)',
    rulingPlanetEn: 'Sun',
    dateRangeFa: '۱ مرداد - ۳۱ مرداد',
    dateRangeEn: 'July 23 - August 22'
  },
  Virgo: {
    name: 'برج سنبله (شهریور)',
    persianName: 'برج سنبله (شهریور)',
    englishName: 'Virgo',
    symbol: '♍',
    elementFa: 'خاک',
    elementEn: 'Earth',
    rulingPlanetFa: 'تیر (عطارد)',
    rulingPlanetEn: 'Mercury',
    dateRangeFa: '۱ شهریور - ۳۱ شهریور',
    dateRangeEn: 'August 23 - September 22'
  },
  Libra: {
    name: 'برج میزان (مهر)',
    persianName: 'برج میزان (مهر)',
    englishName: 'Libra',
    symbol: '♎',
    elementFa: 'باد (هوا)',
    elementEn: 'Air',
    rulingPlanetFa: 'ناهید (زهره)',
    rulingPlanetEn: 'Venus',
    dateRangeFa: '۱ مهر - ۳۰ مهر',
    dateRangeEn: 'September 23 - October 22'
  },
  Scorpio: {
    name: 'برج عقرب (آبان)',
    persianName: 'برج عقرب (آبان)',
    englishName: 'Scorpio',
    symbol: '♏',
    elementFa: 'آب',
    elementEn: 'Water',
    rulingPlanetFa: 'پلوتو و بهرام',
    rulingPlanetEn: 'Pluto & Mars',
    dateRangeFa: '۱ آبان - ۳۰ آبان',
    dateRangeEn: 'October 23 - November 21'
  },
  Sagittarius: {
    name: 'برج قوس (آذر)',
    persianName: 'برج قوس (آذر)',
    englishName: 'Sagittarius',
    symbol: '♐',
    elementFa: 'آتش',
    elementEn: 'Fire',
    rulingPlanetFa: 'هرمز (مشتری)',
    rulingPlanetEn: 'Jupiter',
    dateRangeFa: '۱ آذر - ۳۰ آذر',
    dateRangeEn: 'November 22 - December 21'
  },
  Capricorn: {
    name: 'برج جدی (دی)',
    persianName: 'برج جدی (دی)',
    englishName: 'Capricorn',
    symbol: '♑',
    elementFa: 'خاک',
    elementEn: 'Earth',
    rulingPlanetFa: 'کیوان (زحل)',
    rulingPlanetEn: 'Saturn',
    dateRangeFa: '۱ دی - ۳۰ دی',
    dateRangeEn: 'December 22 - January 19'
  },
  Aquarius: {
    name: 'برج دلو (بهمن)',
    persianName: 'برج دلو (بهمن)',
    englishName: 'Aquarius',
    symbol: '♒',
    elementFa: 'باد (هوا)',
    elementEn: 'Air',
    rulingPlanetFa: 'اورانوس و کیوان',
    rulingPlanetEn: 'Uranus & Saturn',
    dateRangeFa: '۱ بهمن - ۲۹ بهمن',
    dateRangeEn: 'January 20 - February 18'
  },
  Pisces: {
    name: 'برج حوت (اسفند)',
    persianName: 'برج حوت (اسفند)',
    englishName: 'Pisces',
    symbol: '♓',
    elementFa: 'آب',
    elementEn: 'Water',
    rulingPlanetFa: 'نپتون و هرمز',
    rulingPlanetEn: 'Neptune & Jupiter',
    dateRangeFa: '۳۰ بهمن - ۲۹ اسفند',
    dateRangeEn: 'February 19 - March 20'
  }
};

export const ELEMENT_LOCALIZATION: Record<string, { fa: string; en: string }> = {
  Fire: { fa: 'آتش', en: 'Fire' },
  Earth: { fa: 'خاک', en: 'Earth' },
  Air: { fa: 'باد (هوا)', en: 'Air' },
  Water: { fa: 'آب', en: 'Water' },
  Spirit: { fa: 'اثیر (روح)', en: 'Spirit' },
  Ether: { fa: 'اثیر (کیهان)', en: 'Ether' }
};

export const PLANET_LOCALIZATION: Record<string, { fa: string; en: string }> = {
  Sun: { fa: 'خورشید (شمس)', en: 'Sun' },
  Moon: { fa: 'ماه (قمر)', en: 'Moon' },
  Mercury: { fa: 'تیر (عطارد)', en: 'Mercury' },
  Venus: { fa: 'ناهید (زهره)', en: 'Venus' },
  Mars: { fa: 'بهرام (مریخ)', en: 'Mars' },
  Jupiter: { fa: 'هرمز (مشتری)', en: 'Jupiter' },
  Saturn: { fa: 'کیوان (زحل)', en: 'Saturn' },
  Uranus: { fa: 'اورانوس', en: 'Uranus' },
  Neptune: { fa: 'نپتون', en: 'Neptune' },
  Pluto: { fa: 'پلوتو', en: 'Pluto' }
};

export const TAROT_LOCALIZATION: Record<string, LocalizedCardInfo> = {
  // 22 Major Arcana
  major_0: {
    nameFa: 'ابله (کارت صفر)',
    nameEn: 'The Fool',
    uprightMeaningFa: 'آغازی نو، ظرفیت نامحدود، شجاعت قدم گذاشتن در ناشناخته‌ها با قلبی گشوده و روحی سبک‌بال.',
    reversedMeaningFa: 'تردید بیهوده، بی‌احتیاطی، هراس از پذیرش تحول ضروری، یا نادیده گرفتن هشدارهای شهودی.',
    keywordsFa: ['آغاز نو', 'معصومیت', 'رهایی از تعلق', 'گام جسورانه', 'شگفتی']
  },
  major_1: {
    nameFa: 'کیمیاگر (ساحر)',
    nameEn: 'The Magician',
    uprightMeaningFa: 'تجلی اراده، تسلط بر ابزارهای چهارگانه هستی، تمرکز الهام‌بخش و توان تبدیل ایده به واقعیت عینی.',
    reversedMeaningFa: 'استعدادهای نهفته به کار گرفته نشده، فریبندگی ظاهر، بی‌برنامگی یا تردید در توانایی‌های فردی.',
    keywordsFa: ['تجلی خواسته', 'مهارت', 'قدرت اراده', 'عمل آگاهانه', 'آفرینش']
  },
  major_2: {
    nameFa: 'بانوی اعظم (کاهنه بزرگ)',
    nameEn: 'The High Priestess',
    uprightMeaningFa: 'ژرفای شهود، حکمت باطنی، کشف رازهای ناخودآگاه و گوش سپردن به صدای آرام حقیقت درون.',
    reversedMeaningFa: 'نادیده گرفتن الهامات درونی، سرکوب احساسات، رازهای تنش‌زا یا وابستگی بیش از حد به هیاهوی بیرونی.',
    keywordsFa: ['شهود عمیق', 'حکمت باطنی', 'سکون معنوی', 'اسرار غیب', 'هشیاری خاموش']
  },
  major_3: {
    nameFa: 'شهبانو (امپراتریس)',
    nameEn: 'The Empress',
    uprightMeaningFa: 'فراوانی، باروری، خلاقیت طبیعی، پیوند با مام زمین و شکوفایی مهر و زیبایی در تمام ابعاد زندگی.',
    reversedMeaningFa: 'فرسودگی خلاقانه، وابستگی مفرط عاطفی، بی‌توجهی به خود مراقبتی یا موانع در بیان محبت.',
    keywordsFa: ['باروری و برکت', 'مهر مادری', 'زیبایی', 'طبیعت و آرامش', 'رویش']
  },
  major_4: {
    nameFa: 'امپراتور (شهریار)',
    nameEn: 'The Emperor',
    uprightMeaningFa: 'ساختار، اقتدار خردمندانه، ثبات و پایداری، حفاظت از حریم امن و نظم‌بخشی به امور.',
    reversedMeaningFa: 'سرسختی بی‌مورد، کنترل‌گری طاقت‌فرسا، انعطاف‌ناپذیری یا سستی در برقراری مرزهای سالم.',
    keywordsFa: ['اقتدار پایدار', 'ثبات', 'ساختار و نظم', 'رهبری اصیل', 'استواری']
  },
  major_5: {
    nameFa: 'کاهن بزرگ (هیروفانت)',
    nameEn: 'The Hierophant',
    uprightMeaningFa: 'سنت‌های اصیل، حکمت آموزگاران معنوی، هم‌نوایی با اصول اخلاقی و جستجوی معانی متعالی.',
    reversedMeaningFa: 'تعصب خشک، سنت‌گرایی دست‌وپاگیر، ضرورت پیمودن مسیری یکتا و رهایی از قضاوت دیگران.',
    keywordsFa: ['راهنمای معنوی', 'سنت و اصالت', 'یادگیری عمیق', 'باورهای درونی', 'هم‌دلی']
  },
  major_6: {
    nameFa: 'عشاق (پیوند دل‌ها)',
    nameEn: 'The Lovers',
    uprightMeaningFa: 'پیوند عاطفی عمیق، هماهنگی ارزش‌ها، گزینش‌های سرنوشت‌ساز و تجلی مهر راستین.',
    reversedMeaningFa: 'دوگانگی ارزش‌ها، ناهماهنگی در رابطه، تصمیم‌گیری عجولانه یا تضاد میان میل و خرد.',
    keywordsFa: ['مهر راستین', 'انتخاب اخلاقی', 'هماهنگی جان‌ها', 'صمیمیت', 'پیوند مقدس']
  },
  major_7: {
    nameFa: 'ارابه پیروزی',
    nameEn: 'The Chariot',
    uprightMeaningFa: 'پیروزی از طریق انضباط، مهار نیروهای متضاد، تمرکز هدفمند و اراده آهنین در گذر از موانع.',
    reversedMeaningFa: 'از دست دادن کنترل، شتاب‌زدگی بی‌حاصل، تضادهای فرساینده درونی یا خشونت بی‌مورد.',
    keywordsFa: ['پیشروی قدرتمند', 'مهار تضادها', 'اراده استوار', 'پیروزی', 'تسلط بر خود']
  },
  major_8: {
    nameFa: 'نیرو و شجاعت (قدرت)',
    nameEn: 'Strength',
    uprightMeaningFa: 'شجاعت درونی، مهار خشم با بردباری و عطوفت، شفقت قلبی و غلبه مهر بر ترس‌ها.',
    reversedMeaningFa: 'شک در قدرت درونی، تسلیم ناامیدی شدن، طغیان احساسات کنترل‌نشده یا خستگی روحی.',
    keywordsFa: ['شجاعت ملایم', 'استقامت قلبی', 'شفقت', 'پیروزی آرام', 'بردباری']
  },
  major_9: {
    nameFa: 'درویش (زاهد و سالک)',
    nameEn: 'The Hermit',
    uprightMeaningFa: 'سلوک درونی، تامل در سکوت، چراغ راه خود بودن و کشف حقیقت در خلوت دل.',
    reversedMeaningFa: 'انزوای تلخ، فاصله گرفتن افراطی از جامعه، ترس از هم‌کلامی یا نشنیدن پند خردمندان.',
    keywordsFa: ['سلوک معنوی', 'تامل درونی', 'روشنایی خرد', 'سکوت شفابخش', 'کشف حقیقت']
  },
  major_10: {
    nameFa: 'چرخ اقبال (گردونه سرنوشت)',
    nameEn: 'Wheel of Fortune',
    uprightMeaningFa: 'چرخش دوره‌های زندگی، فرصت‌های ناگهانی، هم‌زمانی‌های معنادار و پذیرش ریتم طبیعی کیهان.',
    reversedMeaningFa: 'مقاومت در برابر دگرگونی اجتناب‌ناپذیر، توهم بدشانسی یا تلاش برای متوقف کردن جریان زمان.',
    keywordsFa: ['چرخش ایام', 'فرصت تازه', 'کارما', 'سرنوشت', 'رویداد مقدر']
  },
  major_11: {
    nameFa: 'عدالت و ترازوی کیهانی',
    nameEn: 'Justice',
    uprightMeaningFa: 'حقانیت، حقیقت‌جویی، کارمای عادلانه، وضوح خرد و تصمیم‌گیری بر پایه انصاف کامل.',
    reversedMeaningFa: 'قضاوت نادرست، تعصب، عدم پذیرش سهم فرد در پیامدها یا احساس بی‌عدالتی.',
    keywordsFa: ['انصاف', 'ترازوی حقیقت', 'پاسخگویی', 'وضوح عقلانی', 'هماهنگی کارمایی']
  },
  major_12: {
    nameFa: 'مرد وارونه (سلوک و رهایی)',
    nameEn: 'The Hanged Man',
    uprightMeaningFa: 'نگاه از زاویه‌ای نو، رهایی ارادی از کنترل، درنگ مقدس و تسلیم آگاهانه در برابر جریان والاتر.',
    reversedMeaningFa: 'تقلا و درجا زدن بیهوده، مقاومت در برابر درس‌های معنوی یا احساس قربانی بودن.',
    keywordsFa: ['زاویه دید تازه', 'درنگ آگاهانه', 'تسلیم معنوی', 'صبر عمیق', 'تحول روحی']
  },
  major_13: {
    nameFa: 'تحول بزرگ (مرگ نمادین)',
    nameEn: 'Death',
    uprightMeaningFa: 'پایان یک چرخه کهنه، دگرگونی بنیادین، رهاسازی گذشته و گشودن فضا برای تولد دوباره.',
    reversedMeaningFa: 'هراس از پایان یافتن روابط یا الگوهای فرسوده، چنگ زدن به گذشته و تعویق ناگزیر.',
    keywordsFa: ['تولد دوباره', 'پایان چرخه کهنه', 'دگرگونی عمیق', 'پالایش جان', 'نوسازی']
  },
  major_14: {
    nameFa: 'اعتدال و میانه‌روی',
    nameEn: 'Temperance',
    uprightMeaningFa: 'تعادل کیمیاگرانه، شکیبایی، تلفیق عناصر متضاد و برقراری آرامش درونی و هماهنگی روان.',
    reversedMeaningFa: 'افراط یا تفریط، ناشکیبایی، تضاد روحی و به هم خوردن تعادل احساسی یا جسمانی.',
    keywordsFa: ['اعتدال', 'کیمیای تعادل', 'شکیبایی', 'صلح درونی', 'هماهنگی']
  },
  major_15: {
    nameFa: 'دیو و بندهای نفس (شیطان)',
    nameEn: 'The Devil',
    uprightMeaningFa: 'شناسایی وابستگی‌ها، الگوهای سایه، وسوسه‌های مادی و آگاهی از قیدهایی که بر خود نهاده‌اید.',
    reversedMeaningFa: 'شکستن زنجیرهای اسارت، رهایی از اعتیادها و الگوهای سمّی، بازیابی آزادی جان.',
    keywordsFa: ['بندهای نفس', 'شناخت سایه‌ها', 'رهایی از وسوسه', 'بازیابی اراده', 'روشنی‌بخشی به تاریکی']
  },
  major_16: {
    nameFa: 'برج فروپاشیده',
    nameEn: 'The Tower',
    uprightMeaningFa: 'فروریختن توهمات دروغین، بیداری صاعقه‌وار، دگرگونی ریشه‌ای و آشکار شدن حقیقت زیرین.',
    reversedMeaningFa: 'تلاش بیهوده برای حفظ بنیان‌های لرزان، فاجعه اجتناب‌ناپذیر پنهان یا ترس از حقیقت.',
    keywordsFa: ['فروپاشی توهم', 'صاعقه بیداری', 'حقیقت عریان', 'آزادسازی انرژی', 'نوسازی بنیاد']
  },
  major_17: {
    nameFa: 'ستاره امید و آرامش',
    nameEn: 'The Star',
    uprightMeaningFa: 'امید درخشان، الهام الهی، شفای روحی، آرامش عمیق پس از طوفان و ایمان به آینده.',
    reversedMeaningFa: 'یاس زودگذر، دلسردی از برآورده نشدن امیدها، عدم باور به امدادهای الهی.',
    keywordsFa: ['امید جاودان', 'شفای درون', 'آرامش معنوی', 'ایمان به نور', 'الهام آسمانی']
  },
  major_18: {
    nameFa: 'ماه و قلمرو ناخودآگاه',
    nameEn: 'The Moon',
    uprightMeaningFa: 'کاوش در رویاها، مواجهه با وهم و پنهان‌ها، بیداری حس ششم و سفر در هزارتوی روان.',
    reversedMeaningFa: 'برطرف شدن ابهامات، رهایی از اضطراب‌ها و کابوس‌ها، آشکار شدن تدریجی حقایق پنهان.',
    keywordsFa: ['رویا و الهام', 'قلمرو ناخودآگاه', 'ابهام و وهم', 'حس ششم', 'گذر از سایه‌ها']
  },
  major_19: {
    nameFa: 'خورشید و روشنایی مطلق',
    nameEn: 'The Sun',
    uprightMeaningFa: 'شادی سرشار، سرزندگی، موفقیت، وضوح و اطمینان، و تابش نور حقیقت بر تاریکی‌ها.',
    reversedMeaningFa: 'تاخیر در خوشحالی، شکرگزاری ناکافی برای موهبت‌ها، یا ابری زودگذر بر چهره خورشید امید.',
    keywordsFa: ['شادی و فروغ', 'حیات تازه', 'پیروزی آشکار', 'وضوح کامل', 'شور زندگی']
  },
  major_20: {
    nameFa: 'رستاخیز و ندای جان (داوری)',
    nameEn: 'Judgement',
    uprightMeaningFa: 'بیداری معنوی، شنیدن ندای رسالت الهی، بخشش گذشته و ورود به سطحی والاتر از هشیاری.',
    reversedMeaningFa: 'تردید در قضاوت خود، سرزنش بی‌حاصل گذشته، ترس از تغییر مسیر یا انکار ندای درون.',
    keywordsFa: ['رستاخیز روحی', 'ندای رسالت', 'بخشش و آزادی', 'دگرگونی وجودی', 'هشیاری والا']
  },
  major_21: {
    nameFa: 'جهان و کمال هستی',
    nameEn: 'The World',
    uprightMeaningFa: 'کمال، تکمیل پیروزمندانه چرخه بزرگ، وحدت درونی با کل هستی و آغاز مرتبه‌ای تابناک‌تر.',
    reversedMeaningFa: 'نرسیدن به خط پایان به دلیل اهمال، نقص در ادراک درس‌ها یا مقاومت در برابر تکمیل کار.',
    keywordsFa: ['کمال و وحدت', 'اتمام پرشکوه', 'هماهنگی با کیهان', 'آرامش جاودان', 'افق نو']
  },

  // Wands (چوب‌دست‌ها - عنصر آتش)
  wands_ace: {
    nameFa: 'تک چوب‌دست (آغاز آتش و الهام)',
    nameEn: 'Ace of Wands',
    uprightMeaningFa: 'جرقه‌ای از خلاقیت خالص، انگیزه پرشور و آغاز جسورانه یک ایده یا اشتیاق نو.',
    reversedMeaningFa: 'تاخیر در اجرای پروژه‌ها، فقدان انگیزه اولیه یا هدررفت اشتیاق.',
    keywordsFa: ['جرقه خلاقیت', 'الهام آتشین', 'اشتیاق نو', 'شروع پرانرژی']
  },
  wands_2: {
    nameFa: 'دو چوب‌دست (چشم‌انداز دوردست)',
    nameEn: 'Two of Wands',
    uprightMeaningFa: 'برنامه‌ریزی برای آینده، داشتن جهان در کف دست و تصمیم به گسترش قلمرو اندیشه.',
    reversedMeaningFa: 'ترس از ناشناخته‌ها، ناتوانی در گسترش افق‌ها یا ماندن در محدوده امن.',
    keywordsFa: ['چشم‌انداز آینده', 'برنامه‌ریزی', 'افق‌های نو', 'تصمیم بزرگ']
  },
  wands_3: {
    nameFa: 'سه چوب‌دست (انتظار بار نشستن کوشش)',
    nameEn: 'Three of Wands',
    uprightMeaningFa: 'دیدن افق‌های گسترده، به آب انداختن کشتی‌های امید و پیشرفت در کوشش‌های فردی.',
    reversedMeaningFa: 'تاخیر در بازگشت نتایج، موانع در برنامه‌های بلندمدت یا احساس ناکامی.',
    keywordsFa: ['گسترش افق', 'امید به بار نشستن', 'فرصت‌های پیش‌رو', 'سفرهای بزرگ']
  },
  wands_4: {
    nameFa: 'چهار چوب‌دست (جشن پایداری و کاشانه امن)',
    nameEn: 'Four of Wands',
    uprightMeaningFa: 'جشن و شادمانی، ثبات در خانه و خانواده، رسیدن به آرامش و ثمردهی تلاش‌های جمعی.',
    reversedMeaningFa: 'ناآرامی گذرا در کاشانه، عدم قدردانی از موفقیت‌های به دست آمده یا تاخیر در مراسم.',
    keywordsFa: ['جشن و سرور', 'پایداری کاشانه', 'موفقیت مشترک', 'هم‌دلی گرم']
  },
  wands_5: {
    nameFa: 'پنج چوب‌دست (رقابت و آزمون مهارت)',
    nameEn: 'Five of Wands',
    uprightMeaningFa: 'رقابت پویا، رویارویی نظرات گوناگون، غلبه بر چالش‌ها از طریق مهارت و روحیه پهلوانی.',
    reversedMeaningFa: 'مشاجرات فرساینده، درگیری‌های بی‌نتیجه یا فرار از مواجهه سالم.',
    keywordsFa: ['رقابت سازنده', 'آزمون توان', 'دیدگاه‌های متضاد', 'هماهنگی کوشش']
  },
  wands_6: {
    nameFa: 'شش چوب‌دست (پیروزی و شکوه سرافرازی)',
    nameEn: 'Six of Wands',
    uprightMeaningFa: 'پیروزی، تقدیر عمومی، تحسین دستاوردها و تکیه بر اعتماد به نفس راستین.',
    reversedMeaningFa: 'غرور کاذب، سقوط پس از تکبر، یا احساس نادیده گرفته شدن کوشش‌ها.',
    keywordsFa: ['پیروزی آشکار', 'افتخار و سروری', 'تحسین جمعی', 'موفقیت']
  },
  wands_7: {
    nameFa: 'هفت چوب‌دست (دفاع از موضع برحق)',
    nameEn: 'Seven of Wands',
    uprightMeaningFa: 'ایستادگی در برابر مخالفت‌ها، پاسداری از حریم باورها و حفظ موقعیت با شجاعت.',
    reversedMeaningFa: 'خستگی از دفاع مکرر، تسلیم در برابر فشارها یا احساس تنهایی در نبرد.',
    keywordsFa: ['ایستادگی پایدار', 'شجاعت دفاع', 'پاسداری از حق', 'پایداری']
  },
  wands_8: {
    nameFa: 'هشت چوب‌دست (سرعت و پیام‌های شتابان)',
    nameEn: 'Eight of Wands',
    uprightMeaningFa: 'شتاب رویدادها، رسیدن پیام‌های نویدبخش، رفع موانع و حرکت سریع به سوی هدف.',
    reversedMeaningFa: 'شتاب‌زدگی بی‌جا، اختلال در ارتباطات یا به تاخیر افتادن پیام‌های منتظره.',
    keywordsFa: ['سرعت و شتاب', 'پیام خوش', 'جریان آزاد انرژی', 'رسیدن به مقصد']
  },
  wands_9: {
    nameFa: 'نه چوب‌دست (استقامت در گام‌های پایانی)',
    nameEn: 'Nine of Wands',
    uprightMeaningFa: 'استقامت، تاب‌آوری پس از رنج، هوشیاری و آمادگی برای عبور از آخرین آزمون.',
    reversedMeaningFa: 'خستگی مفرط روحی، بدگمانی افراطی، یا رها کردن تلاش در آستانه پیروزی.',
    keywordsFa: ['تاب‌آوری', 'استقامت نهایی', 'هوشیاری آگاهانه', 'پایداری']
  },
  wands_10: {
    nameFa: 'ده چوب‌دست (سنگینی بار مسئولیت)',
    nameEn: 'Ten of Wands',
    uprightMeaningFa: 'تحمل بارهای سنگین، مسئولیت‌های فراوان، نیاز به واگذاری امور و رهایی از بار اضافی.',
    reversedMeaningFa: 'فروریختن زیر بار سنگین، ضرورت فوری بازنگری در وظایف و بخشش مسئولیت‌ها.',
    keywordsFa: ['مسئولیت سنگین', 'خستگی راه', 'نیاز به رهایی', 'سبک‌باری']
  },
  wands_page: {
    nameFa: 'پیک چوب‌دست (قاصد شور و خلاقیت)',
    nameEn: 'Page of Wands',
    uprightMeaningFa: 'پیام‌آور اشتیاق، کنجکاوی خلاقانه، ماجراجویی تازه و جرات آزمودن مسیرهای نو.',
    reversedMeaningFa: 'بی‌قراری، برنامه‌های نیمه‌کاره، ناپختگی یا بدقولی در آغاز راه.',
    keywordsFa: ['قاصد اشتیاق', 'کنجکاوی جوانی', 'ایده نو', 'ماجراجویی']
  },
  wands_knight: {
    nameFa: 'شوالیه چوب‌دست (سوارکار پرشور آتش)',
    nameEn: 'Knight of Wands',
    uprightMeaningFa: 'شجاعت در عمل، جسارت، انرژی پرحرارت و پیشروی شتابان به سمت اهداف بزرگ.',
    reversedMeaningFa: 'تندمزاجی، رفتارهای پرخطر، پرخاشگری یا عدم پایبندی به نتایج بلندمدت.',
    keywordsFa: ['شجاعت و تاختن', 'عمل متهورانه', 'حرارت و جنبش', 'انرژی سرشار']
  },
  wands_queen: {
    nameFa: 'ملکه چوب‌دست (بانوی اعتماد به نفس و گرمی)',
    nameEn: 'Queen of Wands',
    uprightMeaningFa: 'گرمی، جذابیت درونی، عزت نفس والا، استقلال و توانایی برانگیختن الهام در دیگران.',
    reversedMeaningFa: 'حسادت، مطالبه‌گری بی‌جا، عدم امنیت درونی یا احساس طردشدگی.',
    keywordsFa: ['اعتماد به نفس', 'گرمی و صمیمیت', 'استقلال بانشاط', 'جذابیت']
  },
  wands_king: {
    nameFa: 'پادشاه چوب‌دست (فرمانروای الهام و رسالت)',
    nameEn: 'King of Wands',
    uprightMeaningFa: 'رهبری بینش‌مند، کارآفرینی اصیل، الهام‌بخشی بزرگ و توان عملی کردن چشم‌اندازهای سترگ.',
    reversedMeaningFa: 'خودکامگی، انتظارات ناممکن از همراهان یا بی‌حوصلگی در مواجهه با کندی امور.',
    keywordsFa: ['رهبری با بینش', 'جسارت خلاق', 'فرمانروایی پرشور', 'رسالت بزرگ']
  },

  // Cups (جام‌ها - عنصر آب و عاطفه)
  cups_ace: {
    nameFa: 'تک جام (سرچشمه مهر و زلالی دل)',
    nameEn: 'Ace of Cups',
    uprightMeaningFa: 'سرشار شدن دل از محبت، گشودگی عاطفی، شهود پاک و تولد عشقی نو در جان.',
    reversedMeaningFa: 'مسدود بودن احساسات، ترس از آسیب‌پذیری یا تلخی عاطفی بازمانده از گذشته.',
    keywordsFa: ['سرچشمه مهر', 'زلالی عاطفه', 'تولد عشق', 'آرامش دل']
  },
  cups_2: {
    nameFa: 'دو جام (طنین همدلی و پیوند)',
    nameEn: 'Two of Cups',
    uprightMeaningFa: 'ارتباط دوسویه دلنشین، درک متقابل، پیوند عاطفی عمیق و آشتی دل‌ها.',
    reversedMeaningFa: 'سوءتفاهم در گفتگو، نابرابری در فداکاری یا گسست موقت در پیوند.',
    keywordsFa: ['درک متقابل', 'پیوند قلبی', 'همدلی زلال', 'آشتی و صلح']
  },
  cups_3: {
    nameFa: 'سه جام (جشن هم‌دلی و یاران موافق)',
    nameEn: 'Three of Cups',
    uprightMeaningFa: 'دیدار یاران موافق، جشن و سرور جمعی، همبستگی دل‌ها و قدردانی از پیوندهای دوستانه.',
    reversedMeaningFa: 'شایعه‌سازی، حسادت در محفل یاران یا احساس غربت در میان جمع.',
    keywordsFa: ['محفل یاران', 'شادی جمعی', 'دوستی زلال', 'شکرگزاری']
  },
  cups_4: {
    nameFa: 'چهار جام (تامل درونی و رویگردانی از فرصت)',
    nameEn: 'Four of Cups',
    uprightMeaningFa: 'در خود فرورفتن، دلزدگی گذرا، بازنگری در خواسته‌ها و نادیده گرفتن جام مهر کائنات.',
    reversedMeaningFa: 'خروج از رخوت، پذیرش فرصت‌های تازه مهر و گشودن آغوش به روی زندگی.',
    keywordsFa: ['تامل درونی', 'دلزدگی موقت', 'فرصت پنهان', 'هشیاری تازه']
  },
  cups_5: {
    nameFa: 'پنج جام (پذیرش فقدان و امید به بازمانده)',
    nameEn: 'Five of Cups',
    uprightMeaningFa: 'اندوه از دست دادن، مواجهه با دلشکستگی، و ضرورت دیدن دو جامی که هنوز سرپا ایستاده‌اند.',
    reversedMeaningFa: 'التیام زخم‌ها، بخشش گذشته، عبور از اندوه و پذیرش دلداری عزیزان.',
    keywordsFa: ['پذیرش اندوه', 'امید بازمانده', 'التیام دل', 'گذر از فقدان']
  },
  cups_6: {
    nameFa: 'شش جام (خاطرات شیرین و معصومیت گذشته)',
    nameEn: 'Six of Cups',
    uprightMeaningFa: 'نوستالژی شیرین، معصومیت دوران کودکی، بازگشت به پیوندهای دیرین و صفای دل.',
    reversedMeaningFa: 'گیر افتادن در گذشته، ایده‌آل‌سازی بیهوده ایام قدیم و غفلت از زیستن در اکنون.',
    keywordsFa: ['صفای کودکی', 'خاطره شیرین', 'بخشش و سخاوت', 'بازگشت به ریشه‌ها']
  },
  cups_7: {
    nameFa: 'هفت جام (خیال‌پردازی و توهم انتخاب‌ها)',
    nameEn: 'Seven of Cups',
    uprightMeaningFa: 'تعدد انتخاب‌ها، رویاپردازی، لزوم تمایز میان آرزوهای حقیقی و سراب‌های وسوسه‌انگیز.',
    reversedMeaningFa: 'رفع ابهام، رسیدن به انتخابی مشخص، و خروج از سردرگمی خیالات.',
    keywordsFa: ['انتخاب‌های متعدد', 'سراب یا حقیقت', 'تمرکز نیت', 'وضوح دل']
  },
  cups_8: {
    nameFa: 'هشت جام (هجرت عارفانه از ناماندگارها)',
    nameEn: 'Eight of Cups',
    uprightMeaningFa: 'رها کردن آنچه دیگر جان ندارد، دل کندن از وابستگی‌ها و آغاز سفری معنوی به سوی کمال.',
    reversedMeaningFa: 'ترس از تنها شدن، ماندن در روابط فرسوده یا هراس از جستجوی معنای عمیق‌تر.',
    keywordsFa: ['هجرت معنوی', 'دل کندن آگاهانه', 'سلوک به سوی نور', 'شجاعت جدایی']
  },
  cups_9: {
    nameFa: 'نه جام (رضایت باطن و برآورده شدن نیت)',
    nameEn: 'Nine of Cups',
    uprightMeaningFa: 'برآورده شدن آرزوی دل، خشنودی عمیق باطنی، شکرگزاری برای وفور نعمت و آرامش خاطر.',
    reversedMeaningFa: 'خودپسندی ظاهری، برآورده شدن آرزو بدون رضایت روحی، یا زیاده‌خواهی مادی.',
    keywordsFa: ['آرزوی برآورده', 'رضایت دل', 'برکت و فراوانی', 'آرامش باطن']
  },
  cups_10: {
    nameFa: 'ده جام (آرامش کامل کاشانه و سعادت پایدار)',
    nameEn: 'Ten of Cups',
    uprightMeaningFa: 'خوشبختی خانوادگی، هماهنگی کامل عاطفی، سعادت پایدار و برکت رنگین‌کمان مهر.',
    reversedMeaningFa: 'کشمکش‌های خانوادگی، انتظارات دست‌نیافتنی یا تظاهر به خوشبختی.',
    keywordsFa: ['سعادت پایدار', 'کاشانه سرشار از مهر', 'رنگین‌کمان برکت', 'آرامش نسل‌ها']
  },
  cups_page: {
    nameFa: 'پیک جام (قاصد پیام‌های قلبی و الهامات)',
    nameEn: 'Page of Cups',
    uprightMeaningFa: 'دریافت پیامی عاشقانه، بیداری رویاهای شاعرانه، معصومیت احساسی و شگفتی شهودی.',
    reversedMeaningFa: 'زودرنجی کودکانه، خام‌دستی در روابط یا پناه بردن به خیال‌پردازی ناممکن.',
    keywordsFa: ['پیام مهر', 'الهام لطیف', 'معصومیت دل', 'شهود آغازین']
  },
  cups_knight: {
    nameFa: 'شوالیه جام (سوارکار دلباخته و آرمان‌گرا)',
    nameEn: 'Knight of Cups',
    uprightMeaningFa: 'پیشنهاد عاشقانه، پیگیری ندای دل با پایمردی، روحیه شاعرانه و احترام به احساسات.',
    reversedMeaningFa: 'فریبندگی ظاهری، عهدشکنی احساسی یا رویگردانی از واقعیت‌های زندگی مشترک.',
    keywordsFa: ['عاشق آرمان‌گرا', 'پیشنهاد دلنشین', 'لطافت طبع', 'وفاداری']
  },
  cups_queen: {
    nameFa: 'ملکه جام (بانوی ژرفای مهر و شهود)',
    nameEn: 'Queen of Cups',
    uprightMeaningFa: 'همدلی بی‌دریغ، خرد شهودی، پناهگاه امن برای دردهای دیگران و مهربانی بی‌کران.',
    reversedMeaningFa: 'غرق شدن در طوفان احساسات، وابستگی مرضی یا فداکاری نابجا به بهای فرسودگی خود.',
    keywordsFa: ['همدلی عمیق', 'شهود زلال', 'پناهگاه مهر', 'بانوی آرامش']
  },
  cups_king: {
    nameFa: 'پادشاه جام (فرمانروای توازن احساس و خرد)',
    nameEn: 'King of Cups',
    uprightMeaningFa: 'تسلط بر امواج عاطفه، آرامش‌بخشی در بحران‌ها، خرد صبورانه و هدایتگری مهرآمیز.',
    reversedMeaningFa: 'تلاطم درونی پنهان، سرکوب خشم یا بهره‌کشی احساسی زیر نقاب آرامش.',
    keywordsFa: ['توازن عاطفی', 'خرد صبورانه', 'آرامش در طوفان', 'پدر مهربان']
  },

  // Swords (شمشیرها - عنصر باد و اندیشه)
  swords_ace: {
    nameFa: 'تک شمشیر (تیغ حقیقت و وضوح ذهن)',
    nameEn: 'Ace of Swords',
    uprightMeaningFa: 'وضوح کامل ذهن، برآمدن حقیقت از پس پرده‌ها، گشایش در بن‌بست فکری و قدرت بینش راستین.',
    reversedMeaningFa: 'سخنان نیش‌دار، سردرگمی ذهنی، سوءاستفاده از خرد یا قضاوت ناعادلانه.',
    keywordsFa: ['تیغ حقیقت', 'وضوح عقلانی', 'شکستن بن‌بست', 'صداقت ناب']
  },
  swords_2: {
    nameFa: 'دو شمشیر (تنگنای تصمیم و تامل در خاموشی)',
    nameEn: 'Two of Swords',
    uprightMeaningFa: 'دوراهی سخت، لزوم بستن چشم بر غوغای بیرونی و گوش سپردن به قطب‌نمای درون برای تصمیم‌گیری.',
    reversedMeaningFa: 'تعویق طولانی تصمیم، سردرگمی بیشتر یا آشکار شدن اجباری گزینه‌ها.',
    keywordsFa: ['دوراهی مهم', 'تامل درونی', 'رفع بن‌بست', 'سکوت راهگشا']
  },
  swords_3: {
    nameFa: 'سه شمشیر (التیام زخم دل و رهایی از اندوه)',
    nameEn: 'Three of Swords',
    uprightMeaningFa: 'پذیرش درد دلشکستگی، پاکسازی غم، و دانستن اینکه باران اندوه خاک دل را برای رویش نو مهیا می‌کند.',
    reversedMeaningFa: 'فرار از التیام، چنگ زدن به کینه‌های قدیمی یا التیام آرام زخم‌های عمیق.',
    keywordsFa: ['پالایش اندوه', 'حقیقت دردناک', 'آغاز التیام', 'رهایی از تلخی']
  },
  swords_4: {
    nameFa: 'چهار شمشیر (استراحت مقدس و سکون روان)',
    nameEn: 'Four of Swords',
    uprightMeaningFa: 'فراغت ذهن، کناره‌گیری موقت برای تجدید قوا، مراقبه و بازیابی انرژی‌های حیاتی.',
    reversedMeaningFa: 'خستگی مفرط بر اثر بی‌خوابی، بازگشت زودهنگام به کشمکش‌ها یا انزوای تحمیلی.',
    keywordsFa: ['استراحت مقدس', 'تجدید قوا', 'سکون مراقبه', 'آرامش ذهن']
  },
  swords_5: {
    nameFa: 'پنج شمشیر (پیروزی بی‌حاصل و گزینش صلح)',
    nameEn: 'Five of Swords',
    uprightMeaningFa: 'یادآوری اینکه هر پیروزی ارزش جنگیدن ندارد؛ ترجیح دادن صلح بر اثبات حقانیت با تخریب دیگران.',
    reversedMeaningFa: 'پایان خصومت‌ها، عذرخواهی و آشتی، یا رهایی از محیط‌های مسموم.',
    keywordsFa: ['صلح‌جویی', 'پرهیز از جدال بی‌ارزش', 'حفظ شأن', 'رهایی از کینه']
  },
  swords_6: {
    nameFa: 'شش شمشیر (گذر به آب‌های آرام‌تر)',
    nameEn: 'Six of Swords',
    uprightMeaningFa: 'پشت سر گذاشتن تلاطم‌ها، عبور آرام به سمت آرامش فکری، سفر شفابخش و امید به روشنایی.',
    reversedMeaningFa: 'ماندن در خاطرات طوفان، به همراه بردن بارهای کهنه ذهنی یا تاخیر در سفر آرامش.',
    keywordsFa: ['گذر به آرامش', 'سفر شفابخش', 'پشت سر گذاشتن رنج', 'امید نو']
  },
  swords_7: {
    nameFa: 'هفت شمشیر (زیرکی، خرد فردی و استقلال مسیر)',
    nameEn: 'Seven of Swords',
    uprightMeaningFa: 'راهبرد هوشمندانه، دوری از رویارویی پرهزینه، استقلال فکری و حفظ اسرار در مسیر رشد.',
    reversedMeaningFa: 'پنهان‌کاری ناموجه، بر ملا شدن فریب، یا احساس عذاب وجدان و بازگشت به راستی.',
    keywordsFa: ['راهبرد هوشمند', 'احتیاط آگاهانه', 'رازداری', 'پرهیز از درگیری مستقیم']
  },
  swords_8: {
    nameFa: 'هشت شمشیر (رهایی از بندهای وهم و افکار محدودکننده)',
    nameEn: 'Eight of Swords',
    uprightMeaningFa: 'درک اینکه زنجیرهای اسارت ساخته ذهن خود شماست؛ گامی رو به جلو بندها را خواهد گسست.',
    reversedMeaningFa: 'دیدن راه رهایی، گشودن چشم‌بند وهم، بازیابی استقلال و آزادی عمل.',
    keywordsFa: ['رهایی از وهم', 'شکستن افکار منفی', 'قدرت بازیافته', 'آزادی جان']
  },
  swords_9: {
    nameFa: 'نه شمشیر (گذر از کابوس‌ها و اضطراب شبانه)',
    nameEn: 'Nine of Swords',
    uprightMeaningFa: 'مواجهه با نگرانی‌های ناآرام، درک اینکه ترس‌ها بزرگ‌تر از واقعیت به نظر می‌رسند؛ فجر نزدیک است.',
    reversedMeaningFa: 'سپیده صبحگاهی امید، رهایی از اضطراب، درخواست کمک از عزیزان و آرامش خواب.',
    keywordsFa: ['گذر از کابوس', 'طلوع امید', 'رهایی از وسواس فکری', 'آرامش ذهن']
  },
  swords_10: {
    nameFa: 'ده شمشیر (پایان تیرگی و طلوع سپیده‌دم نو)',
    nameEn: 'Ten of Swords',
    uprightMeaningFa: 'پایان محتوم رنج‌های کهنه؛ خورشید از پس کوه‌ها در حال طلوع است و دشوارترین منزل به پایان رسیده.',
    reversedMeaningFa: 'تجدید حیات پس از دوران سخت، ایستادن دوباره بر پاها و التیام زخم‌های گذشته.',
    keywordsFa: ['پایان رنج', 'طلوع خورشید نو', 'رستاخیز پس از دشواری', 'آغاز دوباره']
  },
  swords_page: {
    nameFa: 'پیک شمشیر (پژوهشگر حقیقت و تیزهوشی)',
    nameEn: 'Page of Swords',
    uprightMeaningFa: 'کنجکاوی فکری، حق‌جویی، شهامت در بیان اندیشه و هوشیاری در برابر رویدادها.',
    reversedMeaningFa: 'زبان گزنده، تجسس در امور دیگران یا سخنان بی‌ملاحظه.',
    keywordsFa: ['حق‌جویی', 'تیزهوشی', 'کنجکاوی ذهنی', 'صراحت کلام']
  },
  swords_knight: {
    nameFa: 'شوالیه شمشیر (تاختن حقیقت و اراده قاطع)',
    nameEn: 'Knight of Swords',
    uprightMeaningFa: 'حرکت سریع به سوی هدف، دفاع سرسختانه از حقیقت و تصمیم‌گیری قاطع بدون تزلزل.',
    reversedMeaningFa: 'پرخاشگری کلامی، شتاب‌زدگی نسنجیده یا ندیدن عواطف دیگران در مسیر منطق.',
    keywordsFa: ['اراده قاطع', 'تاختن حقیقت', 'منطق شفاف', 'شجاعت در سخن']
  },
  swords_queen: {
    nameFa: 'ملکه شمشیر (بانوی خرد صریح و بصیرت)',
    nameEn: 'Queen of Swords',
    uprightMeaningFa: 'بصیرت نافذ، داوری مستقل، توانایی دیدن فراتر از چاپلوسی‌ها و ایستادگی با وقار.',
    reversedMeaningFa: 'سردی عاطفی، قضاوت‌های تلخ و گزنده یا ناتوانی در پذیرش مهر دیگران.',
    keywordsFa: ['بصیرت نافذ', 'صراحت خردمندانه', 'استقلال باوقار', 'حقیقت‌گرایی']
  },
  swords_king: {
    nameFa: 'پادشاه شمشیر (فرمانروای عدالت و خرد مطلق)',
    nameEn: 'King of Swords',
    uprightMeaningFa: 'اقتدار عقلانی، عدالت بی‌طرفانه، تصمیم‌گیری حکیمانه و تسلط بر استدلال و حکمت.',
    reversedMeaningFa: 'سلطه‌گری فکری، استبداد رأی یا بیرحمی در اجرای قوانین خشک.',
    keywordsFa: ['عدالت بی‌طرف', 'خرد مطلق', 'اقتدار فکری', 'حکمت و انصاف']
  },

  // Pentacles (سکه‌ها / پنج‌پرها - عنصر خاک و ماده)
  pentacles_ace: {
    nameFa: 'تک سکه (بذر برکت و فرصت مادی نو)',
    nameEn: 'Ace of Pentacles',
    uprightMeaningFa: 'فرصت مادی تازه، گشایش مالی، سلامتی جسمانی و بذری پربار برای آسایش و رونق.',
    reversedMeaningFa: 'فرصت از دست رفته، سرمایه‌گذاری پرریسک یا دغدغه‌های مادی حل‌نشده.',
    keywordsFa: ['بذر برکت', 'رونق مادی', 'پایداری زمینی', 'فرصت زرین']
  },
  pentacles_2: {
    nameFa: 'دو سکه (توازن در چرخه‌های زندگی)',
    nameEn: 'Two of Pentacles',
    uprightMeaningFa: 'مدیریت اولویت‌ها، انعطاف‌پذیری در نوسانات زندگی و بازیگوشی در حفظ تعادل کار و استراحت.',
    reversedMeaningFa: 'بی‌نظمی در هزینه‌ها، آشفتگی ناشی از چندشغلگی یا فرسودگی در حفظ تعادل.',
    keywordsFa: ['تعادل پویا', 'انعطاف در نوسان', 'مدیریت اولویت‌ها', 'سازگاری']
  },
  pentacles_3: {
    nameFa: 'سه سکه (همدلی در ساختن و استادی فن)',
    nameEn: 'Three of Pentacles',
    uprightMeaningFa: 'همکاری گروهی ثمربخش، مهارت‌آموزی، تقدیر از تخصص و ساختن بنیانی استوار با دیگران.',
    reversedMeaningFa: 'عدم هماهنگی در تیم، نادیده گرفتن استانداردهای کیفی یا مشاجره بر سر تقسیم کار.',
    keywordsFa: ['هنر و استادی', 'همکاری ثمربخش', 'ساختن بنیان', 'تحسین مهارت']
  },
  pentacles_4: {
    nameFa: 'چهار سکه (حفظ امنیت و رهایی از بخل)',
    nameEn: 'Four of Pentacles',
    uprightMeaningFa: 'تثبیت دارایی‌ها، حراست از دستاوردها، همراه با هشدار برای دوری از خست و بخل مادی و احساسی.',
    reversedMeaningFa: 'رهایی از هراس بی‌پولی، بخشندگی کریمانه یا برعکس، ولخرجی بی‌حساب.',
    keywordsFa: ['ثبات مادی', 'حراست از منابع', 'بخشندگی حکیمانه', 'رهایی از انقباض']
  },
  pentacles_5: {
    nameFa: 'پنج سکه (امید در تنگنا و گرمای پناهگاه)',
    nameEn: 'Five of Pentacles',
    uprightMeaningFa: 'دوران دشواری مادی یا احساس انزوا؛ پنجره‌های روشن پناهگاه در چند قدمی شماست، طلب یاری کنید.',
    reversedMeaningFa: 'گشایش پس از تنگی، بازگشت رونق و احساس تعلق دوباره به جامعه.',
    keywordsFa: ['پایداری در آزمون', 'امید در سختی', 'پناهگاه معنوی', 'گشایش روزی']
  },
  pentacles_6: {
    nameFa: 'شش سکه (کرم، بخشش و ترازوی داد و دهش)',
    nameEn: 'Six of Pentacles',
    uprightMeaningFa: 'داد و دهش سخاوتمندانه، جریان دوسویه برکت، کمک به نیازمندان و پذیرش متواضعانه یاری.',
    reversedMeaningFa: 'بدهی‌های مالی، کمک مشروط به منت‌گذاری یا نابرابری در توزیع منابع.',
    keywordsFa: ['سخاوت و کرم', 'جریان برکت', 'انصاف در دهش', 'همیاری متقابل']
  },
  pentacles_7: {
    nameFa: 'هفت سکه (صبر باغبانی و ارزیابی حاصل)',
    nameEn: 'Seven of Pentacles',
    uprightMeaningFa: 'درنگ برای مشاهده ثمرات رنج‌ها، شکیبایی تا زمان برداشت محصول و ارزیابی عاقلانه بازده تلاش‌ها.',
    reversedMeaningFa: 'ناشکیبایی در به بار نشستن تلاش‌ها، سرمایه‌گذاری روی زمین نامساعد یا دلسردی زودهنگام.',
    keywordsFa: ['شکیبایی باغبانی', 'ارزیابی محصول', 'پاداش پشتکار', 'امید به باروری']
  },
  pentacles_8: {
    nameFa: 'هشت سکه (استادی در کار و تمرکز خستگی‌ناپذیر)',
    nameEn: 'Eight of Pentacles',
    uprightMeaningFa: 'دقت در جزئیات، پشتکار در یادگیری، صیقل دادن مهارت‌ها و تلاش خالصانه برای ارائه بهترین کار.',
    reversedMeaningFa: 'بی‌دقتی، دلزدگی از تمرین‌های مکرر یا تلاش برای میانبرهای غیراصولی.',
    keywordsFa: ['استادی و تخصص', 'تلاش خالصانه', 'صیقل دادن مهارت', 'تعهد به کیفیت']
  },
  pentacles_9: {
    nameFa: 'نه سکه (استقلال، رفاه و آرامش باوقار)',
    nameEn: 'Nine of Pentacles',
    uprightMeaningFa: 'استقلال مالی، آرامش در باغ دستاوردها، لذت بردن از دسترنج حلال با عزت و متانت.',
    reversedMeaningFa: 'تکیه بیش از حد به مادیات، تنهایی در اوج دارایی یا آسیب‌پذیری ناشی از تظاهر.',
    keywordsFa: ['استقلال باوقار', 'آسایش درونی', 'ثمردهی رنج‌ها', 'عزت نفس']
  },
  pentacles_10: {
    nameFa: 'ده سکه (میراث ماندگار و برکت نسل‌ها)',
    nameEn: 'Ten of Pentacles',
    uprightMeaningFa: 'ثبات دیرپا، برکت خانوادگی، میراث ارزشمند معنوی و مادی و آسایش خاطر برای آینده.',
    reversedMeaningFa: 'اختلافات بر سر ارث و دارایی، تزلزل در بنیان سنتی یا بارهای سنگین خانوادگی.',
    keywordsFa: ['میراث ماندگار', 'برکت پایدار', 'آرامش نسل‌ها', 'ریشه‌داری']
  },
  pentacles_page: {
    nameFa: 'پیک سکه (دانش‌پژوه وفادار و بذرپاش آگاهی)',
    nameEn: 'Page of Pentacles',
    uprightMeaningFa: 'یادگیری متعهدانه، آمادگی برای کسب مهارت‌های عملی، آغاز فرصتی شغلی یا تحصیلی نویدبخش.',
    reversedMeaningFa: 'اهمال‌کاری، رویاپردازی بدون عمل مادی یا عدم تمرکز بر یادگیری اصول پایه.',
    keywordsFa: ['یادگیری عملی', 'بذر فرصت', 'اشتیاق به کار', 'صداقت در خدمت']
  },
  pentacles_knight: {
    nameFa: 'شوالیه سکه (سوارکار صبور، استوار و قابل اتکا)',
    nameEn: 'Knight of Pentacles',
    uprightMeaningFa: 'پشتکار آهنین، قابلیت اتکای کامل، وظیفه‌شناسی و پیمودن آرام و مطمئن مسیر تا فتح قله.',
    reversedMeaningFa: 'لجاجت، کندی افراطی، یکنواختی کسالت‌بار یا غفلت از زیبایی‌های مسیر.',
    keywordsFa: ['پشتکار آهنین', 'اتکاپذیری بالا', 'وفاداری عملی', 'پیشروی مطمئن']
  },
  pentacles_queen: {
    nameFa: 'ملکه سکه (بانوی سخاوت، کاشانه و برکت زمین)',
    nameEn: 'Queen of Pentacles',
    uprightMeaningFa: 'کدبانویی خردمند، مراقبت جسمانی و عاطفی از عزیزان، پیوند گرم با طبیعت و آسایش‌بخشی به همگان.',
    reversedMeaningFa: 'غرق شدن در دلشوره‌های مادی، بخل یا غفلت از سلامت و آسایش تن خویش.',
    keywordsFa: ['برکت و سخاوت', 'کاشانه گرم', 'مراقبت مهربان', 'صلح با ماده']
  },
  pentacles_king: {
    nameFa: 'پادشاه سکه (فرمانروای توانگری و پایداری)',
    nameEn: 'King of Pentacles',
    uprightMeaningFa: 'حکمرانی مطمئن، استادی در آبادانی، سخاوت بزرگوارانه و فراهم کردن آرامش و امنیت پایدار.',
    reversedMeaningFa: 'مادی‌گرایی افراطی، قضاوت انسان‌ها بر پایه ثروت یا سوءمدیریت منابع.',
    keywordsFa: ['توانگری اصیل', 'استادی در آبادانی', 'ثبات و امنیت', 'کرم و بزرگی']
  }
};

/**
 * Returns localized name for a Zodiac sign.
 */
export function getLocalizedZodiacName(sign: string, locale: string = 'fa'): string {
  if (!sign) return locale === 'fa' ? 'نشان نامشخص' : 'Unspecified Sign';
  const match = ZODIAC_LOCALIZATION[sign];
  if (!match) return sign;
  return locale === 'fa' ? match.name : match.englishName;
}

/**
 * Returns localized name for a Tarot card.
 */
export function getLocalizedTarotCardName(card: { id?: string; name?: string }, locale: string = 'fa'): string {
  if (!card) return locale === 'fa' ? 'کارت تاروت' : 'Tarot Card';
  if (locale !== 'fa') return card.name || 'Tarot Card';
  
  // Try by id first
  if (card.id && TAROT_LOCALIZATION[card.id]) {
    return TAROT_LOCALIZATION[card.id].nameFa;
  }
  
  // Try matching by English name
  const found = Object.values(TAROT_LOCALIZATION).find(
    (c) => c.nameEn.toLowerCase() === card.name?.toLowerCase()
  );
  if (found) return found.nameFa;

  return card.name || 'کارت تاروت';
}

export interface FullyLocalizedTarotCard {
  id?: string | number;
  name?: string;
  localizedName: string;
  localizedMeaning: string;
  localizedKeywords: string[];
  localizedDescription: string;
  uprightMeaning?: string;
  reversedMeaning?: string;
  keywords?: string[];
  isReversed?: boolean;
  positionName?: string;
  arcana?: string;
  suit?: string;
  element?: string;
  description?: string;
  image?: string;
  symbolism?: string;
  astrology?: string;
}

/**
 * Returns a fully localized representation of a tarot card.
 */
export function getLocalizedTarotCard(
  cardOrName: string | {
    id?: string | number;
    name?: string;
    description?: string;
    uprightMeaning?: string;
    reversedMeaning?: string;
    keywords?: string[];
    isReversed?: boolean;
    positionName?: string;
    arcana?: string;
    suit?: string;
    element?: string;
    image?: string;
    symbolism?: string;
    astrology?: string;
  },
  locale: string = 'fa'
): FullyLocalizedTarotCard {
  const defaultCard: FullyLocalizedTarotCard = {
    localizedName: 'Tarot Card',
    localizedMeaning: '',
    localizedKeywords: [],
    localizedDescription: ''
  };
  if (!cardOrName) return defaultCard;
  const card = typeof cardOrName === 'string' ? { name: cardOrName } : cardOrName;
  const isFa = locale === 'fa';

  let loc = card.id ? TAROT_LOCALIZATION[String(card.id)] : undefined;
  if (!loc && card.name) {
    loc = Object.values(TAROT_LOCALIZATION).find(
      (c) => c.nameEn.toLowerCase() === card.name?.toLowerCase()
    );
  }

  if (!isFa) {
    return {
      ...card,
      localizedName: card.name || 'Tarot Card',
      localizedMeaning: card.isReversed ? (card.reversedMeaning || '') : (card.uprightMeaning || ''),
      localizedKeywords: card.keywords || [],
      localizedDescription: card.description || card.uprightMeaning || ''
    };
  }

  if (!loc) {
    return {
      ...card,
      localizedName: card.name || 'کارت تاروت',
      localizedMeaning: card.isReversed ? (card.reversedMeaning || '') : (card.uprightMeaning || ''),
      localizedKeywords: card.keywords || [],
      localizedDescription: card.description || card.uprightMeaning || ''
    };
  }

  return {
    ...card,
    localizedName: loc.nameFa,
    localizedMeaning: card.isReversed ? loc.reversedMeaningFa : loc.uprightMeaningFa,
    localizedKeywords: loc.keywordsFa,
    localizedDescription: loc.uprightMeaningFa,
    keywords: loc.keywordsFa,
    uprightMeaning: loc.uprightMeaningFa,
    reversedMeaning: loc.reversedMeaningFa
  };
}

/**
 * Returns localized element name.
 */
export function getLocalizedElementName(element: string, locale: string = 'fa'): string {
  if (!element) return locale === 'fa' ? 'اثیر' : 'Ether';
  const match = ELEMENT_LOCALIZATION[element];
  if (!match) return element;
  return locale === 'fa' ? match.fa : match.en;
}

/**
 * Returns localized planet name.
 */
export function getLocalizedPlanetName(planet: string, locale: string = 'fa'): string {
  if (!planet) return planet;
  const match = PLANET_LOCALIZATION[planet];
  if (!match) return planet;
  return locale === 'fa' ? match.fa : match.en;
}
