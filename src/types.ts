/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type SpecimenDomain = 'medicine' | 'chemistry' | 'pharmacology' | 'physics';

export interface Hotspot {
  name: string;
  x: number; // 0 to 100
  y: number; // 0 to 100
  description: string;
}

export interface SimulationParameters {
  primaryColor: string;
  secondaryColor: string;
  particleType: 'cell' | 'crystal' | 'spore' | 'rod' | 'particle' | 'field';
  particleCount: number;
  particleSize: number;
  movementSpeed: number;
  hasFlagella: boolean;
  noiseLevel: number;
}

export interface ScientificAnalysisBlock {
  header1: string;
  content1: string;
  header2: string;
  content2: string;
}

export interface SpecimenAnalysis {
  specimenName: string;
  domain: SpecimenDomain;
  description: string;
  classification: string;
  formulaOrMolarMass?: string;
  keyFeatures: string[];
  morphologyDescription: string;
  suggestedMagnifications: number[];
  slidePreparation: string;
  hotspots: Hotspot[];
  simulationParameters: SimulationParameters;
  scientificAnalysis: ScientificAnalysisBlock;
  researchNotes: string;
  aiImageUrl?: string;
}

export interface PresetSpecimen {
  id: string;
  name: string;
  query: string;
  domain: SpecimenDomain;
  category: string;
  summary: string;
}
