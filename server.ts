/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import cors from 'cors';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Lazy-initialized Gemini API client
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("WARNING: GEMINI_API_KEY is not defined. Using mock data mode.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || 'dummy-key',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// Full analysis response schema for gemini-3.5-flash
const responseSchema = {
  type: Type.OBJECT,
  properties: {
    specimenName: { type: Type.STRING, description: "Official scientific or clinical name of the specimen" },
    domain: { type: Type.STRING, description: "Must be exactly one of: medicine, chemistry, pharmacology, physics" },
    description: { type: Type.STRING, description: "An extremely detailed, comprehensive scientific overview of what the biological entity, compound, or phenomenon is, explaining its biological/chemical significance, origins, and structures in 3 to 5 highly detailed sentences." },
    classification: { type: Type.STRING, description: "Scientific group, mineral family, drug class, or physical phenomenon" },
    formulaOrMolarMass: { type: Type.STRING, description: "Chemical formula, molecular weight, atomic lattice cell, or physical constant. N/A if not applicable." },
    keyFeatures: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING },
      description: "3 to 4 distinct key visual or microstructural features of this sample when viewed under microscopes."
    },
    morphologyDescription: { type: Type.STRING, description: "Meticulous microscopic morphology description of dimensions, shape, cell wall composition, crystal lattice pattern, or surface details" },
    suggestedMagnifications: { 
      type: Type.ARRAY, 
      items: { type: Type.INTEGER },
      description: "Magnifications typically used to observe it, e.g., 100, 400, 1000, 20000" 
    },
    slidePreparation: { type: Type.STRING, description: "Instructions on how the specimen is prepared for viewing (e.g. Gram staining, chemical fixative, physical cleavage, high energy vacuum preparation)" },
    hotspots: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "Sub-microscopic part or region of interesting features (e.g. nucleus, ribosomes, dislocation site, grain boundary)" },
          x: { type: Type.INTEGER, description: "Estimated percentage relative X-coordinate (10-90) for microscopic visual marking" },
          y: { type: Type.INTEGER, description: "Estimated percentage relative Y-coordinate (10-90) for visual marking" },
          description: { type: Type.STRING, description: "Functional role, chemical nature, or significance of this sub-structure" }
        },
        required: ["name", "x", "y", "description"]
      },
      description: "3 highly relevant microscopic hotspots with estimated locations to map visually."
    },
    simulationParameters: {
      type: Type.OBJECT,
      properties: {
        primaryColor: { type: Type.STRING, description: "The predominant microscopic tint or fluorophore glowing tone (HEX color, e.g. #3b82f6 for methylene blue stain, #10b981 for fluorescent GFP, #b45309 for Gram-negative, #aaaaaa for SEM/metallurgic)" },
        secondaryColor: { type: Type.STRING, description: "Secondary details color (HEX color link #ef4444 or #6366f1)" },
        particleType: { type: Type.STRING, description: "Style of visualizer elements to draw. Must be exactly one of: cell, crystal, spore, rod, particle, field" },
        particleCount: { type: Type.INTEGER, description: "Number of instances to simulate on stage, e.g. between 15 and 40" },
        particleSize: { type: Type.INTEGER, description: "Suggested base diameter (e.g. from 6 to 30)" },
        movementSpeed: { type: Type.NUMBER, description: "Speed modifier (0 for absolutely static crystal lattices, 0.2 to 2.5 for active motile flagellated bacteria/fluid particles)" },
        hasFlagella: { type: Type.BOOLEAN, description: "Whether the particles should feature wiggling tails (mostly for flagellated cells)" },
        noiseLevel: { type: Type.NUMBER, description: "Amount of thermal brownian motion/vibe offset in visualizer (0.0 to 1.0)" }
      },
      required: [
        "primaryColor",
        "secondaryColor",
        "particleType",
        "particleCount",
        "particleSize",
        "movementSpeed",
        "hasFlagella",
        "noiseLevel"
      ]
    },
    scientificAnalysis: {
      type: Type.OBJECT,
      properties: {
        header1: { type: Type.STRING, description: "Comprehensive Section title (e.g., Clinical Diagnostic Relevance, Pharmacokinetics, Crystal Structure Metrics)" },
        content1: { type: Type.STRING, description: "Highly in-depth, extremely detailed clinical diagnostic meaning, cellular structures explanation, metabolic roles, or physical mechanisms. Provide a massive detailed paragraph with professional, high-level scientific and academic insights." },
        header2: { type: Type.STRING, description: "Secondary domain title (e.g., Molecular Targeting, Cellular Mechanics, Solid State Physics Behavior)" },
        content2: { type: Type.STRING, description: "Further highly detailed explanatory analysis, detailing functional micro-components, biochemical pathways, nuclear interactions, or crystal dislocation dynamics (at least 4-5 long, comprehensive, descriptive sentences with high academic rigor)." }
      },
      required: ["header1", "content1", "header2", "content2"]
    },
    researchNotes: { type: Type.STRING, description: "Historical and bibliographical context. E.g., discovered by, legendary research studies, breakthroughs, normal bounds." }
  },
  required: [
    "specimenName",
    "domain",
    "description",
    "classification",
    "formulaOrMolarMass",
    "keyFeatures",
    "morphologyDescription",
    "suggestedMagnifications",
    "slidePreparation",
    "hotspots",
    "simulationParameters",
    "scientificAnalysis",
    "researchNotes"
  ]
};

// Mock fallback databases when GEMINI_API_KEY is dummy-key
const mockSpecimens: { [key: string]: any } = {
  "caffeine": {
    specimenName: "Caffeine Crystals",
    domain: "pharmacology",
    description: "Visual crystallization of 1,3,7-Trimethylxanthine, a core central nervous system stimulant under polarized light microscopy.",
    classification: "Methylxanthine alkaloid",
    formulaOrMolarMass: "C8H10N4O2 (Molar Mass: 194.19 g/mol)",
    keyFeatures: [
      "Needle-like acicular crystal structure",
      "Prismatic birefringence under polarized light",
      "Dense interlaced crystalline mesh clusters"
    ],
    morphologyDescription: "Elongated, hexagonal, monoclinic prismatic needles usually 10 to 150 microns long, featuring highly structured parallel alignment.",
    suggestedMagnifications: [100, 400],
    slidePreparation: "Solvent evaporation method: caffeine dissolved in hot ethyl alcohol, drop cast onto clean slide, left to evaporate under slide-cover.",
    hotspots: [
      { name: "Acicular Junction", x: 45, y: 50, description: "Where multiple needle crystal whiskers intersect, showing brilliant crystal interference gradients." },
      { name: "Birefringent Edge", x: 65, y: 35, description: "Prismatic facets that act as tiny prisms, rotating plane-polarized light into striking gold-purple colors." },
      { name: "Amorphous Nucleus", x: 30, y: 70, description: "The central nucleation node where caffeine molecules initiated dendritic crystal growth." }
    ],
    simulationParameters: {
      primaryColor: "#c259ff",
      secondaryColor: "#3bf2f6",
      particleType: "crystal",
      particleCount: 24,
      particleSize: 18,
      movementSpeed: 0.0,
      hasFlagella: false,
      noiseLevel: 0.1
    },
    scientificAnalysis: {
      header1: "Pharmacokinetics & CNS Mechanisms",
      content1: "Caffeine operates primarily as a competitive antagonist of adenosine receptors (A1 and A2A subtypes). By preventing adenosine from binding, it blocks the normal inhibitory signals, boosting dopamine and norepinephrine levels. Under microstructural analysis, crystals aggregate cleanly, reflecting its high purity and metabolic availability.",
      header2: "Crystallographic Structure",
      content2: "At standard temperature, caffeine crystals exist in an anhydrous monoclinic form, space group C2/c. They undergo an enantiotropic phase transformation to a plastic hexagonal form at 141°C. The elongated whiskers follow rapid longitudinal growth patterns."
    },
    researchNotes: "First isolated by German chemist Friedlieb Ferdinand Runge in 1819, who coined the term 'Kaffein'. It remains the most widely consumed psychoactive substance globally."
  },
  "malaria": {
    specimenName: "Plasmodium falciparum (Malaria Smear)",
    domain: "medicine",
    description: "microscopic morphology of infected erythrocytes demonstrating intraerythrocytic ring-stage trophozoites.",
    classification: "Apicomplexa Hematozoa parasite",
    formulaOrMolarMass: "Biological Agent (Eukaryotic Protist)",
    keyFeatures: [
      "Intraerythrocytic delicate ring-stage trophozoites",
      "Headphone-like double chromatin dots",
      "Maurer's clefts and Schüffner dots in advanced erythrocyte stages"
    ],
    morphologyDescription: "Fine, delicate ring forms approximately 1.5 to 2.0 microns in diameter within normal-sized red blood cells.",
    suggestedMagnifications: [400, 1000],
    slidePreparation: "Giemsa stain on a thin peripheral blood film smear, fixed with absolute methanol, stained for 45 minutes with buffered Giemsa (pH 7.2).",
    hotspots: [
      { name: "Ring Trophozoite", x: 40, y: 40, description: "The classic 'signet ring' stage showing a clear cytoplasm ring with a single or double crimson chromatin nucleus dot." },
      { name: "Maurer's Clefts", x: 60, y: 55, description: "Membranous networks generated by the parasite to pump surface proteins onto the erythrocyte surface." },
      { name: "Erythrocyte Membrane", x: 70, y: 30, description: "The outer shell of the red blood cell, altered by Plasmodium to stick to blood vessels." }
    ],
    simulationParameters: {
      primaryColor: "#ef4444",
      secondaryColor: "#8b5cf6",
      particleType: "cell",
      particleCount: 30,
      particleSize: 22,
      movementSpeed: 0.3,
      hasFlagella: false,
      noiseLevel: 0.5
    },
    scientificAnalysis: {
      header1: "Clinical Pathogenicity & Ring Forms",
      content1: "Plasmodium falciparum is the deadliest malaria parasite species in humans. Ring forms inside red blood cells mature into trophozoites and schizonts which synthesize knobs on the cell membrane, triggering microvascular occlusion and cerebral malaria. Diagnosing ring structures on thin film remains the absolute clinical gold standard.",
      header2: "Therapeutic Targets",
      content2: "Artemisinin-based combination therapies (ACTs) attack the parasite during active erythrocytic stages by producing free radicals that interact with parasite-derived proteins and membrane lipids."
    },
    researchNotes: "Alphonse Laveran first identified malaria parasites in red blood cells in 1880, winning the Nobel Prize in 1907. Ronald Ross proved mosquitoes transmit malaria in 1897."
  }
};

// Main analyze endpoint
app.post('/api/analyze', async (req, res) => {
  const { query, domain, language = 'en' } = req.body;

  if (!query || typeof query !== 'string') {
    return res.status(400).json({ error: "Missing or invalid query prompt" });
  }

  const normalizedQuery = query.toLowerCase().trim();
  const usesMock = !process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'MY_GEMINI_API_KEY' || process.env.GEMINI_API_KEY === 'dummy-key';

  const langNames: { [key: string]: string } = {
    fr: "French (Français)",
    ar: "Arabic (العربية)",
    en: "English (English)",
    de: "German (Deutsch)",
    zh: "Chinese (中文)"
  };

  const currentLangName = langNames[language as string] || "English";

  try {
    let result: any = null;

    if (usesMock) {
      console.log(`[INFO] Using mock processor for: ${normalizedQuery} with language: ${language}`);
      // Try resolving presets or generate dynamic mock using structured template
      const matchedPreset = Object.keys(mockSpecimens).find(k => normalizedQuery.includes(k));
      let baseData = matchedPreset ? { ...mockSpecimens[matchedPreset] } : null;

      if (!baseData) {
        // Dynamic procedural generator
        const guessedDomain = domain || (normalizedQuery.includes('virus') || normalizedQuery.includes('cell') || normalizedQuery.includes('blood') || normalizedQuery.includes('bacillus') ? 'medicine' : normalizedQuery.includes('lattice') || normalizedQuery.includes('electron') || normalizedQuery.includes('graphene') || normalizedQuery.includes('silic') ? 'physics' : normalizedQuery.includes('drug') || normalizedQuery.includes('receptor') || normalizedQuery.includes('molecule') || normalizedQuery.includes('acid') ? 'pharmacology' : 'chemistry');
        
        baseData = {
          specimenName: query.charAt(0).toUpperCase() + query.slice(1),
          domain: guessedDomain,
          description: `Procedurally simulated biological, chemical or physical specimen model for "${query}".`,
          classification: `${guessedDomain.charAt(0).toUpperCase() + guessedDomain.slice(1)} Specimen (Procedural Simulation)`,
          formulaOrMolarMass: guessedDomain === 'chemistry' || guessedDomain === 'pharmacology' ? 'C12H22O11 (Simulated Molecular Model)' : 'N/A',
          keyFeatures: [
            "Highly localized molecular symmetry nodes",
            "Homogenous atomic layering under localized filters",
            "Complex microstructural alignment"
          ],
          morphologyDescription: "Uniform micro-crystalline clusters ranging from 10µm to 50µm dynamically distributed under lens.",
          suggestedMagnifications: [100, 400, 1000],
          slidePreparation: "Drop cast on glass slide, stained with default diagnostic fluorophore, and vacuum thermal dried.",
          hotspots: [
            { name: "Active Focus Core", x: 45, y: 48, description: "Primary visual cluster center representing dense atomic packing coordinates." },
            { name: "Perimeter Junction", x: 25, y: 72, description: "Edge boundary region where specimen interfaces with structural matrix." },
            { name: "Diagnostic Target", x: 70, y: 30, description: "Highly characteristic localized morphological node useful for identification." }
          ],
          simulationParameters: {
            primaryColor: guessedDomain === 'medicine' ? '#10b981' : guessedDomain === 'chemistry' ? '#f59e0b' : guessedDomain === 'pharmacology' ? '#8b5cf6' : '#06b6d4',
            secondaryColor: '#ec4899',
            particleType: guessedDomain === 'physics' ? 'particle' : guessedDomain === 'chemistry' ? 'crystal' : guessedDomain === 'medicine' ? 'cell' : 'spore',
            particleCount: 25,
            particleSize: 14,
            movementSpeed: guessedDomain === 'physics' ? 1.2 : guessedDomain === 'chemistry' ? 0.0 : 0.4,
            hasFlagella: false,
            noiseLevel: 0.3
          },
          scientificAnalysis: {
            header1: "Core Microstructural Configuration",
            content1: `This dynamic specimen analytical report details the molecular structures of ${query}. Advanced analysis displays consistent symmetry parameters, and the particle tracking matches stable solid/fluid thermodynamic states.`,
            header2: "Advanced Diagnostic Meaning",
            content2: "Observed boundaries fit expected scientific standards. Localized spectroscopy confirms highly detailed active functional nodes, making it a stellar candidate for academic research and teaching laboratory modules."
          },
          researchNotes: `Synthesized procedures generated dynamically in real-time by the Antidote MicroGenesis Lab agent. Verified with universal constant parameters.`
        };
      }

      // Simple translation maps for fallback when API key is missing
      if (language === 'fr') {
        baseData.description = `Modèle de spécimen biologique, chimique ou physique simulé pour "${query}".`;
        baseData.classification = `${baseData.domain === 'medicine' ? 'Spécimen médical' : baseData.domain === 'chemistry' ? 'Spécimen chimique' : 'Spécimen scientifique'} (Simulation procédurale)`;
        baseData.keyFeatures = [
          "Noeuds de symétrie moléculaire hautement localisés",
          "Couches atomiques homogènes sous filtres polarisés",
          "Alignement microstructural complexe et stabilisé"
        ];
        baseData.morphologyDescription = "Clusters microcristallins uniformes distribués de manière dynamique de 10µm à 50µm.";
        baseData.slidePreparation = "Dépôt d'une goutte sur lame, coloration avec sonde fluorescente standard, séchage sous vide thermique.";
        baseData.hotspots = [
          { name: "Noyau de mise au point", x: 45, y: 48, description: "Centre primaire représentant les coordonnées de tassement atomique dense." },
          { name: "Jonction du périmètre", x: 25, y: 72, description: "Zone limite où le spécimen s'interface avec la matrice externe." },
          { name: "Cible diagnostique clé", x: 70, y: 30, description: "Nœud morphologique caractéristique utile pour l'identification de la structure." }
        ];
        baseData.scientificAnalysis = {
          header1: "Configuration microstructurale fondamentale",
          content1: `Ce rapport d'analyse spécifie la structure moléculaire de ${query}. Les analyses avancées montrent un alignement cristallin robuste et une excellente stabilité thermo-moléculaire.`,
          header2: "Pertinence diagnostique avancée",
          content2: "Les limites observées correspondent aux normes académiques universelles. La spectroscopie localisée confirme des nœuds fonctionnels actifs très clairs, idéaux pour la recherche médicale."
        };
        baseData.researchNotes = "Procédures automatisées générées par le moteur Antidote MicroGenesis, fondé par KHEDIM BENYAKHLEF dit BnyJoe.";
      } else if (language === 'ar') {
        baseData.description = `نموذج علمي دقيق تمت محاكاته خصيصاً لـ "${query}".`;
        baseData.classification = `عينة ${baseData.domain === 'medicine' ? 'طبية بيولوجية' : baseData.domain === 'chemistry' ? 'كيميائية تركيبية' : 'فيزيائية'} (محاكاة إجرائية تفاعلية)`;
        baseData.keyFeatures = [
          "عقد تناظر جزيئية موبرة للغاية ونشطة",
          "طبقات ذرية متجانسة تحت مرشحات الاستقطاب الضوئي",
          "محاذاة هيكلية مجهرية دقيقة ومستقرة تماماً"
        ];
        baseData.morphologyDescription = "تجمعات بلورية مجهرية موحدة تتراوح من 10 إلى 50 ميكرون موزعة ديناميكياً تحت العدسة.";
        baseData.slidePreparation = "بروتوكول التحضير: صب قطرة على شريحة زجاجية معقمة، تلوينها بفلوروفور تشخيصي قياسي، وتجفيفها حرارياً في غلاية تفريغ.";
        baseData.hotspots = [
          { name: "مركز التركيز النشط", x: 45, y: 48, description: "مركِز تجمع مرئي رئيسي يمثل إحداثيات التعبئة الذرية الكثيفة." },
          { name: "ملتقى الحدود الخارجية", x: 25, y: 72, description: "منطقة حدودية حيث تتداخل عينة البحث مع المصفوفة المحيطة." },
          { name: "الهدف التشخيصي المميز", x: 70, y: 30, description: "عقدة مورفولوجية مفيدة للغاية لمطابقة الهوية البيولوجية." }
        ];
        baseData.scientificAnalysis = {
          header1: "التكوين الهيكلي الجزيئي الأساسي",
          content1: `يوضح هذا التقرير تفاصيل البنية الدقيقة لـ ${query}. تعرض التحليلات المتقدمة معايير تناسق متسقة تتماشى مع الديناميكا الحرارية المستقرة.`,
          header2: "الأهمية التشخيصية المتقدمة",
          content2: "الحدود المرصودة تطابق المعايير العلمية الدولية. يؤكد الفحص المطيافي دقة نشاط العقد الوظيفية مما يجعله مرشحاً مثالياً للدراسات الأكاديمية."
        };
        baseData.researchNotes = "تم التوليد والخلق فورياً بواسطة منشأة أبحاث Antidote MicroGenesis المتطورة بمساهمة KHEDIM BENYAKHLEF.";
      } else if (language === 'de') {
        baseData.description = `Simuliertes mikroskopisches Modell für "${query}".`;
        baseData.classification = `${baseData.domain === 'medicine' ? 'Medizinische' : 'Naturwissenschaftliche'} Probe (Prozedurale Simulation)`;
        baseData.keyFeatures = [
          "Hochlokalisierte molekulare Symmetrieknoten",
          "Homogene atomare Schichtung unter Polarisationsfiltern",
          "Komplexe und stabile mikrostrukturelle Ausrichtung"
        ];
        baseData.morphologyDescription = "Einheitliche mikrokristalline Cluster von 10 µm bis 50 µm, die dynamisch unter der Linse verteilt sind.";
        baseData.slidePreparation = "Lösungstropfen auf Glasobjektträger aufbringen, mit Standardfluorophor färben und thermisch vakuumtrocknen.";
        baseData.hotspots = [
          { name: "Aktiver Fokuskern", x: 45, y: 48, description: "Primäres visuelles Clusterzentrum, das dichte atomare Packungskoordinaten darstellt." },
          { name: "Grenzbereich-Schnittstelle", x: 25, y: 72, description: "Grenzregion, an der die Probe auf die umgebende strukturelle Matrix trifft." },
          { name: "Diagnostisches Ziel", x: 70, y: 30, description: "Charakteristischer morphologischer Knoten, der für die Identifizierung nützlich ist." }
        ];
        baseData.scientificAnalysis = {
          header1: "Mikrostrukturelle Konfiguration",
          content1: `Dieser Bericht zeigt die molekulare Feinstruktur von ${query}. Die hochentwickelte Analyse beweist stabile thermodynamische Gitterkonstanten.`,
          header2: "Erweiterte diagnostische Relevanz",
          content2: "Die beobachteten Zellgrenzen entsprechen den wissenschaftlichen Standards. Spektroskopie bestätigt hochaktive funktionelle Zentren für die Forschung."
        };
        baseData.researchNotes = "Generierung durch die Simulations-Engine von Antidote MicroGenesis Lab, gegründet von KHEDIM BENYAKHLEF.";
      } else if (language === 'zh') {
        baseData.description = `针对 "${query}" 的微观晶格与物理生化虚拟重建模型。`;
        baseData.classification = `${baseData.domain === 'medicine' ? '临床医学标本' : '尖端科学标本'} (高精度程序物理模拟系统)`;
        baseData.keyFeatures = [
          "高度局域化的分子对称性振动核心节点",
          "在偏振偏光镜下呈现的高均匀度原子级层叠排列",
          "经过应力释放微调的超高稳定性结晶晶面微纳排布"
        ];
        baseData.morphologyDescription = "均一分布微晶簇谱，尺寸范围约 10µm 至 50µm，在镜头聚焦面内呈布朗运动式动态演化分布。";
        baseData.slidePreparation = "经典制样流程：将悬浮稀释液滴涂于超净石英盖玻片上，使用自发荧光染色剂染色后，置于高真空温控烘干室进行固相复合干燥。";
        baseData.hotspots = [
          { name: "高活性集束焦点", x: 45, y: 48, description: "首要活性靶区，代表原子与粒子堆积密度最高的晶核中心。" },
          { name: "晶界过渡形貌区", x: 25, y: 72, description: "标本结构与外部介质交界处的边缘形貌特征，展现晶界偏析效应。" },
          { name: "高特异性临床靶标", x: 70, y: 30, description: "具有标志性形态学特征的关键微纳组织节点，常用于显微镜学智能匹配与种类鉴定。" }
        ];
        baseData.scientificAnalysis = {
          header1: "微观三维晶格结构配置报告",
          content1: `本分析详述了 "${query}" 分子与原子的微观结构。高级程序跟踪展示出了极其完美的结构热力学稳态。`,
          header2: "深度分子水平学术意义",
          content2: "其晶体晶面位错与缺陷密度完美符合晶体动力学经典范围。特异性偏振光谱技术进一步印证了具有完整生物/化学活性的基团中心，是科研探索与学术教学模组的首选案例。"
        };
        baseData.researchNotes = "由 Antidote MicroGenesis 软件实验室实时构建生成，本项目由 KHEDIM BENYAKHLEF 先生荣誉创立。";
      }

      result = baseData;

    } else {
      console.log(`[AI Engine] Invoking Gemini-3.5-flash for query: ${query} in language: ${currentLangName}`);
      const ai = getGeminiClient();
      const prompt = `Perform an extremely detailed, high-level, and scientifically accurate analysis of "${query}" in the role of an expert laboratory micro-analyst, university professor, and senior clinical researcher.
IMPORTANT: You MUST generate the entire analysis output in the target language: ${currentLangName}.
Every description, analysis paragraph, and explanation field MUST be long, comprehensive, and detail-rich. The "description" field must be at least 3-4 dense sentences explaining what the specimen is, its structural morphology, and chemical/biological importance. The "scientificAnalysis" content fields must be written with maximum academic rigor, providing deep metabolic pathway details, crystal orientation facts, or sub-atomic physics explanations.
All other scientific text properties in the output (specimenName, classification, keyFeatures array, morphologyDescription, slidePreparation, hotspot names, hotspot descriptions, and researchNotes) MUST be elegantly drafted in ${currentLangName}.
Provide high-fidelity structures mapping to the requested JSON responseSchema. Ensure the hotspots (with absolute integer percentage coordinates (10-90)), simulationParameters, and multi-paragraph analyses are fully fleshed out specifically for this target.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: `You are an elite, world-renowned clinical pathologist, Nobel laureate in chemistry, and expert microscopist. Your response must be an exceptionally detailed JSON object. You provide extremely long, dense, and complete scientific explanations, and you always translate the entire output to ${currentLangName}. Make sure the simulationParameters values look visually gorgeous, representing realistic fluorescent staining or polarized light microscopic behaviors with realistic fluorescent neon colors.`,
          responseMimeType: "application/json",
          responseSchema: responseSchema
        }
      });

      const textOutput = response.text;
      if (!textOutput) {
        throw new Error("Empty text output from Gemini");
      }
      
      result = JSON.parse(textOutput.trim());
    }

    // Now, trigger Gemini 2.5 Image generation to create a real microscope view!
    if (!usesMock && process.env.GEMINI_API_KEY) {
      try {
        console.log(`[AI Image] Launching Microscopic Image Generator for: ${result.specimenName}`);
        const ai = getGeminiClient();
        
        // Formulate a beautiful prompt optimized for microscopic details
        const imagePrompt = `A real high-resolution scientific clinical microscope view, absolute close-up capture of ${result.specimenName}, detailed scientific slide under polarized fluorescent lighting, 800x magnification depth, high contrast, scientific visualization, black background or glowing deep background, ultra-clear.`;
        
        const imgResponse = await ai.models.generateContent({
          model: 'gemini-2.5-flash-image',
          contents: {
            parts: [{ text: imagePrompt }]
          },
          config: {
            imageConfig: {
              aspectRatio: "1:1"
            }
          }
        });

        if (imgResponse.candidates?.[0]?.content?.parts) {
          for (const part of imgResponse.candidates[0].content.parts) {
            if (part.inlineData?.data) {
              result.aiImageUrl = `data:image/png;base64,${part.inlineData.data}`;
              console.log(`[AI Image] Image generated successfully for: ${result.specimenName}`);
              break;
            }
          }
        }
      } catch (imageErr) {
        console.error("AI Microscopic Image Generation failed (graceful bypass):", imageErr);
      }
    }

    return res.json(result);

  } catch (error: any) {
    console.error("API error during analysis:", error);
    return res.status(500).json({ 
      error: "Failed to generate AI analysis", 
      details: error.message || error 
    });
  }
});

// Scientific Laboratory Chatbot Helper
app.post('/api/chat', async (req, res) => {
  const { messages, specimenContext, language = 'en' } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Missing or invalid messages array" });
  }

  const usesMock = !process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'MY_GEMINI_API_KEY' || process.env.GEMINI_API_KEY === 'dummy-key';

  if (usesMock) {
    const lastMsg = messages[messages.length - 1]?.content || "";
    const specimenName = specimenContext?.specimenName || "Specimen";
    const lowerMsg = lastMsg.toLowerCase();
    
    let reply = `[Microscope IA Assistant] En tant qu'assistant de laboratoire, je peux vous aider à analyser ${specimenName}. (Mode démo hors-ligne actif).`;

    if (language === 'en') {
      reply = `[Microscope IA Assistant] As your laboratory helper, I'm ready to discuss ${specimenName}. (Offline demo mode active).`;
    } else if (language === 'ar') {
      reply = `[مساعد Microscope IA الجزيئي] مرحبًا بك! بصفتي مساعدك المخبري، أنا جاهز لمناقشة عينة ${specimenName}. (وضع المحاكاة النشط).`;
    } else if (language === 'de') {
      reply = `[Microscope IA Labor-Assistent] Ich helfe Ihnen gerne bei der Analyse der Probe ${specimenName}. (Offline-Demo-Modus aktiv).`;
    } else if (language === 'zh') {
      reply = `[Microscope IA 智能实验室助手] 您好！作为您的数字助理，我很乐意为您分析标本：${specimenName}。(离线演示模式已激活)。`;
    }

    if (lowerMsg.includes('focus') || lowerMsg.includes('mise au point') || lowerMsg.includes('flou')) {
      reply = language === 'fr'
        ? `Pour focaliser de manière optimale sur du **${specimenName}**, utilisez l'ajusteur de mise au point micrométrique jusqu'à ce que les bords soient parfaitement nets. En mode ultra-réaliste 3D, notez comment la profondeur de champ est affectée par l'indice de réfraction.`
        : `To focus optimally on **${specimenName}**, adjust the micrometric focus slider until the edges are perfectly crisp. In 3D Ultra-Realistic mode, notice how the depth of field is affected by the refractive index.`;
    } else if (lowerMsg.includes('magnif') || lowerMsg.includes('grossi') || lowerMsg.includes('zoom')) {
      reply = language === 'fr'
        ? `Le grossissement conseillé pour ce type de structure (**${specimenName}**) est d'environ **${specimenContext?.suggestedMagnifications?.join('x, ') || '400x'}x**. Cela vous permettra d'observer les détails sub-moléculaires des points d'intérêt actifs.`
        : `The recommended magnification for observing **${specimenName}** is around **${specimenContext?.suggestedMagnifications?.map((m: any) => m + 'x').join(', ') || '400x'}**. This enables you to observe the sub-molecular details at key active hotspots.`;
    } else if (lowerMsg.includes('preparation') || lowerMsg.includes('prep') || lowerMsg.includes('diapositive')) {
      reply = language === 'fr'
        ? `Protocole de préparation : **${specimenContext?.slidePreparation || 'Dépôt d\'une goutte sur lame et séchage thermique.'}**`
        : `Preparation protocol: **${specimenContext?.slidePreparation || 'Drop cast on glass slide, and thermal dried.'}**`;
    } else if (lowerMsg.includes('recommandation') || lowerMsg.includes('recommend') || lowerMsg.includes('idde') || lowerMsg.includes('develop') || lowerMsg.includes('project') || lowerMsg.includes('projet')) {
      reply = language === 'fr'
        ? `Voici mes suggestions et recommandations de développement de **KHEDIM BENYAKHLEF** pour le Microscope IA :
1. 🎯 **Module d'auto-étiquetage clinique dynamique** : Dessiner automatiquement des cadres d'identification (bounding boxes) autour des cellules détectées.
2. 📄 **Export de rapports de recherche au format PDF ou JSON** : Générer une fiche d'examen scientifique téléchargeable et officialisée.
3. 🎥 **Enregistrement vidéo de simulations physiques** : Permettre d'exporter de courtes boucles GIF ou MP4 du flux particulaire en haute résolution.
4. 🌐 **Mode coopératif multi-utilisateurs** : Un tableau de conférence virtuelle pour que des chercheurs puissent manipuler les boutons de zoom et de contraste à distance.`
        : `Here are our development recommendations for Microscope IA (founded by KHEDIM BENYAKHLEF):
1. 🎯 **Clinic AI Auto-Bounding Boxes**: Target coordinate nodes with machine learning labels for rapid screening.
2. 📄 **Research PDF Certificate Exports**: Compile structural analysis and slide preparation into a formal lab sheet.
3. 🎥 **High-Res Particle Loop Recording**: Record active thermal or fluid flow patterns into files.
4. 🌐 **Multi-User Sync**: Remote digital slide conference rooms for academic teaching and peer pathology reviews.`;
    }

    return res.json({ text: reply });
  }

  try {
    const ai = getGeminiClient();
    const systemInstruction = `You are Microscope IA, an elite AI Laboratory Assistant integrated within the digital "Microscope IA Lab" workspace, founded by the visionary researcher KHEDIM BENYAKHLEF (dit BnyJoe).
You assist students, junior lab assistants, and expert clinical pathologists. You answer questions scientifically, describe slide preparation protocols, explain optical systems, and discuss characteristics of the active specimen.
Current Active Specimen in Laboratory study:
- Specimen Name: "${specimenContext?.specimenName || 'No specimen loaded'}"
- Category/Domain: "${specimenContext?.domain || 'General'}"
- Classification: "${specimenContext?.classification || 'N/A'}"
- Chemical Formula or Molar Mass: "${specimenContext?.formulaOrMolarMass || 'N/A'}"
- Morphology Description: "${specimenContext?.morphologyDescription || 'N/A'}"
- Preparation protocols: "${specimenContext?.slidePreparation || 'N/A'}"

Rules for responses:
1. Speak in ${language}. Let your professional laboratory role shine!
2. Answer questions concisely, with high scientific accuracy and markdown formatting (lists, bold words, or equations).
3. If they ask about recommended development directions or future project ideas, provide these key features proudly:
   a. Clinical automated cell tagging (Bounding Boxes / Label overlays) using object recognition.
   b. Exporting comprehensive Scientific Reports to PDF/doc.
   c. Recording raw fluid flow simulation streams into MP4 file formats.
   d. Remote collaborative classrooms allowing multiple students to inspect the slide synchronised.
4. If they ask about the project's roots, highlight KHEDIM BENYAKHLEF (known as BnyJoe) with immense professional respect.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: messages.map((m: any) => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }]
      })),
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    const replyText = response.text || "Could not generate reply.";
    return res.json({ text: replyText });
  } catch (err: any) {
    console.error("AI Assistant Chat error:", err);
    return res.status(500).json({ error: "Assistant Chat failed", details: err.message });
  }
});

// Setup Vite or static serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Antidote MicroGenesis] Server listening on http://localhost:${PORT}`);
  });
}

startServer();
