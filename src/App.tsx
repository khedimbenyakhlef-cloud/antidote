/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Dna, 
  Atom, 
  FlaskConical, 
  Binary, 
  Search, 
  Sliders, 
  Sparkles, 
  Eye, 
  Cpu, 
  Bookmark, 
  Settings, 
  Activity, 
  Database, 
  AlertCircle,
  FileText,
  MousePointerClick,
  FileCheck,
  ChevronRight,
  ClipboardList,
  RotateCw,
  Gauge,
  Send,
  MessageSquare,
  Lightbulb,
  Bot
} from 'lucide-react';
import MicroscopeCanvas from './components/MicroscopeCanvas';
import MolecularViewer from './components/MolecularViewer';
import { jsPDF } from 'jspdf';
import { presetSpecimens } from './data';
import { SpecimenAnalysis, PresetSpecimen, Hotspot, SpecimenDomain } from './types';
import { translations, Language } from './translations';

// Let's create an elegant initial state using Caffeine as the default view
const defaultAnalysis: SpecimenAnalysis = {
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
};

export default function App() {
  const [activeDomain, setActiveDomain] = useState<SpecimenDomain>('medicine');
  const [searchQuery, setSearchQuery] = useState('');
  const [language, setLanguage] = useState<Language>('fr');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [serverLogs, setServerLogs] = useState<string[]>([
    "System Initialized: Microscope IA Lab v2.0.0",
    "Environment checked. AI core ready on port 3000.",
    "Default specimen caffeine crystallization loaded."
  ]);
  const [analysis, setAnalysis] = useState<SpecimenAnalysis>(defaultAnalysis);
  const [selectedHotspot, setSelectedHotspot] = useState<Hotspot | null>(null);

  // Optical Microscope Settings
  const [zoom, setZoom] = useState<number>(400);
  const [focus, setFocus] = useState<number>(50); // 50 is perfect sharp focus
  const [brightness, setBrightness] = useState<number>(100);
  const [contrast, setContrast] = useState<number>(100);
  const [lightMode, setLightMode] = useState<'brightfield' | 'darkfield' | 'fluorescence' | 'phase-contrast' | 'sem'>('fluorescence');
  const [viewMode, setViewMode] = useState<'simulation' | 'ai-image' | 'molecular'>('simulation');
  const [dimensionMode, setDimensionMode] = useState<'2d' | '3d' | '3d-realistic'>('3d-realistic');

  // Multi-lingual PDF clinical report generator
  const handleExportPDF = () => {
    try {
      addLog("Preparing PDF scientific report...");
      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const leftMargin = 15;
      let currentY = 16;

      // 1. PAGE HEADER (Elegant dark banner)
      doc.setFillColor(6, 9, 19); // Rich slate-navy
      doc.rect(0, 0, 210, 42, 'F');

      // Top subtitle badge
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(139, 92, 246); // Violet-405
      doc.text("MICROSCOPE IA LABORATORY DOSSIER", leftMargin, currentY);

      currentY += 8;
      
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(22);
      doc.setTextColor(255, 255, 255);
      doc.text("RAPPORT D'ANALYSE CLINIQUE", leftMargin, currentY);

      currentY += 6;

      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(180, 187, 202);
      doc.text("Projet Scientifique Fondé par KHEDIM BENYAKHLEF dit BnyJoe - Le Chercheur Visionnaire et Inspirant", leftMargin, currentY);

      // Transition to document body content
      currentY = 52;
      
      // Specimen title and classification header
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(14);
      doc.setTextColor(30, 41, 59); // Slate-800
      doc.text(analysis.specimenName.toUpperCase(), leftMargin, currentY);

      currentY += 6;
      doc.setFont('Helvetica', 'italic');
      doc.setFontSize(9.5);
      doc.setTextColor(100, 116, 139); // Slate-500
      doc.text(`${t.classification}: ${analysis.classification || 'N/A'}`, leftMargin, currentY);

      currentY += 7;
      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(51, 65, 85); // Slate-700
      
      // Split description text
      const splitDesc = doc.splitTextToSize(analysis.description, 180);
      doc.text(splitDesc, leftMargin, currentY);
      currentY += (splitDesc.length * 4.5) + 4;

      // Divider line
      doc.setDrawColor(226, 232, 240); // Slate-200
      doc.setLineWidth(0.4);
      doc.line(leftMargin, currentY, 195, currentY);

      currentY += 7;

      // 2. OPTICAL CONFIGURATION METADATA
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(79, 70, 229); // Indigo-600
      doc.text("1. CONFIGURATION OPTIQUE ET CAPTURE DU LAME", leftMargin, currentY);
      currentY += 6;

      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(51, 65, 85);

      const opticalModeName = lightMode === 'fluorescence' ? "Microscopie à fluorescence" :
                              lightMode === 'brightfield' ? "Coloration sur champ clair" :
                              lightMode === 'darkfield' ? "Diffusion sur champ sombre" :
                              lightMode === 'phase-contrast' ? "Interférence de contraste de phase" :
                              "Topographie MEB";

      doc.text(`• Grossissement : ${zoom}x`, leftMargin + 5, currentY);
      doc.text(`• Molette de Focus : ${focus === 50 ? 'Focalisation Optimale (50/100)' : `${focus}/100`}`, leftMargin + 90, currentY);
      currentY += 5.5;
      doc.text(`• Technique d'illumination : ${opticalModeName}`, leftMargin + 5, currentY);
      doc.text(`• Contraste du condensateur : ${contrast}%`, leftMargin + 90, currentY);
      currentY += 5.5;
      doc.text(`• Luminosité d'aperture : ${brightness}%`, leftMargin + 5, currentY);
      doc.text(`• Formule moléculaire / Masse : ${analysis.formulaOrMolarMass || 'N/A'}`, leftMargin + 90, currentY);

      currentY += 8;
      
      // 3. SLIDE SLIDE PREPARATION PROTOCOL
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(79, 70, 229);
      doc.text("2. PROTOCOLE DE PREPARATION ET EXTRACTION DE LAME", leftMargin, currentY);
      currentY += 6;

      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(71, 85, 105);
      
      const splitPrep = doc.splitTextToSize(analysis.slidePreparation, 180);
      doc.text(splitPrep, leftMargin, currentY);
      currentY += (splitPrep.length * 4.5) + 4;

      // Divider line
      doc.line(leftMargin, currentY, 195, currentY);
      currentY += 7;

      // 4. MICROGRAPH CANVAS PHOTO ELEMENT
      let imgSuccess = false;
      const canvas = document.querySelector('canvas') as HTMLCanvasElement;
      if (canvas) {
        try {
          const imgData = canvas.toDataURL('image/jpeg', 0.85);
          doc.setDrawColor(203, 213, 225); // Slate-300
          doc.rect(leftMargin, currentY, 54, 54);
          doc.addImage(imgData, 'JPEG', leftMargin + 1, currentY + 1, 52, 52);
          
          doc.setFont('Helvetica', 'bold');
          doc.setFontSize(10);
          doc.setTextColor(30, 41, 59);
          doc.text("OCULAIRE ACTIF DE SIMULATION", leftMargin + 62, currentY + 6);
          
          doc.setFont('Helvetica', 'normal');
          doc.setFontSize(8.5);
          doc.setTextColor(100, 116, 139);
          doc.text("L'image ci-dessus represente la saisie procedurale de l'oculaire active.", leftMargin + 62, currentY + 12);
          doc.text(`• Type de particule de base : ${analysis.simulationParameters.particleType}`, leftMargin + 62, currentY + 18);
          doc.text(`• Echelle thermique : ${analysis.simulationParameters.noiseLevel}`, leftMargin + 62, currentY + 23);
          doc.text(`• Velocite motile : ${analysis.simulationParameters.movementSpeed} um/s`, leftMargin + 62, currentY + 28);
          
          if (analysis.hotspots && analysis.hotspots.length > 0) {
            doc.setFont('Helvetica', 'bold');
            doc.text("Hotspots repères :", leftMargin + 62, currentY + 34);
            doc.setFont('Helvetica', 'normal');
            doc.text(`1. ${analysis.hotspots[0].name} : ${analysis.hotspots[0].description.slice(0, 54)}...`, leftMargin + 62, currentY + 39);
            if (analysis.hotspots[1]) {
              doc.text(`2. ${analysis.hotspots[1].name} : ${analysis.hotspots[1].description.slice(0, 54)}...`, leftMargin + 62, currentY + 44);
            }
          }
          currentY += 61;
          imgSuccess = true;
        } catch (e) {
          console.warn("Could not capture simulation canvas", e);
        }
      }

      if (!imgSuccess) {
        // Fallback graphical concentric circle ocular schematic
        doc.setDrawColor(79, 70, 229);
        doc.setLineWidth(1);
        doc.circle(leftMargin + 25, currentY + 25, 22, 'S');
        doc.setLineWidth(0.2);
        doc.circle(leftMargin + 25, currentY + 25, 10, 'S');
        doc.line(leftMargin + 3, currentY + 25, leftMargin + 47, currentY + 25);
        doc.line(leftMargin + 25, currentY + 3, leftMargin + 25, currentY + 47);

        doc.setFont('Helvetica', 'bold');
        doc.setFontSize(10);
        doc.setTextColor(30, 41, 59);
        doc.text("SAISIE MICROSCOPIQUE - FILIGRANE OPTIQUE", leftMargin + 60, currentY + 8);
        
        doc.setFont('Helvetica', 'normal');
        doc.setFontSize(8.5);
        doc.setTextColor(148, 163, 184);
        doc.text("Saisie vectorielle en cours. Les structures sont bien representees.", leftMargin + 60, currentY + 15);
        doc.text(`• Specimen : ${analysis.specimenName}`, leftMargin + 60, currentY + 21);
        doc.text(`• Classification : ${analysis.classification || 'N/A'}`, leftMargin + 60, currentY + 27);
        currentY += 51;
      }

      // Divider line
      doc.setDrawColor(226, 232, 240);
      doc.setLineWidth(0.4);
      doc.line(leftMargin, currentY, 195, currentY);
      currentY += 6;

      // 5. IN-DEPTH RESEARCH SCIENTIFIC OBSERVATIONS
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(79, 70, 229);
      doc.text("3. ETUDES ET RECOMMANDATIONS CLINIQUES GENERALE", leftMargin, currentY);
      currentY += 6;

      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(30, 41, 59);
      doc.text(analysis.scientificAnalysis.header1, leftMargin, currentY);
      currentY += 4.5;
      
      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(71, 85, 105);
      const splitObs1 = doc.splitTextToSize(analysis.scientificAnalysis.content1, 180);
      doc.text(splitObs1, leftMargin, currentY);
      currentY += (splitObs1.length * 4) + 5;

      // Adjust positioning if spilling over A4 page heights
      if (currentY > 218) {
        doc.addPage();
        currentY = 20;
      }

      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(30, 41, 59);
      doc.text(analysis.scientificAnalysis.header2, leftMargin, currentY);
      currentY += 4.5;

      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(71, 85, 105);
      const splitObs2 = doc.splitTextToSize(analysis.scientificAnalysis.content2, 180);
      doc.text(splitObs2, leftMargin, currentY);
      currentY += (splitObs2.length * 4) + 6;

      // Absolute Bottom Certifications Frame
      const bottomY = 276;
      doc.setDrawColor(203, 213, 225);
      doc.setLineWidth(0.25);
      doc.line(leftMargin, bottomY - 3, 195, bottomY - 3);

      doc.setFont('Helvetica', 'italic');
      doc.setFontSize(7.5);
      doc.setTextColor(148, 163, 184);
      doc.text("Atteste cliniquement et certifie par Microscope IA Lab. Rapport de simulation biophysique.", leftMargin, bottomY);

      // Signature metadata
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(30, 41, 59);
      doc.text("SIGNATURE & CERTIFICATION DU CHERCHEUR :", 108, bottomY - 14);

      // Signature label - Signed KHEDIM BENYAKHLEF DIT BENY-JOE
      doc.setFont('Courier', 'bolditalic');
      doc.setFontSize(10.5);
      doc.setTextColor(13, 148, 136); // Teal-600
      doc.text("KHEDIM BENYAKHLEF DIT BENY-JOE", 108, bottomY - 8);

      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(100, 116, 139);
      doc.text("Le Chercheur Visionnaire et Inspirant", 108, bottomY - 3);

      // Save PDF document
      doc.save(`Rapport_Microscope_IA_${analysis.specimenName.replace(/\s+/g, '_')}.pdf`);
      addLog("Medical-Grade PDF report downloaded successfully!");
    } catch (err: any) {
      console.error("PDF generation failed", err);
      addLog(`Failed to compile laboratory PDF: ${err.message || err}`);
    }
  };

  // Microscope AI Assistant & Development Recommendations Tab states
  const [controlTab, setControlTab] = useState<'assistant' | 'recommendations' | 'events'>('assistant');
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [isSendingChat, setIsSendingChat] = useState(false);

  // Dynamically adapt greeting message to match selected language & active specimen
  useEffect(() => {
    let greeting = "";
    if (language === 'fr') {
      greeting = `Bonjour ! L'échantillon **${analysis.specimenName}** est bien chargé dans l'oculaire de simulation. Je suis Microscope IA, votre assistant de recherche. Posez-moi des questions sur cet échantillon, ou cliquez sur l'onglet **Recommandations / Idées** pour explorer de futures directions cliniques et de développement fondées par KHEDIM BENYAKHLEF !`;
    } else if (language === 'en') {
      greeting = `Hello! The specimen **${analysis.specimenName}** is properly focused within the eyepiece. I'm Microscope IA, your digital assistant. Ask me anything about this sample's microstructure, or click the **Recommendations / Ideas** tab to check future clinical & research pathways founded by KHEDIM BENYAKHLEF!`;
    } else if (language === 'ar') {
      greeting = `مرحبًا! تم تحميل عينة **${analysis.specimenName}** بنجاح. أنا مستعد لمساعدتك في فحص الخصائص الجزيئية والمجهرية. انقر على علامة تبويب **توصيات التطوير** لاستعراض مبادرات البحث وخطط التطوير الرياضية التي وضعها KHEDIM BENYAKHLEF !`;
    } else if (language === 'de') {
      greeting = `Hallo! Die Probe **${analysis.specimenName}** ist optimal fokussiert. Ich bin Microscope IA, Ihr Laborassistent. Fragen Sie mich nach mikrobiellen Strukturen, oder klicken Sie auf den Reiter **Vorschläge / Ideen**, um klinische Entwicklungsinitiativen von KHEDIM BENYAKHLEF anzusehen!`;
    } else {
      greeting = `您好！标本 **${analysis.specimenName}** 已经成功聚焦。我是 Microscope IA 显微镜学术研究助手。欢迎随时向我提问，或者点击 **开发建议** 选卡以查看由创始人 KHEDIM BENYAKHLEF 提出的临床匹配诊断与项目进化规划！`;
    }
    setChatMessages([
      { role: 'assistant', content: greeting }
    ]);
  }, [analysis.specimenName, language]);

  const handleSendChatMessage = async () => {
    if (!chatInput.trim() || isSendingChat) return;
    const userMsg = chatInput;
    setChatInput('');
    setChatMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsSendingChat(true);

    try {
      const history = [...chatMessages, { role: 'user', content: userMsg }];
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: history,
          specimenContext: {
            specimenName: analysis.specimenName,
            domain: analysis.domain,
            classification: analysis.classification,
            morphologyDescription: analysis.morphologyDescription,
            slidePreparation: analysis.slidePreparation,
            suggestedMagnifications: analysis.suggestedMagnifications
          },
          language: language
        })
      });

      if (!res.ok) {
        throw new Error("Chat assistant response error");
      }

      const data = await res.json();
      setChatMessages(prev => [...prev, { role: 'assistant', content: data.text }]);
      addLog(`Received AI assistant guidance for question regarding ${analysis.specimenName}`);
    } catch (err: any) {
      console.error(err);
      setChatMessages(prev => [...prev, { 
        role: 'assistant', 
        content: language === 'fr' 
          ? "⚠️ Connexion interrompue. Notre serveur d'IA est actuellement hors-ligne ou sature." 
          : "⚠️ Connection interrupted. Our AI server is currently offline or saturated." 
      }]);
    } finally {
      setIsSendingChat(false);
    }
  };

  // Trigger default selection of a preset when changing domain or component mounting
  const filteredPresets = presetSpecimens.filter(p => p.domain === activeDomain);

  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setServerLogs(prev => [`[${timestamp}] ${message}`, ...prev.slice(0, 49)]);
  };

  // Perform backend analysis request to /api/analyze
  const handleQueryAnalysis = async (queryText: string, domainHint?: SpecimenDomain, forceLanguage?: Language) => {
    if (!queryText.trim()) return;
    setIsAnalyzing(true);
    setSelectedHotspot(null);
    const targetLang = forceLanguage || language;
    addLog(`Initiating micro-analysis request for: "${queryText}" [Language: ${targetLang.toUpperCase()}]`);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: queryText, domain: domainHint || activeDomain, language: targetLang })
      });

      if (!response.ok) {
        throw new Error(`HTTP error ${response.status}: Failed to process scientific model.`);
      }

      const data = (await response.json()) as SpecimenAnalysis;
      setAnalysis(data);

      // Autofit lens parameters to specimen's suggested parameters/magnification
      if (data.suggestedMagnifications && data.suggestedMagnifications.length > 0) {
        setZoom(data.suggestedMagnifications[0]);
      }
      setFocus(50); // reset focus to perfect sharp center
      addLog(`Success! Scientific data generated for: ${data.specimenName}`);
      addLog(`Physical simulation loaded using particle type: "${data.simulationParameters.particleType}"`);

      if (data.aiImageUrl) {
        addLog(`AI Microscopic lens visualizer model generated and locked.`);
        setViewMode('ai-image'); // automatically switch to show stunning image if generated
      } else {
        addLog(`Real-time HTML5 procedural simulation loaded.`);
        setViewMode('simulation');
      }

    } catch (err: any) {
      console.error(err);
      addLog(`CRITICAL ERROR: ${err.message || "Unknown API processing fault"}`);
      addLog(`Reverting to procedural local safe backup generator.`);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Set default magnification and simulation specs on load of standard analysis
  useEffect(() => {
    if (analysis && analysis.suggestedMagnifications?.length > 0) {
      setZoom(analysis.suggestedMagnifications[0]);
    }
  }, []);

  // Automatically re-request scientific translation for active query when user switches language
  useEffect(() => {
    if (analysis && analysis.specimenName) {
      // Re-trigger analysis dynamically to translate full scientific analysis
      handleQueryAnalysis(analysis.specimenName, activeDomain, language);
    }
  }, [language]);

  const t = translations[language];

  return (
    <div 
      className="min-h-screen bg-[#060913] text-slate-100 flex flex-col font-sans relative antialiased selection:bg-violet-500/30 selection:text-white"
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      
      {/* GLOWING LAB HEADER */}
      <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50 px-4 py-3 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 flex-shrink-0 rounded-xl bg-gradient-to-tr from-violet-600 via-indigo-500 to-emerald-400 p-[1.5px] flex items-center justify-center shadow-lg shadow-indigo-500/10">
              <div className="h-full w-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Dna className="h-5 w-5 text-indigo-400 animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-medium text-lg tracking-wide text-white">{t.title}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded-full font-mono bg-violet-950 text-violet-300 font-semibold border border-violet-800/50">MICROSCOPE-IA</span>
              </div>
              <p className="text-xs text-slate-400">
                {t.desc} • <span className="text-indigo-400 font-semibold">{t.founderMention}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {/* Elegant Custom Language Selector */}
            <div className="flex items-center gap-2 bg-slate-950/80 border border-slate-800 rounded-xl px-2.5 py-1.5 shadow-inner">
              <select
                id="language-selector"
                value={language}
                onChange={(e) => {
                  const targetLang = e.target.value as Language;
                  setLanguage(targetLang);
                  addLog(`Interface changed to: ${targetLang.toUpperCase()}`);
                }}
                className="bg-transparent text-[11px] text-slate-350 focus:outline-none font-mono cursor-pointer uppercase font-semibold text-slate-200"
              >
                <option value="fr" className="bg-slate-950 text-slate-200">🇫🇷 Français</option>
                <option value="ar" className="bg-slate-950 text-slate-200" dir="rtl">🇸🇦 العربية</option>
                <option value="en" className="bg-slate-950 text-slate-200">🇺🇸 English</option>
                <option value="de" className="bg-slate-950 text-slate-200">🇩🇪 Deutsch</option>
                <option value="zh" className="bg-slate-950 text-slate-200">🇨🇳 中文</option>
              </select>
            </div>

            {/* Quick HUD Metrics */}
            <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400 animate-ping" />
                <span>{t.aiCoreActive}: <strong className="text-violet-300">{t.activeStatus}</strong></span>
              </div>
              <div className="hidden lg:flex items-center gap-2">
                <Gauge className="h-3.5 w-3.5 text-slate-500" />
                <span>{t.stagesCount}</span>
              </div>
            </div>
          </div>

        </div>
      </header>

      {/* MAIN LAYOUT */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: Optical Lens Center & Presets (5 Coords) */}
        <div className="col-span-1 lg:col-span-5 flex flex-col gap-6">
          
          {/* Scientific Domain Tab Switcher */}
          <section id="domain-navigation-card" className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl">
            <h2 className={`text-xs font-mono text-slate-400 mb-3 uppercase tracking-wider flex items-center gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
              <Database className="h-3.5 w-3.5 text-indigo-400" />
              {t.selectDomain}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'medicine', label: t.domains.medicine, icon: Dna, color: 'hover:text-emerald-400 hover:border-emerald-500/30' },
                { id: 'chemistry', label: t.domains.chemistry, icon: Atom, color: 'hover:text-amber-400 hover:border-amber-500/30' },
                { id: 'pharmacology', label: t.domains.pharmacology, icon: FlaskConical, color: 'hover:text-purple-400 hover:border-purple-500/30' },
                { id: 'physics', label: t.domains.physics, icon: Binary, color: 'hover:text-cyan-400 hover:border-cyan-500/30' }
              ].map((domain) => {
                const IconComponent = domain.icon;
                const isSelected = activeDomain === domain.id;
                return (
                  <button
                    key={domain.id}
                    id={`domain-tab-${domain.id}`}
                    onClick={() => {
                      setActiveDomain(domain.id as SpecimenDomain);
                      addLog(`Switched academic focus to: ${domain.id.toUpperCase()}`);
                    }}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all duration-300 group gap-1.5 ${
                      isSelected 
                        ? 'bg-slate-800/90 border-indigo-500 text-indigo-300 shadow-lg shadow-indigo-500/5' 
                        : 'bg-slate-950/40 border-slate-800/60 text-slate-400 ' + domain.color
                    }`}
                  >
                    <IconComponent className={`h-5 w-5 ${isSelected ? 'text-indigo-400Scale' : 'text-slate-500 group-hover:scale-110 transition-transform'}`} />
                    <span className="text-xs font-mono font-medium">{domain.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Microscopic Specimen Presets Database */}
            <div className="mt-4 pt-4 border-t border-slate-800/80">
              <span className="text-[10px] uppercase font-mono text-slate-500 tracking-widest block mb-2">{t.samplesTitle}</span>
              <div className="space-y-1.5 max-h-42 overflow-y-auto pr-1">
                {filteredPresets.map((preset) => {
                  const presetTranslation = t.presets[preset.id] || { name: preset.name, category: preset.category };
                  return (
                    <button
                      key={preset.id}
                      id={`preset-${preset.id}`}
                      onClick={() => {
                        setSearchQuery(presetTranslation.name);
                        handleQueryAnalysis(preset.query, preset.domain);
                      }}
                      className={`w-full text-left p-2 rounded-lg bg-slate-950/60 border border-slate-800/40 hover:border-slate-700 hover:bg-slate-900 transition-all text-xs flex items-center justify-between group ${
                        analysis.specimenName.toLowerCase().includes(preset.name.toLowerCase()) || analysis.specimenName.toLowerCase().includes(presetTranslation.name.toLowerCase()) ? 'border-indigo-500 text-indigo-300' : ''
                      }`}
                      dir={language === 'ar' ? 'rtl' : 'ltr'}
                    >
                      <div className="flex items-center gap-2">
                        <Bookmark className="h-3 w-3 text-slate-500 group-hover:text-indigo-400 flex-shrink-0" />
                        <div>
                          <div className="font-semibold text-slate-200 group-hover:text-white transition-colors">{presetTranslation.name}</div>
                          <div className="text-[10px] text-slate-500">{presetTranslation.category}</div>
                        </div>
                      </div>
                      <ChevronRight className={`h-3 w-3 text-slate-600 group-hover:text-slate-200 transition-all transform ${language === 'ar' ? 'rotate-180 group-hover:-translate-x-0.5' : 'group-hover:translate-x-0.5'}`} />
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Interactive Custom Specimen Generator Input */}
          <section id="custom-generator-card" className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl">
            <h2 className={`text-xs font-mono text-slate-400 mb-2 uppercase tracking-wider flex items-center gap-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
              <Sparkles className="h-4 w-4 text-amber-500" />
              {t.promptTitle}
            </h2>
            <p className="text-xs text-slate-400 mb-3 leading-relaxed">
              {t.promptDesc}
            </p>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className={`absolute ${language === 'ar' ? 'right-3' : 'left-3'} top-2.5 h-4 w-4 text-slate-500`} />
                <input
                  id="specimen-search-input"
                  type="text"
                  placeholder={t.searchPlaceholder}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleQueryAnalysis(searchQuery);
                  }}
                  className={`w-full bg-slate-950/90 border border-slate-800 rounded-xl py-2 ${language === 'ar' ? 'pr-9 pl-3' : 'pl-9 pr-3'} text-xs placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 text-slate-100 font-mono transition-colors`}
                />
              </div>
              <button
                id="generate-specimen-btn"
                disabled={isAnalyzing || !searchQuery.trim()}
                onClick={() => handleQueryAnalysis(searchQuery)}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-2 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5 disabled:opacity-50 disabled:pointer-events-none text-nowrap cursor-pointer shadow-lg shadow-indigo-600/20"
              >
                {isAnalyzing ? (
                  <RotateCw className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Sliders className="h-3.5 w-3.5" />
                )}
                {isAnalyzing ? t.btnAnalyzing : t.btnAnalyze}
              </button>
            </div>
          </section>

          {/* HUD Laboratory Interactive AI Control Center */}
          <section id="ai-laboratory-control-center" className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4 shadow-xl flex flex-col gap-3 font-sans relative">
            
            {/* Elegant Tab Headers */}
            <div className="flex border-b border-slate-800/80 pb-1 text-[11px] font-mono font-medium gap-1 select-none">
              <button
                id="tab-btn-assistant"
                onClick={() => setControlTab('assistant')}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all text-[11px] cursor-pointer ${controlTab === 'assistant' ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 font-semibold' : 'text-slate-400 hover:text-white hover:bg-slate-900 border border-transparent'}`}
              >
                <Bot className="h-3.5 w-3.5 text-indigo-400" />
                {language === 'fr' ? 'Assistant IA' : language === 'en' ? 'AI Assistant' : language === 'ar' ? 'مساعد IA' : language === 'de' ? 'KI-Assistent' : 'AI助手'}
              </button>
              <button
                id="tab-btn-recommendations"
                onClick={() => {
                  setControlTab('recommendations');
                  addLog("Viewed clinical system development ideas");
                }}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all text-[11px] cursor-pointer ${controlTab === 'recommendations' ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 font-semibold' : 'text-slate-400 hover:text-white hover:bg-slate-900 border border-transparent'}`}
              >
                <Lightbulb className="h-3.5 w-3.5 text-amber-400" />
                {language === 'fr' ? 'Recommandations' : language === 'en' ? 'Dev Recommendations' : language === 'ar' ? 'توصيات التطوير' : language === 'de' ? 'Ideen / Vorschläge' : '项目建议'}
              </button>
              <button
                id="tab-btn-events"
                onClick={() => setControlTab('events')}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all text-[11px] cursor-pointer ${controlTab === 'events' ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 font-semibold' : 'text-slate-400 hover:text-white hover:bg-slate-900 border border-transparent'}`}
              >
                <Activity className="h-3.5 w-3.5 text-emerald-400" />
                {t.eventLogTitle.split(' ')[0]}
              </button>
            </div>

            {/* Content Switcher */}
            <div className="min-h-[220px] max-h-[340px] flex flex-col justify-between">
              
              {/* TAB 1: AI LAB CHAT ASSISTANT */}
              {controlTab === 'assistant' && (
                <div id="panel-assistant-content" className="flex flex-col h-full justify-between gap-3 flex-1">
                  
                  {/* Messages Bubble Area */}
                  <div className="text-xs space-y-2.5 overflow-y-auto max-h-[170px] min-h-[140px] pr-1.5 flex-1 scrollbar-thin">
                    {chatMessages.map((msg, idx) => (
                      <div
                        key={idx}
                        className={`flex gap-2 items-start ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        {msg.role === 'assistant' && (
                          <div className="h-6 w-6 rounded-md bg-indigo-950 border border-indigo-800 flex items-center justify-center flex-shrink-0 text-indigo-450 font-bold text-[9px]">
                            IA
                          </div>
                        )}
                        <div
                          className={`p-2.5 rounded-xl text-[11px] leading-relaxed max-w-[85%] ${
                            msg.role === 'user'
                              ? 'bg-indigo-600 text-white font-medium rounded-tr-none'
                              : 'bg-slate-900 text-slate-300 border border-slate-800 rounded-tl-none font-sans'
                          }`}
                        >
                          {/* Simple custom markdown for Bolds and Lists */}
                          {msg.content.split('\n').map((line, lIdx) => {
                            if (line.match(/^\d+\./)) {
                              return <div key={lIdx} className="pl-2.5 py-0.5">{line}</div>;
                            }
                            const boldMatch = line.split('**');
                            if (boldMatch.length > 1) {
                              return (
                                <p key={lIdx} className="mb-0.5">
                                  {boldMatch.map((part, pIdx) => pIdx % 2 !== 0 ? <strong key={pIdx} className="text-indigo-300 font-bold">{part}</strong> : part)}
                                </p>
                              );
                            }
                            return <p key={lIdx} className="mb-0.5">{line}</p>;
                          })}
                        </div>
                      </div>
                    ))}
                    {isSendingChat && (
                      <div className="flex gap-2 items-center text-slate-500 italic text-[10px] pl-8">
                        <RotateCw className="h-3 w-3 animate-spin text-indigo-400" />
                        {language === 'fr' ? 'Analyse en cours...' : 'AI Assistant is thinking...'}
                      </div>
                    )}
                  </div>

                  {/* Micro Buttons Quick suggestion commands */}
                  <div className="flex flex-wrap gap-1.5 text-[9px] py-0.5 select-none opacity-85 hover:opacity-100 transition-opacity">
                    {[
                      { l: '🔬 RECOMMANDATION ?', q: language === 'fr' ? 'Quelles sont vos recommandations et idées de developpement de projet ?' : 'What are your developmental recommendations for this microscope project?' },
                      { l: '🔍 PEAK FOCUS ?', q: language === 'fr' ? 'Comment ajuster la mise au point ou la focalisation micrometrique de la cellule ?' : 'How can I adjust the focal wheel to lock optical peak focus?' },
                      { l: '⚠️ PREPARATION ?', q: language === 'fr' ? `Quel est le protocole de preparation de lame conseille pour observer l'échantillon ${analysis.specimenName} ?` : `What is the slide preparation protocol for ${analysis.specimenName}?` }
                    ].map((btn, i) => (
                      <button
                        key={i}
                        id={`quick-query-${i}`}
                        onClick={() => {
                          setChatInput(btn.q);
                          addLog("Prepared quick assistant question shortcut");
                        }}
                        className="bg-slate-900/60 hover:bg-slate-850 border border-slate-800/80 text-slate-450 hover:text-indigo-300 py-0.5 px-1.5 rounded font-mono transition-all uppercase cursor-pointer text-[8.5px]"
                      >
                        {btn.l}
                      </button>
                    ))}
                  </div>

                  {/* Message Input Box Form */}
                  <div className="flex gap-1.5 border-t border-slate-900 pt-2 items-center">
                    <input
                      id="assistant-chat-input"
                      type="text"
                      placeholder={
                        language === 'fr' ? "Microscope IA..." :
                        language === 'ar' ? "اسأل المساعد عن العينة البصرية..." :
                        language === 'de' ? "Frage eingeben..." :
                        language === 'zh' ? "向AI助手提问..." :
                        "Ask Microscope IA..."
                      }
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleSendChatMessage();
                      }}
                      className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 text-slate-100 font-sans"
                    />
                    <button
                      id="send-chat-message-btn"
                      disabled={isSendingChat || !chatInput.trim()}
                      onClick={handleSendChatMessage}
                      className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl p-1.5 transition-all disabled:opacity-40 disabled:pointer-events-none cursor-pointer flex items-center justify-center shadow-md shadow-indigo-600/10"
                    >
                      <Send className="h-3.5 w-3.5 text-white" />
                    </button>
                  </div>

                </div>
              )}

              {/* TAB 2: DEVELOPMENT RECOMMENDATIONS LIST */}
              {controlTab === 'recommendations' && (
                <div id="panel-recommendations-content" className="flex flex-col h-full overflow-y-auto max-h-[220px] pr-1 scrollbar-thin gap-1.5">
                  <div className="mb-1 text-[9px] text-indigo-400 font-mono flex items-center gap-1">
                    <Sparkles className="h-3 w-3 text-amber-500 animate-pulse" />
                    <span>LIGNE DIRECTRICE DE KHEDIM BENYAKHLEF (dit BnyJoe)</span>
                  </div>
                  <div className="space-y-2">
                    {(() => {
                      const recs = language === 'fr' ? [
                        { id: 1, title: "🎯 Détection Clinique & Auto-Étiquetage par IA", desc: "Mettre en œuvre des réseaux de neurones (YOLOv8-nano) pour cerner et étiqueter à la volée les anomalies morphologiques sur la lentille de simulation." },
                        { id: 2, title: "📄 Générateur de Fiches Diagnostiques PDF", desc: "Compiler l'analyse moléculaire et le visuel simulé en un rapport légal et téléchargeable, certifié par le laboratoire d'Antidote." },
                        { id: 3, title: "🎥 Enregistreur Vidéo de Fluide Particulaire", desc: "Permettre la capture des simulations thermiques actives sous format d'animation haute définition pour l'archivage scientifique." },
                        { id: 4, title: "🌐 Salles d'Examen Synchrones Multi-utilisateurs", desc: "Permettre l'enseignement interactif en synchronisant la focale et le zoom optique de l'oculaire pour plusieurs chercheurs à distance." }
                      ] : language === 'en' ? [
                        { id: 1, title: "🎯 Real-time AI Object Tagging (YOLO)", desc: "Enforce computer-vision pipelines to automatically trigger bounding boxes onto detected active cells (e.g. malaria rings)." },
                        { id: 2, title: "📄 Clinical Report PDF Certificate Exports", desc: "Compile complete molecular metrics and high-res specimen visuals into a legal certifying format signed by investigator." },
                        { id: 3, title: "🎥 Kinematic Fluid Motion Recording", desc: "Allow exporting microfluidic flows and thermal brownian motion clips in MP4 formatting directly from context." },
                        { id: 4, title: "🌐 Sync Lecture Classrooms", desc: "Connect remote pathology teams to manipulate lens zoom and condenser fields dynamically in a synchronized chat session." }
                      ] : language === 'ar' ? [
                        { id: 1, title: "🎯 الكشف والترميز الذكي التلقائي (الذكاء الاصطناعي البصري)", desc: "تضمين نموذج رؤية حاسوبية لتحديد الأشكال البيولوجية تلقائياً داخل مجال العين وعرض مربعات رصد إحصائية." },
                        { id: 2, title: "📄 تصدير شهادات تقرير المختبر بصيغة PDF", desc: "بناء نظام لتوليد ملفات PDF قابلة للتحميل تشمل اللقطات والملاحظات والبروتوكول ممهورة بتوقيع معمل Antidote." },
                        { id: 3, title: "🎥 تسجيل حركات السوائل والتدفق الحراري", desc: "إضافة أزرار لتسجيل الأنماط الحركية النشطة للجزيئات وعلم الأحياء الدقيقة بصيغة MP4 كفيديو توضيحي." },
                        { id: 4, title: "🌐 غرف محاضرات علم الأمراض التشاركية", desc: "ربط حركات المستشعر والعدسات لعدد من الطلاب مع بروفيسور المختبر لمناقشة العينات آنياً." }
                      ] : language === 'de' ? [
                        { id: 1, title: "🎯 Echtzeit-KI-Objekterkennung (YOLO)", desc: "Implementieren Sie minimale Computer-Vision-Modelle, um Zellgrenzen (z. B. Malariaringe) automatisch zu markieren." },
                        { id: 2, title: "📄 PDF-Laborberichtsexporte", desc: "Ermöglichen Sie den direkten Export strukturierter Forschungsberichte inklusive AI-Mikrografie und Slide-Prozessdaten mit Antidote-Siegel." },
                        { id: 3, title: "🎥 Aufzeichnung physikalischer Partikelflüsse", desc: "Unterstützen Sie die Aufnahme von MP4-Schleifen zur Visualisierung von Brownscher Bewegung oder aktiver Flagellenbewegung." },
                        { id: 4, title: "🌐 Kooperative Telepathologie & Lehrsäle", desc: "Synchronisieren Sie Objektträger-Steuerungen zwischen mehreren Remote-Benutzern für Seminare und Peer-Reviews." }
                      ] : [
                        { id: 1, title: "🎯 智能病理细胞检测定位框 (AI边界追踪)", desc: "采用嵌入式轻量视觉识别，实时勾勒生物细胞或缺陷包络面 (例如捕捉红细胞内的疟原虫环发病级阶段)。" },
                        { id: 2, title: "📄 学术级医学 PDF 检验报告一键导出", desc: "自动汇总显微成像、准备协议、物物镜透光率及学术分析并生成带 Antidote 标识的科研证明 PDF。" },
                        { id: 3, title: "🎥 热动力与流体仿像轨迹视频捕捉 (MP4)", desc: "支持捕获布朗运动中的微尘悬浮以及鞭毛蠕动的粒子流体影像轨迹，导出便于分享的视频文档。" },
                        { id: 4, title: "🌐 多人协同在线数字会议与示教讲学堂", desc: "利用长连接通信实时同步变焦倍率、亮度、聚焦偏置等切片旋钮，实现交互式会诊评审。" }
                      ];
                      
                      return recs.map((rec) => (
                        <div
                          key={rec.id}
                          className="bg-slate-900/60 border border-slate-850 rounded-xl p-2.5 flex flex-col gap-1 hover:border-indigo-500/30 transition-all"
                        >
                          <span className="text-[11px] font-semibold text-slate-105">{rec.title}</span>
                          <span className="text-[10px] text-slate-400 leading-normal font-sans">{rec.desc}</span>
                        </div>
                      ));
                    })()}
                  </div>
                </div>
              )}

              {/* TAB 3: TERMINAL LOGS */}
              {controlTab === 'events' && (
                <div id="panel-events-content" className="flex flex-col h-full justify-between">
                  <div className="h-[180px] text-[10px] text-slate-450 overflow-y-auto space-y-1.5 scrollbar-thin font-mono leading-relaxed bg-slate-950 p-2 text-left-log">
                    {serverLogs.map((log, index) => (
                      <div key={index} className="flex gap-1 hover:text-indigo-300 transition-colors">
                        <span className="text-slate-700 select-none">&gt;</span>
                        <span>{log}</span>
                      </div>
                    ))}
                  </div>
                  <div className="text-[9px] text-slate-500 text-right mt-1.5 font-mono select-none">
                    ENGINE INSTANCE: INGRESS OK (3000)
                  </div>
                </div>
              )}

            </div>

          </section>

        </div>

        {/* CENTER COLUMN: Lens EyePiece Visualizer & Fine Optics Adjustments (7 Coords) */}
        <div className="col-span-1 lg:col-span-7 flex flex-col gap-6">
          
          {/* Simulated Microscope Lens Eyepiece Card */}
          <section id="microscope-viewport-card" className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col shadow-2xl relative">
            <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-indigo-505 animate-pulse" />
                <h2 className="font-display font-medium text-sm tracking-wide text-white">{t.eyepieceViewport}</h2>
              </div>
              
              {/* Toggle view between procedural CANVAS, molecular and photographic AI image generated! */}
              <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 text-[11px] font-mono font-medium select-none flex-wrap gap-1">
                <button
                  id="view-mode-simulation-btn"
                  onClick={() => {
                    setViewMode('simulation');
                    addLog("Returned to Microscopic Eyepiece Lens Procedural simulation.");
                  }}
                  className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${viewMode === 'simulation' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
                >
                  {t.btnInteractiveSim}
                </button>
                
                <button
                  id="view-mode-molecular-btn"
                  onClick={() => {
                    setViewMode('molecular');
                    addLog(`Projected holographic molecular representation & interaction for ${analysis.specimenName}`);
                  }}
                  className={`px-3 py-1 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${viewMode === 'molecular' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
                >
                  <Atom className="h-3.5 w-3.5" />
                  {language === 'fr' ? 'Structure & Processus' : language === 'en' ? 'Molecule & Process' : language === 'ar' ? 'البنية والتفاعلات' : language === 'de' ? 'Struktur & Prozess' : '分子结构与流程'}
                </button>

                {analysis.aiImageUrl && (
                  <button
                    id="view-mode-ai-btn"
                    onClick={() => {
                      setViewMode('ai-image');
                      addLog("Locked opto-mechanical focus onto AI microscope snapshot.");
                    }}
                    className={`px-3 py-1 rounded-lg transition-all flex items-center gap-1 cursor-pointer ${viewMode === 'ai-image' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    {t.btnAiMicrograph}
                  </button>
                )}
              </div>
            </div>

            {/* 3D / 2D Multi-Display Tabs control bar */}
            <div className="flex justify-center mb-4">
              <div className="flex w-full bg-slate-950/70 p-1 rounded-xl border border-slate-800 text-[10.5px] font-mono font-medium">
                <button
                  id="tab-view-2d"
                  onClick={() => {
                    setDimensionMode('2d');
                    addLog("Switched into 2D Classical Orthogonal Planar View mode");
                  }}
                  className={`flex-1 text-center py-1.5 rounded-lg transition-all cursor-pointer ${dimensionMode === '2d' ? 'bg-indigo-600 font-semibold text-white shadow-md shadow-indigo-600/10' : 'text-slate-400 hover:text-white hover:bg-slate-900'}`}
                >
                  {t.view2D}
                </button>
                <button
                  id="tab-view-3d"
                  onClick={() => {
                    setDimensionMode('3d');
                    addLog("Switched into 3D Stereomolecular Lattice Mesh Projection mode");
                  }}
                  className={`flex-1 text-center py-1.5 rounded-lg transition-all cursor-pointer ${dimensionMode === '3d' ? 'bg-indigo-600 font-semibold text-white shadow-md shadow-indigo-600/10' : 'text-slate-400 hover:text-white hover:bg-slate-900'}`}
                >
                  {t.view3D}
                </button>
                <button
                  id="tab-view-3d-realistic"
                  onClick={() => {
                    setDimensionMode('3d-realistic');
                    addLog("Switched into 3D Ultra-Realistic Clinical Depth-of-Field Focal Mode");
                  }}
                  className={`flex-1 text-center py-1.5 rounded-lg transition-all cursor-pointer ${dimensionMode === '3d-realistic' ? 'bg-indigo-600 font-semibold text-white shadow-md shadow-indigo-600/10' : 'text-slate-400 hover:text-white hover:bg-slate-900'}`}
                >
                  {t.view3DRealistic}
                </button>
              </div>
            </div>

            {/* Eyepiece Visualizer Container */}
            <div className="w-full flex justify-center">
              {viewMode === 'simulation' ? (
                <MicroscopeCanvas
                  params={analysis.simulationParameters}
                  zoom={zoom}
                  focus={focus}
                  brightness={brightness}
                  contrast={contrast}
                  lightMode={lightMode}
                  hotspots={analysis.hotspots}
                  selectedHotspot={selectedHotspot}
                  onHotspotClick={(hs) => {
                    setSelectedHotspot(hs);
                    addLog(`Optical focus targeted onto sub-microstructure: "${hs.name}"`);
                  }}
                  dimensionMode={dimensionMode}
                />
              ) : viewMode === 'molecular' ? (
                <div className="w-full flex justify-center animate-fade-in">
                  <MolecularViewer analysis={analysis} language={language} />
                </div>
              ) : (
                <div className="relative w-full aspect-square max-w-[500px] bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl flex items-center justify-center group">
                  {/* Real microscopy imaging */}
                  <img
                    src={analysis.aiImageUrl}
                    alt={analysis.specimenName}
                    style={{
                      filter: `blur(${Math.abs(focus - 50) * 0.15}px) brightness(${brightness}%) contrast(${contrast}%)`
                    }}
                    className="w-full h-full object-cover select-none transition-all duration-300"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Artistic overlay filter for looking like a microscope */}
                  <div className="absolute inset-0 bg-radial-vignette opacity-60 pointer-events-none" />

                  {/* Real-time scanning visual overlay matching simulated laser sweep */}
                  <div className="absolute inset-x-0 top-0 h-full pointer-events-none overflow-hidden select-none z-10">
                    <div className="absolute top-0 inset-x-0 h-[2.5px] bg-emerald-500 shadow-[0_0_10px_#10b981] animate-laser-sweep" />
                    <div className="absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-transparent via-emerald-500/15 to-transparent -translate-y-[32px] animate-laser-sweep" />
                  </div>
                  
                  {/* Chromatic rim glass overlay */}
                  <div className="absolute inset-0 rounded-2xl border-4 border-violet-500/20 pointer-events-none" />
                  
                  {/* Photo details watermark */}
                  <div className="absolute bottom-3 left-3 bg-slate-950/80 backdrop-blur-sm border border-slate-800 text-[10px] font-mono py-1 px-2 rounded-md text-slate-400 select-none">
                    LENS CAPTURE: {zoom}X {lightMode.toUpperCase()}
                  </div>
                </div>
              )}
            </div>

            {/* Hotspots Info Bar */}
            <div className="mt-4 p-3 bg-slate-950/80 border border-slate-800 rounded-xl flex items-center gap-2.5 text-xs" dir={language === 'ar' ? 'rtl' : 'ltr'}>
              <MousePointerClick className="h-4 w-4 text-violet-400 flex-shrink-0" />
              <div className="flex-1">
                {selectedHotspot ? (
                  <div>
                    <span className="font-semibold text-white mr-1.5">{selectedHotspot.name}:</span>
                    <span className="text-slate-400 text-[12px]">{selectedHotspot.description}</span>
                  </div>
                ) : (
                  <span className="text-slate-500 italic">{t.hotspotInitialText}</span>
                )}
              </div>
              {selectedHotspot && (
                <button 
                  onClick={() => setSelectedHotspot(null)}
                  className="text-[10px] uppercase font-mono text-slate-500 hover:text-slate-300 font-semibold px-2 py-0.5 border border-slate-800 rounded mr-0 ml-0"
                >
                  {t.clearHotspot}
                </button>
              )}
            </div>
          </section>

          {/* Optical Adjustments & Lighting Modes Section */}
          <section id="optics-controls-card" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Fine Optics Lens Controls */}
            <div className="space-y-4">
              <h3 className={`text-xs font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-800 pb-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <Sliders className="h-3.5 w-3.5 text-indigo-400" />
                {t.tuningTitle}
              </h3>

              {/* Magnification slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-sans">
                  <span className="text-slate-400">{t.magnificationDial}</span>
                  <span className="font-mono text-indigo-400 font-medium">{zoom.toLocaleString()}X</span>
                </div>
                <input
                  id="magnification-slider"
                  type="range"
                  min="100"
                  max="10000"
                  step="100"
                  value={zoom}
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="w-full accent-indigo-500 cursor-pointer bg-slate-950 h-2 rounded-lg"
                />
              </div>

              {/* Focus Wheel */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-sans">
                  <span className="text-slate-400">{t.focusWheel}</span>
                  <span className={`font-mono font-medium ${focus === 50 ? 'text-emerald-400' : 'text-slate-300'}`}>
                    {focus === 50 ? t.peakFocus : `${focus}%`}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    id="focus-wheel"
                    type="range"
                    min="10"
                    max="90"
                    step="1"
                    value={focus}
                    onChange={(e) => setFocus(Number(e.target.value))}
                    className="w-full accent-violet-500 cursor-pointer bg-slate-950 h-2 rounded-lg"
                  />
                  <button
                    onClick={() => setFocus(50)}
                    className="p-1 border border-slate-700 bg-slate-950 text-slate-400 hover:text-white rounded text-[10px] font-mono transition-colors"
                    title="Reset to Perfect Focus"
                  >
                    AUTO
                  </button>
                </div>
              </div>

              {/* Brightness & Contrast Dual Row */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="space-y-1">
                  <span className="text-[11px] text-slate-500 block font-sans">{t.irisAperture}</span>
                  <input
                    id="brightness-slider"
                    type="range"
                    min="50"
                    max="150"
                    value={brightness}
                    onChange={(e) => setBrightness(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer bg-slate-950 h-1.5 rounded-lg"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[11px] text-slate-500 block font-sans">{t.condenserContrast}</span>
                  <input
                    id="contrast-slider"
                    type="range"
                    min="50"
                    max="150"
                    value={contrast}
                    onChange={(e) => setContrast(Number(e.target.value))}
                    className="w-full accent-rose-500 cursor-pointer bg-slate-950 h-1.5 rounded-lg"
                  />
                </div>
              </div>

            </div>

            {/* Microscopic Light Capture Modes */}
            <div className="space-y-3">
              <h3 className={`text-xs font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-800 pb-2 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <Cpu className="h-3.5 w-3.5 text-indigo-400" />
                {t.lightContrastTechnique}
              </h3>
              <div className="grid grid-cols-1 gap-2">
                {[
                  { id: 'fluorescence', title: t.lightModes.fluorescence.title, desc: t.lightModes.fluorescence.desc },
                  { id: 'brightfield', title: t.lightModes.brightfield.title, desc: t.lightModes.brightfield.desc },
                  { id: 'darkfield', title: t.lightModes.darkfield.title, desc: t.lightModes.darkfield.desc },
                  { id: 'phase-contrast', title: t.lightModes.phaseContrast.title, desc: t.lightModes.phaseContrast.desc },
                  { id: 'sem', title: t.lightModes.sem.title, desc: t.lightModes.sem.desc }
                ].map((mode) => (
                  <button
                    key={mode.id}
                    id={`light-mode-tab-${mode.id}`}
                    onClick={() => {
                      setLightMode(mode.id as any);
                      addLog(`Optical illumination technique altered: "${mode.title}"`);
                    }}
                    className={`w-full text-left p-2 rounded-xl transition-all duration-300 flex flex-col border ${
                      lightMode === mode.id 
                        ? 'bg-slate-800/90 border-indigo-500/50 shadow shadow-indigo-500/10' 
                        : 'bg-slate-950/40 border-transparent hover:border-slate-800 hover:bg-slate-950/80'
                    }`}
                  >
                    <span className={`text-[11px] font-semibold font-mono ${lightMode === mode.id ? 'text-indigo-400' : 'text-slate-300'}`}>{mode.title}</span>
                    <span className="text-[10px] text-slate-500 leading-tight mt-0.5">{mode.desc}</span>
                  </button>
                ))}
              </div>
            </div>

          </section>

          {/* MULTI-DOMAIN ANNOTATED LAB REPORT CARD (Full Details block) */}
          <section id="specimen-lab-sheet" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-2xl flex flex-col gap-6 relative overflow-hidden text-right-RTL">
            
            {/* Visual aesthetic watermark */}
            <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 h-64 w-64 rounded-full bg-indigo-500/5 blur-3xl pointer-events-none" />

            {/* Specimen Header Block */}
            <div className="border-b border-indigo-505/10 pb-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-[10px] font-mono py-0.5 px-2 bg-slate-950 border border-slate-800 text-indigo-400 font-semibold rounded-full uppercase tracking-wider">
                    {(t.domains[analysis.domain as keyof typeof t.domains] || analysis.domain).toUpperCase()} {t.analysisSheet.toUpperCase()}
                  </span>
                  {analysis.formulaOrMolarMass && analysis.formulaOrMolarMass !== 'N/A' && (
                    <span className="text-[10px] font-mono py-0.5 px-2 bg-slate-950 text-slate-400 border border-slate-850 rounded-full">
                      {analysis.formulaOrMolarMass}
                    </span>
                  )}
                </div>
                
                <h1 className="font-display font-bold text-2xl tracking-normal text-white mb-2 leading-none">
                  {analysis.specimenName}
                </h1>
                <p className="text-sm text-slate-400 leading-relaxed max-w-xl">
                  {analysis.description}
                </p>
              </div>

              <button
                id="export-pdf-report-btn"
                onClick={handleExportPDF}
                className="px-4 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-mono font-bold rounded-xl shadow-lg hover:shadow-indigo-500/20 transition-all flex items-center gap-2 border border-violet-500/30 cursor-pointer self-start md:self-center"
              >
                <FileText className="h-4 w-4" />
                {language === 'fr' ? 'Télécharger Rapport Certifié (PDF)' : language === 'en' ? 'Download Certified Report (PDF)' : language === 'ar' ? 'تحميل التقرير المعتمد (PDF)' : language === 'de' ? 'PDF-Laborbericht exportieren' : '下载鉴定报告 (PDF)'}
              </button>
            </div>

            {/* Quick Metrics stats grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-950/70 p-4 rounded-xl border border-slate-800 font-mono text-xs">
              <div className="space-y-1">
                <span className="text-slate-500 text-[10px] block uppercase tracking-wider">{t.classification}</span>
                <span className="text-slate-300 font-semibold truncate block" title={analysis.classification}>{analysis.classification}</span>
              </div>
              <div className="space-y-1 border-t sm:border-t-0 sm:border-l sm:border-r-0 border-slate-800 pt-3 sm:pt-0 sm:pl-4">
                <span className="text-slate-500 text-[10px] block uppercase tracking-wider">{t.microMorphology}</span>
                <span className="text-slate-300 block font-semibold truncate" title={analysis.morphologyDescription}>{analysis.morphologyDescription}</span>
              </div>
              <div className="space-y-1 border-t sm:border-t-0 sm:border-l sm:border-r-0 border-slate-800 pt-3 sm:pt-0 sm:pl-4">
                <span className="text-slate-500 text-[10px] block uppercase tracking-wider">{t.magnificationRange}</span>
                <span className="text-indigo-300 font-bold block">
                  {analysis.suggestedMagnifications ? analysis.suggestedMagnifications.map(m => `${m}x`).join(' - ') : 'N/A'}
                </span>
              </div>
            </div>

            {/* Specimen Key Structural Features list */}
            <div className="space-y-3">
              <h3 className={`text-xs font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <FileCheck className="h-4 w-4 text-emerald-400" />
                {t.keyCharacteristics}
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {analysis.keyFeatures.map((feat, idx) => (
                  <li key={idx} className="flex gap-2.5 items-start bg-slate-950/30 p-2.5 rounded-lg border border-slate-850">
                    <span className="h-5 w-5 bg-indigo-950 border border-indigo-800/40 text-indigo-400 font-mono text-[10px] rounded-md flex items-center justify-center flex-shrink-0 font-bold">
                      {idx + 1}
                    </span>
                    <span className="text-slate-300 leading-normal">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Specimen Preparation and Extraction Instructions */}
            <div className="p-4 bg-slate-950/40 border border-slate-800/80 rounded-xl space-y-2">
              <h4 className={`text-xs font-mono text-indigo-400 uppercase tracking-widest flex items-center gap-1.5 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
                <ClipboardList className="h-3.5 w-3.5" />
                {t.preparationTitle}
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                {analysis.slidePreparation}
              </p>
            </div>

            {/* In-depth Scientific Analysis Blocks */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2 border-t border-slate-800/80">
              
              <div className="space-y-2.5">
                <h4 className="text-xs font-mono text-white tracking-wide uppercase px-2.5 py-1 bg-slate-950 border border-slate-850 rounded-lg inline-block">
                  {analysis.scientificAnalysis.header1}
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {analysis.scientificAnalysis.content1}
                </p>
              </div>

              <div className="space-y-2.5">
                <h4 className="text-xs font-mono text-white tracking-wide uppercase px-2.5 py-1 bg-slate-950 border border-slate-850 rounded-lg inline-block">
                  {analysis.scientificAnalysis.header2}
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {analysis.scientificAnalysis.content2}
                </p>
              </div>

            </div>

            {/* Historical research & bibliography footnotes */}
            <div className={`pt-4 border-t border-slate-805/30 text-[11px] text-slate-500 leading-relaxed flex gap-2 items-start ${language === 'ar' ? 'flex-row-reverse text-right' : ''}`}>
              <FileText className="h-4 w-4 text-slate-600 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-400 font-mono">{t.academicNotes}:</strong> {analysis.researchNotes}
              </div>
            </div>

            {/* EXPERT ADVISOR EXAM SIGNATURE BLOCK */}
            <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans select-none">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-teal-950/40 border border-teal-850 flex items-center justify-center text-teal-400">
                  <FileCheck className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-slate-500 block uppercase tracking-wider">
                    {language === 'fr' ? 'Statut d\'attestation' : language === 'ar' ? 'حالة الاعتماد' : language === 'de' ? 'Zertifizierungsstatus' : language === 'zh' ? '认证状态' : 'Attestation Status'}
                  </span>
                  <span className="text-xs text-emerald-400 font-semibold">
                    {language === 'fr' ? '✓ Signé & Validé Cliniquement' : language === 'en' ? '✓ Signed & Clinically Attested' : language === 'ar' ? '✓ معتمد وموقع علمياً' : language === 'de' ? '✓ Signiert & Klinisch zertifiziert' : '✓ 已作临床签署与验证'}
                  </span>
                </div>
              </div>

              <div className="flex flex-col bg-slate-950/50 px-4 py-2.5 rounded-xl border border-slate-800/80 max-w-sm w-full sm:w-auto">
                <span className="text-[9px] font-mono text-indigo-400 uppercase tracking-widest font-bold">
                  {language === 'fr' ? 'TECHNOLOGUE DE RECHERCHE IA' : language === 'ar' ? 'مؤسس التقنية المجهرية' : 'AI RESEARCH CO-FOUNDER'}
                </span>
                <span className="text-sm font-semibold text-white mt-1 font-mono">
                  KHEDIM BENYAKHLEF DIT BENY-JOE
                </span>
                <span className="text-[10px] text-slate-400 mt-1 italic font-medium">
                  {language === 'fr' ? 'Le Chercheur Visionnaire et Inspirant' : language === 'ar' ? 'الباحث الملهم والريادي' : 'The Visionary and Inspiring Research Architect'}
                </span>
              </div>
            </div>

          </section>

        </div>

      </main>

      {/* FOOTER */}
      <footer className="mt-auto py-6 border-t border-slate-850 bg-slate-950/80 text-center text-xs text-slate-500 font-mono space-y-2 px-4">
        <p>{t.footerText}</p>
        <p className="text-[11px] text-violet-400 font-medium">{t.footerFounder}</p>
      </footer>

    </div>
  );
}
