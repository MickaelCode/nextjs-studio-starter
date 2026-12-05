"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  roadmapData,
  roadmapIntro,
  sprintTracks,
  sprintWeeks,
  type SprintMilestone,
  type SprintWeek,
  type TrackCategory,
} from "@/data/services";

type WeekFilter = "Toutes" | SprintWeek;

function getPhaseBadgeStyle(phase: SprintMilestone["phase"]) {
  switch (phase) {
    case "Stratégie":
      return "bg-brand-accent-soft text-brand-accent border-brand-accent/25";
    case "Design":
      return "bg-violet-500/12 text-violet-600 border-violet-500/25 [html[data-design='nocturne']_&]:text-violet-300";
    case "Développement":
      return "bg-emerald-500/12 text-emerald-700 border-emerald-500/25 [html[data-design='nocturne']_&]:text-emerald-300";
    case "Recette":
      return "bg-amber-500/12 text-amber-700 border-amber-500/25 [html[data-design='nocturne']_&]:text-amber-300";
  }
}

export default function RoadmapSection() {
  const [activeTrack, setActiveTrack] =
    useState<TrackCategory>("Site Vitrine");
  const [activeWeek, setActiveWeek] = useState<WeekFilter>("Toutes");

  const weeksToRender =
    activeWeek === "Toutes" ? sprintWeeks : [activeWeek];

  return (
    <section
      id="feuille-de-route"
      className="py-24 bg-brand-bg border-b border-brand-border"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-accent mb-3">
            {roadmapIntro.eyebrow}
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-fg tracking-tight mb-4">
            {roadmapIntro.title}
          </h2>
          <p className="text-brand-muted text-base sm:text-lg max-w-2xl mx-auto">
            {roadmapIntro.description}
          </p>
        </div>

        {/* Onglets de parcours */}
        <div className="flex justify-center mb-6">
          <div
            role="tablist"
            aria-label="Choisir un type de projet"
            className="grid grid-cols-2 bg-brand-card rounded-2xl p-1.5 w-full max-w-xl border border-brand-border gap-1 shadow-xs"
          >
            {sprintTracks.map((track) => (
              <button
                key={track}
                type="button"
                role="tab"
                aria-selected={activeTrack === track}
                onClick={() => setActiveTrack(track)}
                className={cn(
                  "py-3 rounded-xl text-sm font-semibold transition-all",
                  activeTrack === track
                    ? "bg-brand-btn-bg text-brand-btn-fg shadow-xs"
                    : "text-brand-muted hover:text-brand-fg"
                )}
              >
                {track}
              </button>
            ))}
          </div>
        </div>

        {/* Filtres par semaine */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          <button
            type="button"
            onClick={() => setActiveWeek("Toutes")}
            className={cn(
              "px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all border",
              activeWeek === "Toutes"
                ? "bg-brand-accent text-brand-accent-contrast border-brand-accent"
                : "bg-brand-card text-brand-muted border-brand-border hover:text-brand-fg"
            )}
          >
            Toutes les semaines
          </button>
          {sprintWeeks.map((week) => (
            <button
              key={week}
              type="button"
              onClick={() => setActiveWeek(week)}
              className={cn(
                "px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all border",
                activeWeek === week
                  ? "bg-brand-accent text-brand-accent-contrast border-brand-accent"
                  : "bg-brand-card text-brand-muted border-brand-border hover:text-brand-fg"
              )}
            >
              {week}
            </button>
          ))}
        </div>

        {/* Contenu de la feuille de route */}
        <div className="min-h-[320px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeTrack}-${activeWeek}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-8"
            >
              {weeksToRender.map((week) => {
                const milestones = roadmapData[activeTrack][week];
                return (
                  <div key={week} className="space-y-3.5">
                    <div className="border-b border-brand-border pb-2">
                      <h3 className="font-heading text-xl font-bold text-brand-fg">
                        {week}
                      </h3>
                    </div>

                    <div className="space-y-3">
                      {milestones.map((milestone) => (
                        <div
                          key={milestone.title}
                          className="bg-brand-card border border-brand-border rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs"
                        >
                          <div>
                            <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                              <span className="text-base font-semibold text-brand-fg">
                                {milestone.title}
                              </span>
                              <span
                                className={cn(
                                  "text-[11px] font-semibold px-2.5 py-0.5 rounded-full border",
                                  getPhaseBadgeStyle(milestone.phase)
                                )}
                              >
                                {milestone.phase}
                              </span>
                            </div>
                            <span className="text-xs font-semibold text-brand-accent">
                              {milestone.duration}
                            </span>
                          </div>

                          <div className="text-xs sm:text-sm font-medium text-brand-muted sm:text-right">
                            Livrable :{" "}
                            <span className="text-brand-fg font-semibold">
                              {milestone.deliverable}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
