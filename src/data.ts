/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PresetSpecimen } from './types';

export const presetSpecimens: PresetSpecimen[] = [
  // Medicine
  {
    id: 'sars-cov-2',
    name: 'SARS-CoV-2 Coronaviridae',
    query: 'SARS-CoV-2 virus viral particles inside cell membrane TEM',
    domain: 'medicine',
    category: 'Virology',
    summary: 'Morphology of spherical enveloped virions featuring characteristic crown-like glycoprotein spike projections.'
  },
  {
    id: 'malaria',
    name: 'Plasmodium falciparum (Malaria parasite)',
    query: 'Plasmodium falciparum ring-stage trophozoite inside infected red blood cells Giemsa stain',
    domain: 'medicine',
    category: 'Hematology & Parasitology',
    summary: 'Giemsa-stained peripheral blood smear depicting classic thin ring-forms (signet rings) inside parasitized erythrocytes.'
  },
  {
    id: 'tuberculosis',
    name: 'Mycobacterium tuberculosis',
    query: 'Mycobacterium tuberculosis acid-fast stain Ziehl-Neelsen bacilli',
    domain: 'medicine',
    category: 'Bacteriology',
    summary: 'Red-colored slender rod-like acid-fast bacilli bunched together in classic cord-like arrangements.'
  },
  // Chemistry
  {
    id: 'graphene',
    name: 'Graphene Lattice Layer',
    query: 'Single-layer graphene hexagonal honey-comb crystalline lattice atomic resolution STM',
    domain: 'chemistry',
    category: 'Nanomaterials',
    summary: 'Brilliant hexagonal carbon ring network demonstrating flawless sp2-hybridized symmetry at sub-nanometer scale.'
  },
  {
    id: 'nacl',
    name: 'Sodium Chloride Lattice',
    query: 'Sodium chloride NaCl cubic crystal lattice face-centered grid',
    domain: 'chemistry',
    category: 'Inorganic Minerals',
    summary: 'Halite mineral structure illustrating cubic cleavage planes and highly ordered sodium and chloride face-centered arrays.'
  },
  {
    id: 'aspirin',
    name: 'Aspirin Crystals (Acetylsalicylic Acid)',
    query: 'Aspirin acetylsalicylic acid crystals polarized light microscopy',
    domain: 'chemistry',
    category: 'Organic Synthesis',
    summary: 'Striking multi-colored plate-like monoclinic crystals showing vivid interference patterns under polarized light.'
  },
  // Pharmacology
  {
    id: 'caffeine',
    name: 'Caffeine Crystals',
    query: 'Caffeine acicular crystalline needle mesh polarized light',
    domain: 'pharmacology',
    category: 'Alkaloid Stimulants',
    summary: 'Splendid acicular (needle-shaped) monoclinic prismatic crystal clusters of anhydrous methylxanthine.'
  },
  {
    id: 'penicillin',
    name: 'Penicillium Chrysogenum',
    query: 'Penicillium spores conidiophores brush-like fungal mold structure',
    domain: 'pharmacology',
    category: 'Antibiotics & Mycology',
    summary: 'Visual mold structure featuring brush-like conidiophores branching into chain-like spherical conidia (spores).'
  },
  // Physics
  {
    id: 'superconductor',
    name: 'Yttrium Barium Copper Oxide (YBCO)',
    query: 'YBCO High-temperature superconductor crystal lattice grain boundaries SEM',
    domain: 'physics',
    category: 'Condensate Physics',
    summary: 'Superconducting layered perovskite grid displaying twin crystal boundaries and oxide grain defects.'
  },
  {
    id: 'silicon',
    name: 'Silicon Single-Crystal Defects',
    query: 'Monocrystalline Silicon surface atomic grid lattice dislocations',
    domain: 'physics',
    category: 'Semiconductor Physics',
    summary: 'Observation of plane dislocation centers, edge boundaries, and atomic voids in hyper-pure monocrystalline silicon substrates.'
  }
];
