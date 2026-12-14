import {
  ArrowDown,
  ArrowRight,
  Briefcase,
  CalendarCheck2,
  Github,
  Instagram,
  Mail,
  Megaphone,
  Store,
  Video,
} from 'lucide-react';
import { MockupImage } from './components/MockupImage';
import { Navbar } from './components/Navbar';
import { StatusChip } from './components/StatusChip';
import { APP_URL, SITE_CONTENT, type ContactItem } from './content';

const USER_ICONS = [Briefcase, Video, CalendarCheck2, Megaphone, Store];

function ContactIcon({ id }: { id: ContactItem['id'] }) {
  switch (id) {
    case 'email':
      return <Mail className="w-5 h-5" aria-hidden="true" />;
    case 'instagram':
      return <Instagram className="w-5 h-5" aria-hidden="true" />;
    case 'github':
      return <Github className="w-5 h-5" aria-hidden="true" />;
  }
}

export default function App() {
  const {
    hero,
    problemAndUsers,
    features,
    howItWorks,
    cta,
    team,
    contact,
    footer,
  } = SITE_CONTENT;

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#B7C5C1] text-[#111111]">
      <Navbar />

      <main className="flex-1">
        {/* 1. Hero: Headline dan Tagline */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col items-start">
              <span className="inline-block bg-[#161C1A] text-[#FFDF80] text-sm sm:text-base font-bold px-4 py-1.5 rounded-xl border-[2.5px] border-[#111111] mb-6">
                {hero.appName}
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-bold leading-[1.04] tracking-[-0.04em] text-[#111111]">
                {hero.headline}
              </h1>

              <p className="mt-5 text-xl sm:text-2xl font-semibold text-[#161C1A]">
                {hero.tagline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={APP_URL}
                  className="bg-[#FFDF80] text-[#111111] font-bold text-base sm:text-lg px-7 py-3.5 min-h-[48px] nb-btn inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
                >
                  <span>{hero.primaryCta}</span>
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </a>

                <a
                  href="#fitur"
                  className="bg-white text-[#111111] font-bold text-base sm:text-lg px-7 py-3.5 min-h-[48px] nb-btn inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
                >
                  <span>{hero.secondaryCta}</span>
                  <ArrowDown className="w-5 h-5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[260px] sm:max-w-[300px]">
                <MockupImage
                  fileName={hero.mockupFile}
                  alt={hero.mockupAlt}
                  eager
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Masalah yang diselesaikan dan Penggunanya */}
        <section
          id="masalah"
          className="scroll-mt-20 border-t-[3px] border-[#111111] py-16 sm:py-20 lg:py-24"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="nb-card bg-white p-6 sm:p-8 lg:p-10 mb-14">
              <p className="text-base sm:text-lg lg:text-xl leading-relaxed font-medium text-[#111111] max-w-4xl">
                {problemAndUsers.intro}
              </p>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.04em] text-[#111111] mb-8">
              {problemAndUsers.problemsTitle}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5 mb-16">
              {problemAndUsers.problems.map((problem, index) => (
                <article
                  key={problem}
                  className={`nb-card-sm bg-white p-6 flex items-start gap-4 ${
                    index < 3 ? 'lg:col-span-2' : 'lg:col-span-3'
                  }`}
                >
                  <span className="w-10 h-10 rounded-xl bg-[#FFDF80] border-[2.5px] border-[#111111] font-bold text-base flex items-center justify-center shrink-0 tabular-nums">
                    {index + 1}
                  </span>
                  <p className="text-base font-medium leading-relaxed text-[#111111]">
                    {problem}
                  </p>
                </article>
              ))}
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.04em] text-[#111111] mb-4">
              {problemAndUsers.usersTitle}
            </h2>

            <p className="text-base sm:text-lg font-medium leading-relaxed text-[#111111] max-w-3xl mb-8">
              {problemAndUsers.usersIntro}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
              {problemAndUsers.users.map((user, index) => {
                const Icon = USER_ICONS[index] ?? Briefcase;
                return (
                  <article
                    key={user.name}
                    className={`nb-card-sm bg-[#FFDF80] p-6 flex flex-col gap-3 ${
                      index < 3 ? 'lg:col-span-2' : 'lg:col-span-3'
                    }`}
                  >
                    <div className="w-11 h-11 rounded-xl bg-white border-[2.5px] border-[#111111] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#111111]" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold tracking-[-0.03em] text-[#111111]">
                      {user.name}
                    </h3>
                    <p className="text-base leading-relaxed text-[#111111]/90">
                      {user.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Tiga Fitur Unggulan */}
        <section
          id="fitur"
          className="scroll-mt-20 border-t-[3px] border-[#111111] py-16 sm:py-20 lg:py-24"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-bold tracking-[-0.04em] text-[#111111] mb-8 sm:mb-10">
              {features.title}
            </h2>

            <div className="flex overflow-x-auto snap-x snap-mandatory gap-5 pb-4 -mx-4 px-4 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3 md:gap-7 snap-scroll-row">
              {features.items.map((feature) => (
                <article
                  key={feature.id}
                  className="min-w-[82vw] sm:min-w-[320px] md:min-w-0 snap-center nb-card bg-white p-6 flex flex-col"
                >
                  <div className="w-full max-w-[230px] mx-auto mb-6">
                    <MockupImage fileName={feature.mockupFile} alt={feature.alt} />
                  </div>

                  <h3 className="text-2xl font-bold tracking-[-0.03em] text-[#111111] mb-2">
                    {feature.name}
                  </h3>

                  <p className="text-base leading-relaxed text-[#111111]/90">
                    {feature.description}
                  </p>

                  {feature.statuses && feature.statuses.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {feature.statuses.map((status) => (
                        <StatusChip key={status} status={status} />
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Cara Kerja dalam 3 Langkah */}
        <section
          id="cara-kerja"
          className="scroll-mt-20 border-t-[3px] border-[#111111] py-16 sm:py-20 lg:py-24"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-bold tracking-[-0.04em] text-[#111111] mb-8 sm:mb-10">
              {howItWorks.title}
            </h2>

            <div className="flex overflow-x-auto snap-x snap-mandatory gap-5 pb-4 -mx-4 px-4 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3 md:gap-7 snap-scroll-row">
              {howItWorks.items.map((step) => (
                <article
                  key={step.number}
                  className="min-w-[82vw] sm:min-w-[320px] md:min-w-0 snap-center nb-card bg-white p-6 flex flex-col"
                >
                  <div className="mb-4">
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#161C1A] text-[#FFDF80] border-[2.5px] border-[#111111] font-bold text-lg tabular-nums">
                      {step.number}
                    </span>
                  </div>

                  <div className="w-full max-w-[230px] mx-auto mb-6">
                    <MockupImage fileName={step.mockupFile} alt={step.alt} />
                  </div>

                  <h3 className="text-2xl font-bold tracking-[-0.03em] text-[#111111] mb-2">
                    {step.title}
                  </h3>

                  <p className="text-base leading-relaxed text-[#111111]/90">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Ajakan bertindak */}
        <section className="border-t-[3px] border-[#111111] py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="nb-card bg-[#161C1A] text-white p-8 sm:p-12 lg:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.04em] text-white max-w-2xl">
                {cta.headline}
              </h2>

              <a
                href={APP_URL}
                className="bg-[#FFDF80] text-[#111111] font-bold text-base sm:text-lg px-7 py-3.5 min-h-[48px] nb-btn inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFDF80]"
              >
                <span>{cta.buttonLabel}</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* 6. Tim Pengembang */}
        <section
          id="tim"
          className="scroll-mt-20 border-t-[3px] border-[#111111] py-16 sm:py-20 lg:py-24"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-bold tracking-[-0.04em] text-[#111111] mb-3">
              {team.title}
            </h2>

            <p className="text-base sm:text-lg font-medium text-[#111111] max-w-2xl mb-10">
              {team.subtitle}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {team.members.map((member) => (
                <article
                  key={member.name}
                  className="nb-card bg-white p-6 flex flex-col gap-4"
                >
                  <div className="flex items-center gap-4">
                    <div
                      aria-hidden="true"
                      className="w-14 h-14 rounded-full bg-[#FFDF80] border-[3px] border-[#111111] text-[#111111] font-bold text-lg flex items-center justify-center shrink-0"
                    >
                      {member.initials}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold tracking-[-0.02em] text-[#111111]">
                        {member.name}
                      </h3>
                      <p className="text-sm font-bold text-[#161C1A]/80">
                        {member.role}
                      </p>
                    </div>
                  </div>

                  <p className="text-base leading-relaxed text-[#111111]/90">
                    {member.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Hubungi Kami */}
        <section
          id="kontak"
          className="scroll-mt-20 border-t-[3px] border-[#111111] py-16 sm:py-20 lg:py-24"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-bold tracking-[-0.04em] text-[#111111] mb-3">
              {contact.title}
            </h2>

            <p className="text-base sm:text-lg font-medium text-[#111111] max-w-2xl mb-8">
              {contact.intro}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {contact.items.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="nb-card-sm bg-white hover:bg-[#FFDF80] transition-colors p-5 min-h-[72px] flex items-center gap-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#161C1A] text-[#FFDF80] border-[2.5px] border-[#111111] flex items-center justify-center shrink-0">
                    <ContactIcon id={item.id} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#111111]/75">
                      {item.label}
                    </p>
                    <p className="text-base font-bold text-[#111111] break-all">
                      {item.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t-[3px] border-[#111111] bg-[#161C1A] text-white py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xl font-bold tracking-[-0.04em] text-[#FFDF80]">
            {SITE_CONTENT.brandName}
          </span>
          <p className="text-sm font-medium text-white/90">
            {footer.copyright}
          </p>
        </div>
      </footer>
    </div>
  );
}
