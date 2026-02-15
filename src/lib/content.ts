import fs from "fs";
import path from "path";
import type { Milestone, TechItem, ExperimentResult } from "@/types";

const contentDir = path.join(process.cwd(), "content");

export function getTimeline(): Milestone[] {
  return JSON.parse(fs.readFileSync(path.join(contentDir, "timeline.json"), "utf-8"));
}

export function getTechStack(): TechItem[] {
  return JSON.parse(fs.readFileSync(path.join(contentDir, "techstack.json"), "utf-8"));
}

export function getExperiments(): ExperimentResult[] {
  return JSON.parse(fs.readFileSync(path.join(contentDir, "experiments.json"), "utf-8"));
}
