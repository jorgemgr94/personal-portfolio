import { Markdown } from '@/components/Markdown';
import PageMeta from '@/components/PageMeta';
import { personalInfo, resumeConfig } from '@/data/personal-info';
import { professionalExperiences } from '@/data/professional-experience';
import {
  displayUrl,
  formatDateFromISO,
  formatDuration
} from '@/helpers/format';
import { useToday } from '@/hooks/useToday';
import Head from 'next/head';
import { FaEnvelope, FaGlobe, FaMapMarkerAlt } from 'react-icons/fa';

/**
 * Minimalist, Recruiter-Optimized Resume
 * Designed for ATS compatibility and high-density information clarity.
 */
function Resume() {
  const today = useToday();
  const handlePrint = () => window.print();

  const categoryOrder = Object.keys(resumeConfig.skillsCategories);

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-blue-100 antialiased">
      <PageMeta
        title={`${personalInfo.name} | ${personalInfo.role} | Resume`}
        description={`Resume of ${personalInfo.name}, ${personalInfo.role} in ${personalInfo.location}. Experience, skills and results in backend platforms and distributed systems.`}
        path="/resume"
        preview={{
          src: '/assets/images/previews/resume.png',
          alt: `Resume of ${personalInfo.name}, ${personalInfo.role}`
        }}
      />
      <Head>
        <meta name="author" content={personalInfo.name} />
        <meta
          name="keywords"
          content="Staff Software Engineer, Distributed Systems, Event-Driven Systems, Go, Node.js, TypeScript, GCP, Kubernetes, RAG"
        />
      </Head>

      {/* Main Resume Container - A4 Optimized */}
      <main className="max-w-[21cm] mx-auto p-8 md:p-16 print:p-0">
        {/* Header Section */}
        <header className="mb-10 text-center md:text-left print:text-left border-b border-slate-200 pb-8">
          <div className="flex flex-col md:flex-row print:flex-row justify-between items-baseline gap-4">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 uppercase">
                {personalInfo.name}
              </h1>
              <h2 className="text-xl font-medium text-blue-600 mt-1">
                {personalInfo.role}
              </h2>
            </div>

            <div className="grid grid-cols-1 text-sm gap-1 text-slate-600 text-right print:text-right">
              <div className="flex items-center justify-end gap-2">
                <span>
                  <a
                    href={personalInfo.locationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-dotted underline-offset-2 hover:text-blue-600"
                    aria-label={`View ${personalInfo.location} on Google Maps`}
                  >
                    {personalInfo.location}
                  </a>{' '}
                  · {personalInfo.availability}
                </span>
                <FaMapMarkerAlt className="text-slate-300" />
              </div>
              <div className="flex items-center justify-end gap-2">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="hover:text-blue-600"
                >
                  {personalInfo.email}
                </a>
                <FaEnvelope className="text-slate-300" />
              </div>
              <div className="flex items-center justify-end gap-2">
                <a
                  href={personalInfo.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-600"
                >
                  {displayUrl(personalInfo.website)}
                </a>
                <FaGlobe className="text-slate-300" />
              </div>
              <div className="flex flex-col items-end gap-1 text-xs font-medium mt-2">
                <a href={personalInfo.linkedin} className="hover:text-blue-600">
                  {displayUrl(personalInfo.linkedin)}
                </a>
                <a href={personalInfo.github} className="hover:text-blue-600">
                  {displayUrl(personalInfo.github)}
                </a>
              </div>
            </div>
          </div>
        </header>

        <section className="mb-10">
          <h3 className="text-[11px] font-black text-slate-500 uppercase tracking-[0.3em] mb-4 border-l-2 border-slate-100 pl-3">
            Summary
          </h3>
          <Markdown content={personalInfo.summary} />
        </section>

        {/* Technical Skills */}
        <section className="mb-10">
          <h3 className="text-[11px] font-black text-slate-500 uppercase tracking-[0.3em] mb-4 border-l-2 border-slate-100 pl-3">
            Technical Skills
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 print:grid-cols-2 gap-8 text-[13px]">
            {categoryOrder.map((category) => (
              <div key={category}>
                <h4 className="font-bold text-slate-800 mb-2 underline underline-offset-4 decoration-slate-100">
                  {category}
                </h4>
                <p className="text-slate-600 leading-relaxed font-medium">
                  {resumeConfig.skillsCategories[
                    category as keyof typeof resumeConfig.skillsCategories
                  ].join(', ')}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Professional Experience */}
        <section className="mb-10">
          <h3 className="text-[11px] font-black text-slate-500 uppercase tracking-[0.3em] mb-6 border-l-2 border-slate-100 pl-3">
            Experience
          </h3>
          <div className="space-y-10">
            {professionalExperiences
              .filter((exp) => exp.showInResume)
              .map((exp) => (
                <div key={exp.id} className="experience-entry group">
                  <div className="experience-header flex justify-between items-baseline mb-3">
                    <div>
                      <h4 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {exp.jobTitle}
                      </h4>
                      <div className="text-slate-500 font-bold text-sm uppercase tracking-wide">
                        {exp.companyName}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-slate-700 text-sm">
                        {formatDateFromISO(exp.startDate)} —{' '}
                        {exp.endDate
                          ? formatDateFromISO(exp.endDate)
                          : 'Present'}
                      </div>
                      <div className="text-slate-500 italic text-[11px] font-medium">
                        {formatDuration(exp.startDate, exp.endDate ?? today)}
                      </div>
                    </div>
                  </div>

                  <ul className="list-disc ml-4 space-y-2 text-[14px] text-slate-700">
                    {exp.achievements.map((achievement, i) => (
                      <li
                        key={i}
                        className="leading-relaxed marker:text-blue-400"
                      >
                        <Markdown content={achievement} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </div>
        </section>

        {/* Footer info for physical print */}
        <footer className="mt-20 pt-10 border-t border-slate-200 text-center">
          <p className="text-xs text-slate-500 font-medium">
            Full project list and professional history available at{' '}
            <strong className="text-slate-900">
              {displayUrl(personalInfo.website)}
            </strong>
          </p>
          <button
            onClick={handlePrint}
            className="cursor-pointer mt-6 px-6 py-2.5 bg-slate-900 text-white text-[11px] font-bold uppercase tracking-widest rounded shadow-sm hover:bg-slate-800 transition-all active:scale-95 print:hidden"
          >
            Download CV
          </button>
        </footer>
      </main>

      <style jsx global>{`
        @media print {
          @page {
            margin: 1cm 1.5cm;
            size: A4;
          }
          html,
          body {
            font-size: 11pt;
            line-height: 1.35;
            background: white !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          main {
            max-width: 100% !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          button,
          .print\\:hidden {
            display: none !important;
          }
          h1,
          h2,
          h3,
          h4 {
            page-break-after: avoid;
          }
          section {
            page-break-inside: auto;
          }
          .experience-entry {
            break-inside: auto;
            page-break-inside: auto;
          }
          .experience-header {
            break-inside: avoid;
            break-after: avoid;
            page-break-inside: avoid;
            page-break-after: avoid;
          }
          li {
            break-inside: avoid;
            page-break-inside: avoid;
          }
          ul,
          p {
            orphans: 3;
            widows: 3;
          }
          .min-h-screen {
            min-height: auto !important;
          }
          footer {
            margin-top: 1.5rem !important;
            padding-top: 1rem !important;
            break-inside: avoid;
          }
        }
      `}</style>
    </div>
  );
}

export default Resume;

export async function getStaticProps() {
  return {
    props: { forcedTheme: 'light' }
  };
}
