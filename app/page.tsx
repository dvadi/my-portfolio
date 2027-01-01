import { projects } from './data/projects';
import ProjectCard from './components/ProjectCard';
import CopyrightYear from './components/CopyrightYear';
import { Terminal, Database, Cpu, Cloud, Rocket, Shield, BadgeCheck, Cog, Dna } from 'lucide-react';

export const revalidate = 86400;

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900 font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "David Balderas",
            url: "https://davidbalderas.com",
            jobTitle: "Supplier Quality Engineer",
            worksFor: {
              "@type": "Organization",
              name: "AeroVironment",
            },
            sameAs: [
              "https://github.com/dvadi",
              "https://www.linkedin.com/in/davidbalderas1",
            ],
          }),
        }}
      />

      {/* HEADER / NAV */}
      <header className="sticky top-0 z-10 border-b border-gray-100 bg-white/90 backdrop-blur">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#" className="text-sm font-bold tracking-tight text-gray-900">
            David Balderas
          </a>
          <nav className="flex items-center gap-6 text-sm font-medium text-gray-600">
            <a href="#about" className="hover:text-gray-900 transition-colors">
              About
            </a>
            <a href="#projects" className="hover:text-gray-900 transition-colors">
              Projects
            </a>
            <a href="#contact" className="hover:text-gray-900 transition-colors">
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="max-w-4xl mx-auto px-6 pt-20 pb-12 sm:pt-28">
        <div className="mb-6 inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm font-medium text-blue-800">
          <span className="flex h-2 w-2 rounded-full bg-blue-600 mr-2"></span>
          David Balderas · Rio Rancho, NM
        </div>

        <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight mb-6">
          I build full-stack systems that power{' '}
          <span className="text-blue-600">
            defense and space tech, semiconductor manufacturing, and national security
          </span>
          .
        </h1>

        <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mb-10">
          I am an experienced Engineer with a background in Chemical Engineering.
          I specialize in automating ETL pipelines, building cloud applications, and
          turning complex manufacturing data into actionable insights.
        </p>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-4 text-sm font-medium text-gray-600">
          <div className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-lg">
            <BadgeCheck size={18} /> Quality
          </div>
          <div className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-lg">
            <Cog size={18} /> Engineering
          </div>
          <div className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-lg">
            <Terminal size={18} /> Python &amp; Bash
          </div>
          <div className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-lg">
            <Rocket size={18} /> Space
          </div>
          <div className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-lg">
            <Shield size={18} /> Defense
          </div>
          <div className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-lg">
            <Cloud size={18} /> AWS &amp; GCP
          </div>
          <div className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-lg">
            <Database size={18} /> SQL &amp; ETL
          </div>
          <div className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-lg">
            <Cpu size={18} /> Semiconductor Mfg
          </div>
          <div className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-lg">
            <Dna size={18} /> Biotech
          </div>
        </div>
      </section>

      <hr className="my-12 border-gray-100" />

      {/* ABOUT SECTION */}
      <section id="about" className="max-w-4xl mx-auto px-6 mb-24 scroll-mt-24">
        <h2 className="text-3xl font-bold mb-8">About Me</h2>
        <div className="prose prose-lg text-gray-600">
          <p className="mb-6">
            My journey began in <strong>Chemical Engineering</strong> at the University of New Mexico, but I quickly realized my interests lay at the intersection of quality engineering, regulatory compliance, and data-driven technology. I am passionate about leveraging new technology and data to turn ideas into reality.
          </p>
          <p className="mb-6">
            Currently, I&apos;m a Supplier Quality Engineer at <strong>AeroVironment (AV)</strong>, where I help build scalable supplier quality operations across defense and space manufacturing. My work combines hands-on quality systems management with data analytics: building Power BI dashboards across ERP and PLM platforms, standardizing defect tracking and corrective-action workflows, and strengthening supplier readiness through clear documentation and certification standards. I partner closely with engineering, procurement, and external suppliers to reduce risk, resolve bottlenecks, and keep complex hardware programs moving reliably.
          </p>
          <p className="mb-6">
            In my last role, I served as an Acceptable Knowledge Scientist at <strong>Los Alamos National Laboratory</strong>, bridging regulated operations, compliance, and data science. I supported waste characterization and process-improvement initiatives, modernized reporting workflows using Python, VBA, and cloud tools, and served as Team Lead for an internal data sprint. I also partnered with software engineers and subject matter experts to launch an AI-powered compliance tool, helping guide testing, streamline decision-making, and meet strict regulatory standards. My background is backed by OSHA 40-Hour HAZWOPER, Radiological Worker II, and Advanced Mixed Waste Shipper certifications.
          </p>
          <p className="mb-6">
            Previously, as a Material Quality Systems Engineer at <strong>Samsung Semiconductor</strong>, I focused on material quality systems and engineering automation. I built automated ETL pipelines and internal web applications using Python, Streamlit, Dash, and AWS (S3 and Lambda) to replace manual reporting, improve data visibility, and help quality teams spot issues faster across high-volume manufacturing.
          </p>
          <p className="mb-6">
            Prior to that, as a Yield Engineer at <strong>Intel Corporation</strong>, I worked on yield and defect engineering for advanced semiconductor packaging. Using Python and SQL, I analyzed process data, supported root-cause investigations, and helped drive defect reduction and technology transfers across complex, multi-layer production flows.
          </p>
          <p>
            Whether I am collaborating with cross-functional teams, presenting scientific results, or developing programmatic solutions to optimize critical processes, I am passionate about leveraging data to drive continuous quality improvements and ensure operational safety.
          </p>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="max-w-5xl mx-auto px-6 pb-24 scroll-mt-24">
        <h2 className="text-3xl font-bold mb-8">Featured Work</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </section>

      {/* FOOTER / CONTACT */}
      <footer id="contact" className="border-t border-gray-100 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-600">
          <p>© <CopyrightYear fallbackYear={new Date().getFullYear()} /> David Balderas · Rio Rancho, NM</p>
          <div className="flex items-center gap-6 font-medium">
            <a href="mailto:dbalderas001@gmail.com" className="hover:text-gray-900 transition-colors">
              Email
            </a>
            <a
              href="https://www.linkedin.com/in/davidbalderas1"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-900 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/dvadi"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-900 transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
