import AboutMe from '@/components/AboutMe';
import Navbar from '@/components/Navbar';
import WorkExperience from '@/components/ProfessionalExperience/ProfessionalExperience';
import PageMeta from '@/components/PageMeta';
import Projects from '@/components/Projects';
import SlideIn from '@/components/SlideIn';

export default function Index() {
  return (
    <main className="font-light text-pretty">
      <PageMeta
        title="Jorge García — Staff Software Engineer"
        description="I’ve been building software for over 12 years, with a focus on backend platforms and distributed systems since 2021."
        path=""
        preview={{
          src: '/assets/images/previews/home.png',
          alt: 'Jorge García, Staff Software Engineer. Backend platforms and distributed systems.'
        }}
      />
      <Navbar />

      <SlideIn>
        <AboutMe />
      </SlideIn>

      <SlideIn>
        <WorkExperience />
      </SlideIn>

      <SlideIn>
        <Projects />
      </SlideIn>
    </main>
  );
}
