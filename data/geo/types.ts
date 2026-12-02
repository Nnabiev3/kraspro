import type { ServiceStep } from "../services";

export type LocalPlanningNote = { title: string; description: string; sourceUrl?: string };

export type LocalServiceGuide = {
  processTitle: string;
  steps: readonly [ServiceStep, ServiceStep, ServiceStep, ServiceStep];
  homes: string;
  notes: readonly [LocalPlanningNote, LocalPlanningNote, LocalPlanningNote];
  nearby: readonly string[];
  relatedServices: readonly string[];
  image?: { src: string; alt: string; width: number; height: number };
  indexable: boolean;
};
