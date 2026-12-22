import { useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_CONFIG } from '@/data/profile';
import { SeoHead } from '@/components/seo/SeoHead';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { ContactSection } from '@/components/sections/ContactSection';

export function HomePage() {
  const location = useLocation();

  const structuredData = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: SITE_CONFIG.name,
        jobTitle: SITE_CONFIG.roleTitle,
        url: SITE_CONFIG.siteUrl,
        sameAs: [
          SITE_CONFIG.contact.linkedin,
          SITE_CONFIG.contact.github,
          SITE_CONFIG.contact.instagram,
        ],
        knowsAbout: [
          'AI Automation',
          'Full Stack Web Development',
          'SaaS Product Engineering',
          'React',
          'Next.js',
          'TypeScript',
          'Node.js',
          'NestJS',
          'PostgreSQL',
          'Prisma',
          'WhatsApp Business API',
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: `${SITE_CONFIG.name} — Portfolio`,
        url: SITE_CONFIG.siteUrl,
        description: SITE_CONFIG.subheadline,
      },
    ],
    [],
  );

  // Scroll to hash target when navigating back from a project detail page
  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace('#', '');
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [location.hash]);

  return (
    <div>
      <SeoHead
        title={`${SITE_CONFIG.name} — Full Stack Developer & AI Automation Specialist`}
        description="Portfolio of Arjun Mallya V — Full Stack Developer, AI Automation Specialist, and Digital Marketing Specialist building intelligent automation systems, SaaS platforms, and modern web applications."
        canonicalPath="/"
        structuredData={structuredData}
      />
      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ServicesSection />
        <ProcessSection />
        <ContactSection />
      </main>
    </div>
  );
}
