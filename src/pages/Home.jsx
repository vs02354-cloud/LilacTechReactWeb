import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import SeoHelmet from '../components/common/SeoHelmet';
import { homepageApi } from '../services/api';
import { CardSkeleton } from '../components/common/SkeletonLoader';

const serviceGlyphMap = {
  'ai-development': '✧',
  'generative-ai': '✦',
  'ai-agents': '◎',
  'ai-automation': '⟳',
  'saas-solutions': '▣',
  'web-development': '⌘',
  'mobile-app-development': '▯',
  'cloud-and-devops': '☁',
  'cloud-solutions': '☁',
  'data-analytics': '▥',
  'cybersecurity': '◇',
  'it-consulting': '⌁',
  'ai-consulting': '⌁',
  Sparkles: '✧',
  Zap: '✦',
  Cpu: '◎',
  RefreshCw: '⟳',
  Layers: '▣',
  Globe: '⌘',
  Smartphone: '▯',
  Cloud: '☁',
  BarChart3: '▥',
  ShieldCheck: '◇',
  Briefcase: '⌁',
  Code2: '⌘',
  Palette: '✦',
  Headphones: '◎',
};

const Home = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await homepageApi.getOverview();
        if (res.success && res.data) {
          setServices(res.data.services || []);
        }
      } catch (err) {
        console.error('Error fetching home data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const whyChooseItems = [
    {
      title: 'Business-first approach',
      desc: 'Every solution begins with understanding your goals, challenges, and customers. We focus on technology that serves a clear business purpose.',
    },
    {
      title: 'AI-driven innovation',
      desc: 'We bring together AI, automation, and modern software development to help businesses work more efficiently.',
    },
    {
      title: 'End-to-end capabilities',
      desc: 'From strategy and development to deployment and ongoing improvement, we support your technology journey across multiple digital disciplines.',
    },
    {
      title: 'India and Canada presence',
      desc: 'Our presence across two markets supports businesses seeking technology solutions, development expertise, and digital transformation.',
    },
    {
      title: 'Built for growth',
      desc: 'We design solutions with scalability, adaptability, and long-term business needs in mind, helping your technology evolve as your organization grows.',
    },
  ];

  const processSteps = [
    {
      num: '01 / DISCOVER',
      title: 'Discover',
      desc: 'We understand your business, identify challenges, and define the goals your technology needs to achieve.',
    },
    {
      num: '02 / DESIGN',
      title: 'Design',
      desc: 'We develop a tailored solution strategy, define the technical architecture, and plan the user experience.',
    },
    {
      num: '03 / DEVELOP',
      title: 'Develop',
      desc: 'Our development process transforms your requirements into functional, reliable, and scalable technology.',
    },
    {
      num: '04 / DELIVER',
      title: 'Deploy and optimize',
      desc: 'We bring your solution to life, monitor its performance, and identify opportunities for continuous improvement.',
    },
  ];

  const industries = [
    'Education and EdTech',
    'Healthcare and HealthTech',
    'Retail and E-commerce',
    'Finance and FinTech',
    'Manufacturing and Logistics',
    'Hospitality and Tourism',
    'Professional and Business Services',
    'Startups and Technology Companies',
  ];

  return (
    <div className="relative text-[#FBF9FF] font-['Poppins']">
      <SeoHelmet
        title="AI Development & Digital Solutions Company"
        description="Discover AI development, generative AI, AI agents, automation, SaaS, web and mobile apps, cloud, data analytics, and cybersecurity solutions. Serving businesses in India and Canada."
      />

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative z-10 overflow-hidden pt-32 pb-20 md:pt-40 md:pb-24"
      >
        {/* Concentric architectural orbital rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-[170px] top-[55px] h-[520px] w-[520px] rounded-full border border-[rgba(202,174,255,0.14)]"
          style={{
            boxShadow:
              '0 0 0 45px rgba(202,174,255,0.025), 0 0 0 95px rgba(202,174,255,0.02)',
          }}
        />

        <div className="max-w-[1160px] mx-auto px-6 relative z-10">
          <div className="max-w-[790px]">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#1C162E]/80 border border-[rgba(199,167,255,0.22)] text-[#C7A7FF] text-[0.74rem] font-extrabold tracking-[0.18em] uppercase backdrop-blur-sm"
            >
              AI Innovation · Digital Transformation · Business Growth
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="mt-5 mb-5 text-[clamp(2.5rem,6vw,4.9rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#FBF9FF]"
            >
              Building Intelligent Technology for a{' '}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    'linear-gradient(100deg, #F0E6FF, #B58AF7 65%, #8C6CE0)',
                }}
              >
                Smarter Future.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="max-w-[700px] text-[#C1B9D0] text-[1.06rem] leading-[1.7]"
            >
              LilacTechSys helps businesses innovate, automate, and scale through AI-powered solutions, intelligent automation, and next-generation digital technologies. From custom AI development and SaaS platforms to web applications, cloud solutions, and data intelligence, we turn complex challenges into meaningful digital experiences.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24 }}
              className="mt-8 flex flex-wrap gap-3.5"
            >
              <a
                href="#services"
                id="hero-explore-services-btn"
                className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[0.92rem] font-bold text-[#171020] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(172,126,255,0.28)]"
                style={{
                  background: 'linear-gradient(110deg, #E4D2FF, #B48AF8)',
                }}
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <Link
                to="/quote"
                id="hero-get-consultation-btn"
                className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[0.92rem] font-bold text-[#F3EDFF] border border-[rgba(218,199,255,0.28)] bg-[#191427]/75 hover:bg-[#231C36] hover:border-[#C7A7FF]/50 hover:-translate-y-0.5 transition-all duration-200 backdrop-blur-sm"
              >
                <span>Start a Project</span>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-12 flex items-center gap-3 text-[#C5BDCF] text-[0.9rem]"
            >
              <span className="inline-block w-9 h-px bg-[#C7A7FF]" />
              <span>India</span>
              <span>·</span>
              <span>Canada</span>
              <span>·</span>
              <span>Global Reach</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* WHO WE ARE / ABOUT SECTION */}
      <section
        id="about"
        className="relative z-10 py-24 bg-[#171228]/65 backdrop-blur-[3px] border-y border-[rgba(224,211,255,0.12)]"
      >
        <div className="max-w-[1160px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-[72px] items-start">
            <div className="lg:sticky lg:top-28">
              <div className="text-[#C7A7FF] text-[0.76rem] font-extrabold tracking-[0.18em] uppercase">
                Who We Are
              </div>
              <h2 className="mt-3 mb-4 text-[clamp(2rem,4vw,3.2rem)] font-extrabold leading-[1.12] tracking-[-0.04em] text-[#FBF9FF]">
                Technology that transforms possibilities into progress.
              </h2>

              <div className="grid grid-cols-2 gap-3 mt-7">
                <div className="p-[18px] rounded-2xl border border-[rgba(224,211,255,0.14)] bg-[#171326]/90 backdrop-blur-sm">
                  <strong className="block text-[#C7A7FF] text-[1.35rem] font-extrabold">
                    AI-first
                  </strong>
                  <span className="text-[#A9A3B5] text-[0.83rem]">
                    Intelligent innovation
                  </span>
                </div>
                <div className="p-[18px] rounded-2xl border border-[rgba(224,211,255,0.14)] bg-[#171326]/90 backdrop-blur-sm">
                  <strong className="block text-[#C7A7FF] text-[1.35rem] font-extrabold">
                    Global
                  </strong>
                  <span className="text-[#A9A3B5] text-[0.83rem]">
                    India and Canada presence
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-4 text-[#B6AFC4] text-[1rem] leading-[1.74]">
              <p>
                LilacTechSys is a technology and innovation company dedicated to helping businesses navigate the evolving digital landscape. By combining artificial intelligence, software engineering, and strategic thinking, we develop solutions that simplify operations, enhance productivity, and create new opportunities for growth.
              </p>
              <p>
                Our expertise spans AI development, generative AI, intelligent agents, business automation, SaaS platforms, web and mobile applications, cloud infrastructure, data analytics, and cybersecurity.
              </p>
              <p>
                With a presence in India and Canada, we bring together global perspectives, technical expertise, and a commitment to delivering technology that creates real business value.
              </p>
              <p>
                Our approach is simple: understand your challenges, build the right solution, and help your business move forward with confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE DO / DYNAMIC SERVICES FROM DATABASE */}
      <section
        id="services"
        className="relative z-10 py-24 bg-[#1B1630]/70 backdrop-blur-[2px] border-b border-[rgba(224,211,255,0.12)]"
      >
        <div className="max-w-[1160px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-[720px]">
              <div className="text-[#C7A7FF] text-[0.76rem] font-extrabold tracking-[0.18em] uppercase">
                What We Do
              </div>
              <h2 className="mt-3 mb-3.5 text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[1.12] tracking-[-0.04em] text-[#FBF9FF]">
                Comprehensive technology solutions.{' '}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      'linear-gradient(100deg, #F0E6FF, #B58AF7 65%, #8C6CE0)',
                  }}
                >
                  One trusted partner.
                </span>
              </h2>
              <p className="text-[#B6AFC4] text-[1rem]">
                LilacTechSys brings together AI innovation, software development, and digital expertise to help businesses solve problems, improve efficiency, and build for the future.
              </p>
            </div>

            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C7A7FF] hover:underline shrink-0"
            >
              <span>View Detailed Capabilities</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {loading ? (
              Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)
            ) : (
              services.map((service, idx) => {
                const glyph =
                  serviceGlyphMap[service.slug] ||
                  serviceGlyphMap[service.icon] ||
                  '✧';
                return (
                  <motion.article
                    key={service.id || service.slug}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.3) }}
                    className="group min-h-[250px] p-6 rounded-[18px] border border-[rgba(224,211,255,0.14)] backdrop-blur-md flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-[rgba(199,167,255,0.52)] hover:shadow-[0_16px_40px_rgba(124,92,224,0.18)]"
                    style={{
                      background:
                        'linear-gradient(145deg, rgba(31,24,49,0.9), rgba(20,16,33,0.92))',
                    }}
                  >
                    <div>
                      <div className="w-[43px] h-[43px] mb-5 rounded-[13px] grid place-items-center text-[#C7A7FF] bg-[rgba(187,145,255,0.14)] border border-[rgba(199,167,255,0.18)] text-[1.2rem]">
                        {glyph}
                      </div>
                      <h3 className="text-[1.12rem] font-bold tracking-[-0.02em] text-[#FBF9FF] mb-2.5 group-hover:text-[#C7A7FF] transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-[#A9A3B5] text-[0.91rem] leading-[1.62]">
                        {service.shortDescription}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-[rgba(224,211,255,0.08)] flex items-center justify-between">
                      <Link
                        to={`/services/${service.slug}`}
                        className="text-xs font-semibold text-[#C7A7FF] inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                      >
                        <span>Explore Solution</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <span className="text-[11px] font-mono text-[#827B8D]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </motion.article>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US / THE DIFFERENCE WE BRING */}
      <section id="why-us" className="relative z-10 py-24 bg-[#151125]/65">
        <div className="max-w-[1160px] mx-auto px-6">
          <div className="max-w-[720px] mb-10">
            <div className="text-[#C7A7FF] text-[0.76rem] font-extrabold tracking-[0.18em] uppercase">
              The Difference We Bring
            </div>
            <h2 className="mt-3 mb-3.5 text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[1.12] tracking-[-0.04em] text-[#FBF9FF]">
              Technology built around{' '}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    'linear-gradient(100deg, #F0E6FF, #B58AF7 65%, #8C6CE0)',
                }}
              >
                your business.
              </span>
            </h2>
            <p className="text-[#B6AFC4] text-[1rem]">
              Technology should do more than solve immediate problems. It should create lasting value, open new opportunities, and help businesses adapt to a changing world.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {whyChooseItems.map((item, idx) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="flex gap-4 p-6 rounded-2xl border border-[rgba(224,211,255,0.14)] bg-[#171326]/85 backdrop-blur-sm hover:border-[rgba(199,167,255,0.35)] transition-colors"
              >
                <span className="flex-none w-[30px] h-[30px] rounded-full grid place-items-center text-[#C7A7FF] bg-[rgba(187,145,255,0.16)] border border-[rgba(199,167,255,0.2)]">
                  <Check className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="text-[1.02rem] font-bold text-[#FBF9FF] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-[#A9A3B5] text-[0.9rem] leading-[1.62]">
                    {item.desc}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS SECTION / HOW WE WORK */}
      <section
        id="approach"
        className="relative z-10 py-24 bg-[#1B1630]/70 backdrop-blur-[2px] border-y border-[rgba(224,211,255,0.12)]"
      >
        <div className="max-w-[1160px] mx-auto px-6">
          <div className="max-w-[720px] mb-10">
            <div className="text-[#C7A7FF] text-[0.76rem] font-extrabold tracking-[0.18em] uppercase">
              How We Work
            </div>
            <h2 className="mt-3 mb-3.5 text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[1.12] tracking-[-0.04em] text-[#FBF9FF]">
              From your idea to a{' '}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    'linear-gradient(100deg, #F0E6FF, #B58AF7 65%, #8C6CE0)',
                }}
              >
                real-world solution.
              </span>
            </h2>
            <p className="text-[#B6AFC4] text-[1rem]">
              We follow a structured, collaborative approach to ensure every project is aligned with your vision and delivers meaningful results.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {processSteps.map((step, idx) => (
              <motion.article
                key={step.num}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="p-6 rounded-b-2xl border border-[rgba(224,211,255,0.12)] border-t-2 border-t-[#B48AF8] backdrop-blur-sm"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(31,24,49,0.82), rgba(20,16,34,0.65))',
                }}
              >
                <div className="text-[#C7A7FF] text-[0.78rem] font-extrabold tracking-[0.15em]">
                  {step.num}
                </div>
                <h3 className="mt-4 mb-2 text-lg font-bold text-[#FBF9FF]">
                  {step.title}
                </h3>
                <p className="text-[#A9A3B5] text-[0.9rem] leading-[1.62]">
                  {step.desc}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES SECTION */}
      <section id="industries" className="relative z-10 py-24 bg-[#151125]/65">
        <div className="max-w-[1160px] mx-auto px-6">
          <div className="max-w-[720px] mb-8">
            <div className="text-[#C7A7FF] text-[0.76rem] font-extrabold tracking-[0.18em] uppercase">
              Industries We Support
            </div>
            <h2 className="mt-3 mb-3.5 text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[1.12] tracking-[-0.04em] text-[#FBF9FF]">
              Technology solutions for{' '}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    'linear-gradient(100deg, #F0E6FF, #B58AF7 65%, #8C6CE0)',
                }}
              >
                diverse business needs.
              </span>
            </h2>
            <p className="text-[#B6AFC4] text-[1rem]">
              We work with businesses across industries to explore new possibilities, streamline operations, and build better digital experiences.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 my-7">
            {industries.map((industry) => (
              <span
                key={industry}
                className="px-4 py-2.5 rounded-full border border-[rgba(224,211,255,0.16)] bg-[#1A1529]/80 text-[#DDD5E9] text-[0.9rem] hover:border-[#C7A7FF] hover:bg-[#241C38] hover:text-[#C7A7FF] transition-colors cursor-default backdrop-blur-sm"
              >
                {industry}
              </span>
            ))}
          </div>

          <p className="max-w-[790px] text-[#A9A3B5] text-[1rem]">
            Whether you are launching a new digital product, modernizing existing systems, or exploring AI for the first time, we help you identify the right path forward.
          </p>
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section id="contact" className="relative z-10 py-20 bg-[#171228]/70 border-t border-[rgba(224,211,255,0.12)]">
        <div className="max-w-[1160px] mx-auto px-6">
          <div
            className="relative overflow-hidden p-8 sm:p-14 rounded-[26px] border border-[rgba(207,179,255,0.3)] shadow-[0_24px_60px_rgba(12,8,24,0.6)] backdrop-blur-md"
            style={{
              background:
                'radial-gradient(circle at 90% 10%, rgba(181,138,248,0.26), transparent 40%), linear-gradient(125deg, rgba(36,27,54,0.96), rgba(22,17,34,0.96))',
            }}
          >
            <div className="text-[#C7A7FF] text-[0.76rem] font-extrabold tracking-[0.18em] uppercase">
              Let's Build Something Meaningful
            </div>
            <h2 className="mt-3 mb-4 max-w-[700px] text-[clamp(2rem,4vw,3.35rem)] font-extrabold leading-[1.12] tracking-[-0.04em] text-[#FBF9FF]">
              Your Next Big Idea{' '}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    'linear-gradient(100deg, #F0E6FF, #B58AF7 65%, #8C6CE0)',
                }}
              >
                Starts Here.
              </span>
            </h2>
            <p className="max-w-[680px] text-[#C8C0D6] text-[1rem] mb-3">
              Have an idea, a business challenge, or a vision for digital transformation? Let's explore how AI and technology can help you turn it into reality.
            </p>
            <p className="max-w-[680px] text-[#C8C0D6] text-[1rem]">
              Partner with LilacTechSys to build smarter solutions, create better experiences, and move your business forward.
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                to="/quote"
                id="final-cta-request-quote-btn"
                className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[0.92rem] font-bold text-[#171020] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(172,126,255,0.28)]"
                style={{
                  background: 'linear-gradient(110deg, #E4D2FF, #B48AF8)',
                }}
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[0.92rem] font-bold text-[#F3EDFF] border border-[rgba(218,199,255,0.3)] bg-white/[0.04] hover:bg-white/[0.09] hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>Talk to Our Team</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
