/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  GraduationCap, 
  Briefcase, 
  CheckCircle2, 
  ChevronRight,
  ExternalLink,
  Users2,
  Clock4,
  HardDrive
} from 'lucide-react';

interface ExperienceCardProps {
  title: string;
  company: string;
  period: string;
  location: string;
  description?: string;
  bullets: string[];
  index: number;
  key?: React.Key;
}

const ExperienceCard = ({ 
  title, 
  company, 
  period, 
  location, 
  description, 
  bullets, 
  index 
}: ExperienceCardProps) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="group relative pl-8 pb-12 last:pb-0 border-l border-slate-200 dark:border-slate-800"
    id={`experience-${index}`}
  >
    <div className="absolute left-[-5px] top-0 h-2.5 w-2.5 rounded-full bg-slate-900 ring-4 ring-white dark:ring-slate-950 group-hover:bg-emerald-600 transition-colors" />
    <span className="text-sm font-mono text-emerald-600 font-medium mb-1 block">{period}</span>
    <h3 className="text-xl font-display font-semibold text-slate-900 tracking-tight">{title}</h3>
    <p className="text-slate-600 font-medium mb-3">{company} · {location}</p>
    {description && <p className="text-slate-500 mb-4 text-sm leading-relaxed">{description}</p>}
    <ul className="space-y-2">
      {bullets.map((bullet, i) => (
        <li key={i} className="flex items-start text-sm text-slate-600 gap-2">
          <ChevronRight className="h-4 w-4 mt-0.5 text-emerald-500 shrink-0" />
          <span>{bullet}</span>
        </li>
      ))}
    </ul>
  </motion.div>
);

interface SectionHeadingProps {
  children: React.ReactNode;
  icon: React.ElementType;
  id?: string;
}

const SectionHeading = ({ children, icon: Icon, id }: SectionHeadingProps) => (
  <div className="flex items-center gap-3 mb-8" id={id}>
    <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
      <Icon className="h-5 w-5" />
    </div>
    <h2 className="text-2xl font-display font-bold text-slate-900 tracking-tight">{children}</h2>
  </div>
);

export default function App() {
  const experiences = [
    {
      title: "Quality Manager",
      company: "Datamaker",
      location: "Adenta",
      period: "2025 - PRESENT",
      bullets: [
        "Supporting team members in completing their tasks to ensure they meet milestones",
        "Updating and organizing project files, such as progress reports and project-related events",
        "Observing team performance and providing detailed updates to the project manager",
        "Facilitating communication among team members and liaising with the project manager"
      ]
    },
    {
      title: "Administrative Assistant",
      company: "Datamaker",
      location: "Adenta, Accra",
      period: "2022 - 2024",
      bullets: [
        "Maintain records of training materials and manage user data (ID scanning, info organization)",
        "Documentation management: recording project activities and progress",
        "Maintain records of completed projects and assist in project management documentation",
        "Manage and update inventory records and monitor stock levels",
        "Assist HR with documentation tasks and handle distribution of contracts"
      ]
    },
    {
      title: "Inventory Clerk",
      company: "Datamaker",
      location: "Adenta",
      period: "JANUARY 2023",
      bullets: [
        "Maintaining and updating records of supplies",
        "Counting materials, equipment, merchandise or supplies in stock",
        "Reporting discrepancies between physical counts and computer records"
      ]
    },
    {
      title: "Cashier",
      company: "Champion Bet",
      location: "Kwashieman",
      period: "JULY 2020 - NOV 2021",
      bullets: [
        "Provided exceptional customer service",
        "Accurately processed customer transactions and maintained cash drawer"
      ]
    }
  ];

  const education = [
    {
      degree: "Degree",
      school: "Pentecost University",
      period: "2024 - 2028"
    },
    {
      degree: "WASSCE",
      school: "Okuapeman Secondary School",
      period: "2015 - 2018"
    },
    {
      degree: "BECE",
      school: "Royals Academy",
      period: "2006 - 2015"
    }
  ];

  const skills = [
    { name: "Attention to detail", icon: CheckCircle2 },
    { name: "Interpersonal communication", icon: Users2 },
    { name: "Timeliness", icon: Clock4 },
    { name: "Customer service skills", icon: HeartIcon },
    { name: "Verbal/Written communication", icon: Mail },
    { name: "Computer skills", icon: HardDrive }
  ];

  return (
    <div className="min-h-screen bg-[#FDFDFD] selection:bg-emerald-100 selection:text-emerald-900 font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <span className="font-display font-bold text-xl text-slate-900">PB</span>
          <div className="hidden md:flex gap-8">
            <a href="#experience" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">Experience</a>
            <a href="#education" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">Education</a>
            <a href="#skills" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">Skills</a>
            <a href="#contact" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <section className="grid lg:grid-cols-2 gap-12 items-center mb-32" id="hero">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full mb-6 tracking-wider uppercase">
                Available for New Opportunities
              </span>
              <h1 className="text-6xl md:text-7xl font-display font-bold text-slate-900 mb-6 leading-[1.1] tracking-tight">
                Patricia Boateng<span className="text-emerald-500">.</span>
              </h1>
              <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-xl">
                I am a self-motivated, energetic and hardworking person with experience in customer service relations. I take great pride in my work and strive to bring my utmost best to every organization.
              </p>
              
              <div className="flex flex-wrap gap-4 mb-8">
                <a href="mailto:Patriciaboateng408@gmail.com" className="flex items-center gap-2 px-5 py-3 bg-slate-900 text-white rounded-xl hover:bg-emerald-600 transition-all shadow-lg hover:shadow-emerald-200">
                  <Mail className="h-4 w-4" />
                  <span className="font-medium">Get in Touch</span>
                </a>
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 text-slate-500">
                   <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    <span className="text-sm font-medium">0557032384</span>
                   </div>
                   <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span className="text-sm font-medium">Accra, Ghana</span>
                   </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="aspect-[4/5] rounded-[2rem] bg-slate-100 overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800" 
                  alt="Professional Portrait" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-emerald-500/10 mix-blend-multiply" />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-emerald-500 rounded-3xl -z-10 animate-pulse" />
              <div className="absolute -top-6 -left-6 w-32 h-32 border-4 border-slate-900 rounded-full -z-10 opacity-20" />
            </motion.div>
          </section>

          <div className="grid lg:grid-cols-12 gap-16">
            {/* Left Column: Experience */}
            <div className="lg:col-span-8">
              <section id="experience" className="mb-20">
                <SectionHeading icon={Briefcase}>Professional Experience</SectionHeading>
                <div className="space-y-0">
                  {experiences.map((exp, i) => (
                    <ExperienceCard 
                      key={i} 
                      index={i}
                      title={exp.title}
                      company={exp.company}
                      location={exp.location}
                      period={exp.period}
                      bullets={exp.bullets}
                    />
                  ))}
                </div>
              </section>

              <section id="education">
                <SectionHeading icon={GraduationCap}>Education</SectionHeading>
                <div className="grid md:grid-cols-1 gap-6">
                  {education.map((edu, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="p-6 rounded-2xl bg-white border border-slate-100 hover:border-emerald-200 transition-colors shadow-sm"
                    >
                      <span className="text-xs font-mono font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded inline-block mb-3">
                        {edu.period}
                      </span>
                      <h3 className="text-xl font-display font-bold text-slate-900 mb-1">{edu.degree}</h3>
                      <p className="text-slate-600">{edu.school}</p>
                    </motion.div>
                  ))}
                </div>
              </section>
            </div>

            {/* Right Column: Skills & Reference */}
            <div className="lg:col-span-4 space-y-16">
              <section id="skills">
                <SectionHeading icon={CheckCircle2}>Skills & Expertise</SectionHeading>
                <div className="flex flex-col gap-3">
                  {skills.map((skill, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100 group hover:bg-white hover:shadow-md transition-all"
                    >
                      <div className="p-2 bg-white rounded-lg shadow-sm text-slate-400 group-hover:text-emerald-500 transition-colors">
                        <skill.icon className="h-5 w-5" />
                      </div>
                      <span className="text-slate-700 font-medium">{skill.name}</span>
                    </motion.div>
                  ))}
                </div>
              </section>

              <section id="reference">
                <SectionHeading icon={Users2}>Reference</SectionHeading>
                <div className="p-6 rounded-2xl bg-slate-900 text-white relative overflow-hidden">
                  <div className="relative z-10">
                    <p className="font-display font-bold text-xl mb-1">Elorm Dogbey</p>
                    <p className="text-slate-400 text-sm mb-4">Human Resource Manager, Datamaker - Adenta</p>
                    <a href="tel:0540728008" className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-medium transition-colors">
                      <Phone className="h-4 w-4" />
                      0540728008
                    </a>
                  </div>
                  <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/5 rounded-full" />
                </div>
              </section>

              {/* Contact Card */}
              <section id="contact" className="p-8 rounded-3xl bg-emerald-600 text-white shadow-xl shadow-emerald-200">
                <h3 className="text-2xl font-display font-bold mb-4">Let's connect</h3>
                <p className="text-emerald-50 mb-8 leading-relaxed">
                  I'm currently looking for new opportunities to apply my management and customer service skills.
                </p>
                <a 
                  href="mailto:Patriciaboateng408@gmail.com" 
                  className="flex items-center justify-center gap-2 w-full py-4 bg-white text-emerald-600 rounded-xl font-bold hover:bg-slate-900 hover:text-white transition-all group"
                >
                  Send Email
                  <ExternalLink className="h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
              </section>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-100 py-12 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-400 text-sm">© 2026 Patricia Boateng. Built with excellence.</p>
          <div className="flex gap-6">
             <span className="text-slate-400 text-sm">Accra, Ghana</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function HeartIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}
