"use client";

import { useState, type ReactNode } from "react";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { StarsBackground } from "@/components/ui/stars-background";
import { Component as EtheralShadow } from "@/components/ui/etheral-shadow";

import { NavBar } from "@/components/ui/nav-bar";
import { ShinyButton } from "@/components/ui/shiny-button";
import { RevealCard } from "@/components/ui/reveal-card";
import { RevealGrid } from "@/components/ui/reveal-grid";
import { motion } from "framer-motion";
import { Github, Linkedin, ExternalLink, Sparkles, X, Code2 } from "lucide-react";
import { ExperienceSection } from "@/components/ExperienceSection";
import { GlowCursor } from "@/components/GlowCursor";
import { SkillsRibbon } from "@/components/SkillsRibbon";
import { ConnectSection } from "@/components/ConnectSection";
import { ReactLenis } from 'lenis/react';
import { useFinePointer } from "@/lib/use-device";

// ── Types ───────────────────────────────────────────────────────────────────
type Project = {
    title: string;
    description: string;
    tech: string[];
    link?: string;
    highlights: string[];
    logo?: string;
};

// ── Content Data ────────────────────────────────────────────────────────────
const PROJECTS: Project[] = [
    {
        title: "Gyftport",
        description: "Gift card marketplace platform with cross-platform integrations, async order processing, and seamless partner API connectivity.",
        tech: ["Django", "Next.js", "PostgreSQL", "GraphQL", "Redis", "RabbitMQ", "Celery", "AWS"],
        highlights: [
            "Led backend & web platform as Technical Lead",
            "Built async order processing with Celery & RabbitMQ",
            "Developed GraphQL & REST APIs for third-party integrations"
        ],
        logo: "/logos/gyftport.png"
    },
    {
        title: "OneCall AI Onboarding",
        description: "Insurance automation platform for onboarding workflows including biometric verification, interview processing, and automated document generation.",
        tech: ["Django", "Python", "Next.js", "MySQL", "REST API", "JWT Auth"],
        highlights: [
            "AI face scan, BMI calculator & video/audio interview workflows",
            "Biometric verification & automated document generation",
            "Health verification system for insurance onboarding"
        ],
        logo: "/logos/onecall.jpg"
    },
    {
        title: "MyFinalyst",
        description: "SaaS financial platform integrating Tally ERP, Tally Prime & Microsoft Business Central for automated financial sync and reporting.",
        tech: ["React", "Redux", "Java Spring Boot", "MongoDB", "REST APIs"],
        highlights: [
            "Integrated Tally ERP, Tally Prime & MS Business Central",
            "Built responsive dashboards & financial reporting modules",
            "Modules for Loans, Receivables & Accounting Policies"
        ],
        logo: "/logos/myfinalyst.png"
    },
    {
        title: "Hirelines",
        description: "SaaS recruitment platform automating screening, coding assessments, interviews, and candidate workflows for enterprises.",
        tech: ["Django", "REST APIs", "MySQL", "HTML", "JavaScript", "AWS"],
        highlights: [
            "Automated screening, coding assessments & interview scheduling",
            "Integrated scoring systems & hiring workflow APIs",
            "Managed AWS EC2, PM2, Nginx & CloudFront deployments"
        ],
        logo: "/logos/hireLines.svg"
    }
];

// ── UI Components ───────────────────────────────────────────────────────────
const SectionHeader = ({ title, subtitle }: { title: string; subtitle?: string }) => (
    <div className="flex flex-col gap-2 mb-8">
        <h2 className="text-[10px] md:text-xs font-Turbine tracking-[0.4em] text-white/60 uppercase">{title}</h2>
        {subtitle && <p className="text-2xl md:text-3xl font-Case text-white leading-tight">{subtitle}</p>}
    </div>
);

// ── Main Page ───────────────────────────────────────────────────────────────
export function LandingPage() {
    const [showResume, setShowResume] = useState(false);
    // Desktop-only extras (smooth-scroll hijack + custom cursor) cost a lot on phones
    const finePointer = useFinePointer();



    const handleResumeClick = () => {
        const isMobile = window.innerWidth < 768;
        if (isMobile) {
            // Mobile browsers can't render PDFs in iframes — open natively
            window.open("/resume/PratapRaju_Senior_Software_Engineer.pdf", "_blank");
        } else {
            setShowResume(true);
        }
    };

    return (
        <MaybeLenis enabled={finePointer}>
            {finePointer && <GlowCursor />}

            {/* ── Resume Modal ── */}
            {showResume && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[999] flex items-center justify-center p-4 md:p-8"
                    onClick={() => setShowResume(false)}
                >
                    {/* Backdrop */}
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

                    {/* Modal Box */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ type: "spring", stiffness: 260, damping: 28 }}
                        className="relative z-10 w-full max-w-4xl h-[90vh] flex flex-col rounded-2xl overflow-hidden border border-white/10 shadow-[0_25px_80px_rgba(0,0,0,0.8)] bg-zinc-950"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Modal Header */}
                        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-white/10 shrink-0">
                            <div className="flex flex-col min-w-0">
                                <span className="font-Case text-white text-base md:text-lg tracking-wide truncate">Pratap Raju</span>
                                <span className="font-Turbine text-[9px] md:text-[10px] text-white/40 tracking-widest uppercase">Senior Software Engineer · Resume</span>
                            </div>
                            <div className="flex items-center gap-2 ml-auto">
                                <a
                                    href="/resume/PratapRaju_Senior_Software_Engineer.pdf"
                                    download
                                    className="font-Turbine font-bold text-[10px] tracking-widest uppercase px-4 py-2 rounded-xl bg-emerald-500 text-white hover:bg-emerald-400 transition-colors whitespace-nowrap"
                                >
                                    Download
                                </a>
                                <button
                                    onClick={() => setShowResume(false)}
                                    className="w-8 h-8 shrink-0 flex items-center justify-center rounded-full border border-white/10 text-white/50 hover:text-white hover:border-white/30 transition-colors"
                                >
                                    <X size={14} />
                                </button>
                            </div>
                        </div>

                        {/* PDF Iframe */}
                        <iframe
                            src="/resume/PratapRaju_Senior_Software_Engineer.pdf"
                            className="w-full flex-1 bg-white"
                            title="Pratap Raju Resume"
                        />
                    </motion.div>
                </motion.div>
            )}

            {/* Premium Fixed Background Underlay */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <AuroraBackground>
                    <div className="absolute inset-0 z-5">
                        <StarsBackground
                            starDensity={0.0002}
                            allStarsTwinkle={true}
                            twinkleProbability={8}
                            minTwinkleSpeed={3}
                            maxTwinkleSpeed={5}
                        />
                    </div>

                    <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
                        <EtheralShadow
                            sizing="fill"
                            color="rgba(255, 255, 255, 0)"
                            noise={{ opacity: 0.7, scale: 1.2 }}
                        />
                    </div>
                </AuroraBackground>
            </div>

            {/* Native Scrolling Content Container */}
            <div className="relative z-20 min-h-screen p-4 md:p-8 flex flex-col gap-12 w-full">
                {/* Navigation */}
                <div className="flex items-center justify-center sticky top-0 z-50 pt-4">
                    <NavBar />
                </div>

                {/* Hero Section */}
                <section id="home" className="flex flex-col items-center justify-center pt-16 mb-16 gap-6 text-center text-white">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="w-full font-Case font-normal md:text-[8rem] lg:text-[10rem] text-5xl tracking-tight text-white pb-4 drop-shadow-2xl">
                            PRATAP <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-600">RAJU</span>
                        </h1>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="flex flex-col items-center gap-4"
                    >
                        <p className="font-Turbine font-light md:text-2xl text-xl text-white max-w-2xl leading-relaxed drop-shadow-lg">
                            Building Scalable Full Stack Solutions with AI-Driven Excellence.
                        </p>
                        <div className="flex gap-4 mt-4">
                            <a href="https://github.com/pr40934" target="_blank" rel="noreferrer">
                                <ShinyButton className="!p-3 border border-white/10 bg-white/5 md:backdrop-blur-md !rounded-2xl"><Github size={20} /></ShinyButton>
                            </a>
                            <a href="https://www.linkedin.com/in/pratap-raju/" target="_blank" rel="noreferrer">
                                <ShinyButton className="!p-3 border border-white/10 bg-white/5 md:backdrop-blur-md !rounded-2xl"><Linkedin size={20} /></ShinyButton>
                            </a>
                            <ShinyButton onClick={handleResumeClick} className="font-Turbine tracking-widest text-xs uppercase px-8 border border-white/10 bg-white/5 md:backdrop-blur-md !rounded-2xl">
                                View Full CV
                            </ShinyButton>
                        </div>
                    </motion.div>
                </section>

                <div className="max-w-7xl mx-auto w-full flex flex-col gap-24 pb-32 text-white">

                    {/* Projects Section */}
                    <section id="projects">
                        <SectionHeader title="Selected Work" subtitle="Innovative solutions for complex problems." />
                        <RevealGrid maskSize={280} className="grid grid-cols-1 md:grid-cols-2">
                            {PROJECTS.map((project, i) => (
                                <RevealCard
                                    key={project.title}
                                    maskSize={280}
                                    className="flex flex-col gap-4 bg-white/[0.07] md:bg-white/5 md:backdrop-blur-md p-6"
                                >
                                    <div className="flex justify-between items-start">
                                        <div className="w-12 h-12 overflow-hidden flex items-center justify-center">
                                            {project.logo ? (
                                                <img
                                                    src={project.logo}
                                                    alt={`${project.title} logo`}
                                                    className="w-full h-full object-contain rounded-lg"
                                                />
                                            ) : (
                                                i === 0 ? <Sparkles size={24} className="text-emerald-400" /> : <Code2 size={24} className="text-white/60" />
                                            )}
                                        </div>
                                        <ExternalLink size={18} className="text-white/30" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-Case mt-2 mb-2 text-white">{project.title}</h3>
                                        <p className="text-sm text-white font-Turbine leading-relaxed mb-4 drop-shadow-sm">
                                            {project.description}
                                        </p>
                                    </div>
                                    <div className="mt-auto">
                                        <div className="flex flex-wrap gap-2 mb-4">
                                            {project.tech.map(t => (
                                                <span key={t} className="text-[10px] font-Turbine tracking-wider uppercase bg-white/5 border border-white/10 px-2 py-1 rounded">
                                                    {t}
                                                </span>
                                            ))}
                                        </div>
                                        <ul className="text-xs text-white/50 space-y-1 list-disc list-inside mb-4">
                                            {project.highlights.map(h => <li key={h}>{h}</li>)}
                                        </ul>
                                    </div>
                                </RevealCard>
                            ))}
                        </RevealGrid>
                    </section>
                </div>

                <div className="max-w-7xl mx-auto w-full flex flex-col gap-24 pt-24 pb-24 text-white">

                    {/* Interactive Premium Widescreen Timeline Section */}
                    <ExperienceSection />

                </div>

                {/* Skills & Expertise Section (Edge to Edge) */}
                <section id="skills" className="w-full">
                    <SkillsRibbon />
                </section>

                <ConnectSection />

            </div>
        </MaybeLenis>
    );
}

// Lenis runs its own rAF loop every frame; on touch devices native scrolling is smoother.
function MaybeLenis({ enabled, children }: { enabled: boolean; children: ReactNode }) {
    return enabled ? <ReactLenis root>{children}</ReactLenis> : <>{children}</>;
}
