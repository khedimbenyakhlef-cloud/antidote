/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Atom, Compass, ChevronRight, Activity, Beaker, HelpCircle, RefreshCw } from 'lucide-react';
import { SpecimenAnalysis } from '../types';

interface MolecularViewerProps {
  analysis: SpecimenAnalysis;
  language: string;
}

// Interactive step structure
interface ChemicalStep {
  title: string;
  desc: string;
}

interface SpecimenStructureData {
  chemicalName: string;
  formula: string;
  weightOrScale: string;
  interactionMechanism: string;
  keyBonds: string[];
  steps: ChemicalStep[];
  atoms: { id: string; label: string; x: number; y: number; color: string; desc: string }[];
  bonds: { from: string; to: string; double?: boolean; dotted?: boolean }[];
}

// Scientific descriptions & paths across the 10 core specimens
const structuralProfiles: Record<string, SpecimenStructureData> = {
  'caffeine': {
    chemicalName: '1,3,7-Trimethyl-1H-purine-2,6(3H,7H)-dione',
    formula: 'C8H10N4O2',
    weightOrScale: '194.19 g/mol (Monoclinic Anhydrous)',
    interactionMechanism: 'Competitively antagonizes G-protein coupled Adenosine A1 & A2A receptors in the CNS.',
    keyBonds: ['Carbonyl C=O double bonds', 'Heterocyclic imidazole rings', 'Methyl N-CH3 polar extensions'],
    steps: [
      { title: 'Ingestion & Absorption', desc: 'Caffeine molecules pass blood-brain barrier rapidly owing to mild amphiphilic solubility.' },
      { title: 'Antagonistic Docking', desc: 'Structurally mimics regular adenosine nitrogenous rings to lodge inside A1/A2A biological receptors.' },
      { title: 'Receptor Lockout', desc: 'Sterically hinders adenosine ligands from binding, disabling cAMP inhibitory transduction cascades.' },
      { title: 'Sympathetic Influx', desc: 'Accelerates dopamine release, giving rise to increased neural firing, heart rate, and focus.' }
    ],
    atoms: [
      { id: 'C1', label: 'C', x: 220, y: 150, color: '#6366f1', desc: 'Carbon of the primary hexagonal purine core' },
      { id: 'N2', label: 'N', x: 270, y: 190, color: '#3b82f6', desc: 'Nitrogen at position 1 (methylated, polar receptor target)' },
      { id: 'C3', label: 'C', x: 220, y: 230, color: '#6366f1', desc: 'Carbon carbonyl bonding index' },
      { id: 'N4', label: 'N', x: 170, y: 190, color: '#3b82f6', desc: 'Nitrogen carrying third methyl node' },
      { id: 'C5', label: 'C', x: 170, y: 120, color: '#6366f1', desc: 'Double fused core carbon boundary' },
      { id: 'C6', label: 'C', x: 120, y: 150, color: '#6366f1', desc: 'Lattice edge anchor atom' },
      { id: 'O1', label: 'O', x: 320, y: 190, color: '#ef4444', desc: 'Oxygen double bond - major electrostatic target' },
      { id: 'O2', label: 'O', x: 120, y: 90, color: '#ef4444', desc: 'Carbonyl oxygen' },
      { id: 'N7', label: 'N', x: 140, y: 250, color: '#3b82f6', desc: 'Nitrogen of imidazole ring' },
      { id: 'C8', label: 'C', x: 90, y: 220, color: '#6366f1', desc: 'Five-membered ring closure carbon' },
      { id: 'N9', label: 'N', x: 110, y: 170, color: '#3b82f6', desc: 'Nitrogen of five-membered ring fused interface' }
    ],
    bonds: [
      { from: 'C1', to: 'N2' },
      { from: 'N2', to: 'C3' },
      { from: 'C3', to: 'N4' },
      { from: 'N4', to: 'C5' },
      { from: 'C5', to: 'C1', double: true },
      { from: 'N2', to: 'O1', double: true },
      { from: 'C6', to: 'O2', double: true },
      { from: 'C6', to: 'C5' },
      { from: 'C3', to: 'N7' },
      { from: 'N7', to: 'C8' },
      { from: 'C8', to: 'N9', double: true },
      { from: 'N9', to: 'C6' }
    ]
  },
  'aspirin': {
    chemicalName: '2-Acetyloxybenzoic acid (Acetylsalicylic Acid)',
    formula: 'C9H8O4',
    weightOrScale: '180.15 g/mol (Monoclinic Platelets)',
    interactionMechanism: 'Irreversibly acetylates Serine residues within COX-1 and COX-2 enzymes to suppress prostaglandins.',
    keyBonds: ['Aromatic benzene core', 'Ester C-O single bond', 'Carboxylic acid carboxyl group'],
    steps: [
      { title: 'Enzyme Localization', desc: 'Aspirin binds to Cyclooxygenase active hydrophobic binding channels.' },
      { title: 'Serine Contact', desc: 'Ligns acetyl group next to nucleophilic Serine-530 hydroxyl side chains.' },
      { title: 'Irreversible Transfer', desc: 'Transfers acetyl group covalently, altering enzyme architecture permanently.' },
      { title: 'Prostaglandin Block', desc: 'Sterically locks arachidonic acid from entry, stopping pain & cytokine generation.' }
    ],
    atoms: [
      { id: 'C1', label: 'C', x: 150, y: 180, color: '#6366f1', desc: 'Benzene carbon root' },
      { id: 'C2', label: 'C', x: 190, y: 150, color: '#6366f1', desc: 'Benzene ring ortho node' },
      { id: 'C3', label: 'C', x: 230, y: 180, color: '#6366f1', desc: 'Benzene ring carbon' },
      { id: 'C4', label: 'C', x: 230, y: 230, color: '#6366f1', desc: 'Benzene ring meta position' },
      { id: 'C5', label: 'C', x: 190, y: 260, color: '#6366f1', desc: 'Benzene ring para position' },
      { id: 'C6', label: 'C', x: 150, y: 230, color: '#6366f1', desc: 'Benzene ring meta position 2' },
      { id: 'C7', label: 'C', x: 100, y: 150, color: '#6366f1', desc: 'Carboxylic acid carbonyl carbon' },
      { id: 'O1', label: 'O', x: 60, y: 170, color: '#ef4444', desc: 'Carboxyl hydroxyl oxygen (OH)' },
      { id: 'O2', label: 'O', x: 100, y: 90, color: '#ef4444', desc: 'Carboxyl carbonyl oxygen' },
      { id: 'O3', label: 'O', x: 280, y: 150, color: '#ef4444', desc: 'Ester ether bridge oxygen' },
      { id: 'C8', label: 'C', x: 330, y: 180, color: '#6366f1', desc: 'Acetyl group carbonyl carbon' },
      { id: 'O4', label: 'O', x: 370, y: 140, color: '#ef4444', desc: 'Acetyl carbonyl oxygen' }
    ],
    bonds: [
      { from: 'C1', to: 'C2', double: true },
      { from: 'C2', to: 'C3' },
      { from: 'C3', to: 'C4', double: true },
      { from: 'C4', to: 'C5' },
      { from: 'C5', to: 'C6', double: true },
      { from: 'C6', to: 'C1' },
      { from: 'C1', to: 'C7' },
      { from: 'C7', to: 'O1' },
      { from: 'C7', to: 'O2', double: true },
      { from: 'C3', to: 'O3' },
      { from: 'O3', to: 'C8' },
      { from: 'C8', to: 'O4', double: true }
    ]
  },
  'penicillin': {
    chemicalName: 'Benzylpenicillin (Penicillin G Core Structure)',
    formula: 'C16H18N2O4S',
    weightOrScale: '334.4 g/mol (Beta-lactam Core)',
    interactionMechanism: 'Covalently binds and inhibits bacterial Penicillin-Binding Proteins (PBPs), disrupting peptidoglycan synthesis.',
    keyBonds: ['Four-membered beta-lactam cycle', 'Five-membered thiazolidine ring', 'Acyl amide sidechain'],
    steps: [
      { title: 'Wall Penetration', desc: 'Bypasses bacterial polysaccharide matrix to interact with inner membrane transpeptidases.' },
      { title: 'Substrate Mimicry', desc: 'Beta-lactam geometry resembles critical D-alanyl-D-alanine peptide linkages.' },
      { title: 'Acylation Suicide', desc: 'Lactam carbonyl undergoes nucleophilic attack by active transpeptidase serine residue.' },
      { title: 'Osmotic Blowout', desc: 'Inhibition of crosslinks reduces structural integrity, causing cell autolysis under turgor.' }
    ],
    atoms: [
      { id: 'C_L1', label: 'C', x: 190, y: 150, color: '#6366f1', desc: 'Beta-lactam ring node carbon' },
      { id: 'C_L2', label: 'C', x: 230, y: 150, color: '#6366f1', desc: 'Beta-lactam core active carbonyl carbon' },
      { id: 'N_L1', label: 'N', x: 230, y: 190, color: '#3b82f6', desc: 'Lactam nitrogen (extremely unstable tertiary nitrogen)' },
      { id: 'C_L3', label: 'C', x: 190, y: 190, color: '#6366f1', desc: 'Bridgehead carbon fused joiner' },
      { id: 'O_B1', label: 'O', x: 270, y: 130, color: '#ef4444', desc: 'Lactam reactive carbonyl oxygen' },
      { id: 'S_T1', label: 'S', x: 150, y: 230, color: '#f59e0b', desc: 'Thiazolidine sulfur atom' },
      { id: 'C_T2', label: 'C', x: 190, y: 260, color: '#6366f1', desc: 'Thiazolidine ring carbon' },
      { id: 'C_T3', label: 'C', x: 230, y: 240, color: '#6366f1', desc: 'Thiazolidine generic base' },
      { id: 'C_COOH', label: 'C', x: 280, y: 270, color: '#6366f1', desc: 'Carboxylic functional root carbon' },
      { id: 'O_C1', label: 'O', x: 320, y: 300, color: '#ef4444', desc: 'Carboxylic hydroxyl (OH)' }
    ],
    bonds: [
      { from: 'C_L1', to: 'C_L2' },
      { from: 'C_L2', to: 'N_L1' },
      { from: 'N_L1', to: 'C_L3' },
      { from: 'C_L3', to: 'C_L1' },
      { from: 'C_L2', to: 'O_B1', double: true },
      { from: 'C_L3', to: 'S_T1' },
      { from: 'S_T1', to: 'C_T2' },
      { from: 'C_T2', to: 'C_T3' },
      { from: 'C_T3', to: 'N_L1' },
      { from: 'C_T3', to: 'C_COOH' },
      { from: 'C_COOH', to: 'O_C1' }
    ]
  },
  'sars-cov-2': {
    chemicalName: 'Coronaviridae Virion Spike Glycoprotein Trimer',
    formula: 'RBD-S1 Homotrimer Glycoprotein complex',
    weightOrScale: '180-200 kDa (High glycosylation)',
    interactionMechanism: 'Docking interaction of Spike Receptor-Binding Domain (RBD) with Human Angiotensin-Converting Enzyme 2 (ACE2).',
    keyBonds: ['Glycoprotein spike tips', 'ACE2 hydrophobic pockets', 'Salt bridge structural anchors'],
    steps: [
      { title: 'Aerosol Transport', desc: 'Enveloped viral particles collide micro-fluidically with mucosal tissue interfaces.' },
      { title: 'Receptor Recognition', desc: 'Active S1 subunit RBD pivots up to target extracellular peptidase domain of ACE2.' },
      { title: 'Proteolytic Activation', desc: 'Host cellular serine protease TMPRSS2 cleaves S1/S2 sites, exposing S2 fusion peptide.' },
      { title: 'Membrane Annexation', desc: 'Fusional helices drill into epithelial bi-lipid envelopes, ejecting viral SSRNA into cytosol.' }
    ],
    atoms: [
      { id: 'V1', label: 'Spike', x: 120, y: 150, color: '#ec4899', desc: 'SARS-CoV-2 spike protein S1 shell' },
      { id: 'V2', label: 'RBD', x: 180, y: 170, color: '#f43f5e', desc: 'Receptor-Binding Domain active configuration' },
      { id: 'V3', label: 'S2', x: 90, y: 130, color: '#ec4899', desc: 'Spike anchorage stem fusion element' },
      { id: 'A1', label: 'ACE2', x: 260, y: 180, color: '#10b981', desc: 'Human lung cells cell-surface receptor ACE2 receptor' },
      { id: 'A2', label: 'Zinc', x: 300, y: 220, color: '#3b82f6', desc: 'Catalytic Zinc coordination center of ACE2 enzyme' },
      { id: 'L1', label: 'Cell-M', x: 300, y: 120, color: '#10b981', desc: 'Human cellular membrane outer domain' }
    ],
    bonds: [
      { from: 'V3', to: 'V1' },
      { from: 'V1', to: 'V2' },
      { from: 'V2', to: 'A1', dotted: true },
      { from: 'A1', to: 'A2' },
      { from: 'A1', to: 'L1' }
    ]
  },
  'malaria': {
    chemicalName: 'Beta-Hemozoin Crystal Lattice (Heme Dimer Aggregate)',
    formula: '[Fe(III)-PPIX]2 coordination biomineral',
    weightOrScale: 'Iron-III Protoporphyrin-IX crystalline arrays',
    interactionMechanism: 'Parasites biocrystallize toxic free heme into inert Hemozoin; antimalarials disrupt this to poison Plasmodium.',
    keyBonds: ['Central dative Fe-N bonds', 'Reciprocal carboxylate-iron linkages', 'Intermolecular hydrogen bonds'],
    steps: [
      { title: 'Hemoglobin Lysis', desc: 'Trophozoite ingest red blood cell hemoglobin within their digestive vacuole compartments.' },
      { title: 'Heme Release toxic crisis', desc: 'Digestion of protein side-chains releases free monomeric Fe(III)-protoporphyrin IX (extremely toxic).' },
      { title: 'Biomineralization', desc: 'Plasmoodium polymerizes heme by connecting ferric iron of one heme to propionate of another.' },
      { title: 'Quinoline Disruption', desc: 'Antimalarials (chloroquine) bind onto active crystal growth faces, leaving toxic heme free.' }
    ],
    atoms: [
      { id: 'FE1', label: 'Fe', x: 150, y: 180, color: '#f97316', desc: 'Ferric iron central coordinate element' },
      { id: 'N_P1', label: 'N', x: 110, y: 150, color: '#3b82f6', desc: 'Pyrrole nitrogen 1' },
      { id: 'N_P2', label: 'N', x: 190, y: 150, color: '#3b82f6', desc: 'Pyrrole nitrogen 2' },
      { id: 'N_P3', label: 'N', x: 110, y: 210, color: '#3b82f6', desc: 'Pyrrole nitrogen 3' },
      { id: 'N_P4', label: 'N', x: 190, y: 210, color: '#3b82f6', desc: 'Pyrrole nitrogen 4' },
      { id: 'CR1', label: 'Ring', x: 80, y: 180, color: '#6366f1', desc: 'Tetrapyrrole macrocycle peripheral Carbon ring' },
      { id: 'CO1', label: 'Prop', x: 230, y: 240, color: '#3b82f6', desc: 'Propionate carboxyl bridging group coord' },
      { id: 'FE2', label: 'Fe*', x: 280, y: 270, color: '#f97316', desc: 'Reciprocal dimer adjacent Ferric iron' }
    ],
    bonds: [
      { from: 'FE1', to: 'N_P1' },
      { from: 'FE1', to: 'N_P2' },
      { from: 'FE1', to: 'N_P3' },
      { from: 'FE1', to: 'N_P4' },
      { from: 'N_P1', to: 'CR1' },
      { from: 'N_P3', to: 'CR1' },
      { from: 'FE1', to: 'CO1', dotted: true },
      { from: 'CO1', to: 'FE2' }
    ]
  },
  'tuberculosis': {
    chemicalName: 'Alpha-Mycolic Acid Bio-Envelope Lipid',
    formula: 'Mycolic acids (Complex long chain C70-C90 fatty beta-acids)',
    weightOrScale: 'Wax-D complex wall component barrier',
    interactionMechanism: 'Dense waxy lipophilic wall prevents bactericidal penetration, phagolysosome assembly, and drying.',
    keyBonds: ['Esterified cell wall linkages', 'Hydrophobic long aliphatic sidechains', 'Cyclopropane ring configurations'],
    steps: [
      { title: 'Macrophage Entry', desc: 'Mycobacterium tuberculosis undergoes phagocytosis by pulmonary alveolar macrophages.' },
      { title: 'Phagosome Arrest', desc: 'Alkyl lipids block normal phagosome-lysosome fusion, letting bacilli thrive inside phagosomes.' },
      { title: 'Waxy Shell Protection', desc: 'Ultra-dense mycolic lipid coating blocks chemical disinfectants and clinical antibiotics.' },
      { title: 'Tubercle Isolation', desc: 'Bacilli persist inside chronic granulomas, forming locked clinical niches.' }
    ],
    atoms: [
      { id: 'C_E1', label: 'Lipid', x: 100, y: 150, color: '#a855f7', desc: 'Long-chain aliphatic fatty acid tail stem' },
      { id: 'C_E2', label: 'Lipid', x: 150, y: 160, color: '#a855f7', desc: 'Aliphatic skeletal fold carbon link' },
      { id: 'CY1', label: 'Cyclo', x: 210, y: 180, color: '#6366f1', desc: 'Cyclopropane ring structural rigid modifier' },
      { id: 'CY2', label: 'Cyclo', x: 250, y: 190, color: '#6366f1', desc: 'Secondary waxy structural cyclopropane node' },
      { id: 'C_CO', label: 'COOH', x: 310, y: 220, color: '#ef4444', desc: 'Terminal beta-hydroxy fatty acid carboxyl index' }
    ],
    bonds: [
      { from: 'C_E1', to: 'C_E2' },
      { from: 'C_E2', to: 'CY1' },
      { from: 'CY1', to: 'CY2' },
      { from: 'CY2', to: 'C_CO' }
    ]
  },
  'graphene': {
    chemicalName: 'Single-Layer Carbon Sp2 Aromatic Sheet',
    formula: 'Aromatic hexagonal planar honeycomb carbon allotrope',
    weightOrScale: '0.34 nm crystalline plane spacing',
    interactionMechanism: 'Extremely high thermal in-plane conductivity, zero band-gap charge-carrier Dirac electron dynamics.',
    keyBonds: ['Planar carbon-carbon Sigma bonds', 'Delocalized orbital Pi network', 'Van der Waals intersheet interactions'],
    steps: [
      { title: 'Sp2 Hybridization', desc: 'Each carbon shares three sigma bonds with planar symmetrical neighbors at 120 degree angles.' },
      { title: 'Pi Electron Delocalization', desc: 'Fourth valence electron creates delocalized conduction band across graphene membrane.' },
      { title: 'Dirac Dispersion', desc: 'Electronic conduction band and valence band meet dynamically at specific mathematical Dirac points.' },
      { title: 'Ballistic Drift', desc: 'Free electrons act as relativistic massless particles, drifting with zero electrical resistance.' }
    ],
    atoms: [
      { id: 'CR_1', label: 'C', x: 150, y: 150, color: '#6366f1', desc: 'Aromatic honeycomb carbon atom' },
      { id: 'CR_2', label: 'C', x: 200, y: 121, color: '#6366f1', desc: 'Aromatic carbon coordinator' },
      { id: 'CR_3', label: 'C', x: 250, y: 150, color: '#6366f1', desc: 'Aromatic carbon boundary node' },
      { id: 'CR_4', label: 'C', x: 250, y: 210, color: '#6366f1', desc: 'Aromatic carbon perimeter' },
      { id: 'CR_5', label: 'C', x: 200, y: 240, color: '#6366f1', desc: 'Aromatic honeycomb carbon structural base' },
      { id: 'CR_6', label: 'C', x: 150, y: 210, color: '#6366f1', desc: 'Carbon ring closer' },
      { id: 'CR_7', label: 'C', x: 100, y: 121, color: '#4f46e5', desc: 'Neighbor carbon structural network cell' },
      { id: 'CR_8', label: 'C', x: 300, y: 121, color: '#4f46e5', desc: 'Structural network expansion carbon' }
    ],
    bonds: [
      { from: 'CR_1', to: 'CR_2', double: true },
      { from: 'CR_2', to: 'CR_3' },
      { from: 'CR_3', to: 'CR_4', double: true },
      { from: 'CR_4', to: 'CR_5' },
      { from: 'CR_5', to: 'CR_6', double: true },
      { from: 'CR_6', to: 'CR_1' },
      { from: 'CR_1', to: 'CR_7' },
      { from: 'CR_3', to: 'CR_8' }
    ]
  },
  'nacl': {
    chemicalName: 'Rock Salt (Cubic Face-Centered Ionic Lattice)',
    formula: 'Na+ Cl- (Halite Mineral)',
    weightOrScale: 'Ionic crystal spacing 0.564 nm',
    interactionMechanism: 'Electrostatic Coulomb forces of alternative positive sodium cations and negative chloride anions.',
    keyBonds: ['Cubical electrostatic ionic bonds', 'Polar solvation hydrogen coordinate points'],
    steps: [
      { title: 'Electrostatic Array', desc: 'Ions balance dynamically in three dimensional interpenetrating face-centered cubic grids.' },
      { title: 'Solvation Dispersion', desc: 'Water molecules orient polar hydrogen dipoles next to chloride targets to cleave bonds.' },
      { title: 'Aquated Dissociation', desc: 'Hydrated ion rings insulate ions, converting crystal into free-floating charge carriers.' },
      { title: 'Ionic Conduction', desc: 'Free cation/anion current migrates towards active cathode/anode terminals.' }
    ],
    atoms: [
      { id: 'NA1', label: 'Na+', x: 140, y: 140, color: '#10b981', desc: 'Sodium cation (small size, positive electronic charge)' },
      { id: 'CL1', label: 'Cl-', x: 220, y: 140, color: '#8b5cf6', desc: 'Chloride anion (large size, negative electronic charge)' },
      { id: 'NA2', label: 'Na+', x: 300, y: 140, color: '#10b981', desc: 'Sodium node' },
      { id: 'CL2', label: 'Cl-', x: 140, y: 220, color: '#8b5cf6', desc: 'Chloride ionic grid corner' },
      { id: 'NA3', label: 'Na+', x: 220, y: 220, color: '#10b981', desc: 'Sodium center core' },
      { id: 'CL3', label: 'Cl-', x: 300, y: 220, color: '#8b5cf6', desc: 'Chloride node' },
      { id: 'NA4', label: 'Na+', x: 140, y: 300, color: '#10b981', desc: 'Sodium corner base' },
      { id: 'CL4', label: 'Cl-', x: 220, y: 300, color: '#8b5cf6', desc: 'Chloride lower center' },
      { id: 'NA5', label: 'Na+', x: 300, y: 300, color: '#10b981', desc: 'Sodium boundary' }
    ],
    bonds: [
      { from: 'NA1', to: 'CL1' },
      { from: 'CL1', to: 'NA2' },
      { from: 'NA1', to: 'CL2' },
      { from: 'CL1', to: 'NA3' },
      { from: 'NA2', to: 'CL3' },
      { from: 'CL2', to: 'NA3' },
      { from: 'NA3', to: 'CL3' },
      { from: 'CL2', to: 'NA4' },
      { from: 'NA3', to: 'CL4' },
      { from: 'CL3', to: 'NA5' },
      { from: 'NA4', to: 'CL4' },
      { from: 'CL4', to: 'NA5' }
    ]
  },
  'superconductor': {
    chemicalName: 'Yttrium Barium Copper Oxide High-Tc Lattice',
    formula: 'YBa2Cu3O7-x Perovskite Crystals',
    weightOrScale: 'Critical Transition Temperature (Tc = 93 K)',
    interactionMechanism: 'Cooper pair carrier generation along copper-oxygen CuO2 2D conduction plane interfaces.',
    keyBonds: ['Copper-Oxygen covalent charge tunnels', 'Barium stabilization layers', 'Yttrium atomic spacers'],
    steps: [
      { title: 'Thermal Cooling', desc: 'Sample temperature is reduced below 93 K transition limit using liquid nitrogen bath.' },
      { title: 'Cooper Pairing', desc: 'Overcoming Coulombic repulsion, electrons pair dynamically through crystal-phonon couplings.' },
      { title: 'Phase Coherence', desc: 'Cooper pairs condense macroscopically into common ground quantum state wave functions.' },
      { title: 'Meissner Expulsion', desc: 'External magnetic fluxes are expelled, giving rise to quantum locking and levitation.' }
    ],
    atoms: [
      { id: 'Y1', label: 'Y', x: 200, y: 200, color: '#3b82f6', desc: 'Yttrium central crystalline structural spacer' },
      { id: 'CU1', label: 'Cu', x: 150, y: 130, color: '#f59e0b', desc: 'Conduction Copper node' },
      { id: 'O_S1', label: 'O', x: 200, y: 130, color: '#ef4444', desc: 'Oxygen linking oxygen carrier' },
      { id: 'CU2', label: 'Cu', x: 250, y: 130, color: '#f59e0b', desc: 'Plane copper interaction node' },
      { id: 'BA1', label: 'Ba', x: 150, y: 270, color: '#10b981', desc: 'Barium structural barrier ion' },
      { id: 'BA2', label: 'Ba', x: 250, y: 270, color: '#10b981', desc: 'Heavy Barium frame stabilization atom' }
    ],
    bonds: [
      { from: 'CU1', to: 'O_S1' },
      { from: 'O_S1', to: 'CU2' },
      { from: 'CU1', to: 'Y1', dotted: true },
      { from: 'CU2', to: 'Y1', dotted: true },
      { from: 'Y1', to: 'BA1', dotted: true },
      { from: 'Y1', to: 'BA2', dotted: true }
    ]
  },
  'silicon': {
    chemicalName: 'Monocrystalline Crystalline Silicon Tetrahedral Mesh',
    formula: 'Pure Silicon Crystalline Substrate',
    weightOrScale: 'Diamond cubic structure spacing 0.543 nm',
    interactionMechanism: 'Tetrahedral shared sp3 covalent bonding, where electron-hole carrier drift controls electrical flux.',
    keyBonds: ['Silicon-Silicon pure covalent bonds', 'Trace substitutional dopant indices'],
    steps: [
      { title: 'Thermal Freeing', desc: 'High thermal energy breaks atomic covalent silicon-silicon valence bonds.' },
      { title: 'Carrier Migration', desc: 'Ejected electrons enter conduction bands, leaving vacant electron holes behind.' },
      { title: 'Dislocation Arrest', desc: 'Free electron carriers encounter vacancies or plane dislocation zones, recombining.' },
      { title: 'Conduction Mod', desc: 'Adding phosphorous or boron dopants generates stable excess carriers to control current.' }
    ],
    atoms: [
      { id: 'SI1', label: 'Si', x: 200, y: 200, color: '#64748b', desc: 'Silicon covalent atom' },
      { id: 'SI2', label: 'Si', x: 140, y: 140, color: '#64748b', desc: 'Covalent silicon tetrahedral peak' },
      { id: 'SI3', label: 'Si', x: 260, y: 140, color: '#64748b', desc: 'Silicon network connection' },
      { id: 'SI4', label: 'Si', x: 140, y: 260, color: '#64748b', desc: 'Silicon atom base block' },
      { id: 'E_VAC', label: 'Void', x: 260, y: 260, color: '#ef4444', desc: 'Lattice empty vacancy / dislocation point defect' }
    ],
    bonds: [
      { from: 'SI1', to: 'SI2', double: true },
      { from: 'SI1', to: 'SI3', double: true },
      { from: 'SI1', to: 'SI4', double: true },
      { from: 'SI1', to: 'E_VAC', dotted: true }
    ]
  }
};

// Simple helper to synthesize structure dynamically that has not been predefined
const generateFallbackStructure = (specimenName: string): SpecimenStructureData => {
  return {
    chemicalName: specimenName,
    formula: 'Synthesized Compound',
    weightOrScale: 'Variable Organic/Macro Hybrid Scale',
    interactionMechanism: 'Dynamic physical-chemical contact and alignment.',
    keyBonds: ['Polar functional groups', 'Electrostatic interaction planes'],
    steps: [
      { title: 'System Introduction', desc: 'Chemical structures orient themselves near aqueous microfluidic targets.' },
      { title: 'Hydrogen Interlocking', desc: 'Molecules align, creating active polar hydrogen bonds.' },
      { title: 'Conformational Twist', desc: 'Torsional molecular energy shifts shape to bind localized receptors.' },
      { title: 'Bio-Physic Cascade', desc: 'Interaction completes, prompting immediate biochemical cascades.' }
    ],
    atoms: [
      { id: 'FA1', label: 'C', x: 150, y: 200, color: '#6366f1', desc: 'Skeletal carbon core' },
      { id: 'FA2', label: 'N', x: 200, y: 160, color: '#3b82f6', desc: 'Secondary active coordinate' },
      { id: 'FA3', label: 'O', x: 250, y: 200, color: '#ef4444', desc: 'Dynamic structural polar oxygen' },
      { id: 'FA4', label: 'R', x: 200, y: 240, color: '#10b981', desc: 'Functional sidechain group' }
    ],
    bonds: [
      { from: 'FA1', to: 'FA2' },
      { from: 'FA2', to: 'FA3', double: true },
      { from: 'FA1', to: 'FA4' }
    ]
  };
};

export default function MolecularViewer({ analysis, language }: MolecularViewerProps) {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [hoveredAtom, setHoveredAtom] = useState<any | null>(null);

  // Look up structural profile for chemical formula or fallback dynamically
  const specimenKey = Object.keys(structuralProfiles).find(
    k => analysis.specimenName.toLowerCase().includes(k) || 
         (analysis.classification && analysis.classification.toLowerCase().includes(k)) ||
         (analysis.formulaOrMolarMass && analysis.formulaOrMolarMass.toLowerCase().includes(k))
  );

  const struct = specimenKey ? structuralProfiles[specimenKey] : generateFallbackStructure(analysis.specimenName);

  // Reset active process step to 0 when specimen changes
  useEffect(() => {
    setActiveStep(0);
    setHoveredAtom(null);
  }, [analysis.specimenName]);

  const selectStepLabel = (stepIdx: number) => {
    setActiveStep(stepIdx);
  };

  return (
    <div className="w-full flex flex-col gap-4 max-w-[500px] select-none text-left">
      
      {/* Visual Molecular Structural SVG Frame */}
      <div className="relative w-full aspect-square bg-[#030611] rounded-2xl border border-slate-800/80 overflow-hidden shadow-2xl flex flex-col justify-between p-3.5">
        
        {/* Holographic grid wallpaper and grid overlays */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(20,24,40,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(20,24,40,0.5)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none opacity-30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-72 w-72 rounded-full bg-indigo-500/5 blur-3xl pointer-events-none" />

        {/* Top Header Labels */}
        <div className="flex justify-between items-start z-10">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-1">
              <Compass className="h-3 w-3 animate-spin" style={{ animationDuration: '6s' }} />
              🔬 STRUCT - HOLOGRAPHIC PROJECTION
            </span>
            <span className="text-xs font-semibold text-white mt-0.5 truncate max-w-[280px]">
              {struct.chemicalName}
            </span>
          </div>
          <div className="text-right flex flex-col font-mono text-[9px]">
            <span className="text-slate-500 text-[10px] font-bold">{struct.formula}</span>
            <span className="text-slate-400">{struct.weightOrScale}</span>
          </div>
        </div>

        {/* Molecular Display SVG */}
        <div className="relative flex-1 flex items-center justify-center py-2 z-10">
          <svg className="w-full h-full min-h-[175px] max-h-[225px]" viewBox="0 0 400 350">
            
            {/* Background interactive process wave ring */}
            <circle
              cx="200"
              cy="180"
              r={70 + activeStep * 12}
              fill="none"
              stroke="#6366f1"
              strokeDasharray="4,8"
              strokeWidth="1"
              className="opacity-20 animate-spin"
              style={{ animationDuration: '20s' }}
            />

            {/* Drawing chemical bonds */}
            {struct.bonds.map((bond, idx) => {
              const fromAtom = struct.atoms.find(a => a.id === bond.from);
              const toAtom = struct.atoms.find(a => a.id === bond.to);
              
              if (!fromAtom || !toAtom) return null;

              if (bond.dotted) {
                return (
                  <line
                    key={idx}
                    x1={fromAtom.x}
                    y1={fromAtom.y}
                    x2={toAtom.x}
                    y2={toAtom.y}
                    stroke="#a855f7"
                    strokeWidth="1.5"
                    strokeDasharray="3,3"
                    className="opacity-70"
                  />
                );
              }

              if (bond.double) {
                // Calculate slight offsets for double bonds
                const dx = toAtom.x - fromAtom.x;
                const dy = toAtom.y - fromAtom.y;
                const len = Math.sqrt(dx*dx + dy*dy) || 1;
                const ox = (-dy / len) * 3;
                const oy = (dx / len) * 3;

                return (
                  <g key={idx}>
                    <line
                      x1={fromAtom.x + ox}
                      y1={fromAtom.y + oy}
                      x2={toAtom.x + ox}
                      y2={toAtom.y + oy}
                      stroke="#4338ca"
                      strokeWidth="2"
                    />
                    <line
                      x1={fromAtom.x - ox}
                      y1={fromAtom.y - oy}
                      x2={toAtom.x - ox}
                      y2={toAtom.y - oy}
                      stroke="#4338ca"
                      strokeWidth="2"
                    />
                  </g>
                );
              }

              return (
                <line
                  key={idx}
                  x1={fromAtom.x}
                  y1={fromAtom.y}
                  x2={toAtom.x}
                  y2={toAtom.y}
                  stroke="#1e293b"
                  strokeWidth="2.5"
                  className="transition-all hover:stroke-indigo-400 duration-250"
                />
              );
            })}

            {/* Drawing atmospheric molecules atoms nodes */}
            {struct.atoms.map((atom) => {
              const isHovered = hoveredAtom?.id === atom.id;
              
              return (
                <g 
                  key={atom.id}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredAtom(atom)}
                  onMouseLeave={() => setHoveredAtom(null)}
                >
                  {/* Glowing halo */}
                  <circle
                    cx={atom.x}
                    cy={atom.y}
                    r={isHovered ? 17 : 12}
                    fill={atom.color}
                    className="opacity-15 transition-all duration-300"
                  />
                  
                  {/* Outer delicate ring */}
                  <circle
                    cx={atom.x}
                    cy={atom.y}
                    r={isHovered ? 13 : 9}
                    fill="none"
                    stroke={atom.color}
                    strokeWidth={isHovered ? 2 : 1}
                    className="transition-all duration-300"
                  />

                  {/* Main solid center node */}
                  <circle
                    cx={atom.x}
                    cy={atom.y}
                    r="7.5"
                    fill="#02040a"
                    stroke="#1e293b"
                    strokeWidth="1.5"
                  />

                  {/* Short symbol text */}
                  <text
                    x={atom.x}
                    y={atom.y + 3}
                    textAnchor="middle"
                    fill={atom.color}
                    className="font-mono text-[8px] font-black pointer-events-none"
                  >
                    {atom.label}
                  </text>
                </g>
              );
            })}

          </svg>
        </div>

        {/* Live Hover Info Drawer Panel */}
        <div className="bg-slate-950/90 border border-slate-900 rounded-xl p-2 min-h-[48px] flex items-center justify-between z-10 select-none">
          {hoveredAtom ? (
            <div className="flex flex-col">
              <span className="text-[10px] font-semibold text-slate-105 uppercase tracking-wide flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: hoveredAtom.color }} />
                Atom Node: {hoveredAtom.id} ({hoveredAtom.label})
              </span>
              <p className="text-[9.5px] text-slate-400 mt-0.5 leading-tight font-sans">
                {hoveredAtom.desc}
              </p>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-slate-500">
              <HelpCircle className="h-3.5 w-3.5 text-indigo-500/70" />
              <span className="text-[9.5px] font-sans">
                {language === 'fr' 
                  ? "Survolez les sphères atomiques (C, N, O, S, Fe) pour obtenir des descriptions quantiques."
                  : "Hover over atomic elements (C, N, O, S, Fe) to read structural details."}
              </span>
            </div>
          )}
          
          <div className="flex items-center gap-1 text-right text-[10px] font-mono text-indigo-400 bg-indigo-950/40 border border-indigo-900/40 rounded px-1.5 py-0.5">
            <RefreshCw className="h-2.5 w-2.5 animate-spin" />
            <span>ACTIVE SYSTEM</span>
          </div>
        </div>

      </div>

      {/* Structured Biological Process Timeline Panel */}
      <div className="bg-slate-950/80 border border-slate-800/80 rounded-2xl p-4 flex flex-col gap-3 font-sans relative">
        
        {/* Panel Header */}
        <div className="flex items-center justify-between border-b border-slate-900 pb-2">
          <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-slate-105">
            <Activity className="h-4 w-4 text-emerald-400 animate-pulse" />
            <span>
              {language === 'fr' ? 'PROCESSUS BIOCHIMIQUE & PHYSIQUE' : 'BIOCHEMICAL PROCESS & PATHWAYS'}
            </span>
          </div>
          <span className="text-[9.5px] text-indigo-400 font-mono font-semibold uppercase">
            STAGES 0{activeStep + 1}/04
          </span>
        </div>

        {/* Interaction mechanism metadata summary text */}
        <p className="text-[10.5px] text-slate-405 leading-relaxed bg-slate-900/60 p-2.5 border border-slate-850 rounded-xl">
          <span className="font-semibold text-indigo-300">
            {language === 'fr' ? 'Mécanisme d\'interaction : ' : 'Binding Mechanism: '}
          </span>
          {struct.interactionMechanism}
        </p>

        {/* Interactive Buttons for steps */}
        <div className="grid grid-cols-4 gap-1.5 text-[10px] font-mono font-semibold select-none">
          {struct.steps.map((st, sIdx) => (
            <button
              key={sIdx}
              id={`step-select-btn-${sIdx}`}
              onClick={() => selectStepLabel(sIdx)}
              className={`py-1 px-1 rounded-lg border text-center transition-all cursor-pointer ${
                activeStep === sIdx
                  ? 'bg-indigo-600/30 text-indigo-300 border-indigo-500 font-bold shadow-md'
                  : 'bg-slate-900/50 text-slate-450 border-transparent hover:text-white hover:bg-slate-900'
              }`}
            >
              STEP 0{sIdx + 1}
            </button>
          ))}
        </div>

        {/* Selected step details card */}
        <div className="bg-indigo-900/10 border border-indigo-950/50 rounded-xl p-3 flex flex-col gap-1 transition-all">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
            <Beaker className="h-4.5 w-4.5 text-indigo-400" />
            <span>{struct.steps[activeStep].title}</span>
          </div>
          <p className="text-[10.5px] text-slate-350 leading-relaxed pl-6 font-sans">
            {struct.steps[activeStep].desc}
          </p>
        </div>

        {/* Extra scientific properties of this chemical profile */}
        <div className="flex flex-wrap gap-1.5">
          {struct.keyBonds.map((kb, bIdx) => (
            <span
              key={bIdx}
              className="text-[9px] font-mono bg-slate-900 text-slate-400 border border-slate-800 rounded px-2 py-0.5"
            >
              ✔ {kb}
            </span>
          ))}
        </div>

      </div>

    </div>
  );
}
