// ============================================================
// إعدادات موقع د. محمد ممدوح أبو شادي (د. محمد شادي)
// Dr. Mohamed Mamdouh Aboshady (Dr. Mohamed Shady) — Site Config
// متوافق مع ضوابط نقابة الأطباء والعلاج الحر في مصر
// ============================================================

window.SITE_CONFIG = {
  // 1. البيانات الأساسية والهوية (بدون مبالغات أو ألقاب غير مسجلة)
  doctor: {
    nameAr: "د. محمد شادي",
    fullNameAr: "د. محمد ممدوح أبو شادي",
    nameEn: "Dr. Mohamed Shady",
    fullNameEn: "Dr. Mohamed Mamdouh Aboshady, M.B., B.Ch.",
    brandTaglineAr: "مساحة آمنة للطب النفسي المبني على الدليل العلمي",
    brandTaglineEn: "A Safe Space for Evidence-Based Psychiatry",
    titleAr: "طبيب مقيم بالطب النفسي — مستشفى دار الإسكندرية للاستشفاء",
    titleEn: "Psychiatry Resident — Dar El-Esteshfaa Psychiatric Hospital",
    shortBioAr:
      "أعرف أن أخذ خطوة طلب المساعدة النفسية قد يكون صعباً ومصحوباً بتردد أو تساؤلات كثيرة. أعمل طبيباً مقيماً بالطب النفسي في مستشفى دار الإسكندرية للاستشفاء (العيادات الخارجية، القسم الداخلي، والاستشارات الأونلاين تحت الإشراف الاستشاري)، وأحرص على الاستماع إليك بهدوء وشرح خطتك العلاجية بوضوح وسرية تامة.",
    shortBioEn:
      "Taking the first step toward mental health care can feel overwhelming. As a full-time Psychiatry Resident at Dar El-Esteshfaa Psychiatric Hospital in Alexandria (outpatient, inpatient, and tele-psychiatry under consultant oversight), I focus on calm, judgment-free listening and clear, evidence-based care.",
    photoUrl: "assets/doctor-photo.jpg",
    licenseNoteAr: "ترخيص مزاولة مهنة الطب — وزارة الصحة المصرية (رقم القيد: 368645)",
    licenseNoteEn: "Full Medical License — Ministry of Health & Population, Egypt (Reg. No. 368645)",
  },

  // 2. شريط المؤشرات الموثّقة (Eye-catching & 100% accurate — no overstatements)
  trustHighlights: [
    {
      badgeAr: "الزمالة البريطانية",
      badgeEn: "UK Royal College",
      titleAr: "MRCPsych (Paper A & B)",
      titleEn: "MRCPsych Paper A & B Passed",
      subAr: "اجتياز الاختبارات التحريرية للكلية الملكية للأطباء النفسيين – المملكة المتحدة",
      subEn: "Passed Written Exams – Royal College of Psychiatrists, UK (2025 & 2026)",
    },
    {
      badgeAr: "تدريب دولي معتمد",
      badgeEn: "Harvard CME",
      titleAr: "Harvard Medical School (GPM)",
      titleEn: "Harvard Medical School (GPM)",
      subAr: "شهادة تدريبية في الإدارة النفسية العامة لاضطراب الشخصية الحدية",
      subEn: "Certified in General Psychiatric Management for Borderline Personality Disorder",
    },
    {
      badgeAr: "جوائز وبحث علمي",
      badgeEn: "Awards & Research",
      titleAr: "جائزتان علميتان (٢٠٢٥ – ٢٠٢٦)",
      titleEn: "2 Clinical & Research Awards",
      subAr: "المركز الثاني في مؤتمر الإسكندرية الدولي للطب النفسي وجائزة عرض بحثي في مؤتمر WPA",
      subEn: "2nd Place Alex Int. Psychiatry Conf. (2026) & WPA Regional Congress Poster Award (2025)",
    },
    {
      badgeAr: "الترخيص الطبي",
      badgeEn: "Medical Licensure",
      titleAr: "مرخّص من وزارة الصحة المصرية",
      titleEn: "MOHP License #368645",
      subAr: "بكالوريوس الطب والجراحة (جامعة الإسكندرية) — ترخيص مزاولة رقم 368645",
      subEn: "M.B., B.Ch. Alexandria University • Full Egyptian Medical License",
    },
  ],

  // 3. بيانات العيادة والمواعيد (مرتبطة بجدول Google Calendar الحقيقي)
  clinic: {
    hospitalAr: "مستشفى دار الإسكندرية للاستشفاء للطب النفسي – العيادات الخارجية",
    hospitalEn: "Dar El-Esteshfaa Psychiatric Hospital – Outpatient Clinic",
    cityAr: "الإسكندرية، مصر",
    cityEn: "Alexandria, Egypt",
    hoursAr: "يومياً عدا الثلاثاء والأربعاء | ٤:٠٠ م – ٩:٠٠ م (بتوقيت القاهرة)",
    hoursEn: "Daily except Tuesday & Wednesday | 4:00 PM – 9:00 PM (Cairo Time)",
    durationsAr: "مدة الكشف: ٦٠ دقيقة • مدة الاستشارة (المتابعة): ٣٠ دقيقة",
    durationsEn: "Initial Visit: 60 min • Follow-up Consultation: 30 min",
    advanceNoticeAr: "الحجز قبل الموعد بـ ٢٤ ساعة على الأقل",
    advanceNoticeEn: "Minimum 24 hours advance notice",
    onlineNoteAr: "يُرسل رابط Google Meet الخاص على الواتساب قبل الجلسة بـ ٣٠ دقيقة تقريباً",
    onlineNoteEn: "Private Google Meet link sent via WhatsApp ~30 minutes before your session",

    bookingShortUrl: "https://calendar.app.google/BsQ7FNe6WHo86dit5",
    bookingEmbedUrl:
      "https://calendar.google.com/calendar/appointments/schedules/AcZssZ0u-6b7IzG0xr_D8f3-HzFHrQhs11335qrdpa1mSbkfvwmz7lnuBzQOqV5-b6M0vwJbnW6WFoc8?gv=true",

    whatsappNumberDisplay: "01211621614",
    whatsappInternational: "201211621614",
    whatsappUrl: "https://wa.me/201211621614",
    emergencyPhone: "035454103",
    email: "mhmdshady97@gmail.com",
  },

  // 4. روابط السوشيال ميديا (تظهر تلقائياً في الموقع وفي صفحة Linktree)
  // أي رابط تتركه فارغاً "" يختفي تلقائياً حتى تكون جاهزاً لتفعيله
  socials: [
    {
      id: "linkedin",
      nameAr: "لينكدإن (LinkedIn)",
      nameEn: "LinkedIn",
      handleAr: "linkedin.com/in/mhmdshady",
      handleEn: "linkedin.com/in/mhmdshady",
      url: "https://www.linkedin.com/in/mhmdshady/",
      icon: "linkedin",
      accent: "#0A66C2",
      featuredInLinktree: true,
    },
    {
      id: "instagram",
      nameAr: "إنستغرام (Instagram)",
      nameEn: "Instagram",
      handleAr: "توعية نفسية يومية وريلز مبسّطة",
      handleEn: "Daily Mental Health Reels & Tips",
      url: "https://www.instagram.com/",
      icon: "instagram",
      accent: "#C13584",
      featuredInLinktree: true,
    },
    {
      id: "facebook",
      nameAr: "فيسبوك (Facebook)",
      nameEn: "Facebook",
      handleAr: "مقالات وتوعية للمرضى والأسر في مصر",
      handleEn: "Articles & Family Psychoeducation",
      url: "https://www.facebook.com/",
      icon: "facebook",
      accent: "#1877F2",
      featuredInLinktree: true,
    },
    {
      id: "tiktok",
      nameAr: "تيك توك (TikTok)",
      nameEn: "TikTok",
      handleAr: "فيديوهات قصيرة مبسّطة عن الصحة النفسية",
      handleEn: "Short Evidence-Based Mental Health Clips",
      url: "https://www.tiktok.com/",
      icon: "tiktok",
      accent: "#111111",
      featuredInLinktree: true,
    },
    {
      id: "youtube",
      nameAr: "يوتيوب (YouTube)",
      nameEn: "YouTube",
      handleAr: "شرح هادئ وموثّق للاضطرابات والعلاج النفسي",
      handleEn: "In-Depth Mental Health Talks",
      url: "https://www.youtube.com/",
      icon: "youtube",
      accent: "#FF0000",
      featuredInLinktree: true,
    },
  ],

  // 5. المؤهلات والخبرات الإكلينيكية والجوائز (دقيقة ١٠٠٪ وفق أحدث سيرة ذاتية نوفمبر ٢٠٢٦)
  credentials: {
    qualificationsAr: [
      "بكالوريوس الطب والجراحة (M.B., B.Ch.) — كلية الطب، جامعة الإسكندرية (ديسمبر ٢٠٢٣)",
      "ترخيص مزاولة مهنة الطب — وزارة الصحة المصرية (رقم القيد: 368645) واجتياز اختبار مزاولة المهنة المصري (EMLE)",
      "اجتياز الاختبارات التحريرية للزمالة البريطانية للطب النفسي: MRCPsych Paper A (أغسطس ٢٠٢٥) و MRCPsych Paper B (نوفمبر ٢٠٢٦) — الكلية الملكية للأطباء النفسيين، المملكة المتحدة",
      "شهادة تدريبية معتمدة من كلية طب هارفارد (Harvard Medical School) في الإدارة النفسية العامة لاضطراب الشخصية الحدية (GPM – 8 ساعات تعليم طبي مستمر)",
      "دورة تشخيص الاضطرابات النفسية والنمائية وفقاً لـ ICD-11 — مركز كولومبيا ومنظمة الصحة العالمية (Columbia-WHO)",
      "برنامج مبادئ وممارسات البحث الإكلينيكي (IPPCR) — المعاهد الوطنية الأمريكية للصحة (NIH)",
    ],
    qualificationsEn: [
      "M.B., B.Ch. — Faculty of Medicine, Alexandria University (Dec 2023)",
      "Full Medical License (Reg. No. 368645) — Ministry of Health & Population, Egypt • EMLE Passed (Nov 2024)",
      "Passed MRCPsych Written Exams: Paper A (Aug 2025) & Paper B (Nov 2026) — Royal College of Psychiatrists, UK",
      "Certified in General Psychiatric Management (GPM) for Borderline Personality Disorder — Harvard Medical School (8.00 AMA PRA Credits)",
      "ICD-11 Diagnostic Requirements Training — Columbia-WHO Center for Global Mental Health (2023)",
      "Introduction to the Principles & Practice of Clinical Research (IPPCR) — National Institutes of Health (NIH), USA",
    ],
    experienceAr: [
      "طبيب مقيم بالطب النفسي بدوام كامل — مستشفى دار الإسكندرية للاستشفاء للطب النفسي (العيادات الخارجية، الاستشارات الأونلاين، والقسم الداخلي الحاد تحت الإشراف الاستشاري، منذ نوفمبر ٢٠٢٤ حتى الآن)",
      "منسّق برنامج التدريب الإكلينيكي (Clinical Shadowing Programme) بمستشفى دار الاستشفاء لتدريب أطباء الامتياز وطلاب الطب على أخذ التاريخ المرضي وفحص الحالة العقلية (MSE)",
      "فترة تدريب إكلينيكي بالعيادات الخارجية والأونلاين في عيادة د. أحمد الشعشاعي للطب النفسي بالإسكندرية (يوليو – أكتوبر ٢٠٢٥) تحت إشراف الاستشاري",
      "فترة تدريب الامتياز الإلزامي بمستشفيات جامعة الإسكندرية ومستشفى المعمورة للطب النفسي (مارس ٢٠٢٤ – فبراير ٢٠٢٥)، وملاحظة إكلينيكية بمستشفى الحضرة الجامعي (ناريمان)",
      "جائزة المركز الثاني في مسابقة أ.د. عادل الشعشاعي للتميز الإكلينيكي — مؤتمر الإسكندرية الدولي الحادي والعشرون للطب النفسي (يوليو ٢٠٢٦)",
      "جائزة أفضل عرض بحثي (باحث أول) — المؤتمر الإقليمي للجمعية العالمية للطب النفسي (WPA، الإسكندرية ٢٠٢٥) حول ترشيد وصف مضادات الذهان في حالات الأرق",
    ],
    experienceEn: [
      "Full-Time Psychiatry Resident — Dar El-Esteshfaa Psychiatric Hospital, Alexandria (Adult outpatient clinics, tele-psychiatry & acute inpatient care under consultant oversight, Nov 2024 – Present)",
      "Coordinator of the Hospital's Clinical Shadowing Programme (Jan 2025 – Present), mentoring interns & medical students in history-taking and Mental State Examination (MSE)",
      "Clinical Attachment in Outpatient & Tele-Psychiatry — ElSheshai Psychiatric Clinic, Alexandria (Jul – Oct 2025) under Consultant Psychiatrist Dr. Ahmed Elsheshai",
      "House Officer — Alexandria Main University Hospitals & Mamoura Psychiatric Hospital (Mar 2024 – Feb 2025); Clinical Observer at El Hadara University Hospital (2023–2024)",
      "2nd Place Award — Prof. Adel Elsheshai Clinical Excellence Competition, 21st Alexandria International Psychiatry Conference (Jul 2026)",
      "First-Author Poster Presentation Award — World Psychiatric Association (WPA) Regional Congress, Alexandria (Apr 2025) on off-label antipsychotic prescribing in insomnia",
    ],
    membershipsAr: [
      "الكلية الملكية للأطباء النفسيين – المملكة المتحدة (مرشّح لاختبارات الزمالة – Exam Candidate)",
      "الجمعية الأمريكية للطب النفسي (APA)",
      "الشبكة العالمية للممارسة الإكلينيكية لمنظمة الصحة العالمية (WHO-GCPN)",
      "الأكاديمية الأمريكية للطب النفسي للأطفال والمراهقين (AACAP)",
      "الأكاديمية الأمريكية لطب الإدمان النفسي (AAAP)",
    ],
    membershipsEn: [
      "Royal College of Psychiatrists, UK (Exam Candidate)",
      "American Psychiatric Association (APA)",
      "WHO Global Clinical Practice Network (GCPN)",
      "American Academy of Child and Adolescent Psychiatry (AACAP)",
      "American Academy of Addiction Psychiatry (AAAP)",
    ],
  },

  // 6. الحالات التي نساعد في تقييمها ومتابعتها (تستهدف احتياجات المريض المصري بلغة واضحة وغير وصمية)
  conditions: [
    {
      titleAr: "الاكتئاب واضطرابات المزاج",
      titleEn: "Depression & Mood Disorders",
      descAr: "تقييم ومتابعة الاكتئاب الجسيم (MDD)، فقدان الشغف، واضطراب ثنائي القطب بخطة علمية متدرجة.",
      descEn: "Assessment and structured follow-up for Major Depressive Disorder (MDD) and Bipolar Disorder.",
    },
    {
      titleAr: "القلق ونوبات الهلع والوسواس القهري",
      titleEn: "Anxiety, Panic & OCD",
      descAr: "التعامل العلمي مع القلق المعمم، نوبات الهلع المفاجئة، والأفكار أو الطقوس الوسواسية (OCD).",
      descEn: "Evidence-based care for Generalized Anxiety, Panic Attacks, and Obsessive-Compulsive Disorder.",
    },
    {
      titleAr: "اضطرابات الشخصية والشخصية الحدية",
      titleEn: "Personality Disorders & BPD",
      descAr: "تقييم دقيق وإدارة إكلينيكية منظمة لاضطراب الشخصية الحدية (BPD) وفق منهج GPM المعتمد من هارفارد.",
      descEn: "Structured assessment and care for Borderline Personality Disorder using Harvard's GPM framework.",
    },
    {
      titleAr: "اضطرابات النوم والأرق",
      titleEn: "Insomnia & Sleep Difficulties",
      descAr: "فهم الأسباب النفسية والطبية للأرق مع التركيز على الحلول الآمنة وترشيد استخدام الأدوية.",
      descEn: "Evaluating underlying causes of insomnia with an emphasis on safe, evidence-based prescribing.",
    },
    {
      titleAr: "الاضطرابات الذهانية والمتابعة الدقيقة",
      titleEn: "Psychotic Disorders & Continuity of Care",
      descAr: "تقييم ومتابعة الفصام والاضطرابات الذهانية بالتنسيق مع القسم الداخلي وفريق الاستشاريين بالمستشفى.",
      descEn: "Careful monitoring for schizophrenia and psychotic conditions within the hospital's consultant-led team.",
    },
    {
      titleAr: "مراجعة الخطة الدوائية والمتابعة الدورية",
      titleEn: "Medication Review & Follow-Up",
      descAr: "تقييم الاستجابة للعلاج الحالي، متابعة الأعراض الجانبية، والإجابة بوضوح عن كل تساؤلاتك.",
      descEn: "Structured treatment response reviews, side-effect monitoring, and clear patient education.",
    },
  ],

  // 7. الخدمات العلاجية
  services: [
    {
      icon: "clipboard",
      badgeAr: "٦٠ دقيقة",
      badgeEn: "60 min",
      titleAr: "الكشف النفسي الأول الشامل",
      titleEn: "Initial Psychiatric Evaluation",
      descAr:
        "جلسة تقييم متأنية لمدة ٦٠ دقيقة لفهم الأعراض والتاريخ المرضي وشرح التشخيص والخطة العلاجية بوضوح.",
      descEn:
        "A dedicated 60-minute assessment to understand your history and build a clear, individualized care plan.",
    },
    {
      icon: "refresh",
      badgeAr: "٣٠ دقيقة",
      badgeEn: "30 min",
      titleAr: "جلسات الاستشارة والمتابعة",
      titleEn: "Follow-Up Consultations",
      descAr:
        "متابعة منتظمة لمدة ٣٠ دقيقة لتقييم التحسن، مراجعة الاستجابة للعلاج، وضبط الخطة العلاجية بأمان.",
      descEn:
        "Structured 30-minute follow-ups to track progress, review medication response, and adjust safely.",
    },
    {
      icon: "clinic",
      badgeAr: "حضوري",
      badgeEn: "In-Person",
      titleAr: "العيادات الخارجية — الإسكندرية",
      titleEn: "Outpatient Clinic — Alexandria",
      descAr:
        "داخل مستشفى دار الإسكندرية للاستشفاء للطب النفسي في بيئة طبية مرخّصة تحفظ خصوصيتك وكرامتك.",
      descEn:
        "At Dar El-Esteshfaa Psychiatric Hospital in a licensed, calm, and confidential clinical setting.",
    },
    {
      icon: "video",
      badgeAr: "أونلاين",
      badgeEn: "Online",
      titleAr: "الاستشارات الأونلاين السرية",
      titleEn: "Confidential Tele-Psychiatry",
      descAr:
        "عبر Google Meet برابط خاص يُرسل على الواتساب قبل الموعد بـ ٣٠ دقيقة — للمرضى داخل وخارج مصر.",
      descEn:
        "Private Google Meet sessions with your link sent via WhatsApp ~30 minutes before start time.",
    },
  ],

  // 8. ماذا يحدث في أول جلسة؟ (إزالة رهبة الزيارة الأولى لدى المريض المصري)
  firstVisitSteps: [
    {
      step: "٠١",
      stepEn: "01",
      titleAr: "استماع هادئ بدون أحكام",
      titleEn: "Calm, Judgment-Free Listening",
      descAr:
        "نبدأ بسماع قصتك كما تحب أن تحكيها، في بيئة تحترم خصوصيتك وخلفيتك الثقافية دون استعجال أو لوم.",
      descEn:
        "We begin by listening to your story at your own pace in a private, respectful space without rush or stigma.",
    },
    {
      step: "٠٢",
      stepEn: "02",
      titleAr: "تقييم علمي وشرح مبسّط",
      titleEn: "Clear Clinical Assessment",
      descAr:
        "نرتّب الأعراض والتاريخ الطبي وفق المعايير العالمية (DSM-5 / ICD-11) وأشرح لك الصورة بلغة عربية واضحة.",
      descEn:
        "Symptoms and medical history are carefully evaluated using DSM-5 / ICD-11 standards and explained plainly.",
    },
    {
      step: "٠٣",
      stepEn: "03",
      titleAr: "خطة علاجية تشاركية وواضحة",
      titleEn: "Collaborative Treatment Plan",
      descAr:
        "نناقش معاً الخيارات المتاحة (علاج نفسي، تعديل نمط حياة، أو دواء عند الحاجة الطبية) بخطوات متابعة مفهومة.",
      descEn:
        "Together we review options—psychotherapy, lifestyle steps, or medication when clinically indicated—with clear follow-up.",
    },
  ],

  // 9. الأسئلة الشائعة للمرضى في مصر (FAQ — إزالة المخاوف قبل الحجز)
  faqs: [
    {
      qAr: "هل بياناتي وجلساتي سرية تماماً؟",
      qEn: "Are my personal details and sessions completely confidential?",
      aAr: "نعم بالتأكيد. السرية الطبية التزام أخلاقي ومهني أساسي؛ لا يُشارك أي جزء من بياناتك أو ما يُقال في الجلسة مع أي طرف (حتى الأسرة) دون موافقتك، باستثناء الحالات القانونية الطارئة التي تهدد الحياة فقط.",
      aEn: "Yes. Medical confidentiality is a core ethical duty. Your personal details and session discussions are never shared without your consent, except in rare, acute life-threatening emergencies.",
    },
    {
      qAr: "هل زيارة الطبيب النفسي تعني بالضرورة أخذ أدوية؟ وهل الأدوية النفسية تسبب الإدمان؟",
      qEn: "Does seeing a psychiatrist always mean medication? Are psychiatric medications addictive?",
      aAr: "لا. الهدف الأول هو التقييم الدقيق وفهم الحالة؛ بعض الحالات تحتاج علاجاً نفسياً أو تعديلات في نمط الحياة فقط، وحالات أخرى تستفيد من الدواء. ومعظم الأدوية النفسية الحديثة (كمضادات الاكتئاب ومثبتات المزاج) لا تسبب الإدمان عند استخدامها وتدريجها تحت إشراف طبي.",
      aEn: "No. Every visit starts with an accurate evaluation. Many situations benefit from therapy or lifestyle changes alone; when medication is needed, most modern psychiatric treatments (such as SSRIs) are non-addictive when properly supervised.",
    },
    {
      qAr: "كيف أحصل على رابط الجلسة الأونلاين (Google Meet)؟",
      qEn: "How do I receive my online Google Meet link?",
      aAr: "للحفاظ على خصوصيتك، لا نعرض روابط الجلسات بشكل عام. بعد تأكيد الحجز، يتم إنشاء رابط خاص بجلستك وإرساله مباشرة إلى رقم الواتساب الذي سجلته قبل موعد الجلسة بـ ٣٠ دقيقة تقريباً.",
      aEn: "For privacy, meeting links are never shared publicly. A unique private Google Meet link is sent directly to your registered WhatsApp number about 30 minutes before your session.",
    },
    {
      qAr: "ما الفرق بين الكشف (٦٠ دقيقة) والاستشارة / المتابعة (٣٠ دقيقة)؟",
      qEn: "What is the difference between an initial visit (60 min) and a follow-up (30 min)?",
      aAr: "الكشف الأول (٦٠ دقيقة) مخصص للتقييم الشامل وبناء التاريخ المرضي ووضع الخطة العلاجية الأولى. أما الاستشارة / المتابعة (٣٠ دقيقة) فهي للمرضى الذين سبق تقييمهم لمتابعة التحسن وضبط الخطة العلاجية.",
      aEn: "The 60-minute initial visit covers full clinical evaluation and treatment planning. The 30-minute follow-up is for existing patients to review progress and adjust care.",
    },
    {
      qAr: "ماذا أفعل في حالة الطوارئ النفسية؟",
      qEn: "What should I do in a psychiatric emergency?",
      aAr: "الحجز الأونلاين مخصص للعيادات الخارجية المجدولة فقط (يتطلب الحجز قبل ٢٤ ساعة). في أي حالة طارئة أو أفكار لإيذاء النفس، يُرجى التوجه فوراً لأقرب قسم طوارئ أو الاتصال على رقم طوارئ المستشفى: 035454103.",
      aEn: "Online booking is strictly for scheduled outpatient appointments (24h advance notice). For urgent crises or self-harm thoughts, please go immediately to the nearest emergency room or call the hospital emergency line: 035454103.",
    },
  ],

  // 10. مقالات التوعية النفسية (تُفتح في وضع "قراءة هادئة")
  articles: [
    {
      id: "when-to-see-psychiatrist",
      categoryAr: "التوعية النفسية",
      categoryEn: "Psychoeducation",
      readTimeAr: "٣ دقائق قراءة",
      readTimeEn: "3 min read",
      titleAr: "متى تحتاج فعلاً لزيارة طبيب نفسي؟",
      titleEn: "When Should You Consider Seeing a Psychiatrist?",
      excerptAr:
        "الفرق بين الضغوط اليومية الطبيعية والأعراض التي تستحق تقييماً طبياً متخصصاً دون تأجيل أو خوف.",
      excerptEn:
        "Understanding the difference between everyday stress and symptoms that benefit from clinical support.",
      bodyAr: [
        "يمر كل إنسان بفترات من الحزن أو التوتر أو الإرهاق، وهذا جزء طبيعي من الحياة. لكن عندما تستمر الأعراض لأسابيع وتبدأ في التأثير على نومك، عملك، دراستك، أو علاقاتك اليومية، يصبح التقييم الطبي المتخصص خطوة حكيمة وليست علامة ضعف.",
        "من أبرز العلامات التي تستدعي استشارة طبيب نفسي: تغيّر مستمر في النوم أو الشهية، قلق مفرط يصعب السيطرة عليه، فقدان الشغف بالأشياء التي كانت تسعدك، نوبات هلع مفاجئة، أو صعوبة ملحوظة في التركيز واتخاذ القرارات.",
        "زيارة الطبيب النفسي لا تعني بالضرورة وصف أدوية؛ أحياناً تبدأ الخطوة الأولى بالتقييم الدقيق، الفهم الصحيح لما تمر به، وتحديد أنسب مسار سواء كان علاجاً نفسياً، تعديلاً لنمط الحياة، أو علاجاً دوائياً عند الحاجة الطبية.",
      ],
      bodyEn: [
        "Everyone experiences stress, sadness, or fatigue from time to time. However, when symptoms persist for weeks and begin interfering with sleep, work, studies, or relationships, a professional psychiatric assessment is a practical step toward recovery.",
        "Common signs include persistent changes in sleep or appetite, overwhelming anxiety, loss of interest in daily activities, panic episodes, or ongoing difficulty concentrating.",
        "Seeing a psychiatrist does not automatically mean medication—it starts with an accurate clinical understanding and choosing the right evidence-based plan together.",
      ],
    },
    {
      id: "first-visit-guide",
      categoryAr: "دليل المريض",
      categoryEn: "Patient Guide",
      readTimeAr: "٣ دقائق قراءة",
      readTimeEn: "3 min read",
      titleAr: "كيف تستعد لأول جلسة نفسية بدون توتر؟",
      titleEn: "How to Prepare for Your First Psychiatric Visit",
      excerptAr:
        "خطوات بسيطة تساعدك على الاستفادة الكاملة من الـ ٦٠ دقيقة الأولى، سواء كان الكشف حضورياً أو أونلاين.",
      excerptEn:
        "Simple tips to help you feel comfortable and get the most out of your initial 60-minute consultation.",
      bodyAr: [
        "الشعور ببعض التوتر قبل أول زيارة للعيادة النفسية أمر طبيعي تماماً. دورنا في الجلسة الأولى هو الاستماع إليك بهدوء وبناء صورة واضحة لما تمر به دون استعجال أو أحكام.",
        "لتسهيل الجلسة الأولى، يُنصح بإحضار (أو تجهيز صورة من) أي روشتات سابقة، تحاليل طبية حديثة، أو قائمة بالأدوية التي تتناولها حالياً، مع تدوين أهم نقطتين أو ثلاث تود مناقشتها.",
        "إذا كانت جلستك أونلاين عبر Google Meet، اختر غرفة هادئة تمنحك الخصوصية، واستخدم سماعة أذن إن أمكن، وتأكد من استقرار الإنترنت قبل وصول الرابط الخاص على واتساب بـ ٣٠ دقيقة.",
      ],
      bodyEn: [
        "Feeling nervous before your first appointment is completely normal. The initial 60-minute visit is designed to listen calmly and understand your story without judgment.",
        "If available, bring previous prescriptions, recent lab results, or a list of current medications, along with 2–3 main questions you would like answered.",
        "For online Google Meet sessions, choose a quiet private room, use headphones if possible, and keep WhatsApp nearby to receive your private link ~30 minutes before the session.",
      ],
    },
    {
      id: "insomnia-safe-treatment",
      categoryAr: "طب النوم والأدوية",
      categoryEn: "Sleep & Safe Prescribing",
      readTimeAr: "٤ دقائق قراءة",
      readTimeEn: "4 min read",
      titleAr: "الأرق: لماذا لا تكون المهدئات أو الأدوية العشوائية هي الحل؟",
      titleEn: "Insomnia: Why Off-Label Sedatives Aren't the First Answer",
      excerptAr:
        "نظرة علمية مبسّطة على أسباب اضطرابات النوم وكيفية علاج الأرق بأمان دون الوقوع في أخطاء دوائية شائعة.",
      excerptEn:
        "An evidence-based look at sleep disturbances and why safe, targeted treatment matters.",
      bodyAr: [
        "الأرق ليس مجرد صعوبة في النوم ليلاً؛ بل هو في كثير من الأحيان عرض لإشارة أعمق مثل القلق المزمن، الاكتئاب، اضطراب الساعة البيولوجية، أو ضغوط يومية مستمرة.",
        "من الأخطاء الشائعة اللجوء لأدوية منوّمة أو مضادات ذهان بجرعات عشوائية بغرض النوم فقط، رغم أن التوصيات العلمية العالمية تؤكد أن تقييم السبب الأصلي وتطبيق العلاج السلوكي للأرق (CBT-I) وعلاج الاضطراب الأساسي هو المسار الأكثر أماناً وفعالية على المدى الطويل.",
        "التقييم الطبي المنظم يساعدنا على اختيار أنسب وأأمن خطة تعيد لك نوماً طبيعياً ومستقراً دون آثار جانبية غير مبررة.",
      ],
      bodyEn: [
        "Insomnia is rarely just a nighttime issue—it is often a symptom of deeper factors like chronic anxiety, depression, circadian rhythm disruption, or sustained stress.",
        "A common pitfall is relying on off-label sedating medications solely for sleep. International guidelines emphasize identifying the root cause, using Cognitive Behavioral Therapy for Insomnia (CBT-I), and ensuring safe, evidence-based prescribing.",
        "A structured psychiatric evaluation helps restore natural, steady sleep without unnecessary side effects.",
      ],
    },
  ],
};
