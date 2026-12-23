"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import {
    ArrowUpRight,
    BadgeCheck,
    Bell,
    Box,
    Building2,
    Database,
    Camera,
    ChevronLeft,
    CreditCard,
    FileSpreadsheet,
    Github,
    GraduationCap,
    History,
    Home,
    ImageUp,
    KeyRound,
    LayoutDashboard,
    LogIn,
    Mail,
    MapPin,
    Maximize2,
    Monitor,
    QrCode,
    RefreshCw,
    Repeat,
    ScanLine,
    Server,
    Settings,
    ShieldCheck,
    ShoppingCart,
    Smartphone,
    Sparkles,
    Ticket,
    Users,
    WifiOff,
    Wind,
    Zap,
    X,
    type LucideIcon,
} from "lucide-react";
import {
    SiBun,
    SiCloudinary,
    SiExpo,
    SiGoogle,
    SiHono,
    SiJsonwebtokens,
    SiNextdotjs,
    SiNodedotjs,
    SiPostgresql,
    SiReact,
    SiSqlite,
    SiTailwindcss,
    SiThreedotjs,
    SiZod,
} from "react-icons/si";
import { type IconType } from "react-icons";
import { Link } from "@/i18n/navigation";
import { type ProjectItem } from "@/common/constants/projects";
import { TECH_MAP } from "@/common/constants/tech-icons";
import { WAVY_CONTENT, WAVY_REPOS, WAVY_TEAM, type WavyLocale } from "./content";

// ── Wavy brand palette ────────────────────────────────────────────
const PINK = "#EC4899";
const PURPLE = "#8B5CF6";
const BLUE = "#3B82F6";
const BRAND_GRADIENT = `linear-gradient(135deg, ${PINK}, ${PURPLE} 55%, ${BLUE})`;
const ACCENTS = [PINK, PURPLE, BLUE];

// Soft pastel surface used for hero / highlight panels (tinted in dark mode).
const PASTEL =
    "bg-gradient-to-br from-pink-50 via-violet-50 to-sky-50 dark:from-pink-500/10 dark:via-violet-500/10 dark:to-sky-500/10";

const fadeUp = {
    initial: { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.45, ease: "easeOut" as const },
};

// ── Small building blocks ─────────────────────────────────────────
function GradientText({ children }: { children: ReactNode }) {
    return (
        <span className="bg-clip-text text-transparent" style={{ backgroundImage: BRAND_GRADIENT }}>
            {children}
        </span>
    );
}

function Section({ index, label, title, lead, children }: { index: number; label: string; title: string; lead?: string; children: ReactNode }) {
    return (
        <motion.section {...fadeUp} className="flex flex-col gap-5 scroll-mt-24">
            <div className="flex flex-col gap-2">
                <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    <span className="font-mono">
                        <GradientText>{String(index).padStart(2, "0")}</GradientText>
                    </span>
                    <span className="h-px w-6 bg-border" />
                    {label}
                </span>
                <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">{title}</h2>
                {lead && <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{lead}</p>}
            </div>
            {children}
        </motion.section>
    );
}

function IconBadge({ Icon, color, size = "md" }: { Icon: LucideIcon | IconType; color: string; size?: "sm" | "md" }) {
    const box = size === "sm" ? "h-8 w-8 rounded-lg" : "h-10 w-10 rounded-xl";
    return (
        <div className={`${box} flex shrink-0 items-center justify-center`} style={{ background: `${color}1A`, color }}>
            <Icon size={size === "sm" ? 15 : 18} />
        </div>
    );
}

function FeatureCard({ Icon, title, desc, color, i }: { Icon: LucideIcon; title: string; desc: string; color: string; i: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: (i % 6) * 0.04 }}
            className="group flex gap-3 rounded-2xl border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
        >
            <IconBadge Icon={Icon} color={color} />
            <div className="flex flex-col gap-0.5">
                <h4 className="text-sm font-semibold text-foreground">{title}</h4>
                <p className="text-xs leading-relaxed text-muted-foreground">{desc}</p>
            </div>
        </motion.div>
    );
}

function TechIcon({ techKey }: { techKey: ProjectItem["techStack"][number] }) {
    const tech = TECH_MAP[techKey];
    if (!tech) return null;
    const { Icon } = tech;
    return (
        <div
            title={tech.label}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-transform duration-200 hover:scale-110"
            style={{ background: tech.bg }}
        >
            <Icon size={16} color={tech.color} />
        </div>
    );
}

// Animated vertical connector between architecture layers.
function Connector({ label }: { label?: string }) {
    return (
        <div className="relative flex h-14 flex-col items-center justify-center">
            <div className="h-full w-px" style={{ background: `linear-gradient(${PINK}, ${BLUE})` }} />
            <motion.span
                className="absolute top-0 h-2 w-2 rounded-full"
                style={{ background: PURPLE, boxShadow: `0 0 10px ${PURPLE}` }}
                animate={{ top: ["0%", "100%"], opacity: [0, 1, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
            {label && (
                <span className="absolute left-1/2 ml-3 whitespace-nowrap rounded-full border border-border bg-card px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                    {label}
                </span>
            )}
        </div>
    );
}

// ── Static data that is the same in every language ────────────────
const COMPONENT_ICONS: LucideIcon[] = [Monitor, Smartphone, Server];
const ROLE_ICONS: LucideIcon[] = [Users, Building2, ShieldCheck, ScanLine];
const MOBILE_CUSTOMER_ICONS: LucideIcon[] = [LogIn, Sparkles, Home, MapPin, CreditCard, QrCode, Repeat, History, Settings];
const MOBILE_STAFF_ICONS: LucideIcon[] = [BadgeCheck, ScanLine, WifiOff, RefreshCw];
const WEB_CUSTOMER_ICONS: LucideIcon[] = [Sparkles, Ticket, MapPin, Box, Ticket, ShoppingCart, Users];
const WEB_BACKSTAGE_ICONS: LucideIcon[] = [LayoutDashboard, Ticket, Building2, FileSpreadsheet, RefreshCw, Users, Users, ShieldCheck, BadgeCheck];
const BACKEND_ICONS: LucideIcon[] = [Server, Zap, Database, ShieldCheck, Mail, CreditCard, Bell, KeyRound, WifiOff, ImageUp, FileSpreadsheet, Bell];
const FLOW_ICONS: LucideIcon[] = [ShoppingCart, CreditCard, Bell, QrCode, Mail, ScanLine];

const SERVICES: { key: string; name: string; Icon: LucideIcon | IconType; color: string }[] = [
    { key: "postgres", name: "PostgreSQL (Neon)", Icon: SiPostgresql, color: "#4F8CC9" },
    { key: "cloudinary", name: "Cloudinary", Icon: SiCloudinary, color: "#5B7BF0" },
    { key: "midtrans", name: "Midtrans", Icon: CreditCard, color: "#0EA5E9" },
    { key: "smtp", name: "SMTP / Email OTP", Icon: Mail, color: PINK },
    { key: "google", name: "Google OAuth", Icon: SiGoogle, color: "#EA4335" },
];

type StackItem = { key: string; name: string; Icon: LucideIcon | IconType; color: string };
const STACK: Record<"web" | "mobile" | "backend" | "services", StackItem[]> = {
    web: [
        { key: "nextjs", name: "Next.js", Icon: SiNextdotjs, color: "#94A3B8" },
        { key: "react", name: "React", Icon: SiReact, color: "#0EA5E9" },
        { key: "nodejs", name: "Node.js", Icon: SiNodedotjs, color: "#539E43" },
        { key: "tailwind", name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
        { key: "threejs", name: "Three.js", Icon: SiThreedotjs, color: "#94A3B8" },
        { key: "r3f", name: "React Three Fiber", Icon: Box, color: PURPLE },
    ],
    mobile: [
        { key: "expo", name: "Expo", Icon: SiExpo, color: "#94A3B8" },
        { key: "reactnative", name: "React Native", Icon: SiReact, color: "#0EA5E9" },
        { key: "exporouter", name: "Expo Router", Icon: SiExpo, color: PURPLE },
        { key: "nativewind", name: "NativeWind", Icon: Wind, color: "#06B6D4" },
        { key: "reanimated", name: "React Native Reanimated", Icon: Sparkles, color: PINK },
        { key: "expocamera", name: "Expo Camera", Icon: Camera, color: BLUE },
        { key: "exposqlite", name: "Expo SQLite", Icon: SiSqlite, color: "#0F80CC" },
    ],
    backend: [
        { key: "hono", name: "Hono", Icon: SiHono, color: "#E36002" },
        { key: "bun", name: "Bun", Icon: SiBun, color: "#A16207" },
    ],
    services: [
        { key: "postgres", name: "PostgreSQL (Neon)", Icon: SiPostgresql, color: "#4F8CC9" },
        { key: "midtrans", name: "Midtrans", Icon: CreditCard, color: "#0EA5E9" },
        { key: "cloudinary", name: "Cloudinary", Icon: SiCloudinary, color: "#5B7BF0" },
        { key: "google", name: "Google OAuth", Icon: SiGoogle, color: "#EA4335" },
        { key: "nodemailer", name: "Nodemailer", Icon: Mail, color: PINK },
        { key: "zod", name: "Zod", Icon: SiZod, color: "#3068B7" },
        { key: "jwt", name: "JWT", Icon: SiJsonwebtokens, color: PURPLE },
        { key: "ed25519", name: "Ed25519", Icon: KeyRound, color: BLUE },
    ],
};

function initials(name: string) {
    const parts = name.split(" ");
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

// ── Page ──────────────────────────────────────────────────────────
export default function WavyCaseStudy({ project }: { project: ProjectItem }) {
    const t = useTranslations("ProjectDetail");
    const locale = useLocale();
    const c = WAVY_CONTENT[(locale === "id" ? "id" : "en") as WavyLocale];
    const [lightbox, setLightbox] = useState(false);

    useEffect(() => {
        if (!lightbox) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setLightbox(false);
        window.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [lightbox]);

    let n = 0;
    const next = () => ++n;

    return (
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-4 px-4 py-6 sm:px-6">
            {/* Back button (same as other project pages) */}
            <Link
                href="/projects"
                className="flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
                <div className="flex h-7 w-7 items-center justify-center rounded-full border border-border bg-muted/40 transition-colors hover:bg-muted">
                    <ChevronLeft className="h-4 w-4" />
                </div>
                {t("back")}
            </Link>

            {/* Title + description */}
            <h1 className="text-2xl font-bold tracking-tight text-foreground">{project.title}</h1>
            <p className="text-sm leading-relaxed text-muted-foreground">{project.description}</p>

            <div className="border-t border-dashed border-border" />

            {/* Tech stack + source code */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-medium text-muted-foreground">{t("techStack")}</span>
                    {project.techStack.map((key) => (
                        <TechIcon key={key} techKey={key} />
                    ))}
                </div>
                {project.sourceUrl && (
                    <a
                        href={project.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                    >
                        <Github className="h-4 w-4" />
                        {t("sourceCode")}
                    </a>
                )}
            </div>

            {/* Hero */}
            <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className={`relative overflow-hidden rounded-3xl border border-border ${PASTEL}`}
            >
                <button
                    type="button"
                    onClick={() => setLightbox(true)}
                    className="group relative block aspect-[3/2] w-full"
                    aria-label={c.gallery.hint}
                >
                    <Image
                        src={project.thumbnail}
                        alt={c.gallery.caption}
                        fill
                        priority
                        className="object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                        sizes="(max-width: 768px) 100vw, 900px"
                    />
                </button>
                <div className="flex flex-col gap-1 border-t border-border/60 bg-card/70 px-5 py-4 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm font-semibold text-foreground">
                        <GradientText>Wavy</GradientText> · {c.tagline}
                    </p>
                </div>
            </motion.div>

            {/* Meta strip */}
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {c.meta.map((m, i) => (
                    <motion.div
                        key={m.label}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 + i * 0.05 }}
                        className="rounded-2xl border border-border bg-card p-4"
                    >
                        <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{m.label}</span>
                        <p className="mt-1 text-sm font-semibold leading-snug text-foreground">{m.value}</p>
                    </motion.div>
                ))}
            </div>

            <div className="mt-6 flex flex-col gap-16">
                {/* 01 — Introduction + team */}
                <Section index={next()} label={c.sections.intro} title={c.intro.heading}>
                    <div className="grid gap-6 md:grid-cols-5">
                        <div className="flex flex-col gap-3 md:col-span-3">
                            <span className="flex w-fit items-center gap-1.5 rounded-full border border-border bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground">
                                <GraduationCap className="h-3.5 w-3.5" />
                                {c.intro.badge}
                            </span>
                            {c.intro.paragraphs.map((p) => (
                                <p key={p} className="text-justify text-sm leading-relaxed text-muted-foreground sm:text-base">
                                    {p}
                                </p>
                            ))}
                        </div>
                        <div className={`flex flex-col gap-3 rounded-3xl border border-border p-5 md:col-span-2 ${PASTEL}`}>
                            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                                {c.intro.teamHeading}
                            </span>
                            {WAVY_TEAM.map((name, i) => (
                                <motion.div
                                    key={name}
                                    initial={{ opacity: 0, x: 12 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.1 + i * 0.1 }}
                                    className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3 shadow-sm"
                                >
                                    <div
                                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
                                        style={{ background: i === 0 ? `linear-gradient(135deg, ${PINK}, ${PURPLE})` : `linear-gradient(135deg, ${PURPLE}, ${BLUE})` }}
                                    >
                                        {initials(name)}
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-sm font-semibold leading-snug text-foreground">{name}</p>
                                        <p className="text-xs text-muted-foreground">{c.intro.teamRole}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </Section>

                {/* 02 — Overview */}
                <Section index={next()} label={c.sections.overview} title={c.overview.heading} lead={c.overview.lead}>
                    <div className="grid gap-3 md:grid-cols-3">
                        {c.overview.components.map((comp, i) => {
                            const Icon = COMPONENT_ICONS[i];
                            return (
                                <motion.div
                                    key={comp.title}
                                    initial={{ opacity: 0, y: 12 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.08 }}
                                    className="relative flex flex-col gap-3 overflow-hidden rounded-2xl border border-border bg-card p-5"
                                >
                                    <div className="absolute inset-x-0 top-0 h-1" style={{ background: ACCENTS[i] }} />
                                    <IconBadge Icon={Icon} color={ACCENTS[i]} />
                                    <h3 className="text-base font-semibold text-foreground">{comp.title}</h3>
                                    <p className="text-sm leading-relaxed text-muted-foreground">{comp.desc}</p>
                                </motion.div>
                            );
                        })}
                    </div>
                    <blockquote className="rounded-2xl border-l-4 bg-muted/40 px-5 py-4 text-sm italic leading-relaxed text-muted-foreground" style={{ borderColor: PURPLE }}>
                        {c.overview.inspiration}
                    </blockquote>
                </Section>

                {/* 03 — Concept: roles + RBAC */}
                <Section index={next()} label={c.sections.concept} title={c.concept.heading} lead={c.concept.lead}>
                    <div className="grid gap-3 sm:grid-cols-2">
                        {c.concept.roles.map((role, i) => {
                            const color = [PINK, PURPLE, BLUE, "#14B8A6"][i];
                            return (
                                <motion.div
                                    key={role.title}
                                    initial={{ opacity: 0, y: 12 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.06 }}
                                    className="flex gap-4 rounded-2xl border border-border bg-card p-5"
                                >
                                    <IconBadge Icon={ROLE_ICONS[i]} color={color} />
                                    <div className="flex flex-col gap-1">
                                        <h3 className="text-sm font-semibold text-foreground">{role.title}</h3>
                                        <p className="text-sm leading-relaxed text-muted-foreground">{role.desc}</p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                    <div className={`rounded-3xl border border-border p-5 sm:p-6 ${PASTEL}`}>
                        <div className="mb-4 flex items-center gap-2">
                            <ShieldCheck className="h-5 w-5" style={{ color: PURPLE }} />
                            <h3 className="text-base font-semibold text-foreground">{c.concept.rbacHeading}</h3>
                        </div>
                        <ol className="flex flex-col gap-3">
                            {c.concept.rbac.map((line, i) => (
                                <li key={line} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                                    <span
                                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold text-white"
                                        style={{ background: BRAND_GRADIENT }}
                                    >
                                        {i + 1}
                                    </span>
                                    <span>{line}</span>
                                </li>
                            ))}
                        </ol>
                    </div>
                </Section>

                {/* 04 — Architecture diagram */}
                <Section index={next()} label={c.sections.architecture} title={c.architecture.heading} lead={c.architecture.lead}>
                    <div className={`rounded-3xl border border-border p-4 sm:p-8 ${PASTEL}`}>
                        {/* Clients */}
                        <p className="mb-3 text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">{c.architecture.clients}</p>
                        <div className="mx-auto grid max-w-xl grid-cols-2 gap-3">
                            {[
                                { name: "Mobile App", sub: "Expo / React Native", Icon: SiExpo, color: PINK },
                                { name: "Web App", sub: "Next.js", Icon: SiNextdotjs, color: BLUE },
                            ].map((cl) => (
                                <div key={cl.name} className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-4 text-center shadow-sm">
                                    <IconBadge Icon={cl.Icon} color={cl.color} />
                                    <div>
                                        <p className="text-sm font-semibold text-foreground">{cl.name}</p>
                                        <p className="text-xs text-muted-foreground">{cl.sub}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <Connector label="HTTPS · REST / JSON" />

                        {/* API */}
                        <div className="mx-auto max-w-md rounded-2xl p-[1.5px]" style={{ background: BRAND_GRADIENT }}>
                            <div className="flex flex-col items-center gap-2 rounded-[14px] bg-card px-5 py-5 text-center">
                                <div className="flex items-center gap-2">
                                    <IconBadge Icon={SiHono} color="#E36002" size="sm" />
                                    <span className="text-muted-foreground">+</span>
                                    <IconBadge Icon={SiBun} color="#A16207" size="sm" />
                                </div>
                                <p className="text-base font-bold text-foreground">
                                    <GradientText>{c.architecture.api}</GradientText> · Hono + Bun
                                </p>
                                <div className="flex flex-wrap justify-center gap-1.5">
                                    {["Auth & RBAC", "Orders", "Payments", "Tickets", "Staff Sync", "Uploads", "Reports"].map((tag) => (
                                        <span key={tag} className="rounded-md bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <Connector />

                        {/* Services */}
                        <p className="mb-3 text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">{c.architecture.services}</p>
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                            {SERVICES.map((s) => (
                                <div key={s.key} className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-3 text-center shadow-sm">
                                    <IconBadge Icon={s.Icon} color={s.color} size="sm" />
                                    <div>
                                        <p className="text-xs font-semibold leading-snug text-foreground">{s.name}</p>
                                        <p className="text-[11px] text-muted-foreground">{c.architecture.serviceNotes[s.key]}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <ul className="grid gap-3 md:grid-cols-3">
                        {c.architecture.notes.map((note, i) => (
                            <li key={note} className="flex gap-3 rounded-2xl border border-border bg-card p-4 text-sm leading-relaxed text-muted-foreground">
                                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ background: ACCENTS[i] }} />
                                {note}
                            </li>
                        ))}
                    </ul>
                </Section>

                {/* 05 — Mobile */}
                <Section index={next()} label={c.sections.mobile} title={c.mobile.heading} lead={c.mobile.lead}>
                    <SubHeading color={PINK} text={c.mobile.customer} />
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {c.mobile.customerFeatures.map((f, i) => (
                            <FeatureCard key={f.title} Icon={MOBILE_CUSTOMER_ICONS[i]} title={f.title} desc={f.desc} color={PINK} i={i} />
                        ))}
                    </div>
                    <SubHeading color={BLUE} text={c.mobile.staff} />
                    <div className="grid gap-3 sm:grid-cols-2">
                        {c.mobile.staffFeatures.map((f, i) => (
                            <FeatureCard key={f.title} Icon={MOBILE_STAFF_ICONS[i]} title={f.title} desc={f.desc} color={BLUE} i={i} />
                        ))}
                    </div>
                </Section>

                {/* 06 — Web */}
                <Section index={next()} label={c.sections.web} title={c.web.heading} lead={c.web.lead}>
                    <div className="grid gap-4 lg:grid-cols-2">
                        {[
                            { title: c.web.customerTitle, lead: c.web.customerLead, items: c.web.customer, icons: WEB_CUSTOMER_ICONS, color: PINK },
                            { title: c.web.backstageTitle, lead: c.web.backstageLead, items: c.web.backstage, icons: WEB_BACKSTAGE_ICONS, color: PURPLE },
                        ].map((panel) => (
                            <div key={panel.title} className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-5">
                                <div className="flex flex-col gap-1">
                                    <h3 className="flex items-center gap-2 text-base font-semibold text-foreground">
                                        <span className="h-2.5 w-2.5 rounded-full" style={{ background: panel.color }} />
                                        {panel.title}
                                    </h3>
                                    <p className="text-sm text-muted-foreground">{panel.lead}</p>
                                </div>
                                <ul className="flex flex-col divide-y divide-border">
                                    {panel.items.map((it, i) => {
                                        const Icon = panel.icons[i];
                                        return (
                                            <li key={it.title} className="flex items-start gap-3 py-2.5">
                                                <IconBadge Icon={Icon} color={panel.color} size="sm" />
                                                <div>
                                                    <p className="text-sm font-medium text-foreground">{it.title}</p>
                                                    <p className="text-xs leading-relaxed text-muted-foreground">{it.desc}</p>
                                                </div>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* 07 — Backend + lifecycle flow */}
                <Section index={next()} label={c.sections.backend} title={c.backend.heading} lead={c.backend.lead}>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {c.backend.features.map((f, i) => (
                            <FeatureCard key={f.title} Icon={BACKEND_ICONS[i]} title={f.title} desc={f.desc} color={ACCENTS[i % 3]} i={i} />
                        ))}
                    </div>

                    <div className={`mt-2 rounded-3xl border border-border p-5 sm:p-6 ${PASTEL}`}>
                        <h3 className="text-base font-semibold text-foreground">{c.backend.flowHeading}</h3>
                        <p className="mb-5 mt-1 text-sm text-muted-foreground">{c.backend.flowLead}</p>
                        <ol className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {c.backend.flow.map((step, i) => {
                                const Icon = FLOW_ICONS[i];
                                return (
                                    <motion.li
                                        key={step.title}
                                        initial={{ opacity: 0, y: 12 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.08 }}
                                        className="relative flex flex-col gap-2 rounded-2xl border border-border bg-card p-4 shadow-sm"
                                    >
                                        <div className="flex items-center justify-between">
                                            <IconBadge Icon={Icon} color={ACCENTS[i % 3]} size="sm" />
                                            <span className="font-mono text-xs font-bold">
                                                <GradientText>{`0${i + 1}`}</GradientText>
                                            </span>
                                        </div>
                                        <p className="text-sm font-semibold text-foreground">{step.title}</p>
                                        <p className="text-xs leading-relaxed text-muted-foreground">{step.desc}</p>
                                    </motion.li>
                                );
                            })}
                        </ol>
                    </div>
                </Section>

                {/* 08 — Tech stack */}
                <Section index={next()} label={c.sections.stack} title={c.stack.heading} lead={c.stack.lead}>
                    <div className="flex flex-col gap-6">
                        {(Object.keys(STACK) as (keyof typeof STACK)[]).map((group) => (
                            <div key={group} className="flex flex-col gap-3">
                                <SubHeading color={group === "web" ? BLUE : group === "mobile" ? PINK : PURPLE} text={c.stack.groups[group]} />
                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                                    {STACK[group].map((tech, i) => (
                                        <motion.div
                                            key={tech.key}
                                            initial={{ opacity: 0, y: 10 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: (i % 6) * 0.04 }}
                                            className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                                        >
                                            <IconBadge Icon={tech.Icon} color={tech.color} />
                                            <div className="min-w-0">
                                                <p className="text-sm font-semibold text-foreground">{tech.name}</p>
                                                <p className="text-xs leading-snug text-muted-foreground">{c.stack.desc[tech.key]}</p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* 09 — Gallery */}
                <Section index={next()} label={c.sections.gallery} title={c.gallery.heading} lead={c.gallery.lead}>
                    <button
                        type="button"
                        onClick={() => setLightbox(true)}
                        className={`group relative block w-full overflow-hidden rounded-3xl border border-border p-3 sm:p-5 ${PASTEL}`}
                    >
                        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl">
                            <Image
                                src={project.thumbnail}
                                alt={c.gallery.caption}
                                fill
                                className="object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                                sizes="(max-width: 768px) 100vw, 900px"
                            />
                        </div>
                        <div className="mt-3 flex items-center justify-between gap-3 px-1 text-left">
                            <p className="text-sm font-medium text-foreground">{c.gallery.caption}</p>
                            <span className="flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground transition-colors group-hover:text-foreground">
                                <Maximize2 className="h-3.5 w-3.5" />
                                <span className="hidden sm:inline">{c.gallery.hint}</span>
                            </span>
                        </div>
                    </button>
                </Section>

                {/* 10 — Source code */}
                <Section index={next()} label={c.sections.source} title={c.source.heading} lead={c.source.lead}>
                    <div className="grid gap-3 md:grid-cols-3">
                        {c.source.repos.map((repo, i) => {
                            const url = WAVY_REPOS[i];
                            return (
                                <a
                                    key={url}
                                    href={url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                                >
                                    <div className="flex items-center justify-between">
                                        <IconBadge Icon={Github} color={ACCENTS[i]} />
                                        <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-foreground">{repo.title}</p>
                                        <p className="text-xs leading-relaxed text-muted-foreground">{repo.desc}</p>
                                    </div>
                                    <p className="truncate font-mono text-[11px] text-muted-foreground">{url.replace("https://github.com/", "")}</p>
                                </a>
                            );
                        })}
                    </div>
                </Section>

                {/* Closing */}
                <motion.section {...fadeUp} className="relative overflow-hidden rounded-3xl p-[1.5px]" style={{ background: BRAND_GRADIENT }}>
                    <div className={`flex flex-col items-center gap-4 rounded-[22px] bg-card px-6 py-10 text-center sm:px-12`}>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">{c.closing.heading}</span>
                        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">{c.closing.body}</p>
                        <p className="max-w-2xl text-lg font-bold leading-snug sm:text-2xl">
                            <GradientText>“{c.closing.quote}”</GradientText>
                        </p>
                    </div>
                </motion.section>
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {lightbox && (
                    <motion.div
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setLightbox(false)}
                    >
                        <button
                            type="button"
                            onClick={() => setLightbox(false)}
                            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
                            aria-label="Close"
                        >
                            <X className="h-4 w-4" />
                        </button>
                        <motion.div
                            initial={{ scale: 0.96, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.96, opacity: 0 }}
                            className="relative aspect-[3/2] w-full max-w-6xl"
                        >
                            <Image src={project.thumbnail} alt={c.gallery.caption} fill className="rounded-2xl object-contain" sizes="100vw" />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function SubHeading({ color, text }: { color: string; text: string }) {
    return (
        <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-foreground">
            <span className="h-4 w-1 rounded-full" style={{ background: color }} />
            {text}
        </h3>
    );
}
