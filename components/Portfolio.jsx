"use client";
import React, { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  Github, Linkedin, Mail, X, Play, ExternalLink, Award,
  Cpu, Shield, Code2, Radio, Wrench, Terminal, ChevronDown,
  Layers, Target, GitBranch, CheckCircle2, FileText, Download,
  GraduationCap, MapPin, Braces, CircuitBoard, Brain, Chrome,
  Camera, Wifi, Trophy, Briefcase, Building2, Clock, Monitor, Users, File, Phone, Send
} from "lucide-react";
import {
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  ResponsiveContainer, Tooltip
} from "recharts";

/* ============================================================
   DESIGN TOKENS — per Design Bible v1.0
============================================================ */
const C = {
  bg: "#050816",
  surface: "#111827",
  surfaceGlass: "rgba(17,24,39,0.65)",
  primary: "#00E5FF",     // cyan
  secondary: "#7C3AED",   // violet — AI sections only
  embedded: "#22D3EE",    // embedded accent
  success: "#22C55E",
  warning: "#F59E0B",
  textHi: "#FFFFFF",
  textMid: "#D1D5DB",
  textLo: "#9CA3AF",
  border: "rgba(255,255,255,0.08)",
};

const EASE = [0.22, 1, 0.36, 1];

/* ============================================================
   DATA
============================================================ */
const dashboard = [
  { label: "Projects Built", value: "13" },
  { label: "Internships", value: "7" },
  { label: "Technologies", value: "Basics on 10+" },
  { label: "Certifications", value: "10" },
];
const currentFocus = "Embedded AI · Cybersecurity · Full-Stack";

const languages = [
  { code: "EN", level: "Fluent" },
  { code: "TE", level: "Excellent" },
  { code: "HI", level: "Mid" },
  { code: "TA", level: "Mid" },
];

const categories = [
  {
    id: "cyber",
    name: "Cybersecurity & AI",
    accent: C.secondary,
    icon: Shield,
    projects: [
      {
        id: "ids",
        title: "AI-Based Intrusion Detection",
        org: "NARL, Gadanki Internship",
        year: "2025",
        status: "Completed",
        impact: "~80% accuracy binary classifier for real-time network intrusion detection.",
        stack: ["Python", "XGBoost", "Random Forest", "NSL-KDD"],
        decisions: "XGBoost chosen over plain Random Forest for better handling of imbalanced attack classes; NSL-KDD used over KDD'99 to avoid known redundancy bias.",
        hasVideo: true,
        video: "/videos/intrusion-detection-demo.mp4",
        screenshot: "/screenshots/ids-image.png",
        internshipLink: "narl",
      },
      {
        id: "fim",
        title: "File Integrity Monitor",
        org: "NARL, Gadanki Internship",
        year: "2025",
        status: "Completed",
        impact: "Full CIA-triad system — SHA-256 hashing, SQLite change logs, SMTP alerts, IP-restricted file server.",
        stack: ["Python", "SHA-256", "SQLite", "SMTP"],
        decisions: "SHA-256 over MD5 for collision resistance; SQLite chosen for zero-config embedded logging across lab machines.",
        hasVideo: true,
        video: "/videos/fim-demo.mp4",
        screenshot: "/screenshots/fim-image.png",
        internshipLink: "narl",
      },
      {
        id: "zoom",
        title: "Zoom Auto Join/Leave Bot",
        org: "Personal Project",
        year: "2025",
        status: "Completed",
        impact: "Desktop automation that joins/leaves scheduled Zoom calls unattended.",
        stack: ["PyAutoGUI", "OpenCV", "Tkinter", "PyInstaller"],
        decisions: "PyAutoGUI chosen over Zoom SDK to avoid API approval delays; packaged via PyInstaller for zero-install distribution.",
        hasVideo: true,
        video: "/videos/zoom-bot-demo.mp4",
        screenshot: "/screenshots/zoom-bot-screenshot.png",
      },
    ],
  },
  {
    id: "embedded",
    name: "Embedded Systems & IoT",
    accent: C.embedded,
    icon: Cpu,
    projects: [
      {
        id: "vehicle",
        title: "Smart Vehicle Parameter Monitoring",
        org: "APSSDC Internship",
        year: "2025",
        status: "Completed",
        impact: "Real-time embedded monitoring using dual AT89C51 microcontroller architecture.",
        stack: ["AT89C51", "ADC0808", "UART", "16x2 LCD", "Proteus ISIS", "Keil uVision4"],
        decisions: "Dual-MCU split chosen after single-controller UART timing conflicts; ADC0808 selected for 8-channel analog sensor coverage.",
        hasVideo: true,
        video: "/videos/apssdc-vehicle-demo.mp4",
        internshipLink: "apssdc",
        screenshot: "/screenshots/dashboard-project.png"
      },
      {
        id: "rfid",
        title: "RFID-Based Access Control",
        org: "Personal Project",
        year: "2024",
        status: "Completed",
        impact: "Arduino + RC522 access logging system with a live Python-side entry tracker.",
        stack: ["Arduino", "RC522", "Python"],
        decisions: "RC522 chosen for low cost and wide community tooling over PN532 for a first hardware-security build.",
        hasVideo: true,
        video: "/videos/rfid-demo.mp4",
        screenshot: "/screenshots/rfid-circuit-image.png",
      },
      {
        id: "turbidity",
        title: "Water Turbidity Detection System",
        org: "Personal Project",
        year: "2024",
        status: "Completed",
        impact: "Sensor-based system detecting water turbidity levels in real time for basic quality monitoring.",
        stack: ["Turbidity Sensor", "Arduino", "ADC"],
        decisions: "Analog turbidity sensor chosen over optical imaging for lower cost and simpler calibration.",
        hasVideo: true,
        video: "/videos/turbidity-demo.mp4",
        screenshot: "/screenshots/turbidity-circuit-image.png",
      },
    ],
  },
  {
    id: "web",
    name: "Full-Stack Web Development",
    accent: C.primary,
    icon: Code2,
    projects: [
      {
        id: "bharatbazaar",
        title: "Bharat Bazaar",
        org: "Personal Project",
        year: "2025",
        status: "Completed",
        impact: "Full-stack e-commerce platform with product catalog, cart, and order flow.",
        stack: ["React", "Node.js", "MongoDB"],
        decisions: "MongoDB chosen for flexible product-schema iteration during early feature testing.",
        hasVideo: true,
        video: "/videos/bharat-bazaar-demo.mp4",
        screenshot: "/screenshots/bharat-bazaar-image.png",
      },
      {
        id: "fintrack",
        title: "Smart Financial Tracker",
        org: "Personal Project",
        year: "2024",
        status: "Completed",
        impact: "Full-stack expense tracker with a blockchain roadmap for immutable transaction logs.",
        stack: ["React", "Node.js", "MongoDB", "Supabase"],
        decisions: "Supabase added alongside MongoDB for auth + real-time sync without building a custom auth layer.",
        hasVideo: true,
        video: "/videos/smart-financial-tracker-demo.mp4",
        screenshot: "/screenshots/smart-finance-tracker.png",
      },
      {
        id: "weatherapp",
        title: "Weather App",
        org: "Personal Project",
        year: "2024",
        status: "Completed",
        impact: "Location-based weather forecasting with a clean, minimal dashboard UI.",
        stack: ["React", "REST API"],
        decisions: "Public weather API chosen over a self-hosted model to keep the project lightweight and fast to ship.",
        hasVideo: true,
        video: "/videos/weather-app-demo-video.mp4",
        screenshot: "/screenshots/weather-scan.png",
      },
      {
        id: "examsystem",
        title: "Student Exam Management",
        org: "Personal Project",
        year: "2024",
        status: "Completed",
        impact: "Web system for scheduling exams, managing student records, and tracking results.",
        stack: ["React", "Node.js", "MongoDB"],
        decisions: "Role-based access (admin/student) built in early to avoid retrofitting permissions later.",
        hasVideo: true,
        video: "/videos/exam-management-demo.mp4",
        screenshot: "/screenshots/exam-portal-image.png",
      },
    ],
  },
];

const allProjects = categories.flatMap((c) => c.projects.map((p) => ({ ...p, catId: c.id, catAccent: c.accent })));
const featured = ["vehicle", "fim", "ids"];

const internships = [
  {
    id: "apssdc", name: "APSSDC", focus: "Embedded Systems", period: "2025", role: "Embedded Systems Intern",
    desc: "Dual-microcontroller vehicle monitoring system, simulated end-to-end in Proteus ISIS.",
    mode: "Offline / On-site", teamSize: "Group", status: "Completed",
    techGroups: {
      Programming: ["Embedded C", "Python"],
      Hardware: ["AT89C51", "ADC0808", "LCD"],
      Communication: ["UART"],
      Tools: ["Proteus", "Keil", "Git"],
    },
    projectIds: ["vehicle"], showReport: true, showPresentation: true,
    certFile: "comming soon",
    reportFile: "/reports/APSSDC_Smart_Vehicle_Parameter_Monitoring_System-REPORT.pdf",
    presentationFile: "/presentations/SMART-VEHICLE-PARAMETER-MONITORING-SYSTEM-SOIP.pptx",
  },
  {
    id: "narl", name: "NARL, Gadanki", focus: "Cybersecurity", period: "May–Jul 2025", role: "Cybersecurity Research Intern",
    desc: "File Integrity Monitor and AI-based Intrusion Detection System, both deployed and tested internally.",
    mode: "Offline / On-site", teamSize: "Group", status: "Completed",
    techGroups: {
      Programming: ["Python"],
      Hardware: ["Lab Workstations"],
      Communication: ["SMTP", "HTTP"],
      Tools: ["SQLite", "Google Colab", "Git"],
    },
    projectIds: ["fim", "ids"], showReport: true, showPresentation: false,
    certFile: "/certificates/NARL-CERT_page-0001.jpg",
    reportFile: "/reports/NARL-Cybersecurity-Report-1.pdf",
  },
  {
    id: "codeclause", name: "CodeClause", focus: "Web Development", period: "2024", role: "Web Development Intern",
    desc: "Web development internship covering full-stack fundamentals.",
    mode: "Remote", teamSize: "Individual", status: "Completed",
    techGroups: { Programming: ["JavaScript", "HTML/CSS"], Tools: ["Git", "VS Code"] },
    projectIds: [], showReport: false, showPresentation: false, certFile: "/certificates/Internship-Certificate_page-0001.jpg"
  },
  {
    id: "tcl", name: "TCL", focus: "Hardware Assembly", period: "2024", role: "Hardware Intern",
    desc: "Hands-on hardware assembly and quality-check processes.",
    mode: "Offline / On-site", teamSize: "Group", status: "Completed",
    techGroups: { Hardware: ["PCB Assembly", "QC Tools"] },
    projectIds: [], showReport: true, showPresentation: false,
    certFile: "/certificates/TCL-intern-certificate_page-0001.jpg",
    reportFile: "/reports/TCL-internship-report.pdf",
    // No presentation file found for TCL in /presentations — shows "Coming Soon" until provided.
  },
  {
    id: "svbc", name: "SVBC / TTD", focus: "Broadcast Systems", period: "2024", role: "Broadcast Engineering Intern",
    desc: "Broadcast engineering exposure at a live television operation.",
    mode: "Offline / On-site", teamSize: "Duo", status: "Completed",
    techGroups: { Hardware: ["Broadcast Equipment"], Tools: ["Studio Systems"] },
    projectIds: [], showReport: false, showPresentation: false,
    certFile: "/certificates/Sri-Venkateswara-Bhakti-Channel_page-0001.jpg",
  },
  {
    id: "harsha", name: "Harsha Informatics", focus: "Programming", period: "2024", role: "Programming Intern",
    desc: "Core programming internship building foundational software skills.",
    mode: "Offline / On-site", teamSize: "Individual", status: "Completed",
    techGroups: { Programming: ["Python", "C"], Tools: ["Git"] },
    projectIds: [], showReport: false, showPresentation: false,
    certFile: "/certificates/harsha-informatics-certificate.jpg",
  },
  {
    id: "codtech", name: "CODTECH IT Solutions", focus: "Web Development", period: "25 Aug 2024 – 10 Oct 2024", role: "Web Development Intern",
    desc: "Completed a Web Development Internship focused on HTML and CSS fundamentals, responsive web design, layout creation, and modern front-end development practices.",
    mode: "Remote", teamSize: "Individual", status: "Completed",
    techGroups: { Programming: ["HTML", "CSS"] },
    projectIds: [], showReport: false, showPresentation: false,
    certFile: "/certificates/CODTECHIT-web-dev-intern.jpeg",
  },
];

const skillClusters = [
  { name: "AI / ML", accent: C.secondary, items: ["Python", "XGBoost", "Random Forest", "scikit-learn"] },
  { name: "Embedded Systems", accent: C.embedded, items: ["8051 (AT89C51)", "Keil uVision", "Proteus ISIS", "UART", "ADC"] },
  { name: "IoT", accent: C.embedded, items: ["Arduino", "RFID/RC522", "Sensor Interfacing"] },
  { name: "Web & Tools", accent: C.primary, items: ["React.js", "Node.js", "MongoDB", "Git/GitHub"] },
];

const skillRadar = [
  { skill: "Embedded", value: 88 },
  { skill: "AI / ML", value: 80 },
  { skill: "Cybersecurity", value: 80 },
  { skill: "Web Dev", value: 78 },
  { skill: "IoT", value: 78 },
  { skill: "PCB Design", value: 70 },
];

const certifications = [
  { name: "Python for Everybody", org: "University of Michigan · Coursera", image: "/certificates/python-data-structures-cert-coursera_page-0001.jpg" },
  { name: "NPTEL IoT Elite Certification", org: "IIT", image: "/certificates/Introduction-To-Internet-Of-Things-1-_page-0001.jpg" },
  { name: "PCB Design", org: "VIKSHA Technology", image: "/certificates/PCB-DESIGN_page-0001.jpg" },
  { name: "Newsletter Editing", org: "College Certificate & Prize", isAchievement: true, image: "/certificates/newsletter-cert_page-0001.jpg" },
  { name: "24-Hour Hackathon — Ranked 24 / 140 teams", org: "College Hackathon", isAchievement: true, image: "/certificates/24-hour-hackathon.jpg" },
  { name: "IDEAthon 2025 — Participation", org: "RTIH, Tirupati (Joint Initiative with SIETK)", image: "/certificates/rtih-ideathon-fixed.jpg" },
  { name: "Python Programming — Skill Enhancement Course", org: "Meritas Technologies, Bengaluru", image: "/certificates/meritas-python.jpg" },
  { name: "Robotics — Technical Seminar / Guest Lecture", org: "SIETK, Dept. of ECE", image: "/certificates/sietk-robotics.jpg" },
  { name: "Women Ideathon Finalist", org: "CBIT — National Women Ideathon Finalist", isAchievement: true, image: "/certificates/women-ideathon-finalist.jpg" },
  { name: "Wadhwani Entrepreneurship Certificate", org: "Wadhwani Foundation", image: "/certificates/Wadhwani-completion-cert_page-0001.jpg" },
];

const mindset = [
  { icon: Target, title: "Understand", desc: "Frame the real problem before touching any tool." },
  { icon: Layers, title: "Design", desc: "Choose the architecture the problem needs, not the one that's trendy." },
  { icon: Wrench, title: "Build", desc: "Prototype fast, keep the system explainable." },
  { icon: GitBranch, title: "Test", desc: "Push edge cases until something breaks, then fix the cause." },
  { icon: CheckCircle2, title: "Deliver", desc: "Ship something reliable, documented, and reproducible." },
];

/* ============================================================
   SHARED PRIMITIVES
============================================================ */
function Section({ id, eyebrow, title, sub, children, style }) {
  return (
    <section id={id} style={{ padding: "96px 24px", maxWidth: 1180, margin: "0 auto", position: "relative", ...style }}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        {eyebrow && (
          <span style={{ fontSize: 13, fontWeight: 600, color: C.primary, letterSpacing: "0.08em", textTransform: "uppercase" }}>
            {eyebrow}
          </span>
        )}
        <h2 style={{ fontSize: "clamp(28px,4vw,42px)", fontWeight: 600, margin: "8px 0 12px", color: C.textHi }}>{title}</h2>
        {sub && <p style={{ fontSize: 18, color: C.textLo, maxWidth: 640, marginBottom: 48 }}>{sub}</p>}
      </motion.div>
      {children}
    </section>
  );
}

function GlassCard({ children, style, onClick, glowPulse }) {
  return (
    <motion.div
      onClick={onClick}
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ duration: 0.25, ease: EASE }}
      className={glowPulse ? "glow-pulse-card" : undefined}
      style={{
        background: C.surfaceGlass,
        backdropFilter: "blur(18px)",
        border: `1px solid ${C.border}`,
        borderRadius: 24,
        boxShadow: "0 10px 40px rgba(0,0,0,.35)",
        cursor: onClick ? "pointer" : "default",
        ...style,
      }}
    >
      {children}
    </motion.div>
  );
}

function Chip({ children, accent }) {
  return (
    <span style={{
      fontSize: 13, padding: "6px 14px", borderRadius: 16,
      border: `1px solid ${accent ? accent + "55" : C.border}`,
      color: accent || C.textMid, background: "rgba(255,255,255,0.02)",
    }}>{children}</span>
  );
}

/* ============================================================
   BACKGROUND — subtle circuit + particle field
============================================================ */
const techIcons = [
  { Icon: Code2, label: "HTML/CSS" },
  { Icon: Terminal, label: "Python" },
  { Icon: Braces, label: "C" },
  { Icon: CircuitBoard, label: "Arduino / Embedded" },
  { Icon: Cpu, label: "Microcontrollers" },
  { Icon: Brain, label: "AI / ML" },
  { Icon: Chrome, label: "Web Tools" },
  { Icon: GitBranch, label: "Git / GitHub" },
  { Icon: Wifi, label: "IoT" },
  { Icon: Linkedin, label: "LinkedIn" },
];

const miniLabel = { fontSize: 11, fontWeight: 600, color: C.textLo, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 };
const pillLink = {
  display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12.5, color: C.textMid,
  border: `1px solid ${C.border}`, borderRadius: 20, padding: "6px 12px", textDecoration: "none",
};

function ContactBlock() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [toast, setToast] = useState(null); // { type: 'success'|'error', text }
  const CONTACT_EMAIL = "esvarsai99@gmail.com";

  const showToast = (type, text) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4500);
  };

  const handleSend = async () => {
    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      showToast("error", "Please fill in all fields before sending.");
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      showToast("error", "Please enter a valid email address.");
      return;
    }

    setStatus("sending");
    try {
      const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
      const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
      const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject,
          message: form.message,
          reply_to: form.email,
          to_email: CONTACT_EMAIL,
        },
        { publicKey: PUBLIC_KEY }
      );

      setStatus("success");
      showToast("success", "Message sent successfully! I'll get back to you soon.");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setStatus("error");
      showToast("error", "Something went wrong — please try again in a moment.");
    } finally {
      setStatus((s) => (s === "sending" ? "idle" : s));
    }
  };

  const inputStyle = {
    width: "100%", background: "rgba(255,255,255,0.03)", border: `1px solid ${C.border}`,
    borderRadius: 10, padding: "12px 14px", color: C.textHi, fontSize: 14, fontFamily: "inherit", outline: "none",
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24, textAlign: "left" }}>
      {/* Left panel */}
      <div style={{ display: "grid", gap: 14, alignContent: "start" }}>
        <GlassCard style={{ padding: 20 }}>
          <span style={{
            display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12.5, color: C.success,
            border: `1px solid ${C.success}55`, borderRadius: 20, padding: "5px 12px", marginBottom: 14,
          }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: C.success, display: "inline-block" }} /> Open to Opportunities
          </span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {["Artificial Intelligence", "Embedded Systems", "Cybersecurity", "Full-Stack Development"].map((t) => (
              <Chip key={t}>{t}</Chip>
            ))}
          </div>
        </GlassCard>

        <GlassCard glowPulse style={{ padding: "16px 18px" }}>
          <a href={`mailto:${CONTACT_EMAIL}`} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", textDecoration: "none", color: "inherit" }}>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <IconBadge icon={Mail} accent={C.primary} />
              <div>
                <p style={miniLabel0}>Email</p>
                <p style={{ fontSize: 14.5, fontWeight: 700, margin: 0 }}>{CONTACT_EMAIL}</p>
              </div>
            </div>
            <ExternalLink size={15} color={C.textLo} />
          </a>
        </GlassCard>

        <GlassCard glowPulse style={{ padding: "16px 18px" }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <IconBadge icon={Phone} accent={C.primary} />
            <div>
              <p style={miniLabel0}>Phone</p>
              <p style={{ fontSize: 14.5, fontWeight: 700, margin: 0}}>8555032488</p>
            </div>
          </div>
        </GlassCard>

        <GlassCard glowPulse style={{ padding: "16px 18px" }}>
          <a href="https://linkedin.com/in/esvar-sai-7a737632b" target="_blank" rel="noreferrer" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", textDecoration: "none", color: "inherit" }}>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <IconBadge icon={Linkedin} accent={C.primary} />
              <div>
                <p style={miniLabel0}>LinkedIn</p>
                <p style={{ fontSize: 14.5, fontWeight: 700, margin: 0 }}>Connect on LinkedIn</p>
              </div>
            </div>
            <ExternalLink size={15} color={C.textLo} />
          </a>
        </GlassCard>

        <GlassCard glowPulse style={{ padding: "16px 18px" }}>
          <a href="https://github.com/esvarsai-sareddu" target="_blank" rel="noreferrer" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", textDecoration: "none", color: "inherit" }}>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <IconBadge icon={Github} accent={C.primary} />
              <div>
                <p style={miniLabel0}>GitHub</p>
                <p style={{ fontSize: 14.5, fontWeight: 700, margin: 0 }}>View my work</p>
              </div>
            </div>
            <ExternalLink size={15} color={C.textLo} />
          </a>
        </GlassCard>

        <GlassCard style={{ padding: "16px 18px" }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <IconBadge icon={MapPin} accent={C.primary} />
            <div>
              <p style={miniLabel0}>Location</p>
              <p style={{ fontSize: 14.5, fontWeight: 600, margin: 0}}>Tirupati, Andhra Pradesh</p>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Right panel — working form */}
      <GlassCard style={{ padding: 28 }}>
        <div style={{ display: "grid", gap: 18 }}>
          <div>
            <label style={formLabel}>NAME <span style={{ color: C.primary }}>*</span></label>
            <input style={inputStyle} placeholder="Your full name" value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label style={formLabel}>EMAIL <span style={{ color: C.primary }}>*</span></label>
            <input style={inputStyle} placeholder="you@example.com" value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <label style={formLabel}>SUBJECT <span style={{ color: C.primary }}>*</span></label>
            <input style={inputStyle} placeholder="What is this about?" value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })} />
          </div>
          <div>
            <label style={formLabel}>MESSAGE <span style={{ color: C.primary }}>*</span></label>
            <textarea style={{ ...inputStyle, minHeight: 110, resize: "vertical" }} placeholder="Tell me a bit about the opportunity or idea..."
              value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
          </div>
          <motion.button
            onClick={handleSend}
            disabled={status === "sending"}
            whileHover={status === "sending" ? {} : { scale: 1.02 }}
            whileTap={status === "sending" ? {} : { scale: 0.98 }}
            style={{
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
              background: C.primary, color: C.bg, border: "none", borderRadius: 12,
              padding: "14px", fontSize: 15, fontWeight: 700,
              cursor: status === "sending" ? "not-allowed" : "pointer",
              opacity: status === "sending" ? 0.7 : 1,
            }}
          >
            {status === "sending" ? "Sending..." : "Send Message"} <Send size={16} />
          </motion.button>

          <AnimatePresence>
            {toast && (
              <motion.p
                initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                style={{
                  fontSize: 13, textAlign: "center", margin: 0, padding: "10px 12px", borderRadius: 10,
                  color: toast.type === "success" ? C.success : "#F87171",
                  border: `1px solid ${toast.type === "success" ? C.success : "#F87171"}55`,
                  background: "rgba(255,255,255,0.02)",
                }}
              >
                {toast.text}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </GlassCard>
    </div>
  );
}

function IconBadge({ icon: Icon, accent }) {
  return (
    <div style={{ width: 38, height: 38, borderRadius: 10, background: `${accent}1f`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <Icon size={17} color={accent} />
    </div>
  );
}

const miniLabel0 = { fontSize: 10.5, color: C.textLo, letterSpacing: "0.06em", textTransform: "uppercase", margin: "0 0 2px" };
const formLabel = { display: "block", fontSize: 11, fontWeight: 700, color: C.textLo, letterSpacing: "0.06em", marginBottom: 6 };

function OverviewCard({ icon: Icon, accent, label, value }) {
  return (
    <div style={{ border: `1px solid ${C.border}`, borderRadius: 14, padding: 14, display: "flex", gap: 12, alignItems: "flex-start" }}>
      <div style={{ width: 36, height: 36, borderRadius: 10, background: `${accent}22`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <Icon size={16} color={accent} />
      </div>
      <div>
        <p style={{ fontSize: 10.5, color: C.textLo, letterSpacing: "0.06em", textTransform: "uppercase", margin: "0 0 3px" }}>{label}</p>
        <p style={{ fontSize: 14, fontWeight: 700, margin: 0 }}>{value}</p>
      </div>
    </div>
  );
}

function DocCard({ tag, tagColor, title, desc, file, onView }) {
  return (
    <div style={{ border: `1px solid ${C.border}`, borderRadius: 14, padding: 16 }}>
      <div style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 12 }}>
        <div style={{ width: 38, height: 38, borderRadius: 10, background: `${tagColor}22`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <span style={{ fontSize: 10, fontWeight: 700, color: tagColor }}>{tag}</span>
        </div>
        <div>
          <p style={{ fontSize: 14, fontWeight: 700, margin: "0 0 3px" }}>{title}</p>
          <p style={{ fontSize: 12, color: C.textLo, margin: 0, lineHeight: 1.4 }}>{desc}</p>
        </div>
      </div>
      <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 10, display: "flex", gap: 8, flexWrap: "wrap" }}>
        {file ? (
          <>
            <button onClick={() => onView(file, title)} style={{
              fontSize: 11.5, color: C.primary, border: `1px solid ${C.primary}55`, borderRadius: 8,
              padding: "4px 10px", background: "none", cursor: "pointer",
            }}>View {tag === "PDF" || tag === "Report" ? "Report" : tag === "PPT" ? "Presentation" : "Certificate"}</button>
            <a href={file} download style={{
              fontSize: 11.5, color: C.textMid, border: `1px solid ${C.border}`, borderRadius: 8,
              padding: "4px 10px", textDecoration: "none",
            }}>Download</a>
          </>
        ) : (
          <span style={{ fontSize: 11.5, color: C.textLo, border: `1px solid ${C.border}`, borderRadius: 8, padding: "4px 10px" }}>Coming Soon</span>
        )}
      </div>
    </div>
  );
}

function ProfileRow({ label, value, sub }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", borderBottom: `1px solid ${C.border}`, paddingBottom: 10 }}>
      <span style={{ fontSize: 13, color: C.textLo }}>{label}</span>
      <div style={{ textAlign: "right" }}>
        <p style={{ fontSize: 14, fontWeight: 700, margin: 0 }}>{value}</p>
        {sub && <p style={{ fontSize: 11.5, color: C.textLo, margin: "2px 0 0" }}>{sub}</p>}
      </div>
    </div>
  );
}

function MagneticButton({ children, style, href, download, ariaLabel }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setPos({ x: relX * 0.25, y: relY * 0.25 });
  };
  const reset = () => setPos({ x: 0, y: 0 });

  return (
    <motion.a
      ref={ref}
      href={href}
      download={download}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noreferrer" : undefined}
      aria-label={ariaLabel}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 200, damping: 15, mass: 0.4 }}
      style={style}
    >
      {children}
    </motion.a>
  );
}

function Counter({ value }) {
  const match = value.match(/^(\d+)(.*)$/);
  const num = match ? parseInt(match[1], 10) : null;
  const suffix = match ? match[2] : "";
  const [display, setDisplay] = useState(num === null ? value : 0);

  return (
    <motion.span
      onViewportEnter={() => {
        if (num === null) return;
        const duration = 900;
        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          setDisplay(Math.floor(progress * num));
          if (progress < 1) requestAnimationFrame(tick);
          else setDisplay(num);
        };
        requestAnimationFrame(tick);
      }}
      viewport={{ once: true }}
    >
      {num === null ? value : display}{suffix}
    </motion.span>
  );
}

function AmbientBackground() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.6, 1, 0.6]);

  return (
    <motion.div style={{ position: "fixed", inset: -140, zIndex: 0, pointerEvents: "none", y }}>
      <svg width="100%" height="calc(100% + 140px)">
        <defs>
          <pattern id="grid" width="72" height="72" patternUnits="userSpaceOnUse">
            <path d="M72 0 L0 0 0 72" fill="none" stroke="rgba(0,229,255,0.08)" strokeWidth="1" />
          </pattern>
          <radialGradient id="glow1" cx="20%" cy="0%" r="55%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="glow2" cx="85%" cy="35%" r="45%">
            <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        <motion.rect width="100%" height="100%" fill="url(#glow1)" style={{ opacity: glowOpacity }} />
        <rect width="100%" height="100%" fill="url(#glow2)" />
      </svg>
    </motion.div>
  );
}

/* ============================================================
   PROJECT MODAL — Engineering Case Study (condensed)
============================================================ */
function ResumeModal({ open, onClose }) {
  const containerRef = useRef(null);
  if (!open) return null;

  const goFullscreen = () => {
    if (containerRef.current?.requestFullscreen) containerRef.current.requestFullscreen();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose}
        style={{ position: "fixed", inset: 0, background: "rgba(2,4,9,0.92)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}
      >
        <motion.div
          ref={containerRef}
          initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.96, opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE }}
          onClick={(e) => e.stopPropagation()}
          style={{ width: "min(900px,100%)", height: "88vh", background: C.surface, border: `1px solid ${C.border}`, borderRadius: 20, overflow: "hidden", display: "flex", flexDirection: "column" }}
        >
          <div style={{ padding: "16px 22px", borderBottom: `1px solid ${C.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h3 style={{ fontSize: 16, fontWeight: 600, margin: 0 }}>Resume</h3>
            <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
              <button onClick={goFullscreen} style={{ background: "none", border: "none", color: C.primary, cursor: "pointer", fontSize: 12.5 }}>Fullscreen</button>
              <a href="/resume/resume.pdf" download style={{ fontSize: 12.5, color: C.primary, textDecoration: "none" }}>Download</a>
              <button onClick={onClose} style={{ background: "none", border: "none", color: C.textLo, cursor: "pointer" }}><X size={18} /></button>
            </div>
          </div>
          <iframe src="/resume/resume.pdf" title="Resume" style={{ flex: 1, border: "none", width: "100%" }} />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function DocumentModal({ doc, onClose }) {
  if (!doc) return null;
  const isImage = /\.(jpg|jpeg|png)$/i.test(doc.file);
  const isPdf = /\.pdf$/i.test(doc.file);
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose}
        style={{ position: "fixed", inset: 0, background: "rgba(2,4,9,0.9)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}
      >
        <motion.div
          initial={{ scale: 0.94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.96, opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE }}
          onClick={(e) => e.stopPropagation()}
          style={{ width: "min(820px,100%)", maxHeight: "88vh", background: C.surface, border: `1px solid ${C.border}`, borderRadius: 20, overflow: "hidden", display: "flex", flexDirection: "column" }}
        >
          <div style={{ padding: "18px 22px", borderBottom: `1px solid ${C.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h3 style={{ fontSize: 16, fontWeight: 600, margin: 0 }}>{doc.title}</h3>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <a href={doc.file} download style={{ fontSize: 12.5, color: C.primary, textDecoration: "none" }}>Download</a>
              <button onClick={onClose} style={{ background: "none", border: "none", color: C.textLo, cursor: "pointer" }}><X size={18} /></button>
            </div>
          </div>
          <div style={{ padding: isImage ? 20 : 0, overflowY: "auto", flex: 1, background: "#020408" }}>
            {isImage && <img src={doc.file} alt={doc.title} style={{ width: "100%", height: "auto", display: "block", borderRadius: 10 }} />}
            {isPdf && <iframe src={doc.file} title={doc.title} style={{ width: "100%", height: "75vh", border: "none" }} />}
            {!isImage && !isPdf && (
              <div style={{ padding: 40, textAlign: "center" }}>
                <p style={{ color: C.textLo, fontSize: 13.5 }}>
                  This file type (.pptx) can't preview inline in-browser — use Download above to open it locally.
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function CertificateModal({ cert, onClose }) {
  if (!cert) return null;
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose}
        style={{ position: "fixed", inset: 0, background: "rgba(2,4,9,0.9)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}
      >
        <motion.div
          initial={{ scale: 0.94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.96, opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE }}
          onClick={(e) => e.stopPropagation()}
          style={{ width: "min(640px,100%)", background: C.surface, border: `1px solid ${C.border}`, borderRadius: 20, overflow: "hidden" }}
        >
          <div style={{ padding: "20px 24px", borderBottom: `1px solid ${C.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <h3 style={{ fontSize: 17, fontWeight: 600, margin: "0 0 3px" }}>{cert.name}</h3>
              <p style={{ fontSize: 12.5, color: C.textLo, margin: 0 }}>{cert.org}</p>
            </div>
            <button onClick={onClose} style={{ background: "none", border: "none", color: C.textLo, cursor: "pointer" }}><X size={18} /></button>
          </div>
          <div style={{ padding: 20 }}>
            {cert.image ? (
              <img src={cert.image} alt={cert.name} style={{ width: "100%", borderRadius: 10, display: "block" }} />
            ) : (
              <div style={{ aspectRatio: "4/3", borderRadius: 10, background: "#020408", border: `1px dashed ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <p style={{ color: C.textLo, fontSize: 13, padding: 20, textAlign: "center" }}>Certificate image coming soon.</p>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function CaseStudyModal({ project, onClose, onJumpToInternship }) {
  if (!project) return null;
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose}
        style={{ position: "fixed", inset: 0, background: "rgba(2,4,9,0.88)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}
      >
        <motion.div
          initial={{ scale: 0.94, opacity: 0, y: 12 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.96, opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          onClick={(e) => e.stopPropagation()}
          style={{
            width: "min(760px,100%)", maxHeight: "85vh", overflowY: "auto",
            background: C.surface, border: `1px solid ${C.border}`, borderRadius: 24,
          }}
        >
          <div style={{ padding: "28px 32px", borderBottom: `1px solid ${C.border}`, position: "sticky", top: 0, background: C.surface, display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <Chip accent={project.catAccent}>{project.status}</Chip>
              <h3 style={{ fontSize: 26, fontWeight: 600, margin: "12px 0 4px" }}>{project.title}</h3>
              <p style={{ color: C.textLo, fontSize: 14, margin: 0 }}>{project.org} · {project.year}</p>
            </div>
            <button onClick={onClose} style={{ background: "none", border: "none", color: C.textLo, cursor: "pointer" }}><X size={20} /></button>
          </div>

          <div style={{ padding: 32, display: "grid", gap: 28 }}>
            {/* demo video + screenshot, shown together */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
              <div>
                <h4 style={sectionLabel}>Demo Video</h4>
                <div style={{ aspectRatio: "16/9", borderRadius: 16, background: "#020408", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 10, border: `1px solid ${C.border}`, overflow: "hidden" }}>
                  {project.hasVideo && project.video ? (
                    <video
                      src={project.video}
                      controls
                      preload="metadata"
                      playsInline
                      style={{ width: "100%", height: "100%", borderRadius: 16, background: "#000", objectFit: "cover" }}
                    />
                  ) : project.hasVideo ? (
                    <>
                      <div style={{ width: 52, height: 52, borderRadius: "50%", border: `2px solid ${C.primary}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Play size={20} color={C.primary} />
                      </div>
                      <p style={{ color: C.textLo, fontSize: 12.5 }}>Demo slot wired — drop the recording in.</p>
                    </>
                  ) : (
                    <p style={{ color: C.textLo, fontSize: 12.5, padding: "0 30px", textAlign: "center" }}>No recording yet — code available on request.</p>
                  )}
                </div>
              </div>
              <div>
                <h4 style={sectionLabel}>Live Screenshot</h4>
                <div style={{ aspectRatio: "16/9", borderRadius: 16, background: "#020408", display: "flex", alignItems: "center", justifyContent: "center", border: `1px dashed ${C.border}`, overflow: "hidden" }}>
                  {project.screenshot ? (
                    <img
                      src={project.screenshot}
                      alt={`${project.title} screenshot`}
                      style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 16 }}
                    />
                  ) : (
                    <p style={{ color: C.textLo, fontSize: 12.5, padding: "0 30px", textAlign: "center" }}>Screenshot placeholder — drop a real project image here.</p>
                  )}
                </div>
              </div>
            </div>

            <div>
              <h4 style={sectionLabel}>Impact</h4>
              <p style={{ color: C.textMid, fontSize: 16, lineHeight: 1.6 }}>{project.impact}</p>
            </div>

            <div>
              <h4 style={sectionLabel}>Engineering Decisions</h4>
              <p style={{ color: C.textMid, fontSize: 15, lineHeight: 1.6 }}>{project.decisions}</p>
            </div>

            <div>
              <h4 style={sectionLabel}>Technology Stack</h4>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {project.stack.map((s) => <Chip key={s} accent={project.catAccent}>{s}</Chip>)}
              </div>
            </div>

            {project.internshipLink && (
              <button
                onClick={() => onJumpToInternship(project.internshipLink)}
                style={{
                  display: "flex", alignItems: "center", gap: 8, background: "none",
                  border: `1px solid ${C.border}`, borderRadius: 12, padding: "12px 18px",
                  color: C.primary, cursor: "pointer", fontSize: 14, width: "fit-content",
                }}
              >
                <ExternalLink size={15} /> View internship — {internships.find(i => i.id === project.internshipLink)?.name}
              </button>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ============================================================
   MAIN
============================================================ */
export default function Portfolio() {
  const [activeProject, setActiveProject] = useState(null);
  const [activeCert, setActiveCert] = useState(null);
  const [activeDoc, setActiveDoc] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [expandedIntern, setExpandedIntern] = useState(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1400);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const handleMove = (e) => setMouse({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  const jumpToInternship = (id) => {
    setActiveProject(null);
    setExpandedIntern(id);
    setTimeout(() => {
      document.getElementById("internships")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  return (
    <div style={{ background: C.bg, color: C.textHi, minHeight: "100vh", fontFamily: "'Inter', -apple-system, sans-serif", position: "relative", overflowX: "hidden", width: "100%" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        ::selection { background: ${C.primary}; color: #050816; }
        html { scroll-behavior: smooth; }
        a:focus-visible, button:focus-visible { outline: 2px solid ${C.primary}; outline-offset: 3px; }
        @media (prefers-reduced-motion: reduce) { *{ animation-duration:0.01ms!important; transition-duration:0.01ms!important; } }
        .glow-pulse-card:hover { animation: glowPulse 2s ease forwards; }
        @keyframes glowPulse {
          0% { border-color: rgba(255,255,255,0.08); box-shadow: 0 10px 40px rgba(0,0,0,.35); }
          15% { border-color: #00E5FF; box-shadow: 0 0 24px rgba(0,229,255,0.35), 0 10px 40px rgba(0,0,0,.35); }
          100% { border-color: #00E5FF88; box-shadow: 0 0 10px rgba(0,229,255,0.15), 0 10px 40px rgba(0,0,0,.35); }
        }
      `}</style>

      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            style={{
              position: "fixed", inset: 0, zIndex: 999, background: C.bg,
              display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 14,
            }}
          >
            <motion.h1
              initial={{ opacity: 0, letterSpacing: "0.3em" }}
              animate={{ opacity: 1, letterSpacing: "0.05em" }}
              transition={{ duration: 1, ease: EASE }}
              style={{ fontSize: "clamp(22px,4vw,32px)", fontWeight: 700, color: C.textHi, margin: 0 }}
            >
              ESVAR SAI
            </motion.h1>
            <motion.div
              initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1, delay: 0.2, ease: EASE }}
              style={{ width: 120, height: 2, background: `linear-gradient(90deg, transparent, ${C.primary}, transparent)`, transformOrigin: "center" }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <AmbientBackground />
      <div style={{
        position: "fixed", left: mouse.x - 220, top: mouse.y - 220, width: 440, height: 440,
        borderRadius: "50%", pointerEvents: "none", zIndex: 1,
        background: `radial-gradient(circle, ${C.primary}14 0%, transparent 70%)`,
        transition: "left 0.15s ease-out, top 0.15s ease-out",
      }} />

      <div style={{ position: "relative", zIndex: 1 }}>
        {/* HERO */}
        <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", padding: "24px", maxWidth: 1180, margin: "0 auto" }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}>
            <p style={{ fontSize: 15, color: C.primary, letterSpacing: "0.08em", marginBottom: 20 }}>SAREDDU VENKAT ESVAR SAI · ECE, SIETK</p>
            <h1 style={{ fontSize: "clamp(36px,6.5vw,64px)", fontWeight: 700, lineHeight: 1.08, margin: "0 0 24px", maxWidth: 900 }}>
              Engineering Intelligence for the Physical World
            </h1>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 28 }}>
              {["AI", "Embedded Systems", "IoT", "Edge Computing", "Computer Vision"].map((t) => (
                <Chip key={t} accent={C.primary}>{t}</Chip>
              ))}
            </div>
            <p style={{ fontSize: 19, color: C.textMid, maxWidth: 620, lineHeight: 1.6, marginBottom: 8, fontStyle: "italic" }}>
              "I don't measure success by the technologies I learn, but by the lives those technologies quietly improve."
            </p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", margin: "28px 0" }}>
              {languages.map((l) => (
                <span key={l.code} style={{ fontSize: 12.5, color: C.textLo, border: `1px solid ${C.border}`, borderRadius: 8, padding: "5px 10px" }}>
                  {l.code} · {l.level}
                </span>
              ))}
            </div>
            <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
              <a href="https://github.com/esvarsai-sareddu" target="_blank" rel="noreferrer" style={iconLink} aria-label="GitHub"><Github size={20} /></a>
              <a href="https://linkedin.com/in/esvar-sai-7a737632b" target="_blank" rel="noreferrer" style={iconLink} aria-label="LinkedIn"><Linkedin size={20} /></a>
              <a href="mailto:esvarsai99@gmail.com" style={iconLink} aria-label="Email"><Mail size={20} /></a>
              <button onClick={() => setResumeOpen(true)} style={{
                display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14, fontWeight: 500,
                border: `1px solid ${C.primary}`, color: C.primary, padding: "9px 18px", borderRadius: 12,
                background: "none", cursor: "pointer", marginLeft: 6,
              }}>
                <Download size={15} /> Resume
              </button>
            </div>
          </motion.div>

          {/* Engineering Dashboard */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
            style={{ marginTop: 64, borderRadius: 20, overflow: "hidden", border: `1px solid ${C.border}` }}
          >
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", background: C.border, gap: 1 }}>
              {dashboard.map((d) => (
                <div key={d.label} style={{ background: C.surface, padding: "20px 18px" }}>
                  <p style={{ fontSize: 22, fontWeight: 700, margin: "0 0 4px", color: C.primary }}><Counter value={d.value} /></p>
                  <p style={{ fontSize: 12.5, color: C.textLo, margin: 0 }}>{d.label}</p>
                </div>
              ))}
            </div>
            <div style={{ background: C.surface, padding: "18px 18px", borderTop: `1px solid ${C.border}` }}>
              <p style={{ fontSize: 12.5, color: C.textLo, margin: "0 0 4px" }}>Current Focus</p>
              <p style={{ fontSize: 16, fontWeight: 600, color: C.primary, margin: 0 }}>{currentFocus}</p>
            </div>
          </motion.div>

          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }} style={{ marginTop: 56, display: "flex", justifyContent: "center" }}>
            <ChevronDown size={22} color={C.textLo} />
          </motion.div>
        </section>

        {/* ABOUT ME */}
        <Section eyebrow="About Me" title="Curiosity, Applied">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 40, alignItems: "start" }}>
            <motion.div
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, ease: EASE }}
              style={{ color: C.textMid, fontSize: 16.5, lineHeight: 1.75 }}
            >
              <p style={{ margin: "0 0 32px" }}>
                I'm an AI enthusiast who never stayed in one lane — embedded systems, cybersecurity, and full-stack
                web all pulled me in for the same reason: I like understanding how things actually work underneath.
                That curiosity is why I chose multiple domains instead of one specialization. Along the way I've hit
                real setbacks — toolchains that failed mid-internship, models that plateaued, hardware that behaved
                differently outside simulation — and each time, the fix was going back to fundamentals and rebuilding
                until it held up. That's the real skill: get stuck, understand why, rebuild smarter.
              </p>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 14 }}>
                {[
                  { icon: Target, title: "What drives me", desc: "Understanding systems end-to-end, not just using them." },
                  { icon: GitBranch, title: "How I handle setbacks", desc: "Back to fundamentals, then rebuild until it holds." },
                  { icon: Layers, title: "Why multiple domains", desc: "AI needs hardware to run on — I care about both." },
                ].map((h) => (
                  <div key={h.title} style={{ border: `1px solid ${C.border}`, borderRadius: 14, padding: "16px 16px", background: "rgba(255,255,255,0.015)" }}>
                    <h.icon size={18} color={C.primary} style={{ marginBottom: 10 }} />
                    <p style={{ fontSize: 13.5, fontWeight: 600, margin: "0 0 4px", color: C.textHi }}>{h.title}</p>
                    <p style={{ fontSize: 12.5, color: C.textLo, margin: 0, lineHeight: 1.5 }}>{h.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
              style={{ maxWidth: 380, justifySelf: "center", width: "100%" }}
            >
              <GlassCard style={{ padding: "32px 28px" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 24 }}>
                  <div style={{
                    width: 100, height: 100, borderRadius: "50%",
                    border: `1px solid ${C.border}`, overflow: "hidden", marginBottom: 16, flexShrink: 0,
                  }}>
                    <img src="/hero/hero-image.png" alt="Sareddu Venkat Esvar Sai" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <h3 style={{ fontSize: 19, fontWeight: 700, margin: "0 0 4px", textAlign: "center" }}>SAREDDU VENKAT ESVAR SAI</h3>
                  <p style={{ fontSize: 13.5, color: C.primary, margin: 0, fontWeight: 600 }}>AI &amp; ML Engineer · Embedded Systems Engineer</p>
                </div>

                <div style={{ display: "grid", gap: 14, marginBottom: 20 }}>
                  <ProfileRow label="Education" value="Bachelor of Technology" sub="Electronics and Communication Engineering" />
                  <ProfileRow label="Location" value="Tirupati, Andhra Pradesh" />
                </div>

                <div style={{ marginBottom: 20 }}>
                  <p style={miniLabel}>Status</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    <Chip accent={C.primary}>Open to Internships</Chip>
                    <Chip accent={C.secondary}>Open to Research</Chip>
                    <Chip accent={C.success}>Open to Engineering Roles</Chip>
                  </div>
                </div>

                <div style={{ marginBottom: 20 }}>
                  <p style={miniLabel}>Languages</p>
                  <div style={{ display: "grid", gap: 8 }}>
                    {languages.map((l) => (
                      <div key={l.code} style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5, borderBottom: `1px solid ${C.border}`, paddingBottom: 6 }}>
                        <span style={{ color: C.textMid }}>{l.code === "EN" ? "English" : l.code === "TE" ? "Telugu" : l.code === "HI" ? "Hindi" : "Tamil"}</span>
                        <span style={{ fontWeight: 600 }}>{l.level}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: 20 }}>
                  <p style={miniLabel}>Connect</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    <a href="https://github.com/esvarsai-sareddu" target="_blank" rel="noreferrer" style={pillLink}><Github size={13} /> GitHub</a>
                    <a href="https://linkedin.com/in/esvar-sai-7a737632b" target="_blank" rel="noreferrer" style={pillLink}><Linkedin size={13} /> LinkedIn</a>
                    <a href="mailto:esvarsai99@gmail.com" style={pillLink}><Mail size={13} /> Email</a>
                    <button onClick={() => setResumeOpen(true)} style={{ ...pillLink, background: "none", cursor: "pointer" }}><Download size={13} /> Resume</button>
                  </div>
                </div>

                <div>
                  <p style={miniLabel}>Tech Stack</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {techIcons.map(({ Icon, label }) => (
                      <div key={label} title={label} style={{
                        width: 34, height: 34, borderRadius: 9, border: `1px solid ${C.border}`,
                        display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,0.02)",
                      }}>
                        <Icon size={15} color={C.textMid} />
                      </div>
                    ))}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </Section>

        {/* SELECTED PROJECTS (featured) */}
        <Section eyebrow="Confidence" title="Selected Projects" sub="Building intelligent systems across cybersecurity, embedded systems, and full-stack development.">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 24 }}>
            {allProjects.filter(p => featured.includes(p.id)).map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5, delay: i * 0.1, ease: EASE }}>
                <ProjectCard p={p} onClick={() => setActiveProject(p)} />
              </motion.div>
            ))}
          </div>
        </Section>

        {/* CATEGORY SECTIONS */}
        {categories.map((cat) => (
          <Section key={cat.id} eyebrow={cat.name} title={cat.name}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 20 }}>
              {cat.projects.map((p, i) => (
                <motion.div key={p.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}>
                  <ProjectCard p={{ ...p, catId: cat.id, catAccent: cat.accent }} onClick={() => setActiveProject({ ...p, catId: cat.id, catAccent: cat.accent })} compact />
                </motion.div>
              ))}
            </div>
          </Section>
        ))}

        {/* ENGINEERING MINDSET */}
        <Section eyebrow="Trust" title="Engineering Mindset" sub="How I approach every problem, regardless of domain.">
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", left: 27, top: 0, bottom: 0, width: 2, background: `linear-gradient(${C.primary}, transparent)`, opacity: 0.3 }} />
            {mindset.map((m, i) => {
              const Icon = m.icon;
              return (
                <motion.div key={m.title} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.5, ease: EASE }}
                  style={{ display: "flex", gap: 20, marginBottom: 28, alignItems: "flex-start" }}>
                  <div style={{ width: 56, height: 56, borderRadius: "50%", background: C.surface, border: `2px solid ${C.primary}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, zIndex: 1 }}>
                    <Icon size={20} color={C.primary} />
                  </div>
                  <div style={{ paddingTop: 8 }}>
                    <h4 style={{ fontSize: 18, fontWeight: 600, margin: "0 0 4px" }}>{m.title}</h4>
                    <p style={{ color: C.textLo, fontSize: 15, margin: 0 }}>{m.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </Section>

        {/* INTERNSHIPS / EXPERIENCE */}
        <Section id="internships" eyebrow="Experience" title="Internships" sub="Real environments, real constraints.">
          <div style={{ display: "grid", gap: 14 }}>
            {internships.map((it, i) => (
              <motion.div
                key={it.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: EASE }}
              >
              <GlassCard glowPulse style={{ padding: "22px 26px" }} onClick={() => setExpandedIntern(expandedIntern === it.id ? null : it.id)}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                  <div>
                    <h4 style={{ fontSize: 18, fontWeight: 600, margin: "0 0 4px" }}>{it.name}</h4>
                    <p style={{ fontSize: 13, color: C.textLo, margin: 0 }}>{it.focus} · {it.period}</p>
                  </div>
                  <ChevronDown size={18} color={C.textLo} style={{ transform: expandedIntern === it.id ? "rotate(180deg)" : "none", transition: "transform 0.3s" }} />
                </div>
                <AnimatePresence>
                  {expandedIntern === it.id && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: "hidden" }}>
                      <p style={{ color: C.textMid, fontSize: 14.5, lineHeight: 1.6, margin: "16px 0 24px" }}>{it.desc}</p>

                      {/* Experience Overview */}
                      <p style={miniLabel}>Experience Overview</p>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 10, marginBottom: 24 }}>
                        <OverviewCard icon={Briefcase} accent={C.embedded} label="Role" value={it.role} />
                        <OverviewCard icon={Building2} accent={C.primary} label="Organization" value={it.name} />
                        <OverviewCard icon={Clock} accent={C.secondary} label="Duration" value={it.period} />
                        <OverviewCard icon={Monitor} accent={C.warning} label="Mode" value={it.mode} />
                        <OverviewCard icon={Users} accent={C.embedded} label="Team Size" value={it.teamSize} />
                        <OverviewCard icon={CheckCircle2} accent={C.success} label="Current Status" value={it.status} />
                      </div>

                      {/* Tech groups */}
                      <p style={miniLabel}>Technology Used</p>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 10, marginBottom: 24 }}>
                        {Object.entries(it.techGroups).map(([group, items]) => (
                          <div key={group} style={{ border: `1px solid ${C.border}`, borderRadius: 14, padding: 16 }}>
                            <p style={{ fontSize: 12.5, fontWeight: 700, color: C.primary, letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: 10 }}>{group}</p>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                              {items.map((s) => <Chip key={s}>{s}</Chip>)}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Documents */}
                      <p style={miniLabel}>Documents</p>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 10, marginBottom: 24 }}>
                        <DocCard tag="PDF" tagColor="#F43F5E" title="Internship Certificate" desc={`Certificate of completion issued by ${it.name}.`} file={it.certFile} onView={(file, title) => setActiveDoc({ file, title })} />
                        {it.showReport && <DocCard tag="Report" tagColor={C.success} title="Internship Report" desc="Detailed technical report of the internship project." file={it.reportFile} onView={(file, title) => setActiveDoc({ file, title })} />}
                        {it.showPresentation && <DocCard tag="PPT" tagColor={C.warning} title="Presentation" desc="Final project presentation slides submitted to evaluators." file={it.presentationFile} onView={(file, title) => setActiveDoc({ file, title })} />}
                      </div>

                      {/* Linked projects */}
                      {it.projectIds.length > 0 && (
                        <>
                          <p style={miniLabel}>Projects Built During This Experience</p>
                          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 14 }}>
                            {allProjects.filter(p => it.projectIds.includes(p.id)).map((p) => (
                              <ProjectCard key={p.id} p={p} onClick={() => setActiveProject(p)} compact />
                            ))}
                          </div>
                        </>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </GlassCard>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* SKILLS — chip architecture + radar graph */}
        <Section eyebrow="Intelligence" title="Skills">
          <GlassCard style={{ padding: 24, marginBottom: 24 }}>
            <div style={{ width: "100%", height: 320 }}>
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={skillRadar} outerRadius="70%">
                  <PolarGrid stroke="rgba(255,255,255,0.18)" />
                  <PolarAngleAxis dataKey="skill" tick={{ fill: C.textHi, fontSize: 13, fontWeight: 600 }} />
                  <PolarRadiusAxis domain={[0, 100]} tick={{ fill: C.textMid, fontSize: 10.5 }} axisLine={false} />
                  <Radar dataKey="value" stroke="#00F5FF" fill="#00E5FF" fillOpacity={0.45} strokeWidth={3} />
                  <Tooltip contentStyle={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 10, color: C.textHi }} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 20 }}>
            {skillClusters.map((c) => (
              <GlassCard key={c.name} style={{ padding: 24 }}>
                <h4 style={{ fontSize: 15, fontWeight: 600, color: c.accent, marginBottom: 14 }}>{c.name}</h4>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {c.items.map((s) => <Chip key={s} accent={c.accent}>{s}</Chip>)}
                </div>
              </GlassCard>
            ))}
          </div>
        </Section>

        {/* CERTIFICATIONS */}
        <Section eyebrow="Credibility" title="Verified Credentials">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 16 }}>
            {certifications.map((c, i) => (
              <motion.div key={c.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5, delay: i * 0.06, ease: EASE }}>
              <GlassCard glowPulse style={{ padding: 22, display: "flex", gap: 14, alignItems: "flex-start" }} onClick={() => setActiveCert(c)}>
                {c.isAchievement ? (
                  <Trophy size={20} color={C.secondary} style={{ flexShrink: 0, marginTop: 2 }} />
                ) : (
                  <Award size={20} color={C.primary} style={{ flexShrink: 0, marginTop: 2 }} />
                )}
                <div>
                  <h4 style={{ fontSize: 15.5, fontWeight: 600, margin: "0 0 4px" }}>{c.name}</h4>
                  <p style={{ fontSize: 13, color: C.textLo, margin: "0 0 6px" }}>{c.org}</p>
                  <span style={{ fontSize: 11.5, color: c.image ? C.primary : C.textLo }}>
                    {c.image ? "View certificate →" : "Certificate coming soon"}
                  </span>
                </div>
              </GlassCard>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* CONTACT */}
        <section style={{ padding: "100px 24px 24px", maxWidth: 1180, margin: "0 auto", textAlign: "center" }}>
          <motion.p
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE }}
            style={{ fontSize: 17, color: C.textMid, lineHeight: 1.7, fontStyle: "italic", maxWidth: 700, margin: "0 auto 20px" }}
          >
            "Curiosity became my habit. Research became my path. Intelligence became my language.
            Technology became my way of giving back to the world."
          </motion.p>
        </section>

        <Section eyebrow="— Let's Connect" title="Let's Build Something Meaningful"
          sub="Whether it's an internship, research opportunity, collaboration, freelance project, or full-time role, I'm always open to meaningful engineering conversations.">
          <ContactBlock />
        </Section>
      </div>

      <CaseStudyModal project={activeProject} onClose={() => setActiveProject(null)} onJumpToInternship={jumpToInternship} />
      <CertificateModal cert={activeCert} onClose={() => setActiveCert(null)} />
      <DocumentModal doc={activeDoc} onClose={() => setActiveDoc(null)} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

function ProjectCard({ p, onClick, compact }) {
  return (
    <GlassCard onClick={onClick} style={{ padding: compact ? 22 : 26 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
        <span style={{ fontSize: 11.5, fontWeight: 600, color: p.catAccent, letterSpacing: "0.06em" }}>
          {p.catId?.toUpperCase()} · {p.year}
        </span>
        <span style={{ fontSize: 11, color: C.success, border: `1px solid ${C.success}55`, borderRadius: 8, padding: "3px 9px" }}>{p.status}</span>
      </div>
      <h4 style={{ fontSize: compact ? 17 : 19, fontWeight: 600, margin: "0 0 4px" }}>{p.title}</h4>
      <p style={{ fontSize: 13, color: C.textLo, margin: "0 0 12px" }}>{p.org}</p>
      <p style={{ fontSize: 14, color: C.textMid, lineHeight: 1.55, margin: "0 0 16px" }}>{p.impact}</p>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
        {p.stack.slice(0, 4).map((s) => <Chip key={s}>{s}</Chip>)}
      </div>
      <span style={{ fontSize: 13.5, color: p.catAccent, display: "inline-flex", alignItems: "center", gap: 6 }}>
        View Case Study <ExternalLink size={13} />
      </span>
    </GlassCard>
  );
}

const sectionLabel = { fontSize: 13, fontWeight: 600, color: C.primary, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 8 };
const iconLink = { color: C.textMid, display: "flex", padding: 8, border: `1px solid ${C.border}`, borderRadius: 10 };
