import { Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons';
import { Button } from '../components/Button';
import { MotionSection } from '../components/MotionSection';
import { SectionHeading } from '../components/SectionHeading';
import { contactData, socialLinks } from '../data/portfolioData';
import { formatMailto } from '../utils/links';

export function ContactSection() {
  const emailHref = formatMailto(socialLinks.email.address);

  return (
    <section
      id="contact"
      className="bg-gradient-to-b from-[#eff6ff] via-[#eff6ff]/80 to-[#e6f0ff] py-20 sm:py-28 dark:from-[#0d1526] dark:to-[#0f1b33]"
    >
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <MotionSection>
          <SectionHeading
            align="center"
            eyebrow={contactData.eyebrow}
            title={contactData.heading}
            description={contactData.description}
          />

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <Button variant="primary" href={emailHref} className="px-6 py-3">
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{socialLinks.email.label}</span>
            </Button>

            <Button variant="secondary" href={socialLinks.linkedin.url} external className="py-3">
              <LinkedInIcon className="h-4 w-4 text-[#1d4ed8] dark:text-[#60a5fa]" />
              <span>{socialLinks.linkedin.label}</span>
            </Button>

            <Button variant="secondary" href={socialLinks.github.url} external className="py-3">
              <GitHubIcon className="h-4 w-4" />
              <span>{socialLinks.github.label}</span>
            </Button>
          </div>
        </MotionSection>
      </div>
    </section>
  );
}
