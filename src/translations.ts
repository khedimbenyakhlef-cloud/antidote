/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = 'fr' | 'ar' | 'en' | 'de' | 'zh';

export interface TranslationDict {
  title: string;
  subTitle: string;
  desc: string;
  founderMention: string;
  foundedBy: string;
  selectDomain: string;
  samplesTitle: string;
  promptTitle: string;
  promptDesc: string;
  searchPlaceholder: string;
  btnAnalyze: string;
  btnAnalyzing: string;
  eventLogTitle: string;
  eyepieceViewport: string;
  btnInteractiveSim: string;
  btnAiMicrograph: string;
  hotspotInitialText: string;
  clearHotspot: string;
  tuningTitle: string;
  magnificationDial: string;
  focusWheel: string;
  peakFocus: string;
  irisAperture: string;
  condenserContrast: string;
  lightContrastTechnique: string;
  slideSecured: string;
  analysisSheet: string;
  classification: string;
  microMorphology: string;
  magnificationRange: string;
  keyCharacteristics: string;
  preparationTitle: string;
  academicNotes: string;
  footerText: string;
  footerFounder: string;
  aiCoreActive: string;
  stagesCount: string;
  frameworkTag: string;
  activeStatus: string;
  domains: {
    medicine: string;
    chemistry: string;
    pharmacology: string;
    physics: string;
  };
  lightModes: {
    fluorescence: { title: string; desc: string };
    brightfield: { title: string; desc: string };
    darkfield: { title: string; desc: string };
    phaseContrast: { title: string; desc: string };
    sem: { title: string; desc: string };
  };
  presets: {
    [key: string]: { name: string; category: string; summary: string };
  };
  view2D: string;
  view3D: string;
  view3DRealistic: string;
}

export const translations: Record<Language, TranslationDict> = {
  fr: {
    title: "Microscope IA",
    subTitle: "Microscope IA Lab",
    desc: "Microscopie Multi-Domaine Assistée par IA & Analyseur de Laboratoire Unifié",
    founderMention: "Ce projet innovant a été fondé par KHEDIM BENYAKHLEF dit BnyJoe",
    foundedBy: "Fondé par KHEDIM BENYAKHLEF dit BnyJoe",
    selectDomain: "Sélectionner le domaine de recherche",
    samplesTitle: "Échantillons biologiques & physiques programmés",
    promptTitle: "Générateur d'analyses micro-analytiques par IA",
    promptDesc: "Entrez n'importe quelle entité biologique, molécule, cristal, alliage ou particule pour synthétiser sa structure microscopique.",
    searchPlaceholder: "Par ex. Mitochondrie, Penicillium, Silicate, Graphène...",
    btnAnalyze: "Analyser la lame",
    btnAnalyzing: "Analyse...",
    eventLogTitle: "Journal des évènements du Labo",
    eyepieceViewport: "Oculaire de visualisation",
    btnInteractiveSim: "SIM Interactive",
    btnAiMicrograph: "Micrographie IA",
    view2D: "Vue 2D",
    view3D: "Vue 3D",
    view3DRealistic: "Vue 3D Ultra-Réaliste",
    hotspotInitialText: "Sélectez un cercle numéroté dans l'oculaire pour inspecter les sous-composants micromoléculaires.",
    clearHotspot: "Effacer",
    tuningTitle: "Réglage fin de l'optique",
    magnificationDial: "Cadran de grossissement",
    focusWheel: "Molette de mise au point",
    peakFocus: "FOCUS MAXIMUM",
    irisAperture: "Ouverture de l'iris",
    condenserContrast: "Contraste du condensateur",
    lightContrastTechnique: "Technique de contraste de lumière",
    slideSecured: "FICHE D'ANALYSE DE LAME",
    analysisSheet: "FICHE D'ANALYSE",
    classification: "Classification scientifique",
    microMorphology: "Forme Micro-Morphologique",
    magnificationRange: "Gamme de grossissement testée",
    keyCharacteristics: "Caractéristiques Microstructurales Clés",
    preparationTitle: "Protocole de préparation de la lame de microscope",
    academicNotes: "Notes académiques et références",
    footerText: "© 2026 Microscope IA Lab. Moteur de simulation de microscope multi-domaine propulsé par l'IA.",
    footerFounder: "Ce projet innovant a été fondé par KHEDIM BENYAKHLEF DIT BNYJOE",
    aiCoreActive: "Cœur d'IA",
    stagesCount: "STAGES : 04 DOMAINES GÉNÉRÉS",
    frameworkTag: "CADRE D'APPLICATION",
    activeStatus: "Actif",
    domains: {
      medicine: "Médecine",
      chemistry: "Chimie",
      pharmacology: "Pharmaco",
      physics: "Physique"
    },
    lightModes: {
      fluorescence: { title: "Microscopie à fluorescence", desc: "Émet des couleurs de fluorescence de haute intensité" },
      brightfield: { title: "Coloration sur champ clair", desc: "Lumière translucide passant directement à travers" },
      darkfield: { title: "Diffusion sur champ sombre", desc: "La lumière frappe par les côtés sur fond noir pur" },
      phaseContrast: { title: "Interférence de contraste de phase", desc: "Traduit la minceur cellulaire en gradients de luminosité" },
      sem: { title: "Topographie des gris MEB", desc: "Dimensions du micro-relief électronique à balayage" }
    },
    presets: {
      "sars-cov-2": { name: "SARS-CoV-2 Coronaviridae", category: "Virologie", summary: "Morphologie des virions enveloppés sphériques." },
      "malaria": { name: "Plasmodium falciparum", category: "Hématologie & Parasitologie", summary: "Frottis sanguinGiemsa illustrant les anneaux caractéristiques." },
      "tuberculosis": { name: "Mycobacterium tuberculosis", category: "Bactériologie", summary: "Bacilles acido-alcoolo-résistants minces en forme de bâtonnets." },
      "graphene": { name: "Couche de réseau de graphène", category: "Nanomatériaux", summary: "Brillant réseau hexagonal de carbone sp2." },
      "nacl": { name: "Réseau de chlorure de sodium (NaCl)", category: "Minéraux inorganiques", summary: "Cleavage cubique ordonné et facette face centrée." },
      "aspirin": { name: "Cristaux d'aspirine", category: "Synthèse organique", summary: "Cristaux monocliniques multicolores sous lumière polarisée." },
      "caffeine": { name: "Cristaux de caféine", category: "Alcaloïdes stimulantes", summary: "Aiguille monoclinique prismatique sous polarized light." },
      "penicillin": { name: "Penicillium Chrysogenum", category: "Antibiotiques & Mycologie", summary: "Spores de penicillium à arrangement ramifié brossé." },
      "superconductor": { name: "Supraconducteur YBCO", category: "Physique quantique", summary: "Grille d'oxyde YBCO à haute transition avec joints de grain." },
      "silicon": { name: "Défauts de silicium monocristallin", category: "Semi-conducteurs", summary: "Dislocations et vides atomiques observés sur cristal de silicium pur." }
    }
  },
  en: {
    title: "Microscope IA",
    subTitle: "Microscope IA Lab",
    desc: "AI-Powered Multi-Domain Microscopy & Unified Lab Analyzer",
    founderMention: "This innovative project was founded by KHEDIM BENYAKHLEF dit BnyJoe",
    foundedBy: "Founded by KHEDIM BENYAKHLEF dit BnyJoe",
    selectDomain: "Select Research Domain",
    samplesTitle: "Curated Biological & Physical Samples",
    promptTitle: "Micro-Analytical Prompt Generator",
    promptDesc: "Type any biological entity, molecule, crystal, alloy, or particle to synthesize its microscopic structure and report metrics.",
    searchPlaceholder: "e.g. Mitochondria, Penicillium, Silicate, Graphene...",
    btnAnalyze: "Analyze Slide",
    btnAnalyzing: "Analyzing...",
    eventLogTitle: "Laboratory Event Log",
    eyepieceViewport: "Eyepiece Viewport",
    btnInteractiveSim: "Interactive SIM",
    btnAiMicrograph: "AI Micrograph",
    view2D: "2D View",
    view3D: "3D View",
    view3DRealistic: "Ultra-Realistic 3D",
    hotspotInitialText: "Click any numbered hotspot circle inside the eyepiece view to inspect micro-molecular sub-components.",
    clearHotspot: "Clear",
    tuningTitle: "Fine Optics Tuning",
    magnificationDial: "Magnification Dial",
    focusWheel: "Micro-Focus Wheel",
    peakFocus: "PEAK FOCUS",
    irisAperture: "Iris Aperture",
    condenserContrast: "Condenser Contrast",
    lightContrastTechnique: "Light Contrast Technique",
    slideSecured: "SLIDE SECURED ANALYSIS",
    analysisSheet: "ANALYSIS SHEET",
    classification: "Scientific Classification",
    microMorphology: "Micro-Morphology Shape",
    magnificationRange: "Tested Magnification Range",
    keyCharacteristics: "Key Microstructural Characteristics",
    preparationTitle: "Micro-Slide Specimen Preparation Protocol",
    academicNotes: "Academic & Reference Notes",
    footerText: "© 2026 Microscope IA Lab. Multi-Domain Microscope simulation engine powered by AI.",
    footerFounder: "This innovative project was founded by KHEDIM BENYAKHLEF DIT BNYJOE",
    aiCoreActive: "AI Core",
    stagesCount: "STAGES: 04 DOMAINS GENERATION",
    frameworkTag: "FRAMEWORK",
    activeStatus: "Active",
    domains: {
      medicine: "Medicine",
      chemistry: "Chemistry",
      pharmacology: "Pharmaco",
      physics: "Physics"
    },
    lightModes: {
      fluorescence: { title: "Fluorescence Microscopy", desc: "Emits high-intensity fluorescent colors" },
      brightfield: { title: "Brightfield Staining", desc: "Translucent light passing directly through" },
      darkfield: { title: "Darkfield Scattering", desc: "Light hits from sides against pure black" },
      phaseContrast: { title: "Phase-Contrast Interference", desc: "Translates cell thinness to brightness gradients" },
      sem: { title: "SEM Gray-Topography", desc: "Scanning Electron micro-relief dimensions" }
    },
    presets: {
      "sars-cov-2": { name: "SARS-CoV-2 Coronaviridae", category: "Virology", summary: "Morphology of spherical enveloped virions featuring characteristic spike projections." },
      "malaria": { name: "Plasmodium falciparum", category: "Hematology & Parasitology", summary: "Giemsa-stained smear portraying thin ring-forms inside erythrocytes." },
      "tuberculosis": { name: "Mycobacterium tuberculosis", category: "Bacteriology", summary: "Red rod-like acid-fast bacilli in cord-like arrangements." },
      "graphene": { name: "Graphene Lattice Layer", category: "Nanomaterials", summary: "Brilliant hexagonal carbon ring network demonstrating sp2 symmetry." },
      "nacl": { name: "Sodium Chloride Lattice", category: "Inorganic Minerals", summary: "Halite mineral structure illustrating cubic cleavage planes." },
      "aspirin": { name: "Aspirin Crystals", category: "Organic Synthesis", summary: "Vivid interference patterns under polarized light." },
      "caffeine": { name: "Caffeine Crystals", category: "Alkaloid Stimulants", summary: "Needle-shaped monoclinic crystal clusters of methylxanthine." },
      "penicillin": { name: "Penicillium Chrysogenum", category: "Antibiotics & Mycology", summary: "Brush-like conidiophores branching into chain-like spherical conidia." },
      "superconductor": { name: "YBCO Superconductor Lattice", category: "Condensate Physics", summary: "High-temp superconductor crystal lattice displaying grain boundaries." },
      "silicon": { name: "Silicon Single-Crystal Defects", category: "Semiconductor Physics", summary: "Dislocations and atomic voids in monocrystalline silicon." }
    }
  },
  ar: {
    title: "مجهر الذكاء الاصطناعي Microscope IA",
    subTitle: "مختبر مجهر الذكاء الاصطناعي Microscope IA",
    desc: "تحليل مجهري لعدة مجالات علمية بالذكاء الاصطناعي ومحلل موحد متقدم",
    founderMention: "أسس هذا المشروع الابتكاري الرائد KHEDIM BENYAKHLEF dit BnyJoe",
    foundedBy: "تأسس بواسطة خديم بن يخلف المدعو BnyJoe",
    selectDomain: "اختر مجال البحث العلمي",
    samplesTitle: "العينات البيولوجية والفيزيائية المنسقة",
    promptTitle: "مولد التحليل المجهري الذكي",
    promptDesc: "اكتب أي كيان بيولوجي، جزئ، بلورة، سبيكة، أو جسيم لتوليد هيكله المجهري الفعلي وإظهار التفاصيل.",
    searchPlaceholder: "مثال: ميتوكوندريا، بنسيليوم، سيليكات، جرافين...",
    btnAnalyze: "تحليل الشريحة",
    btnAnalyzing: "جاري التحليل...",
    eventLogTitle: "سجل أحداث وقائع المختبر",
    eyepieceViewport: "العينة تحت عدسة المجهر",
    btnInteractiveSim: "محاكاة تفاعلية حرارية",
    btnAiMicrograph: "توليد صورة مجهرية بالذكاء",
    view2D: "عرض ثنائي الأبعاد 2D",
    view3D: "عرض ثلاثي الأبعاد 3D",
    view3DRealistic: "تصوير 3D فائق الواقعية",
    hotspotInitialText: "يرجى الضغط على إحدى النقاط البيئية البارزة والدوائر النشطة لفحص الهيكل البنيوي بدقة.",
    clearHotspot: "إزالة التحديد",
    tuningTitle: "ضبط دقيق للبصريات وتواتر العدسة",
    magnificationDial: "عجلة التكبير والتقريب البؤري",
    focusWheel: "عجلة الدوران المجهري والتركيز",
    peakFocus: "تركيز بؤري مثالي حاد",
    irisAperture: "فتحة القزحية والتحكم المجهري",
    condenserContrast: "تباين المكثف والإضاءة الداخلية",
    lightContrastTechnique: "تقنية تسليط الضوء العلمي المتغاير",
    slideSecured: "ورقة بيانات شريحة التحليل العلمي",
    analysisSheet: "تقرير الفحص",
    classification: "التصنيف والفرز الأكاديمي",
    microMorphology: "البنية والشكل المورفولوجي المرئي",
    magnificationRange: "نطاق التكبير المجهري المعتمد",
    keyCharacteristics: "أبرز الخصائص البلورية والهيكلية الدقيقة",
    preparationTitle: "بروتوكول تحضير وتثبيت شريحة المجهر والمعايرة",
    academicNotes: "توصيات وملاحظات أكاديمية مرجعية",
    footerText: "© 2026 Microscope IA Lab. محرك محاكاة المجهر متعدد المجالات المدعوم بالذكاء الاصطناعي.",
    footerFounder: "تم تأسيس هذا المشروع الابتكاري الفريد من نوعه بواسطة البروفيسور KHEDIM BENYAKHLEF DIT BNYJOE",
    aiCoreActive: "عقل الذكاء",
    stagesCount: "المستويات البنيوية: 04 أبحاث رئيسية جارية",
    frameworkTag: "محرك التطوير",
    activeStatus: "نشط ومتصل",
    domains: {
      medicine: "ميدان الطب",
      chemistry: "علم الكيمياء",
      pharmacology: "علم الأدوية",
      physics: "علم الفيزياء"
    },
    lightModes: {
      fluorescence: { title: "مجهر فلوري ذو إشعاع نبضي", desc: "يبعث أطيافاً ملونة براقة عالية الشدة للجزيئات الموسومة" },
      brightfield: { title: "إضاءة الحقل المجهري الساطع", desc: "نفاذ مباشر للضوء الأبيض عبر غشاء العينة الرقيق" },
      darkfield: { title: "تقنية استقصاء الحقل المظلم الجانبي", desc: "اصطدام الأشعة بزوايا حادة لتنعكس ساطعة على خلفية داكنة" },
      phaseContrast: { title: "تباين الطور وتداخل الموجات", desc: "تحويل الاختلاف الصغير لسمك الخلايا إلى تدرج رمادي واضح" },
      sem: { title: "المجهر الإلكتروني الماسح الكثيف", desc: "تصوير طوبوغرافي معدني ثلاثي الأبعاد عميق التضاريس" }
    },
    presets: {
      "sars-cov-2": { name: "كوفيد-19 كورونا", category: "علم الفيروسات المجهري", summary: "شكل الفيروسات التاجية الكروية مع نتوءات بروتينية بارزة." },
      "malaria": { name: "متصورة منجلية (طفيلي الملاريا)", category: "أمراض الدم والطفيليات", summary: "لطخة غيمسا تظهر أطوار الخلايا الحلقية داخل كريات الدم." },
      "tuberculosis": { name: "بكتيريا المتفطرة السلية", category: "علم البكتيريا الدقيقة", summary: "عصيات سلية حمراء دقيقة ترتب متلاصقة في كتل حبلية." },
      "graphene": { name: "طبقة شبكية من الجرافين النانوي", category: "المواد النانوية الفائقة", summary: "شبكة كربون سداسية مذهلة تمتاز بالتماثل الذري المثالي." },
      "nacl": { name: "الشبكة البلورية لملح الطعام (NaCl)", category: "المعادن غير العضوية", summary: "توضح انقسام بلورات الهاليت بترتيب غسيل ذري دقيق." },
      "aspirin": { name: "بلورات حمض الأسيتيل ساليسيليك", category: "التخليق العضوي", summary: "بلورات عاكسة متعددة الألوان تحت الضوء المستقطب." },
      "caffeine": { name: "بلورات الكافيين النقي", category: "المنبهات القلوية", summary: "شبكة ممتازة من الإبر الكريستالية اللامعة لعينة الكافيين." },
      "penicillin": { name: "عفن البنسيليوم كريسوجينوم", category: "المضادات الحيوية والفطريات", summary: "تراكيب تشبه الفراشي تتفرع منها أبواغ كروية متسلسلة." },
      "superconductor": { name: "شبكة الموصل السلكي الفائق YBCO", category: "فيزياء الحالة المكثفة", summary: "تصوير مجهري يوضح حدود الحبيبات للشبكة البلورية الناقلة الفائقة." },
      "silicon": { name: "عيوب بلورات السيليكون الأحادي", category: "فيزياء أشباه الموصلات", summary: "انخلاعات ومساحات ذرية شاغرة في ركيزة سيليكون نقية تماماً." }
    }
  },
  de: {
    title: "Microscope IA",
    subTitle: "Microscope IA Lab",
    desc: "KI-gestützte Multi-Domänen-Mikroskopie & Einheitslabor-Analysator",
    founderMention: "Dieses innovative Projekt wurde von KHEDIM BENYAKHLEF genannt BnyJoe gegründet",
    foundedBy: "Gegründet von KHEDIM BENYAKHLEF genannt BnyJoe",
    selectDomain: "Forschungsbereich auswählen",
    samplesTitle: "Kkuratierte biologische & physikalische Proben",
    promptTitle: "Mikroanalytischer KIPrompt-Generator",
    promptDesc: "Geben Sie eine biologische Einheit, ein Molekül, einen Kristall, eine Legierung oder ein Partikel ein, um die mikroskopische Struktur zu synthetisieren.",
    searchPlaceholder: "z.B. Mitochondrien, Penicillium, Silikat, Graphen...",
    btnAnalyze: "Slide analysieren",
    btnAnalyzing: "Analysieren...",
    eventLogTitle: "Statusmeldungen des Labors",
    eyepieceViewport: "Okular-Sichtfeld",
    btnInteractiveSim: "Interaktive SIM",
    btnAiMicrograph: "KI-Mikroaufnahme",
    view2D: "2D-Ansicht",
    view3D: "3D-Ansicht",
    view3DRealistic: "Ultra-realistische 3D",
    hotspotInitialText: "Klicken Sie auf einen nummerierten Kreis im Okular, um die mikromolekularen Unterkomponenten zu untersuchen.",
    clearHotspot: "Löschen",
    tuningTitle: "Feinoptik-Einstellung",
    magnificationDial: "Vergrößerungsregler",
    focusWheel: "Fokusregler",
    peakFocus: "OPTIMALER FOKUS",
    irisAperture: "Irisblende",
    condenserContrast: "Kondensatorkontrast",
    lightContrastTechnique: "Lichtkontrast-Verfahren",
    slideSecured: "OBJEKTTRÄGER GEZICHERT ANALYSE",
    analysisSheet: "ANALYSEBLATT",
    classification: "Wissenschaftliche Klassifikation",
    microMorphology: "Bruchform / Mikromorphologie",
    magnificationRange: "Vergrößerungsbereich",
    keyCharacteristics: "Wichtigste mikrostrukturelle Merkmale",
    preparationTitle: "Mikroskop-Präparationsprotokoll",
    academicNotes: "Notizen & Referenzen",
    footerText: "© 2026 Microscope IA Lab. Multi-Domänen-Mikroskop-Simulations-Engine, angetrieben von KI.",
    footerFounder: "Dieses innovative Projekt wurde von KHEDIM BENYAKHLEF genannt BnyJoe gegründet",
    aiCoreActive: "KI-Kern",
    stagesCount: "STAGES: 04 BERÄICHE ERZEUGT",
    frameworkTag: "SYSTEM",
    activeStatus: "Aktiv",
    domains: {
      medicine: "Medizin",
      chemistry: "Chemie",
      pharmacology: "Pharmako",
      physics: "Physik"
    },
    lightModes: {
      fluorescence: { title: "Fluoreszenzmikroskopie", desc: "Emittiert hochintensive Fluoreszenzfarben" },
      brightfield: { title: "Hellfeld-Lichtmikroskopie", desc: "Direkt durchscheinendes weißes Licht" },
      darkfield: { title: "Dunkelfeld-Streuung", desc: "Licht trifft seitlich auf rein schwarzen Hintergrund" },
      phaseContrast: { title: "Phasenkontrast-Interferenz", desc: "Übersetzt Zelldünne in Helligkeitsgradienten", },
      sem: { title: "Rasterelektronenmikroskopie", desc: "Kombination aus Feinstruktur und Oberflächenrelief" }
    },
    presets: {
      "sars-cov-2": { name: "SARS-CoV-2 Coronaviridae", category: "Virologie", summary: "Hüllviren mit charakteristischen spikes." },
      "malaria": { name: "Plasmodium falciparum (Malaria)", category: "Hämatologie", summary: "Dünnen Ringformen der Trophozoiten in Erythrozyten." },
      "tuberculosis": { name: "Mycobacterium tuberculosis", category: "Bakteriologie", summary: "Schlanke stäbchenförmige säurefeste Tuberkelbazillen." },
      "graphene": { name: "Graphen-Gitterschicht", category: "Nanomaterialien", summary: "Wabenstruktur mit perfekter planarer sp2-Symmetrie." },
      "nacl": { name: "Natriumchlorid-Gitter", category: "Mineralien", summary: "Halit-Mineralkristall mit kubischen Spaltflächen." },
      "aspirin": { name: "Aspirin-Kriställchen", category: "Organische Chemie", summary: "Schillernde plättchenförmige Kristalle unter polarisiertem Licht." },
      "caffeine": { name: "Koffein-Kristalle", category: "Alkaloid-Stimulanzien", summary: "Nadelartige nadelförmige Kristallgitter von Koffein." },
      "penicillin": { name: "Penicillium Chrysogenum", category: "Antibiotika & Mykologie", summary: "Pinselförmige Konidiophore mit kugeligen Konidienketten." },
      "superconductor": { name: "YBCO-Supraleitergitter", category: "Kondensierte Materie", summary: "Supraleiter-Oberflächenfeinstruktur unter REM-Scan." },
      "silicon": { name: "Silizium-Einkristalldefekte", category: "Halbleiterphysik", summary: "Versetzungen und Leerstellen auf reinstem Siliziumsubstrat." }
    }
  },
  zh: {
    title: "Microscope IA 智能显微镜",
    subTitle: "Microscope IA 实验室",
    desc: "AI驱动多领域显微镜系统及集成实验室分析平台",
    founderMention: "该开创性的系统项目由 KHEDIM BENYAKHLEF (又名 BnyJoe) 开拓建立",
    foundedBy: "由优秀学者 KHEDIM BENYAKHLEF (又名 BnyJoe) 创立",
    selectDomain: "选择研究科学领域",
    samplesTitle: "精选生物与物理微观样品数据库",
    promptTitle: "微观结构AI智能分析生成器",
    promptDesc: "输入任何分子、晶格、合金、多肽、晶体或实体，一键合成其超高清晰度的视场微结构解析。",
    searchPlaceholder: "如：线粒体, 青霉菌, 晶体, 硅缺陷, 石墨烯...",
    btnAnalyze: "分析载玻片标本",
    btnAnalyzing: "分析中,请稍候...",
    eventLogTitle: "实验室系统运行状态日志",
    eyepieceViewport: "显微显像素视场目镜",
    btnInteractiveSim: "高精度微物理动画",
    btnAiMicrograph: "AI超分辨率微观图",
    view2D: "经典2D平面视场",
    view3D: "3D立体交互微观",
    view3DRealistic: "超写实3D全景",
    hotspotInitialText: "用鼠标点击视场内任何带圈的数字标记热点，即可展开观察深层几何形态与组成功能细节。",
    clearHotspot: "重置热点说明",
    tuningTitle: "精密光学滤镜与透镜微调",
    magnificationDial: "物镜倍率变焦转盘",
    focusWheel: "微聚焦轴手轮",
    peakFocus: "光学完美聚焦",
    irisAperture: "光栅通光孔径",
    condenserContrast: "聚光镜图像对比度",
    lightContrastTechnique: "专业级显微光学照明对比技术",
    slideSecured: "标本切片数据库加载单",
    analysisSheet: "数据分析主报告",
    classification: "学术物质性质科学分类",
    microMorphology: "显微宏观晶体/细胞几何形态",
    magnificationRange: "建议标定放大区间范围",
    keyCharacteristics: "显微核心结构形貌与理化指标",
    preparationTitle: "载玻片临床标本制备规范协议",
    academicNotes: "学术研究背景与参考文献细节",
    footerText: "© 2026 Microscope IA 实验室。致力于微观世界的多物理原位仿真与AI视觉诊断。",
    footerFounder: "该前沿科技结晶项目完全由 KHEDIM BENYAKHLEF (又名 BNYJOE) 特别发起创立并拥有",
    aiCoreActive: "AI核心运行状态",
    stagesCount: "当前渲染引擎工作等级: 04 大物理流生成",
    frameworkTag: "计算引擎驱动",
    activeStatus: "运行平稳",
    domains: {
      medicine: "医学临床制品",
      chemistry: "无机/有机化学",
      pharmacology: "现代药理制药",
      physics: "固体核物理学"
    },
    lightModes: {
      fluorescence: { title: "高灵敏度荧光发光显微", desc: "激光发射出极高对比度的艳丽荧光标记细节色" },
      brightfield: { title: "均质透射白光场打光法", desc: "光源直射样本，体现高透光微观生物细节" },
      darkfield: { title: "暗视场漫反射边缘光", desc: "光束成偏斜视角，体现出深暗视界闪亮形态" },
      phaseContrast: { title: "高度相衬干涉边缘相", desc: "利用折射率差，将细胞微厚度映射到明显的灰阶反差中" },
      sem: { title: "扫描电子显微镜 10nm 景深", desc: "金属质感的三维多阶深度与逼真起伏立体形态" }
    },
    presets: {
      "sars-cov-2": { name: "SARS-CoV-2 新型冠状病毒", category: "病毒显微病理学", summary: "展现包裹性球状病毒颗粒及冠状糖蛋白棘突。" },
      "malaria": { name: "恶性疟原虫 (疟疾血液标本)", category: "血液病原虫学", summary: "吉姆萨染色下的成熟或环状红细胞滋养体观察。" },
      "tuberculosis": { name: "结核分枝杆菌", category: "分枝生物学", summary: "呈束状平行排列的红色结核杆菌细长棒状物。" },
      "graphene": { name: "单层石墨烯晶面层叠", category: "低维纳米材质", summary: "偏亮对称的蜂窝平面排列，展示单分子厚度sp2混合对称体。" },
      "nacl": { name: "氯化钠 NaCl 高立方格结构", category: "地质无机盐矿物", summary: "反映经典的面心立方解理面及高稳定性原子晶阵。" },
      "aspirin": { name: "阿司匹林药理片晶结晶", category: "有机药物路线制备", summary: "正交偏振光显微镜下，展现出斑斓多色、晶体双折射交错特征。" },
      "caffeine": { name: "咖啡因高提纯单斜晶状体", category: "天然生物碱药学", summary: "经典片晶长针状交织形貌，在特殊配向偏振下色彩夺目。" },
      "penicillin": { name: "特异性产黄青霉菌孢子", category: "工业抗菌药及真菌学", summary: "经典类似扫帚毛刷放射分支状的分生孢子链结实形态。" },
      "superconductor": { name: "YBCO 高温铜氧化物超导晶格", category: "凝聚态凝聚态计算", summary: "扫描电子束下揭示具有结晶条纹和明显晶界取向的超导表面。" },
      "silicon": { name: "单晶硅原子层面错缺陷", category: "微电子半导体器件", summary: "在极高清无损网格下，清晰暴露出位错带与亚点阵原子空隙缺陷。" }
    }
  }
};
